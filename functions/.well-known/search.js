const DIACRITICS_RE = /[\u064B-\u065F\u0670\u0640]/g;

function normalizeChar(ch) {
  if (ch === 'أ' || ch === 'إ' || ch === 'آ' || ch === 'ٱ') return 'ا';
  if (ch === 'ى') return 'ي';
  return ch.toLowerCase();
}

function normalizeText(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(DIACRITICS_RE, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .toLowerCase();
}

function buildNormalizedMap(text) {
  let norm = '';
  const origIndices = [];
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (DIACRITICS_RE.test(ch)) {
      DIACRITICS_RE.lastIndex = 0;
      continue;
    }
    DIACRITICS_RE.lastIndex = 0;
    const mapped = normalizeChar(ch);
    for (let j = 0; j < mapped.length; j += 1) {
      norm += mapped[j];
      origIndices.push(i);
    }
  }
  return { norm, origIndices };
}

function tokenize(text) {
  return normalizeText(text)
    .split(/[\s,.;:!?()[\]{}"'`/\\|«»]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

function resolveEntryLang(entry) {
  const raw = (entry.lang || '').toLowerCase();
  if (raw === 'ar' || raw.startsWith('ar-')) return 'ar';
  if (raw === 'en' || raw.startsWith('en-')) return 'en';
  try {
    const pathname = new URL(entry.url).pathname;
    if (pathname === '/ar' || pathname.startsWith('/ar/')) return 'ar';
  } catch {
    if (typeof entry.url === 'string' && entry.url.startsWith('/ar/')) return 'ar';
  }
  return 'en';
}

function buildSnippet(body, queryNorm, tokens) {
  if (!body) return '';
  const { norm: bodyNorm, origIndices } = buildNormalizedMap(body);
  let normHit = -1;
  if (queryNorm) {
    normHit = bodyNorm.indexOf(queryNorm);
  }
  if (normHit === -1) {
    for (const token of tokens) {
      normHit = bodyNorm.indexOf(token);
      if (normHit !== -1) break;
    }
  }
  if (normHit === -1) {
    return body.slice(0, 220).trim() + (body.length > 220 ? '…' : '');
  }
  const hit = origIndices[normHit] ?? 0;
  const start = Math.max(0, hit - 70);
  const end = Math.min(body.length, hit + 170);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < body.length ? '…' : '';
  return `${prefix}${body.slice(start, end).trim()}${suffix}`;
}

function scoreEntry(entry, queryNorm, tokens) {
  const titleNorm = normalizeText(entry.title || '');
  const descNorm = normalizeText(entry.description || '');
  const urlNorm = normalizeText(entry.url || '');
  const bodyNorm = normalizeText(entry.body || '');

  let score = 0;
  if (queryNorm) {
    if (titleNorm.includes(queryNorm)) score += 20;
    if (urlNorm.includes(queryNorm)) score += 15;
    if (descNorm.includes(queryNorm)) score += 12;
    if (bodyNorm.includes(queryNorm)) score += 6;
  }

  for (const token of tokens) {
    if (titleNorm.includes(token)) score += 8;
    if (urlNorm.includes(token)) score += 6;
    if (descNorm.includes(token)) score += 4;
    if (bodyNorm.includes(token)) score += 1;
  }

  return score;
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const url = new URL(request.url);
  const query = (url.searchParams.get('q') || '').trim();
  const rawLang = (url.searchParams.get('lang') || '').trim().toLowerCase();
  const langFilter = rawLang === 'en' || rawLang === 'ar' ? rawLang : '';
  const queryNorm = normalizeText(query);
  const tokens = tokenize(query);

  const headers = new Headers({
    'Content-Type': 'text/markdown; charset=utf-8',
    'Accept-Query': 'q, lang',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'public, max-age=300',
    'Vary': 'Accept',
  });

  if (request.method === 'HEAD') {
    return new Response(null, { status: 200, headers });
  }

  const indexUrl = new URL('/_search-index.json', url.origin);
  const indexRes = await env.ASSETS.fetch(new Request(indexUrl.toString()));
  if (!indexRes.ok) {
    return new Response('# Search results\n\nSearch index is temporarily unavailable.\n', {
      status: 503,
      headers,
    });
  }

  const rawEntries = await indexRes.json();
  const entries = langFilter
    ? rawEntries.filter((entry) => resolveEntryLang(entry) === langFilter)
    : rawEntries;

  let matches;
  if (!query) {
    matches = entries.slice(0, 10);
  } else {
    matches = entries
      .map((entry) => ({ entry, score: scoreEntry(entry, queryNorm, tokens) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((item) => item.entry);
  }

  const lines = ['# Search results', ''];
  if (query) {
    lines.push(`Query: ${query}`);
  }
  if (langFilter) {
    lines.push(`Language: ${langFilter}`);
  }
  lines.push(`Matches: ${matches.length}`);
  lines.push('');

  if (matches.length === 0) {
    lines.push('No matching pages found.');
  } else {
    for (const entry of matches) {
      lines.push(`## [${entry.title}](${entry.url})`);
      lines.push('');
      if (entry.description) {
        lines.push(entry.description);
        lines.push('');
      }
      const snippet = buildSnippet(entry.body, queryNorm, tokens);
      if (snippet && snippet !== entry.description) {
        lines.push(`> ${snippet}`);
        lines.push('');
      }
      lines.push(`URL: ${entry.url}`);
      lines.push('');
    }
  }

  return new Response(lines.join('\n'), { status: 200, headers });
}
