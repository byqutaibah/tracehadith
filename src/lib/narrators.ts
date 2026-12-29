import rawRegistry from '../data/narrators-registry.json';
import { getAllHadiths } from './hadiths';
import {
  getClassicalRouteStatus,
  getIcmaRouteRole,
} from './routeStatus';
import type { IcmaRouteRole } from '../types/hadith';
import type {
  CanonicalNarratorProfile,
  NarratorAppearance,
  NarratorsRegistryFile,
} from '../types/narrator';

const REGISTRY = rawRegistry as NarratorsRegistryFile;
const ALL_NARRATORS: CanonicalNarratorProfile[] = REGISTRY.narrators;

const BY_SLUG = new Map<string, CanonicalNarratorProfile>();
const BY_ID = new Map<string, CanonicalNarratorProfile>();
const BY_LEGACY_ID = new Map<string, CanonicalNarratorProfile>();

for (const narrator of ALL_NARRATORS) {
  BY_SLUG.set(narrator.slug, narrator);
  for (const former of narrator.former_slugs) {
    if (!BY_SLUG.has(former)) BY_SLUG.set(former, narrator);
  }
  BY_ID.set(narrator.id, narrator);
  for (const legacyId of narrator.legacy_ids) {
    BY_LEGACY_ID.set(legacyId, narrator);
  }
}

export function getNarratorsRegistryMeta(): {
  schema_version: string;
  updated_at: string;
  total: number;
} {
  return {
    schema_version: REGISTRY.schema_version,
    updated_at: REGISTRY.updated_at,
    total: ALL_NARRATORS.length,
  };
}

export function getAllNarrators(): CanonicalNarratorProfile[] {
  return ALL_NARRATORS;
}

export function getNarratorBySlug(slug: string): CanonicalNarratorProfile | undefined {
  return BY_SLUG.get(slug);
}

export function getNarratorById(id: string): CanonicalNarratorProfile | undefined {
  return BY_ID.get(id);
}

export function getNarratorByLegacyId(
  legacyId: string,
): CanonicalNarratorProfile | undefined {
  return BY_LEGACY_ID.get(legacyId);
}

export function resolveNarrator(
  idOrLegacyOrSlug: string,
): CanonicalNarratorProfile | undefined {
  return (
    BY_ID.get(idOrLegacyOrSlug) ??
    BY_LEGACY_ID.get(idOrLegacyOrSlug) ??
    BY_SLUG.get(idOrLegacyOrSlug)
  );
}

export function getNarratorProfileHref(
  idOrLegacyOrSlug: string,
  lang: 'en' | 'ar',
): string | null {
  const narrator = resolveNarrator(idOrLegacyOrSlug);
  if (!narrator) return null;
  return lang === 'ar'
    ? `/ar/narrators/${narrator.slug}/`
    : `/narrators/${narrator.slug}/`;
}

export function getDirectoryNarrators(options?: {
  includeCompilers?: boolean;
}): CanonicalNarratorProfile[] {
  const includeCompilers = Boolean(options?.includeCompilers);
  return ALL_NARRATORS.filter((narrator) => {
    if (narrator.group === 'prophet') return false;
    if (narrator.group === 'compiler') return includeCompilers;
    return narrator.group === 'companion' || narrator.group === 'narrator';
  });
}

export function getProphetRecord(): CanonicalNarratorProfile | undefined {
  return ALL_NARRATORS.find((narrator) => narrator.group === 'prophet');
}

export function getCompilerNarrators(): CanonicalNarratorProfile[] {
  return ALL_NARRATORS.filter((narrator) => narrator.group === 'compiler');
}

export interface RegionOption {
  en: string;
  ar: string;
  count: number;
}

export function getRegionOptions(): RegionOption[] {
  const map = new Map<string, RegionOption>();
  for (const narrator of ALL_NARRATORS) {
    if (narrator.group === 'prophet') continue;
    for (let i = 0; i < narrator.regions.length; i++) {
      const en = narrator.regions[i];
      const ar = narrator.regions_ar[i] ?? en;
      const existing = map.get(en);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(en, { en, ar, count: 1 });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    return a.en.localeCompare(b.en, 'en');
  });
}

export function getNarratorAppearances(
  narrator: CanonicalNarratorProfile,
): NarratorAppearance[] {
  const matchIds = new Set<string>([narrator.id, ...narrator.legacy_ids]);
  const appearances: NarratorAppearance[] = [];

  for (const hadith of getAllHadiths()) {
    const routeIds: string[] = [];
    const corroborativeRouteIds: string[] = [];
    const needsVerificationRouteIds: string[] = [];
    const rejectedRouteIds: string[] = [];
    const icmaRoleCounts: Partial<Record<IcmaRouteRole, number>> = {};
    const collectionsEn = new Set<string>();
    const collectionsAr = new Set<string>();
    const roles = new Set<string>();

    const isBundleCommonLink =
      typeof hadith.icma_lens?.common_link_id === 'string' &&
      matchIds.has(hadith.icma_lens.common_link_id);

    for (const route of hadith.routes) {
      const present = route.chain.some((chainId) => matchIds.has(chainId));
      if (!present) continue;
      routeIds.push(route.route_id);
      const classical = getClassicalRouteStatus(route);
      if (classical === 'corroborative_only') corroborativeRouteIds.push(route.route_id);
      else if (classical === 'needs_verification') needsVerificationRouteIds.push(route.route_id);
      else if (classical === 'rejected') rejectedRouteIds.push(route.route_id);
      const icmaRole = getIcmaRouteRole(route);
      icmaRoleCounts[icmaRole] = (icmaRoleCounts[icmaRole] ?? 0) + 1;
      if (route.collection_en) collectionsEn.add(route.collection_en);
      if (route.collection_ar) collectionsAr.add(route.collection_ar);
      if (
        classical === 'standalone_valid' &&
        icmaRole !== 'excluded_anachronism' &&
        typeof route.common_link_id === 'string' &&
        matchIds.has(route.common_link_id)
      ) {
        roles.add('common_link');
      }
    }

    if (routeIds.length === 0) {
      const listedInBundle = Object.keys(hadith.narrators).some((key) => {
        const rec = hadith.narrators[key];
        return matchIds.has(key) || (rec ? matchIds.has(rec.id) : false);
      });
      if (!listedInBundle) continue;
    }

    if (isBundleCommonLink) {
      roles.add('common_link');
    }
    if (narrator.group === 'prophet') roles.add('prophet');
    else if (narrator.group === 'companion') roles.add('companion');
    else if (narrator.group === 'compiler') roles.add('compiler');
    else roles.add('transmitter');

    appearances.push({
      slug: hadith.slug,
      href_en: `/hadith/${hadith.slug}/`,
      href_ar: `/ar/hadith/${hadith.slug}/`,
      folio_number: hadith.folio_number ?? '',
      title_en: hadith.title_en,
      title_ar: hadith.title_ar,
      route_ids: routeIds,
      corroborative_route_ids: corroborativeRouteIds,
      needs_verification_route_ids: needsVerificationRouteIds,
      rejected_route_ids: rejectedRouteIds,
      icma_role_counts: icmaRoleCounts,
      collections_en: Array.from(collectionsEn),
      collections_ar: Array.from(collectionsAr),
      roles: Array.from(roles),
    });
  }

  return appearances;
}
