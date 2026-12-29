import type { APIRoute } from 'astro';
import { SITE_URL, SUPPORT_CONFIG } from '../config/site';
import { getAllHadiths, type NormalizedHadithBundle } from '../lib/hadiths';
import { getAllNarrators, getNarratorsRegistryMeta } from '../lib/narrators';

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

function resolveLastmod(hadith: NormalizedHadithBundle): string | undefined {
  const entry = hadith as DateBearingBundle;
  return (
    normalizeDate(entry.updated_at) ??
    normalizeDate(entry.published_at) ??
    normalizeDate(entry.date)
  );
}

function buildUrlEntry(route: string, lastmod?: string): string {
  const lines = ['  <url>', `    <loc>${escapeXml(`${SITE_URL}${route}`)}</loc>`];
  if (lastmod) {
    lines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`);
  }
  lines.push('  </url>');
  return lines.join('\n');
}

export const GET: APIRoute = () => {
  const hadiths = getAllHadiths();
  const narrators = getAllNarrators();
  const registryMeta = getNarratorsRegistryMeta();
  const registryLastmod = normalizeDate(registryMeta.updated_at);
  const latestUpdatedAt = [
    ...hadiths.map((hadith) => resolveLastmod(hadith)),
    registryLastmod,
  ]
    .filter((value): value is string => Boolean(value))
    .sort()
    .at(-1);

  const supportLastmod = normalizeDate(SUPPORT_CONFIG.updatedAt) ?? latestUpdatedAt;

  const staticPaths = ['/', '/ar/', '/about/', '/ar/about/', '/roadmap/', '/ar/roadmap/'];
  const staticEntries = staticPaths.map((route) => buildUrlEntry(route, latestUpdatedAt));

  const supportEntries = [
    buildUrlEntry('/support/', supportLastmod),
    buildUrlEntry('/ar/support/', supportLastmod),
  ];

  const narratorsDirEntries = [
    buildUrlEntry('/narrators/', registryLastmod),
    buildUrlEntry('/ar/narrators/', registryLastmod),
  ];

  const hadithEntries = hadiths.flatMap((hadith) => {
    const lastmod = resolveLastmod(hadith);
    return [
      buildUrlEntry(`/hadith/${hadith.slug}/`, lastmod),
      buildUrlEntry(`/ar/hadith/${hadith.slug}/`, lastmod),
    ];
  });

  const narratorEntries = narrators.flatMap((narrator) => {
    const lastmod =
      normalizeDate(narrator.verification?.last_verified_at) ?? registryLastmod;
    return [
      buildUrlEntry(`/narrators/${narrator.slug}/`, lastmod),
      buildUrlEntry(`/ar/narrators/${narrator.slug}/`, lastmod),
    ];
  });

  const urlEntries = [
    ...staticEntries,
    ...supportEntries,
    ...narratorsDirEntries,
    ...hadithEntries,
    ...narratorEntries,
  ].join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
