import {
  SITE_NAME_AR,
  SITE_NAME_EN,
  SITE_URL,
} from '../config/site';
import type { CanonicalNarratorProfile } from '../types/narrator';
import type { NormalizedHadithBundle } from './hadiths';
import { getHadithRulingMeta } from './hadiths';

function cleanMatnForMeta(text: string): string {
  const trimmed = normalizeSpace(text);
  // If guillemets wrap multiple quoted dialogue segments, strip them cleanly so no unmatched brackets remain.
  const openCount = (trimmed.match(/«/g) || []).length;
  const closeCount = (trimmed.match(/»/g) || []).length;
  if (openCount > 1 || closeCount > 1 || openCount !== closeCount) {
    return normalizeSpace(trimmed.replace(/[«»]/g, ''));
  }
  return trimmed.replace(/^[«"'“‘]+/, '').replace(/[»"'”’]+$/, '').trim();
}

function normalizeSpace(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function trimAtWordBoundary(text: string, maxLen: number): string {
  const clean = normalizeSpace(text);
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, Math.max(0, maxLen - 3));
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(maxLen * 0.5) ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,:;.\u060c\u061b]+$/u, '')}...`;
}

function ensureSentenceEnd(text: string): string {
  const clean = normalizeSpace(text);
  if (!clean) return '';
  return /[.!?\u061f]$/.test(clean) ? clean : `${clean}.`;
}

function conciseRulingEn(hadith: NormalizedHadithBundle): string {
  const level = hadith.grade?.level;
  const label = normalizeSpace(hadith.grade?.label_en || '');
  if (/agreed upon/i.test(label)) return 'Sahih (Agreed Upon)';
  if (level === 'mutawatir') return 'Mutawatir (Mass Transmitted)';
  if (level === 'sahih') return 'Sahih (Authentic)';
  if (level === 'hasan') return 'Hasan (Sound)';
  if (level === 'daif') return 'Weak (Daif)';
  if (level === 'maudu') return 'Fabricated';
  if (level === 'disputed') return 'Disputed';
  return getHadithRulingMeta(level, 'en').short_en;
}

function conciseRulingAr(hadith: NormalizedHadithBundle): string {
  const level = hadith.grade?.level;
  const label = normalizeSpace(hadith.grade?.label_ar || '');
  if (/متفق عليه/.test(label)) return 'صحيح متفق عليه';
  if (level === 'mutawatir') return 'صحيح متواتر';
  if (level === 'sahih') return 'صحيح';
  if (level === 'hasan') return 'حسن';
  if (level === 'daif') return 'ضعيف';
  if (level === 'maudu') return 'موضوع';
  if (level === 'disputed') return 'مختلف فيه';
  return getHadithRulingMeta(level, 'ar').short_ar;
}

/**
 * Build a clean 140 to 155 character meta description combining the Hadith
 * meaning and its authenticity ruling.
 */
export function buildHadithMetaDescription(
  hadith: NormalizedHadithBundle,
  lang: 'en' | 'ar',
): string {
  const isRtl = lang === 'ar';
  const rawMatn = cleanMatnForMeta(
    (isRtl ? hadith.short_matn_ar || hadith.matn_ar : hadith.short_matn_en || hadith.matn_en) ||
      (isRtl ? hadith.title_ar : hadith.title_en),
  );
  const routeCount = hadith.routes.length;
  const ruling = isRtl ? conciseRulingAr(hadith) : conciseRulingEn(hadith);
  const prefix = isRtl ? `الحكم: ${ruling}.` : `Ruling: ${ruling}.`;
  const extras = isRtl
    ? [
        ` تتبع ${routeCount} طريقا وتراجم الرواة ومصادرها على تتبع الحديث.`,
        ` تتبع ${routeCount} طريقا وتراجم الرواة على تتبع الحديث.`,
        ` تتبع ${routeCount} طريقا وتراجم الرواة.`,
        ` (${routeCount} طريقا).`,
      ]
    : [
        ` Trace ${routeCount} chains and narrator biographies on Trace Hadith.`,
        ` Trace ${routeCount} documented chains on Trace Hadith.`,
        ` Trace ${routeCount} transmission chains.`,
        ` Trace ${routeCount} chains.`,
      ];

  const targetMin = 140;
  const targetMax = 155;

  // Try combining full matn + ruling
  const baseWithMatn = `${ensureSentenceEnd(rawMatn)} ${prefix}`;
  if (baseWithMatn.length <= targetMax && baseWithMatn.length >= targetMin) {
    return baseWithMatn;
  }

  // If shorter than 140, enrich with the longest whole phrase that fits within 155 chars
  if (baseWithMatn.length < targetMin) {
    const fitting = extras
      .map((extra) => `${baseWithMatn}${extra}`)
      .filter((candidate) => candidate.length <= targetMax)
      .sort((a, b) => b.length - a.length);
    if (fitting.length > 0) {
      return fitting[0];
    }
    return baseWithMatn;
  }

  // If longer than 155, trim the matn cleanly at a word boundary while preserving the ruling
  const reserved = prefix.length + 1;
  const matnBudget = Math.max(40, targetMax - reserved);
  const trimmedMatn = trimAtWordBoundary(rawMatn, matnBudget);
  return `${trimmedMatn} ${prefix}`;
}

export function buildSiteJsonLd(
  lang: 'en' | 'ar',
  description: string,
): Record<string, unknown> {
  const isRtl = lang === 'ar';
  const siteName = isRtl ? SITE_NAME_AR : SITE_NAME_EN;
  const siteUrl = isRtl ? `${SITE_URL}/ar/` : `${SITE_URL}/`;
  const orgId = `${SITE_URL}/#organization`;
  const webSiteId = `${siteUrl}#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: SITE_NAME_EN,
        alternateName: SITE_NAME_AR,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/apple-touch-icon.png`,
        },
      },
      {
        '@type': 'WebSite',
        '@id': webSiteId,
        url: siteUrl,
        name: siteName,
        alternateName: isRtl ? SITE_NAME_EN : SITE_NAME_AR,
        description,
        inLanguage: lang,
        publisher: { '@id': orgId },
      },
    ],
  };
}

function toIsoDateTime(d: string): string {
  const trimmed = d.trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? `${trimmed}T00:00:00+03:00` : trimmed;
}

export function buildHadithJsonLd(
  hadith: NormalizedHadithBundle,
  lang: 'en' | 'ar',
  description: string,
  canonicalUrl: string,
  ogImageUrl: string,
): Record<string, unknown> {
  const isRtl = lang === 'ar';
  const homeUrl = isRtl ? `${SITE_URL}/ar/` : `${SITE_URL}/`;
  const orgId = `${SITE_URL}/#organization`;
  const headline = isRtl ? hadith.title_ar : hadith.title_en;
  const altHeadline = isRtl ? hadith.title_en : hadith.title_ar;
  const rulingLabel = isRtl ? hadith.grade.label_ar : hadith.grade.label_en;
  const siteName = isRtl ? SITE_NAME_AR : SITE_NAME_EN;

  const article: Record<string, unknown> = {
    '@type': 'ScholarlyArticle',
    '@id': `${canonicalUrl}#article`,
    headline,
    alternativeHeadline: altHeadline,
    description,
    inLanguage: lang,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    image: ogImageUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: siteName,
      url: homeUrl,
    },
    author: {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE_NAME_EN,
      alternateName: SITE_NAME_AR,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE_NAME_EN,
      alternateName: SITE_NAME_AR,
      url: SITE_URL,
    },
    about: {
      '@type': 'Thing',
      name: isRtl ? `الحديث النبوي: ${headline}` : `Prophetic Hadith: ${headline}`,
      description: rulingLabel,
    },
  };

  if (
    typeof hadith.published_at === 'string' &&
    /^\d{4}-\d{2}-\d{2}/.test(hadith.published_at.trim())
  ) {
    article.datePublished = toIsoDateTime(hadith.published_at);
  }
  if (typeof hadith.updated_at === 'string' && hadith.updated_at.trim()) {
    article.dateModified = toIsoDateTime(hadith.updated_at);
  }

  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: siteName,
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: headline,
        item: canonicalUrl,
      },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [article, breadcrumbs],
  };
}

export function buildNarratorJsonLd(
  narrator: CanonicalNarratorProfile,
  lang: 'en' | 'ar',
  description: string,
  canonicalUrl: string,
): Record<string, unknown> {
  const isRtl = lang === 'ar';
  const homeUrl = isRtl ? `${SITE_URL}/ar/` : `${SITE_URL}/`;
  const dirUrl = isRtl ? `${SITE_URL}/ar/narrators/` : `${SITE_URL}/narrators/`;
  const siteName = isRtl ? SITE_NAME_AR : SITE_NAME_EN;
  const name = isRtl ? narrator.name_ar : narrator.name_en;
  const alternateName = isRtl ? narrator.name_en : narrator.name_ar;

  const groupLabels: Record<string, { en: string; ar: string }> = {
    prophet: { en: 'Prophet of Islam', ar: 'النبي صلى الله عليه وسلم' },
    companion: { en: 'Companion (Sahabi)', ar: 'صحابي' },
    compiler: { en: 'Hadith Compiler', ar: 'مصنف حديثي' },
    narrator: { en: 'Hadith Narrator', ar: 'راوي حديث' },
  };
  const groupInfo = groupLabels[narrator.group] ?? groupLabels.narrator;

  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': `${canonicalUrl}#person`,
    name,
    alternateName,
    description,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    inLanguage: lang,
    jobTitle: isRtl ? groupInfo.ar : groupInfo.en,
  };

  if (narrator.regions && narrator.regions.length > 0) {
    person.homeLocation = {
      '@type': 'Place',
      name: narrator.regions[0],
    };
  }

  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: siteName,
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isRtl ? 'الرواة' : 'Narrators',
        item: dirUrl,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name,
        item: canonicalUrl,
      },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [person, breadcrumbs],
  };
}
