import { getAllHadiths, type NormalizedHadithBundle } from './hadiths';
import { isCountedRoute } from './routeStatus';
import { getAllNarrators, getNarratorsRegistryMeta } from './narrators';
import type { CanonicalNarratorProfile } from '../types/narrator';

export type MilestoneState = 'reached' | 'current' | 'upcoming';

export interface MilestoneDefinition {
  target: number;
  label_en: string;
  label_ar: string;
}

export const ARCHIVE_MILESTONES = [1, 3, 10, 40] as const;

export const ARCHIVE_MILESTONE_DEFS: readonly MilestoneDefinition[] = [
  { target: 1, label_en: 'Foundational', label_ar: 'التأسيس' },
  { target: 3, label_en: 'Flagship', label_ar: 'تأسيسية' },
  { target: 10, label_en: 'Studies', label_ar: 'دراسات' },
  { target: 40, label_en: 'Nawawi', label_ar: 'النووية' },
] as const;

export interface ArchiveMilestone {
  target: number;
  label_en: string;
  label_ar: string;
  reached: boolean;
  state: MilestoneState;
  remaining: number;
  progressPercent: number;
}

export interface ArchiveStats {
  publishedHadiths: number;
  totalRoutes: number;
  totalTransmissionLinks: number;
  totalCollections: number;
  uniqueNarrators: number;
  humanPeopleIndexed: number;
  companionRecords: number;
  narratorRecords: number;
  directMappedCompanions: number;
  companionsInRoutes: number;
  attributedEvaluations: number;
  latestUpdatedAt: string | null;
  milestones: ArchiveMilestone[];
  beyondState: MilestoneState;
}

type DateBearingBundle = NormalizedHadithBundle & {
  published_at?: string;
  date?: string;
};

type CensusWithDirectMapped = {
  direct_mapped_count?: number;
  mapped_count?: number;
  documented_count?: number;
};

function normalizeDate(raw?: string): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return null;
  return trimmed.slice(0, 10);
}

function resolveBundleDate(bundle: NormalizedHadithBundle): string | null {
  const entry = bundle as DateBearingBundle;
  return (
    normalizeDate(entry.updated_at) ??
    normalizeDate(entry.published_at) ??
    normalizeDate(entry.date)
  );
}

function hasAttributedEvaluation(narrator: CanonicalNarratorProfile): boolean {
  if (Array.isArray(narrator.verdicts) && narrator.verdicts.length >= 1) {
    return true;
  }
  if (typeof narrator.verdict_ar === 'string' && narrator.verdict_ar.trim().length > 0) {
    return true;
  }
  const sourcesChecked = narrator.verification?.sources_checked;
  return Array.isArray(sourcesChecked) && sourcesChecked.length >= 1;
}

export function computeArchiveStats(
  hadiths: readonly NormalizedHadithBundle[],
  registryNarrators?: readonly CanonicalNarratorProfile[],
  registryUpdatedAt?: string | null,
): ArchiveStats {
  const allNarrators = registryNarrators ?? getAllNarrators();
  const publishedHadiths = hadiths.length;
  let totalRoutes = 0;
  let totalTransmissionLinks = 0;
  let censusDirectMappedTotal = 0;
  let hasCensusDirectMapped = false;

  const collections = new Set<string>();
  const graphNarrators = new Set<string>();
  const companionsInRoutesSet = new Set<string>();
  let latestUpdatedAt: string | null = null;

  const trackDate = (candidate: string | null) => {
    if (candidate && (!latestUpdatedAt || candidate > latestUpdatedAt)) {
      latestUpdatedAt = candidate;
    }
  };

  for (const hadith of hadiths) {
    trackDate(resolveBundleDate(hadith));

    const census = hadith.companion_census as CensusWithDirectMapped | undefined;
    const directCount =
      typeof census?.direct_mapped_count === 'number'
        ? census.direct_mapped_count
        : typeof census?.mapped_count === 'number'
          ? census.mapped_count
          : typeof census?.documented_count === 'number'
            ? census.documented_count
            : null;
    if (directCount !== null) {
      censusDirectMappedTotal += directCount;
      hasCensusDirectMapped = true;
    }

    for (const [key, record] of Object.entries(hadith.narrators)) {
      const id = (record?.id || key).trim();
      if (id) graphNarrators.add(id);
    }

    for (const route of hadith.routes) {
      totalRoutes += 1;
      totalTransmissionLinks += Math.max(0, route.chain.length - 1);

      const collectionKey = (
        route.collection_id ||
        route.collection_en ||
        route.source_book_en ||
        ''
      )
        .trim()
        .toLowerCase();
      if (collectionKey) {
        collections.add(collectionKey);
      }

      for (const nodeId of route.chain) {
        const cleanId = nodeId.trim();
        if (!cleanId) continue;
        graphNarrators.add(cleanId);
        const narrator = hadith.narrators[cleanId];
        if (narrator?.grade === 'companion' && isCountedRoute(route)) {
          companionsInRoutesSet.add((narrator.id || cleanId).trim());
        }
      }
    }
  }

  let companionRecords = 0;
  let narratorRecords = 0;
  let attributedEvaluations = 0;

  for (const narrator of allNarrators) {
    if (narrator.group === 'companion') {
      companionRecords += 1;
      if (hasAttributedEvaluation(narrator)) {
        attributedEvaluations += 1;
      }
    } else if (narrator.group === 'narrator') {
      narratorRecords += 1;
      if (hasAttributedEvaluation(narrator)) {
        attributedEvaluations += 1;
      }
    }
  }

  const resolvedRegistryDate =
    registryUpdatedAt === undefined
      ? normalizeDate(getNarratorsRegistryMeta().updated_at)
      : normalizeDate(registryUpdatedAt ?? undefined);
  trackDate(resolvedRegistryDate);

  const humanPeopleIndexed = companionRecords + narratorRecords;
  const uniqueNarrators =
    allNarrators.length > 0 ? allNarrators.length : graphNarrators.size;
  const companionsInRoutes = companionsInRoutesSet.size;
  const directMappedCompanions = hasCensusDirectMapped
    ? censusDirectMappedTotal
    : companionsInRoutes;

  let currentAssigned = false;
  const milestones: ArchiveMilestone[] = ARCHIVE_MILESTONE_DEFS.map((def) => {
    const reached = publishedHadiths >= def.target;
    let state: MilestoneState;
    if (reached) {
      state = 'reached';
    } else if (!currentAssigned) {
      state = 'current';
      currentAssigned = true;
    } else {
      state = 'upcoming';
    }
    return {
      target: def.target,
      label_en: def.label_en,
      label_ar: def.label_ar,
      reached,
      state,
      remaining: Math.max(0, def.target - publishedHadiths),
      progressPercent: Math.min(100, Math.round((publishedHadiths / def.target) * 100)),
    };
  });

  const beyondState: MilestoneState = currentAssigned ? 'upcoming' : 'current';

  return {
    publishedHadiths,
    totalRoutes,
    totalTransmissionLinks,
    totalCollections: collections.size,
    uniqueNarrators,
    humanPeopleIndexed,
    companionRecords,
    narratorRecords,
    directMappedCompanions,
    companionsInRoutes,
    attributedEvaluations,
    latestUpdatedAt,
    milestones,
    beyondState,
  };
}

export function getArchiveStats(): ArchiveStats {
  return computeArchiveStats(
    getAllHadiths(),
    getAllNarrators(),
    getNarratorsRegistryMeta().updated_at,
  );
}
