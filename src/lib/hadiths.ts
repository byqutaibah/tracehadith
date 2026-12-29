/// <reference types="vite/client" />
import type {
  HadithBundle,
  HadithGrade,
  HadithRulingLevel,
  NarratorRecord,
  NarratorReliabilityGrade,
  RouteRecord,
} from '../types/hadith';

export interface CollectionGroupMeta {
  id: string;
  en: string;
  ar: string;
}

export interface ClassicalHiddenDefect {
  title_en: string;
  title_ar: string;
  detail_en: string;
  detail_ar: string;
  routes: string[];
}

export interface ClassicalLensData {
  ruling_summary_en: string;
  ruling_summary_ar: string;
  mass_transmission_en: string;
  mass_transmission_ar: string;
  hidden_defects: ClassicalHiddenDefect[];
}

export type IcmaOutcome =
  | 'dated_to_cl'
  | 'multi_companion_dispersion'
  | 'dual_or_multi_hub'
  | 'seeming_cl_or_partial'
  | 'inconclusive';

export type IcmaCorrelationStatus =
  | 'strong'
  | 'moderate'
  | 'weak_or_inverted'
  | 'insufficient_data';

export interface IcmaResultData {
  outcome: IcmaOutcome;
  verdict_en: string;
  verdict_ar: string;
  dating_floor_en: string;
  dating_floor_ar: string;
  correlation_status: IcmaCorrelationStatus;
  correlation_summary_en: string;
  correlation_summary_ar: string;
  provenance_en: string;
  provenance_ar: string;
  core_wording_en: string;
  core_wording_ar: string;
}

export interface IcmaLensData {
  horizon_en: string;
  horizon_ar: string;
  common_link_id: string | null;
  intra_branch_similarity: number;
  cross_branch_similarity: number;
  similarity_scope_en?: string;
  similarity_scope_ar?: string;
  structural_findings_en: string[];
  structural_findings_ar: string[];
  academic_debate_en: string;
  academic_debate_ar: string;
  limits_disclosure_en: string;
  limits_disclosure_ar: string;
  result?: IcmaResultData;
}

export interface SynthesisData {
  convergence_en: string[];
  convergence_ar: string[];
  divergence_en: string[];
  divergence_ar: string[];
  bottom_line_en: string;
  bottom_line_ar: string;
}

/** `rejected`: an attribution the critics ruled an error, kept apart from merely `reported`. */
export type CensusTier = 'sahih' | 'hasan' | 'reported' | 'rejected';

export interface MappedCompanionItem {
  id: string;
  name_en: string;
  name_ar: string;
  tier: CensusTier;
  route_ids: string[];
}

export interface RemainingCompanionItem {
  name_en: string;
  name_ar: string;
  tier: CensusTier;
  source_hint_en: string;
  source_hint_ar: string;
}

export interface ExtendedCompanionCensus {
  mapped_count?: number;
  audited_sahih_hasan_total?: number;
  audited_source_en?: string;
  audited_source_ar?: string;
  total_reported?: number;
  reported_source_en?: string;
  reported_source_ar?: string;
  wider_note_en?: string;
  wider_note_ar?: string;
  source_citation_en?: string;
  source_citation_ar?: string;
  mapped_companions?: MappedCompanionItem[];
  remaining_companions?: RemainingCompanionItem[];
  documented_count?: number;
  mutawatir_threshold?: number;
  summary_en?: string;
  summary_ar?: string;
}

export interface NormalizedNarratorRecord extends NarratorRecord {
  short_en?: string;
  short_ar?: string;
  grade_source_en?: string;
  grade_source_ar?: string;
  verdict_ar?: string;
  notes_en?: string;
  notes_ar?: string;
}

export interface NormalizedRouteRecord extends RouteRecord {
  route_id: string;
  collection_id?: string;
  source_book_en?: string;
  source_book_ar?: string;
  needs_primary_verification?: boolean;
  distinctive_note_en?: string;
  distinctive_note_ar?: string;
}

export interface NormalizedHadithBundle
  extends Omit<HadithBundle, 'collection_group' | 'narrators' | 'routes' | 'companion_census'> {
  hadith_id: string;
  collection_group?: string;
  collection_group_meta?: CollectionGroupMeta;
  short_matn_ar?: string;
  short_matn_en?: string;
  sample_scope?: 'preliminary_partial' | 'exhaustive_bundle';
  sample_badge_en?: string;
  sample_badge_ar?: string;
  sample_note_en?: string;
  sample_note_ar?: string;
  executive_summary_en?: string[];
  executive_summary_ar?: string[];
  narrators: Record<string, NormalizedNarratorRecord>;
  routes: NormalizedRouteRecord[];
  companion_census?: ExtendedCompanionCensus;
  classical_lens?: ClassicalLensData;
  icma_lens?: IcmaLensData;
  synthesis?: SynthesisData;
}

export interface GradeMeta {
  grade: NarratorReliabilityGrade;
  label: string;
  label_en: string;
  label_ar: string;
  shortLabel: string;
  short_en: string;
  short_ar: string;
  color: string;
  bg: string;
  cssColorToken: string;
  cssBgToken: string;
}

export interface NarratorHadithOccurrence {
  slug: string;
  folio_number?: string;
  title_en: string;
  title_ar: string;
  route_ids: string[];
  route_count: number;
}

export interface NarratorCrossIndexEntry {
  id: string;
  name_en: string;
  name_ar: string;
  grade: NarratorReliabilityGrade;
  death_ah?: number | null;
  hadiths: NarratorHadithOccurrence[];
}

const GRADE_DEFINITIONS: Record<
  NarratorReliabilityGrade,
  Omit<GradeMeta, 'grade' | 'label' | 'shortLabel'>
> = {
  prophet: {
    label_en: 'Prophet (النبي ﷺ)',
    label_ar: 'النبي ﷺ',
    short_en: 'Prophet',
    short_ar: 'النبي ﷺ',
    color: '#253752',
    bg: '#F3F5F8',
    cssColorToken: 'var(--grade-prophet)',
    cssBgToken: 'var(--grade-prophet-wash)',
  },
  companion: {
    label_en: 'Companion (الصحابي)',
    label_ar: 'صحابي',
    short_en: 'Companion',
    short_ar: 'صحابي',
    color: '#3B5E4C',
    bg: '#F3F7F4',
    cssColorToken: 'var(--grade-companion)',
    cssBgToken: 'var(--grade-companion-wash)',
  },
  thiqah: {
    label_en: 'Trustworthy (ثقة)',
    label_ar: 'ثقة',
    short_en: 'Trustworthy',
    short_ar: 'ثقة',
    color: '#2D5240',
    bg: '#F4F8F5',
    cssColorToken: 'var(--grade-thiqah)',
    cssBgToken: 'var(--grade-thiqah-wash)',
  },
  saduq: {
    label_en: 'Truthful (صدوق)',
    label_ar: 'صدوق',
    short_en: 'Truthful',
    short_ar: 'صدوق',
    color: '#34566B',
    bg: '#F3F7F9',
    cssColorToken: 'var(--grade-saduq)',
    cssBgToken: 'var(--grade-saduq-wash)',
  },
  maqbul: {
    label_en: 'Acceptable (مقبول)',
    label_ar: 'مقبول',
    short_en: 'Acceptable',
    short_ar: 'مقبول',
    color: '#7A633A',
    bg: '#F9F6EE',
    cssColorToken: 'var(--grade-maqbul)',
    cssBgToken: 'var(--grade-maqbul-wash)',
  },
  weak: {
    label_en: 'Weak (ضعيف)',
    label_ar: 'ضعيف',
    short_en: 'Weak',
    short_ar: 'ضعيف',
    color: '#8F522B',
    bg: '#FAF4EE',
    cssColorToken: 'var(--grade-weak)',
    cssBgToken: 'var(--grade-weak-wash)',
  },
  matruk: {
    label_en: 'Abandoned (متروك)',
    label_ar: 'متروك',
    short_en: 'Abandoned',
    short_ar: 'متروك',
    color: '#7F2F2F',
    bg: '#FAF2F2',
    cssColorToken: 'var(--grade-matruk)',
    cssBgToken: 'var(--grade-matruk-wash)',
  },
  accused_fabricator: {
    label_en: 'Accused / Fabricator (متهم / كذاب)',
    label_ar: 'متهم / كذاب',
    short_en: 'Accused / Fabricator',
    short_ar: 'متهم / كذاب',
    color: '#6B1D1D',
    bg: '#F8EEEE',
    cssColorToken: 'var(--grade-accused-fabricator)',
    cssBgToken: 'var(--grade-accused-fabricator-wash)',
  },
  collector: {
    label_en: 'Compiler (المصنِّف)',
    label_ar: 'المصنِّف',
    short_en: 'Compiler',
    short_ar: 'المصنِّف',
    color: '#3E3A35',
    bg: '#EFECE5',
    cssColorToken: 'var(--grade-collector)',
    cssBgToken: 'var(--grade-collector-wash)',
  },
  unknown: {
    label_en: 'Unidentified (مجهول)',
    label_ar: 'مجهول',
    short_en: 'Unidentified',
    short_ar: 'مجهول',
    color: '#6B655D',
    bg: '#F4F1EC',
    cssColorToken: 'var(--grade-unknown)',
    cssBgToken: 'var(--grade-unknown-wash)',
  },
};

type RawRecord = Record<string, unknown>;

const rawModules = import.meta.glob<RawRecord>(
  '../data/hadiths/*.json',
  { eager: true, import: 'default' },
);

function str(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

export interface SampleScopeLabels {
  chip: string;
  badge: string;
  isComprehensive: boolean;
}

const PARTIAL_BADGE_PLACEHOLDER_RE =
  /preliminary|partial sample|تحليل أولي|عينة جزئية/i;

function stripBrackets(value: string): string {
  return value.replace(/^\[/, '').replace(/\]$/, '').trim();
}

export function getSampleScopeLabels(
  hadith: Pick<
    NormalizedHadithBundle,
    'sample_scope' | 'sample_badge_en' | 'sample_badge_ar'
  >,
  lang: 'en' | 'ar',
): SampleScopeLabels {
  const isAr = lang === 'ar';
  const rawBadge = stripBrackets(
    str(isAr ? hadith.sample_badge_ar : hadith.sample_badge_en),
  );

  if (hadith.sample_scope === 'exhaustive_bundle') {
    const hasCustomBadge =
      Boolean(rawBadge) && !PARTIAL_BADGE_PLACEHOLDER_RE.test(rawBadge);
    return {
      chip: isAr ? 'جمع مستوعب' : 'Comprehensive',
      badge: hasCustomBadge
        ? rawBadge
        : isAr
          ? 'تخريج مستوعب'
          : 'Comprehensive Corpus',
      isComprehensive: true,
    };
  }

  return {
    chip: isAr ? 'عينة جزئية' : 'Partial sample',
    badge:
      rawBadge ||
      (isAr
        ? 'تحليل أولي: عينة جزئية'
        : 'Preliminary ICMA: Partial Sample'),
    isComprehensive: false,
  };
}

function normalizeNarrators(
  raw: unknown,
): Record<string, NormalizedNarratorRecord> {
  const out: Record<string, NormalizedNarratorRecord> = {};
  if (!raw || typeof raw !== 'object') return out;

  if (Array.isArray(raw)) {
    for (const entry of raw) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as RawRecord;
      const id = str(rec.id);
      if (!id) continue;
      out[id] = {
        ...(rec as unknown as NormalizedNarratorRecord),
        id,
      };
    }
    return out;
  }

  for (const [key, entry] of Object.entries(raw as RawRecord)) {
    if (!entry || typeof entry !== 'object') continue;
    const rec = entry as RawRecord;
    const id = str(rec.id, key);
    out[key] = {
      ...(rec as unknown as NormalizedNarratorRecord),
      id,
      jarh_taadil_summary_en:
        str(rec.jarh_taadil_summary_en) || str(rec.notes_en) || undefined,
      jarh_taadil_summary_ar:
        str(rec.jarh_taadil_summary_ar) || str(rec.notes_ar) || undefined,
    };
  }
  return out;
}

function normalizeRoutes(raw: unknown): NormalizedRouteRecord[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is RawRecord => Boolean(item && typeof item === 'object'))
    .map((r, idx) => {
      const id = str(r.id) || str(r.route_id) || `R${idx + 1}`;
      const routeId = str(r.route_id) || id;
      const sourceEn = str(r.source_book_en) || str(r.collection_en);
      const sourceAr = str(r.source_book_ar) || str(r.collection_ar);
      return {
        ...(r as unknown as NormalizedRouteRecord),
        id,
        route_id: routeId,
        label_en: str(r.label_en) || sourceEn || id,
        label_ar: str(r.label_ar) || sourceAr || id,
        collection_en: str(r.collection_en) || sourceEn,
        collection_ar: str(r.collection_ar) || sourceAr,
        citation: str(r.citation) || sourceEn,
        chain: Array.isArray(r.chain) ? r.chain.map(String) : [],
        transmission_terms: Array.isArray(r.transmission_terms)
          ? r.transmission_terms.map(String)
          : [],
        notes_en: str(r.notes_en) || str(r.distinctive_note_en) || undefined,
        notes_ar: str(r.notes_ar) || str(r.distinctive_note_ar) || undefined,
      };
    });
}

function normalizeBundle(raw: RawRecord): NormalizedHadithBundle | null {
  const slug = str(raw.slug) || str(raw.hadith_id);
  if (!slug.trim()) return null;

  const folioRaw = raw.folio_number;
  const folioNumber =
    typeof folioRaw === 'number'
      ? String(folioRaw).padStart(2, '0')
      : str(folioRaw) || undefined;

  const cgRaw = raw.collection_group;
  let collectionGroup: string | undefined;
  let collectionGroupMeta: CollectionGroupMeta | undefined;
  if (typeof cgRaw === 'string') {
    collectionGroup = cgRaw;
  } else if (cgRaw && typeof cgRaw === 'object') {
    const cgObj = cgRaw as RawRecord;
    collectionGroupMeta = {
      id: str(cgObj.id),
      en: str(cgObj.en),
      ar: str(cgObj.ar),
    };
    collectionGroup = collectionGroupMeta.en || collectionGroupMeta.id || undefined;
  }

  const classicalLens = raw.classical_lens as ClassicalLensData | undefined;
  const icmaLens = raw.icma_lens as IcmaLensData | undefined;

  const sampleScope =
    raw.sample_scope === 'exhaustive_bundle'
      ? 'exhaustive_bundle'
      : raw.sample_scope === 'preliminary_partial'
        ? 'preliminary_partial'
        : undefined;

  const enScope = getSampleScopeLabels(
    {
      sample_scope: sampleScope,
      sample_badge_en: str(raw.sample_badge_en) || undefined,
      sample_badge_ar: str(raw.sample_badge_ar) || undefined,
    },
    'en',
  );
  const arScope = getSampleScopeLabels(
    {
      sample_scope: sampleScope,
      sample_badge_en: str(raw.sample_badge_en) || undefined,
      sample_badge_ar: str(raw.sample_badge_ar) || undefined,
    },
    'ar',
  );

  const defaultGrade: HadithGrade =
    (raw.grade as HadithGrade | undefined) ?? {
      level: 'preliminary',
      label_en:
        sampleScope === 'exhaustive_bundle'
          ? enScope.badge
          : str(raw.sample_badge_en) || 'Preliminary Study',
      label_ar:
        sampleScope === 'exhaustive_bundle'
          ? arScope.badge
          : str(raw.sample_badge_ar) || 'دراسة أولية',
      summary_en: classicalLens?.ruling_summary_en ?? '',
      summary_ar: classicalLens?.ruling_summary_ar ?? '',
      sample_tag:
        sampleScope === 'exhaustive_bundle'
          ? enScope.badge
          : str(raw.sample_badge_en) || undefined,
    };

  return {
    ...(raw as unknown as NormalizedHadithBundle),
    slug,
    hadith_id: str(raw.hadith_id) || slug,
    folio_number: folioNumber,
    collection_group: collectionGroup,
    collection_group_meta: collectionGroupMeta,
    matn_ar: str(raw.matn_ar) || str(raw.short_matn_ar),
    matn_en: str(raw.matn_en) || str(raw.short_matn_en),
    primary_source_en:
      str(raw.primary_source_en) ||
      (raw.companion_census as RawRecord | undefined)?.source_citation_en?.toString() ||
      '',
    primary_source_ar:
      str(raw.primary_source_ar) ||
      (raw.companion_census as RawRecord | undefined)?.source_citation_ar?.toString() ||
      '',
    grade: defaultGrade,
    sample_scope: sampleScope,
    sample_badge_en:
      sampleScope === 'exhaustive_bundle'
        ? enScope.badge
        : str(raw.sample_badge_en) || undefined,
    sample_badge_ar:
      sampleScope === 'exhaustive_bundle'
        ? arScope.badge
        : str(raw.sample_badge_ar) || undefined,
    sample_disclosure_en:
      str(raw.sample_disclosure_en) || str(raw.sample_note_en),
    sample_disclosure_ar:
      str(raw.sample_disclosure_ar) || str(raw.sample_note_ar),
    narrators: normalizeNarrators(raw.narrators),
    routes: normalizeRoutes(raw.routes),
    classical_lens: classicalLens,
    icma_lens: icmaLens,
  };
}

function loadAllBundles(): NormalizedHadithBundle[] {
  const bundles: NormalizedHadithBundle[] = [];
  for (const mod of Object.values(rawModules)) {
    if (!mod || typeof mod !== 'object') continue;
    const normalized = normalizeBundle(mod);
    if (normalized) bundles.push(normalized);
  }

  bundles.sort((a, b) => {
    const folioA = a.folio_number ?? '';
    const folioB = b.folio_number ?? '';
    if (folioA && folioB && folioA !== folioB) {
      return folioA.localeCompare(folioB, 'en', { numeric: true });
    }
    if (folioA && !folioB) return -1;
    if (!folioA && folioB) return 1;
    return a.slug.localeCompare(b.slug, 'en');
  });

  return bundles;
}

const CACHED_HADITHS: NormalizedHadithBundle[] = loadAllBundles();

export function getAllHadiths(): NormalizedHadithBundle[] {
  return CACHED_HADITHS;
}

export function getHadithBySlug(slug: string): NormalizedHadithBundle | undefined {
  return CACHED_HADITHS.find((bundle) => bundle.slug === slug);
}

export function getNarratorCrossIndex(): Record<string, NarratorCrossIndexEntry> {
  const index: Record<string, NarratorCrossIndexEntry> = {};

  for (const bundle of CACHED_HADITHS) {
    const routesByNarrator = new Map<string, string[]>();

    for (const route of bundle.routes) {
      const seenInRoute = new Set<string>();
      for (const nid of route.chain) {
        if (seenInRoute.has(nid)) continue;
        seenInRoute.add(nid);
        const list = routesByNarrator.get(nid) ?? [];
        list.push(route.id);
        routesByNarrator.set(nid, list);
      }
    }

    const narratorKeys = new Set<string>([
      ...Object.keys(bundle.narrators),
      ...routesByNarrator.keys(),
    ]);

    for (const key of narratorKeys) {
      const record = bundle.narrators[key];
      const canonicalId = record?.id || key;
      const routeIds = routesByNarrator.get(key) ?? [];

      if (!index[canonicalId]) {
        index[canonicalId] = {
          id: canonicalId,
          name_en: record?.name_en ?? canonicalId,
          name_ar: record?.name_ar ?? canonicalId,
          grade: record?.grade ?? 'unknown',
          death_ah: record?.death_ah ?? null,
          hadiths: [],
        };
      } else if (record) {
        if (index[canonicalId].grade === 'unknown' && record.grade !== 'unknown') {
          index[canonicalId].grade = record.grade;
        }
        if (index[canonicalId].death_ah == null && record.death_ah != null) {
          index[canonicalId].death_ah = record.death_ah;
        }
      }

      const existingOccurrence = index[canonicalId].hadiths.find(
        (h) => h.slug === bundle.slug,
      );
      if (existingOccurrence) {
        const merged = new Set([...existingOccurrence.route_ids, ...routeIds]);
        existingOccurrence.route_ids = Array.from(merged);
        existingOccurrence.route_count = existingOccurrence.route_ids.length;
      } else {
        index[canonicalId].hadiths.push({
          slug: bundle.slug,
          folio_number: bundle.folio_number,
          title_en: bundle.title_en,
          title_ar: bundle.title_ar,
          route_ids: routeIds,
          route_count: routeIds.length,
        });
      }
    }
  }

  return index;
}

export function getGradeMeta(
  grade: NarratorReliabilityGrade | string,
  lang: 'en' | 'ar',
): GradeMeta {
  const normalized: NarratorReliabilityGrade =
    grade in GRADE_DEFINITIONS
      ? (grade as NarratorReliabilityGrade)
      : 'unknown';
  const def = GRADE_DEFINITIONS[normalized];
  const isAr = lang === 'ar';
  return {
    grade: normalized,
    label: isAr ? def.label_ar : def.label_en,
    shortLabel: isAr ? def.short_ar : def.short_en,
    ...def,
  };
}

export interface HadithRulingMeta {
  level: HadithRulingLevel;
  shortLabel: string;
  short_en: string;
  short_ar: string;
  dataGrade: string;
}

const HADITH_RULING_META: Record<
  HadithRulingLevel,
  Omit<HadithRulingMeta, 'level' | 'shortLabel'>
> = {
  mutawatir: {
    short_en: 'Mutawatir (صحيح متواتر)',
    short_ar: 'صحيح متواتر',
    dataGrade: 'mutawatir',
  },
  sahih: {
    short_en: 'Sahih (صحيح)',
    short_ar: 'صحيح',
    dataGrade: 'sahih',
  },
  hasan: {
    short_en: 'Hasan (حسن)',
    short_ar: 'حسن',
    dataGrade: 'hasan',
  },
  daif: {
    short_en: 'Weak (ضعيف)',
    short_ar: 'ضعيف',
    dataGrade: 'weak',
  },
  maudu: {
    short_en: 'Fabricated (موضوع)',
    short_ar: 'موضوع',
    dataGrade: 'accused_fabricator',
  },
  disputed: {
    short_en: 'Disputed (مختلف فيه)',
    short_ar: 'مختلف فيه',
    dataGrade: 'maqbul',
  },
  preliminary: {
    short_en: 'Preliminary',
    short_ar: 'أولي',
    dataGrade: 'unknown',
  },
};

export function getHadithRulingMeta(
  level: HadithRulingLevel | string | undefined,
  lang: 'en' | 'ar',
): HadithRulingMeta {
  const normalized: HadithRulingLevel =
    level && level in HADITH_RULING_META
      ? (level as HadithRulingLevel)
      : 'preliminary';
  const def = HADITH_RULING_META[normalized];
  return {
    level: normalized,
    shortLabel: lang === 'ar' ? def.short_ar : def.short_en,
    ...def,
  };
}

export interface IcmaOutcomeMeta {
  outcome: IcmaOutcome;
  dataOutcome: IcmaOutcome;
  label: string;
  shortLabel: string;
  tooltip: string;
  mark: string;
}

export interface IcmaCorrelationMeta {
  status: IcmaCorrelationStatus;
  dataStatus: IcmaCorrelationStatus;
  label: string;
  shortLabel: string;
  tooltip: string;
  mark: string;
}

const ICMA_OUTCOME_META: Record<
  IcmaOutcome,
  {
    label_en: string;
    label_ar: string;
    short_en: string;
    short_ar: string;
    tooltip_en: string;
    tooltip_ar: string;
    mark: string;
  }
> = {
  dated_to_cl: {
    label_en: 'Dated to Common Link',
    label_ar: 'مؤرخ بالمدار',
    short_en: 'Common Link',
    short_ar: 'مدار واحد',
    tooltip_en:
      'Independent diverging branches converge on a single historical Common Link with a defensible dating floor.',
    tooltip_ar:
      'تتلاقى الفروع المستقلة المتشعبة عند مدار تاريخي واحد يمكن ضبط أقدم تاريخ موثّق لروايته.',
    mark: '◈',
  },
  multi_companion_dispersion: {
    label_en: 'Multi-Companion Dispersion',
    label_ar: 'انتشار عبر صحابة متعددين',
    short_en: 'Multi-Companion',
    short_ar: 'تعدد الصحابة',
    tooltip_en:
      'Multiple distinct Companion strands circulate independently without converging on a single later Common Link.',
    tooltip_ar:
      'تنتشر عدة أسانيد صحابية مستقلة دون أن تجتمع عند مدار واحد متأخر في طبقة واحدة.',
    mark: '❖',
  },
  dual_or_multi_hub: {
    label_en: 'Dual or Multi-Hub',
    label_ar: 'محور مزدوج أو متعدد',
    short_en: 'Multi-Hub',
    short_ar: 'محاور متعددة',
    tooltip_en:
      'Circulation clusters around two or more major intermediate hubs rather than one exclusive Common Link.',
    tooltip_ar:
      'يتمركز انتشار الروايات حول مدارين أو عدة محاور وسيطة بدلا من مدار واحد منفرد.',
    mark: '◎',
  },
  seeming_cl_or_partial: {
    label_en: 'Seeming Common Link',
    label_ar: 'مدار ظاهري أو فرعي',
    short_en: 'Seeming CL',
    short_ar: 'مدار ظاهري',
    tooltip_en:
      'An apparent convergence node appears in the mapped sample, yet deeper dives or partial coverage prevent firm whole-Hadith attribution.',
    tooltip_ar:
      'يظهر ملتقى ظاهري في العينة المرسومة، غير أن الطرق الغائصة أو محدودية العينة تمنع الجزم بنسبته لكل طرق الحديث.',
    mark: '◇',
  },
  inconclusive: {
    label_en: 'Inconclusive',
    label_ar: 'غير حاسم',
    short_en: 'Inconclusive',
    short_ar: 'غير حاسم',
    tooltip_en:
      'Current mapped routes and textual correlations do not permit a firm historical dating floor.',
    tooltip_ar:
      'لا تسمح الطرق المرسومة حاليا ومؤشرات التوافق النصي بتحديد أقدم تاريخ موثّق قاطع.',
    mark: '○',
  },
};

const ICMA_CORRELATION_META: Record<
  IcmaCorrelationStatus,
  {
    label_en: string;
    label_ar: string;
    short_en: string;
    short_ar: string;
    tooltip_en: string;
    tooltip_ar: string;
    mark: string;
  }
> = {
  strong: {
    label_en: 'Strong Correlation',
    label_ar: 'توافق قوي',
    short_en: 'Strong',
    short_ar: 'قوي',
    tooltip_en:
      'Intra-branch wording similarity clearly exceeds cross-branch similarity, aligning text variation with chain structure.',
    tooltip_ar:
      'يتفوق تشابه الألفاظ داخل الفرع الواحد بوضوح على التشابه بين الفروع، مما يربط تغيرات المتن ببنية الإسناد.',
    mark: '▲',
  },
  moderate: {
    label_en: 'Moderate Correlation',
    label_ar: 'توافق متوسط',
    short_en: 'Moderate',
    short_ar: 'متوسط',
    tooltip_en:
      'Wording similarity tracks chain branching partially, with notable overlap or shared formulaic phrasing across branches.',
    tooltip_ar:
      'يواكب تشابه الألفاظ تفرع الأسانيد جزئيا مع وجود تداخل أو صياغات مشتركة بين الفروع.',
    mark: '◆',
  },
  weak_or_inverted: {
    label_en: 'Weak or Inverted',
    label_ar: 'توافق ضعيف أو معكوس',
    short_en: 'Weak / Inverted',
    short_ar: 'ضعيف أو معكوس',
    tooltip_en:
      'Cross-branch similarity rivals or exceeds intra-branch similarity, indicating paraphrase, contamination, or a sample-size artifact.',
    tooltip_ar:
      'يقارب التشابه بين الفروع التشابه داخل الفرع الواحد أو يفوقه، مما يدل على رواية بالمعنى أو تداخل أو أثر صغر العينة.',
    mark: '▽',
  },
  insufficient_data: {
    label_en: 'Insufficient Data',
    label_ar: 'بيانات غير كافية',
    short_en: 'Insufficient',
    short_ar: 'غير كافية',
    tooltip_en:
      'Too few independent comparable matn texts exist in the mapped sample to test chain-to-text correlation reliably.',
    tooltip_ar:
      'لا يتوفر في العينة المرسومة عدد كاف من المتون المستقلة القابلة للمقارنة لقياس توافق الإسناد والمتن بموثوقية.',
    mark: '○',
  },
};

export function getIcmaOutcomeMeta(
  outcome: IcmaOutcome | string | undefined,
  lang: 'en' | 'ar',
): IcmaOutcomeMeta {
  const normalized: IcmaOutcome =
    outcome && outcome in ICMA_OUTCOME_META
      ? (outcome as IcmaOutcome)
      : 'inconclusive';
  const def = ICMA_OUTCOME_META[normalized];
  const isAr = lang === 'ar';
  return {
    outcome: normalized,
    dataOutcome: normalized,
    label: isAr ? def.label_ar : def.label_en,
    shortLabel: isAr ? def.short_ar : def.short_en,
    tooltip: isAr ? def.tooltip_ar : def.tooltip_en,
    mark: def.mark,
  };
}

export function getIcmaCorrelationMeta(
  status: IcmaCorrelationStatus | string | undefined,
  lang: 'en' | 'ar',
): IcmaCorrelationMeta {
  const normalized: IcmaCorrelationStatus =
    status && status in ICMA_CORRELATION_META
      ? (status as IcmaCorrelationStatus)
      : 'insufficient_data';
  const def = ICMA_CORRELATION_META[normalized];
  const isAr = lang === 'ar';
  return {
    status: normalized,
    dataStatus: normalized,
    label: isAr ? def.label_ar : def.label_en,
    shortLabel: isAr ? def.short_ar : def.short_en,
    tooltip: isAr ? def.tooltip_ar : def.tooltip_en,
    mark: def.mark,
  };
}

export function formatNumeral(value: number | string, _lang?: 'en' | 'ar'): string {
  return String(value);
}
