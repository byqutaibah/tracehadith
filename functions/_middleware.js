function parseQuality(rawValue) {
  if (!rawValue) return 1;
  const match = rawValue.match(/;\s*q=([0-9.]+)/i);
  if (!match) return 1;
  const q = Number.parseFloat(match[1]);
  return Number.isFinite(q) ? q : 0;
}

function prefersMarkdown(acceptHeader) {
  if (!acceptHeader) return false;
  let mdQ = 0;
  let htmlQ = 0;

  for (const part of acceptHeader.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const mediaType = trimmed.split(';')[0].trim().toLowerCase();
    const q = parseQuality(trimmed);
    if (mediaType === 'text/markdown') {
      mdQ = Math.max(mdQ, q);
    } else if (mediaType === 'text/html') {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return mdQ > 0 && mdQ >= htmlQ;
}

function ensureVaryAccept(headers) {
  const existing = headers.get('Vary');
  if (!existing) {
    headers.set('Vary', 'Accept');
    return;
  }
  const tokens = existing.split(',').map((t) => t.trim().toLowerCase());
  if (!tokens.includes('accept')) {
    headers.set('Vary', `${existing}, Accept`);
  }
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return context.next();
  }

  const url = new URL(request.url);
  const pathname = url.pathname;

  if (pathname.startsWith('/.well-known/')) {
    return context.next();
  }

  // Skip static files with non-HTML extensions
  const lastSegment = pathname.split('/').pop() || '';
  if (lastSegment.includes('.') && !lastSegment.endsWith('.html')) {
    return context.next();
  }

  if (prefersMarkdown(request.headers.get('Accept'))) {
    let mdPath;
    if (pathname === '/') {
      mdPath = '/index.md';
    } else if (pathname.endsWith('/index.html')) {
      mdPath = pathname.slice(0, -'index.html'.length) + 'index.md';
    } else if (pathname.endsWith('/')) {
      mdPath = `${pathname}index.md`;
    } else {
      mdPath = `${pathname}/index.md`;
    }

    const mdUrl = new URL(mdPath, url.origin);
    const mdRes = await env.ASSETS.fetch(new Request(mdUrl.toString(), { method: request.method }));

    if (mdRes.ok) {
      const headers = new Headers(mdRes.headers);
      headers.set('Content-Type', 'text/markdown; charset=utf-8');
      headers.set('Cache-Control', 'public, max-age=3600');
      ensureVaryAccept(headers);

      if (request.method === 'HEAD') {
        return new Response(null, { status: 200, headers });
      }

      const body = await mdRes.text();
      headers.set('x-markdown-tokens', String(Math.ceil(body.length / 4)));
      return new Response(body, { status: 200, headers });
    }
  }

  const res = await context.next();
  const contentType = res.headers.get('Content-Type') || '';
  if (contentType.toLowerCase().includes('text/html')) {
    const headers = new Headers(res.headers);
    ensureVaryAccept(headers);
    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers,
    });
  }

  return res;
}
