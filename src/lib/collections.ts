import type { NormalizedHadithBundle } from './hadiths';

export type ShowcaseCollectionKey =
  | 'all'
  | 'nawawi-40'
  | 'bukhari'
  | 'muslim'
  | 'ahmad';

export interface ShowcaseCollectionDef {
  key: ShowcaseCollectionKey;
  label_en: string;
  label_ar: string;
  short_en: string;
  short_ar: string;
}

export interface CollectionBadge {
  key: Exclude<ShowcaseCollectionKey, 'all'>;
  label: string;
}

export const SHOWCASE_COLLECTIONS: ShowcaseCollectionDef[] = [
  {
    key: 'all',
    label_en: 'All Folios',
    label_ar: 'جميع الدراسات',
    short_en: 'All',
    short_ar: 'الكل',
  },
  {
    key: 'nawawi-40',
    label_en: '40 Nawawi',
    label_ar: 'الأربعون النووية',
    short_en: '40 Nawawi',
    short_ar: 'الأربعون',
  },
  {
    key: 'bukhari',
    label_en: 'Sahih al-Bukhari',
    label_ar: 'صحيح البخاري',
    short_en: 'Bukhari',
    short_ar: 'البخاري',
  },
  {
    key: 'muslim',
    label_en: 'Sahih Muslim',
    label_ar: 'صحيح مسلم',
    short_en: 'Muslim',
    short_ar: 'مسلم',
  },
  {
    key: 'ahmad',
    label_en: 'Musnad Ahmad',
    label_ar: 'مسند أحمد',
    short_en: 'Ahmad',
    short_ar: 'أحمد',
  },
];

const BUKHARI_IDS = new Set(['bukhari', 'sahih-al-bukhari']);
const BUKHARI_EXCLUDED_IDS = new Set([
  'bukhari-tarikh-kabir',
  'bukhari-raf-al-yadayn',
  'khalq_afal_al_ibad',
  'adab-mufrad',
]);
const MUSLIM_IDS = new Set(['muslim', 'sahih-muslim']);
const AHMAD_IDS = new Set(['ahmad', 'musnad-ahmad']);
const AHMAD_EN_NAMES = new Set(['Musnad Ahmad', 'Musnad Ahmad ibn Hanbal']);

function hasRouteMatching(
  folio: NormalizedHadithBundle,
  predicate: (collectionId: string, collectionEn: string) => boolean,
): boolean {
  return folio.routes.some((route) => {
    const cid = (route.collection_id ?? '').trim().toLowerCase();
    const cen = (route.collection_en ?? '').trim();
    return predicate(cid, cen);
  });
}

export function getFolioCollectionKeys(
  folio: NormalizedHadithBundle,
): ShowcaseCollectionKey[] {
  const keys: ShowcaseCollectionKey[] = ['all'];

  const isNawawi =
    folio.collection_group_meta?.id === 'nawawi-40' ||
    folio.collection_group === 'nawawi-40';
  if (isNawawi) {
    keys.push('nawawi-40');
  }

  const inBukhari = hasRouteMatching(folio, (cid, cen) => {
    if (BUKHARI_EXCLUDED_IDS.has(cid)) return false;
    return BUKHARI_IDS.has(cid) || cen === 'Sahih al-Bukhari';
  });
  if (inBukhari) {
    keys.push('bukhari');
  }

  const inMuslim = hasRouteMatching(folio, (cid, cen) => {
    return MUSLIM_IDS.has(cid) || cen === 'Sahih Muslim';
  });
  if (inMuslim) {
    keys.push('muslim');
  }

  const inAhmad = hasRouteMatching(folio, (cid, cen) => {
    return AHMAD_IDS.has(cid) || AHMAD_EN_NAMES.has(cen);
  });
  if (inAhmad) {
    keys.push('ahmad');
  }

  return keys;
}

export function getFolioCollectionBadges(
  folio: NormalizedHadithBundle,
  lang: 'en' | 'ar',
): CollectionBadge[] {
  const keys = getFolioCollectionKeys(folio);
  const badges: CollectionBadge[] = [];
  for (const def of SHOWCASE_COLLECTIONS) {
    if (def.key === 'all') continue;
    if (keys.includes(def.key)) {
      badges.push({
        key: def.key,
        label: lang === 'ar' ? def.short_ar : def.short_en,
      });
    }
  }
  return badges;
}
