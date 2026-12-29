import type { APIRoute } from 'astro';
import { SITE_NAME_AR, SITE_NAME_EN, SITE_URL } from '../config/site';
import { getAllHadiths, type NormalizedHadithBundle } from '../lib/hadiths';

type DateBearingBundle = NormalizedHadithBundle & {
  published_at?: string;
  date?: string;
};

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function normalizeDate(raw?: string): string | undefined {
  if (!raw || typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return undefined;
  return trimmed.slice(0, 10);
}

function resolveDate(hadith: NormalizedHadithBundle): string | undefined {
  const entry = hadith as DateBearingBundle;
  return (
    normalizeDate(entry.updated_at) ??
    normalizeDate(entry.published_at) ??
    normalizeDate(entry.date)
  );
}

function toRfc822(dateStr: string): string | undefined {
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toUTCString();
}

function buildItem(params: {
  title: string;
  link: string;
  description: string;
  pubDate?: string;
}): string {
  const lines = [
    '    <item>',
    `      <title>${escapeXml(params.title)}</title>`,
    `      <link>${escapeXml(params.link)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(params.link)}</guid>`,
  ];
  if (params.pubDate) {
    lines.push(`      <pubDate>${escapeXml(params.pubDate)}</pubDate>`);
  }
  lines.push(`      <description>${escapeXml(params.description)}</description>`);
  lines.push('    </item>');
  return lines.join('\n');
}

export const GET: APIRoute = () => {
  const hadiths = [...getAllHadiths()].sort((a, b) => {
    const dateA = resolveDate(a) ?? '';
    const dateB = resolveDate(b) ?? '';
    if (dateA !== dateB) return dateB.localeCompare(dateA, 'en');
    const folioA = a.folio_number ?? '';
    const folioB = b.folio_number ?? '';
    return folioA.localeCompare(folioB, 'en', { numeric: true });
  });

  const latestDate = hadiths
    .map((hadith) => resolveDate(hadith))
    .filter((value): value is string => Boolean(value))
    .sort()
    .at(-1);
  const lastBuildDate = latestDate ? toRfc822(latestDate) : undefined;

  const channelTitle = `${SITE_NAME_EN} (${SITE_NAME_AR})`;
  const channelDescription =
    'A free bilingual English and Arabic archival atlas of prophetic transmission chains (الإسناد) and narrator biographies (علم الرجال).';

  const items = hadiths.flatMap((hadith) => {
    const dateStr = resolveDate(hadith);
    const pubDate = dateStr ? toRfc822(dateStr) : undefined;
    const enLink = `${SITE_URL}/hadith/${hadith.slug}/`;
    const arLink = `${SITE_URL}/ar/hadith/${hadith.slug}/`;

    const enDesc = (hadith.subtitle_en || hadith.primary_source_en || hadith.title_en).trim();
    const arDesc = (hadith.subtitle_ar || hadith.primary_source_ar || hadith.title_ar).trim();

    return [
      buildItem({
        title: hadith.title_en,
        link: enLink,
        description: enDesc,
        pubDate,
      }),
      buildItem({
        title: hadith.title_ar,
        link: arLink,
        description: arDesc,
        pubDate,
      }),
    ];
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(channelTitle)}</title>`,
    `    <link>${escapeXml(SITE_URL)}/</link>`,
    `    <description>${escapeXml(channelDescription)}</description>`,
    '    <language>en</language>',
    `    <atom:link href="${escapeXml(SITE_URL)}/rss.xml" rel="self" type="application/rss+xml" />`,
    lastBuildDate ? `    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>` : null,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
