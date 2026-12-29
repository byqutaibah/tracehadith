import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SKIP_DIRS = new Set(['_astro', 'pagefind', 'og', 'downloads', 'fonts', 'visual-kit']);

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  middot: '·',
  bull: '•',
  hellip: '…',
  copy: '©',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  ndash: '–',
  mdash: '—',
  rarr: '→',
  larr: '←',
};

function decodeEntities(str) {
  return str
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&([a-zA-Z]+);/g, (match, name) => {
      return Object.hasOwn(NAMED_ENTITIES, name) ? NAMED_ENTITIES[name] : match;
    });
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, '');
}

function cleanInline(html) {
  let out = html;
  out = out.replace(/<br\s*\/?>/gi, '\n');
  out = out.replace(/<a\b[^>]*href=(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi, (_, h1, h2, h3, inner) => {
    const href = (h1 ?? h2 ?? h3 ?? '').trim();
    const label = decodeEntities(stripTags(inner)).replace(/\s+/g, ' ').trim();
    if (!label) return '';
    if (!href || href.startsWith('javascript:') || href === '#') return label;
    return `[${label}](${href})`;
  });
  out = out.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => {
    const txt = decodeEntities(stripTags(inner)).replace(/\s+/g, ' ').trim();
    return txt ? `**${txt}**` : '';
  });
  out = out.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => {
    const txt = decodeEntities(stripTags(inner)).replace(/\s+/g, ' ').trim();
    return txt ? `*${txt}*` : '';
  });
  out = out.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => {
    const txt = decodeEntities(stripTags(inner)).trim();
    return txt ? `\`${txt}\`` : '';
  });
  out = stripTags(out);
  return decodeEntities(out);
}

const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

const SKIP_TAGS = new Set([
  'script', 'style', 'svg', 'noscript', 'template', 'form', 'input', 'select', 'textarea',
]);

/**
 * Scan balanced HTML elements and either remove them or transform them.
 * Never touches data-pagefind-ignore globally so NarratorsDirectory .dir-results stays intact.
 */
function transformBalancedElements(html, handler) {
  let out = '';
  let i = 0;
  const len = html.length;
  const openTagRe = /<([a-zA-Z][a-zA-Z0-9-]*)(\s[^>]*?)?(\/?)>/g;

  while (i < len) {
    openTagRe.lastIndex = i;
    const match = openTagRe.exec(html);
    if (!match) {
      out += html.slice(i);
      break;
    }

    const start = match.index;
    const tagName = match[1].toLowerCase();
    const attrs = match[2] || '';
    const selfClosing = match[3] === '/' || VOID_TAGS.has(tagName);

    out += html.slice(i, start);

    if (selfClosing) {
      const replacement = handler(tagName, attrs, '', true);
      out += replacement === null ? match[0] : replacement;
      i = openTagRe.lastIndex;
      continue;
    }

    const innerStart = openTagRe.lastIndex;
    const tagScanRe = new RegExp(`<(\\/?)${tagName}\\b[^>]*?(\\/?)>`, 'gi');
    tagScanRe.lastIndex = innerStart;
    let depth = 1;
    let endStart = -1;
    let endAfter = len;

    while (depth > 0) {
      const t = tagScanRe.exec(html);
      if (!t) break;
      const isClose = t[1] === '/';
      const isVoid = t[2] === '/';
      if (isClose) {
        depth -= 1;
        if (depth === 0) {
          endStart = t.index;
          endAfter = tagScanRe.lastIndex;
        }
      } else if (!isVoid) {
        depth += 1;
      }
    }

    const inner = endStart >= 0 ? html.slice(innerStart, endStart) : html.slice(innerStart);
    const fullEnd = endStart >= 0 ? endAfter : len;
    const replacement = handler(tagName, attrs, inner, false);

    if (replacement === null) {
      // Keep opening tag and continue scanning inside so nested matches still run.
      out += match[0];
      i = innerStart;
    } else {
      out += replacement;
      i = fullEnd;
    }
  }

  return out;
}

function hasMdIgnore(attrs) {
  return /\bdata-md-ignore(?:\s*=|\s|$)/i.test(attrs);
}

function isAriaHidden(attrs) {
  return /\baria-hidden=(?:"true"|'true'|true)(?:\s|$)/i.test(attrs);
}

function isNarratorButton(attrs) {
  return (
    /\bdata-select-narrator\b/i.test(attrs) ||
    /\bclass=(?:"[^"]*\b(?:route-node-chip|register-name-btn|census-name-btn|icma-metric-btn)\b[^"]*"|'[^']*\b(?:route-node-chip|register-name-btn|census-name-btn|icma-metric-btn)\b[^']*')/i.test(attrs)
  );
}

function isRouteRefButton(attrs) {
  return /\bdata-trace-route\b/i.test(attrs);
}

function formatUnwrappedRegisterButton(inner) {
  const primaryMatch = inner.match(/<span\b[^>]*class=(?:"[^"]*\bregister-name-primary\b[^"]*"|'[^']*\bregister-name-primary\b[^']*')[^>]*>([\s\S]*?)<\/span>/i);
  const secondaryMatch = inner.match(/<span\b[^>]*class=(?:"[^"]*\bregister-name-secondary\b[^"]*"|'[^']*\bregister-name-secondary\b[^']*')[^>]*>([\s\S]*?)<\/span>/i);
  if (primaryMatch && secondaryMatch) {
    const primary = decodeEntities(stripTags(primaryMatch[1])).replace(/\s+/g, ' ').trim();
    const secondary = decodeEntities(stripTags(secondaryMatch[1])).replace(/\s+/g, ' ').trim();
    if (primary && secondary) return `${primary} (${secondary})`;
    return primary || secondary;
  }
  return inner;
}

function htmlToMarkdown(fragment) {
  let s = fragment;

  // Strip HTML comments first
  s = s.replace(/<!--[\s\S]*?-->/g, '');

  // Remove explicit UI chrome (data-md-ignore), aria-hidden blocks, and non-content elements with balanced matching
  s = transformBalancedElements(s, (tagName, attrs) => {
    if (hasMdIgnore(attrs)) return '';
    if (isAriaHidden(attrs)) return '';
    if (SKIP_TAGS.has(tagName)) return '';
    return null;
  });

  // Unwrap narrator buttons (preserving names) and route reference chips BEFORE stripping remaining buttons
  s = transformBalancedElements(s, (tagName, attrs, inner) => {
    if (tagName !== 'button') return null;
    if (isNarratorButton(attrs)) {
      if (/\bregister-name-btn\b/i.test(attrs)) {
        return formatUnwrappedRegisterButton(inner);
      }
      return ` ${inner.trim()} `;
    }
    if (isRouteRefButton(attrs)) {
      return ` ${inner.trim()} `;
    }
    return '';
  });

  // Remove remaining void metadata tags
  s = s.replace(/<(img|input|meta|link|source)\b[^>]*\/?>/gi, '');

  // Convert headings
  for (let level = 1; level <= 6; level += 1) {
    const hashes = '#'.repeat(level);
    const re = new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)<\\/h${level}>`, 'gi');
    s = s.replace(re, (_, inner) => {
      const txt = cleanInline(inner).replace(/\s+/g, ' ').trim();
      return txt ? `\n\n${hashes} ${txt}\n\n` : '\n\n';
    });
  }

  // Convert blockquotes
  s = s.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => {
    const body = htmlToMarkdown(inner).trim();
    if (!body) return '\n\n';
    const quoted = body
      .split('\n')
      .map((line) => (line.trim() ? `> ${line.trim()}` : '>'))
      .join('\n');
    return `\n\n${quoted}\n\n`;
  });

  // Convert table rows into clean pipe-separated lines
  s = s.replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (_, rowHtml) => {
    const cells = [];
    rowHtml.replace(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi, (__, ___, cellHtml) => {
      const txt = cleanInline(cellHtml).replace(/\s+/g, ' ').trim();
      cells.push(txt);
      return '';
    });
    return cells.length ? `\n| ${cells.join(' | ')} |\n` : '\n';
  });

  // Convert list items
  s = s.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => {
    const txt = cleanInline(inner).replace(/\s+/g, ' ').trim();
    return txt ? `\n- ${txt}\n` : '';
  });

  // Convert horizontal rules and line breaks
  s = s.replace(/<hr\s*\/?>/gi, '\n\n---\n\n');
  s = s.replace(/<br\s*\/?>/gi, '\n');

  // Convert paragraphs and structural blocks
  s = s.replace(/<\/?(p|div|section|article|aside|header|footer|nav|ul|ol|table|thead|tbody|dl|dt|dd|figure|figcaption)\b[^>]*>/gi, '\n\n');

  // Convert remaining inline tags
  s = cleanInline(s);

  // Normalize lines and whitespace
  const lines = s.split('\n').map((line) => line.replace(/[ \t]+/g, ' ').trimEnd());
  return lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractMeta(html, attrRegex) {
  const match = html.match(attrRegex);
  return match ? decodeEntities(match[1]).replace(/\s+/g, ' ').trim() : '';
}

function collectIndexFiles(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      collectIndexFiles(full, results);
    } else if (entry.isFile() && entry.name === 'index.html') {
      results.push(full);
    }
  }
  return results;
}

const SITE_URL = 'https://tracehadith.com';
const AGENT_INSTRUCTIONS =
  'Query GET /.well-known/search?q={query} to search bilingual English and Arabic Hadith transmission chains and narrator biographies on Trace Hadith and retrieve relevant Markdown excerpts and links.';

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`Missing build directory: ${DIST_DIR}`);
  }

  const indexFiles = collectIndexFiles(DIST_DIR);
  const searchIndex = [];
  const pages = [];
  let count = 0;

  for (const filePath of indexFiles) {
    const html = fs.readFileSync(filePath, 'utf-8');
    const title = extractMeta(html, /<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const description =
      extractMeta(html, /<meta\b[^>]*name=["']description["'][^>]*content="([^"]*)"[^>]*>/i) ||
      extractMeta(html, /<meta\b[^>]*name=["']description["'][^>]*content='([^']*)'[^>]*>/i) ||
      extractMeta(html, /<meta\b[^>]*content="([^"]*)"[^>]*name=["']description["'][^>]*>/i) ||
      extractMeta(html, /<meta\b[^>]*content='([^']*)'[^>]*name=["']description["'][^>]*>/i);
    const canonical =
      extractMeta(html, /<link\b[^>]*rel=["']canonical["'][^>]*href="([^"]*)"[^>]*>/i) ||
      extractMeta(html, /<link\b[^>]*href="([^"]*)"[^>]*rel=["']canonical["'][^>]*>/i);
    const langMatch = html.match(/<html\b[^>]*lang=["']([^"']+)["']/i);
    const lang = langMatch ? langMatch[1] : 'en';

    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    const sourceHtml = mainMatch ? mainMatch[1] : bodyMatch ? bodyMatch[1] : html;

    let bodyMd = htmlToMarkdown(sourceHtml);
    const frontMatter = [
      '---',
      'agent:',
      `  endpoint: "${SITE_URL}/.well-known/search?q={query}"`,
      '  method: "GET"',
      `  instructions: "${AGENT_INSTRUCTIONS}"`,
      `  documentation: "${SITE_URL}/about/"`,
      '---',
    ].join('\n');

    const headerLines = [];
    if (title && !bodyMd.startsWith('# ')) {
      headerLines.push(`# ${title}`);
    }
    if (description) {
      headerLines.push(`> ${description}`);
    }
    if (canonical) {
      headerLines.push(`Source: ${canonical}`);
    }

    const md = headerLines.length
      ? `${frontMatter}\n\n${headerLines.join('\n\n')}\n\n${bodyMd}\n`
      : `${frontMatter}\n\n${bodyMd}\n`;
    const outPath = path.join(path.dirname(filePath), 'index.md');
    fs.writeFileSync(outPath, md, 'utf-8');

    const relDir = path.relative(DIST_DIR, path.dirname(filePath)).replace(/\\/g, '/');
    const urlPath = relDir ? `/${relDir}/` : '/';
    const pageUrl = canonical || `${SITE_URL}${urlPath}`;
    const searchBody = bodyMd.replace(/[#>*`|[\]]/g, ' ').replace(/\s+/g, ' ').trim();
    searchIndex.push({
      url: pageUrl,
      title: title || urlPath,
      description,
      lang,
      body: searchBody,
    });

    if (urlPath !== '/404/') {
      pages.push({
        urlPath,
        pageUrl,
        title: title || urlPath,
        description,
        lang,
      });
    }

    count += 1;
  }

  fs.writeFileSync(
    path.join(DIST_DIR, '_search-index.json'),
    JSON.stringify(searchIndex),
    'utf-8'
  );

  const enHadiths = pages
    .filter((p) => p.urlPath.startsWith('/hadith/') && p.urlPath !== '/hadith/')
    .sort((a, b) => a.urlPath.localeCompare(b.urlPath));
  const arHadiths = pages
    .filter((p) => p.urlPath.startsWith('/ar/hadith/') && p.urlPath !== '/ar/hadith/')
    .sort((a, b) => a.urlPath.localeCompare(b.urlPath));
  const enNarrators = pages
    .filter((p) => p.urlPath.startsWith('/narrators/') && p.urlPath !== '/narrators/')
    .sort((a, b) => a.urlPath.localeCompare(b.urlPath));
  const arNarrators = pages
    .filter((p) => p.urlPath.startsWith('/ar/narrators/') && p.urlPath !== '/ar/narrators/')
    .sort((a, b) => a.urlPath.localeCompare(b.urlPath));
  const enOverview = pages
    .filter(
      (p) =>
        !p.urlPath.startsWith('/ar/') &&
        !(p.urlPath.startsWith('/hadith/') && p.urlPath !== '/hadith/') &&
        !(p.urlPath.startsWith('/narrators/') && p.urlPath !== '/narrators/')
    )
    .sort((a, b) => a.urlPath.localeCompare(b.urlPath));
  const arOverview = pages
    .filter(
      (p) =>
        p.urlPath.startsWith('/ar/') &&
        !(p.urlPath.startsWith('/ar/hadith/') && p.urlPath !== '/ar/hadith/') &&
        !(p.urlPath.startsWith('/ar/narrators/') && p.urlPath !== '/ar/narrators/')
    )
    .sort((a, b) => a.urlPath.localeCompare(b.urlPath));

  const formatEntry = (p) => (p.description ? `- [${p.title}](${p.pageUrl}): ${p.description}` : `- [${p.title}](${p.pageUrl})`);
  const llmsSections = [
    '# Trace Hadith',
    '',
    '> Bilingual English and Arabic archival atlas of Hadith transmission chains (الإسناد), narrator biographies (علم الرجال), and primary-source verification.',
    '',
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    `- Search endpoint: GET ${SITE_URL}/.well-known/search?q={query}`,
    '- Markdown: Send `Accept: text/markdown` on any page URL or fetch its `index.md` equivalent.',
  ];

  const sectionGroups = [
    ['English Hadiths', enHadiths],
    ['Arabic Hadiths', arHadiths],
    ['English Narrators', enNarrators],
    ['Arabic Narrators', arNarrators],
    ['English Overview & Reference', enOverview],
    ['Arabic Overview & Reference', arOverview],
  ];

  for (const [heading, items] of sectionGroups) {
    if (!items.length) continue;
    llmsSections.push('', `## ${heading}`, '', ...items.map(formatEntry));
  }

  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), `${llmsSections.join('\n')}\n`, 'utf-8');

  console.log(`Generated ${count} Markdown file(s), _search-index.json, and llms.txt in dist/.`);
}

main();
