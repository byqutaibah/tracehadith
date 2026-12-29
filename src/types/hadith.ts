export type NarratorReliabilityGrade =
  | 'prophet'
  | 'companion'
  | 'thiqah'
  | 'saduq'
  | 'maqbul'
  | 'weak'
  | 'matruk'
  | 'accused_fabricator'
  | 'collector'
  | 'unknown';

export type HadithRulingLevel =
  | 'mutawatir'
  | 'sahih'
  | 'hasan'
  | 'daif'
  | 'maudu'
  | 'disputed'
  | 'preliminary';

export type VerificationStatus =
  | 'verified'
  | 'preliminary'
  | 'needs_primary_verification';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface ScholarlyVerdict {
  critic_en: string;
  critic_ar: string;
  ruling_en: string;
  ruling_ar: string;
  source?: string;
}

export interface NarratorRecord {
  id: string;
  name_ar: string;
  name_en: string;
  full_lineage_ar?: string;
  full_lineage_en?: string;
  kunya?: string;
  laqab?: string;
  grade: NarratorReliabilityGrade;
  grade_label_en?: string;
  grade_label_ar?: string;
  tabaqah?: number | string;
  tabaqah_en?: string;
  tabaqah_ar?: string;
  birth_ah?: number | null;
  death_ah?: number | null;
  death_note_en?: string;
  death_note_ar?: string;
  region_en?: string;
  region_ar?: string;
  tadlis_flag?: boolean;
  tadlis_note_en?: string;
  tadlis_note_ar?: string;
  grade_source_en?: string;
  grade_source_ar?: string;
  verdict_ar?: string;
  notes_en?: string;
  notes_ar?: string;
  jarh_taadil_summary_en?: string;
  jarh_taadil_summary_ar?: string;
  verdicts?: ScholarlyVerdict[];
  teachers?: string[];
  students?: string[];
  sources?: string[];
  verification_status?: VerificationStatus;
}

export interface HadithGrade {
  level: HadithRulingLevel;
  label_en: string;
  label_ar: string;
  summary_en: string;
  summary_ar: string;
  scholars_en?: string[];
  scholars_ar?: string[];
  sample_tag?: string;
}

/**
 * Classical Hadith science ruling for an individual transmission route.
 * Kept strictly independent from `IcmaRouteRole`.
 */
export type ClassicalRouteStatus =
  | 'standalone_valid'
  | 'corroborative_only'
  | 'rejected'
  | 'needs_verification';

/**
 * Secular ICMA structural role for an individual transmission route.
 * Kept strictly independent from `ClassicalRouteStatus`.
 */
export type IcmaRouteRole =
  | 'independent_branch'
  | 'single_strand'
  | 'dive'
  | 'text_stub'
  | 'excluded_anachronism';

/**
 * Derived standing used by tree filters and backward-compatible views.
 * `counted` routes feed standard figures; `corroborative_only`,
 * `needs_verification`, and `rejected` routes are explicitly disclosed
 * and excluded from standalone proof.
 */
export type RouteStatus =
  | 'counted'
  | 'corroborative_only'
  | 'needs_verification'
  | 'rejected';

export interface RouteRecord {
  id: string;
  label_en: string;
  label_ar: string;
  collection_en: string;
  collection_ar: string;
  citation: string;
  grade?: HadithGrade;
  classical_route_status?: ClassicalRouteStatus;
  icma_route_role?: IcmaRouteRole;
  /** Legacy or derived standing; prefer `classical_route_status` and `icma_route_role`. */
  status?: RouteStatus;
  /** Ordered narrator IDs along the transmission path. */
  chain: string[];
  /** Must contain exactly chain.length - 1 audition or transmission terms. */
  transmission_terms: string[];
  matn_ar?: string;
  matn_en?: string;
  common_link_id?: string | null;
  notes_en?: string;
  notes_ar?: string;
  is_primary?: boolean;
}

export interface CompanionCensusEntry {
  narrator_id: string;
  name_en: string;
  name_ar: string;
  route_count: number;
  collections: string[];
  status: 'verified' | 'documented' | 'pending';
  notes_en?: string;
  notes_ar?: string;
}

export interface CompanionCensus {
  total_reported?: number;
  documented_count: number;
  mutawatir_threshold?: number;
  summary_en: string;
  summary_ar: string;
  companions: CompanionCensusEntry[];
}

export interface StudyLensSection {
  id: string;
  heading_en: string;
  heading_ar: string;
  body_en: string[];
  body_ar: string[];
}

export interface HadithBundle {
  slug: string;
  folio_number?: string;
  collection_group?: string;
  title_en: string;
  title_ar: string;
  subtitle_en: string;
  subtitle_ar: string;
  matn_ar: string;
  matn_en: string;
  primary_source_en: string;
  primary_source_ar: string;
  grade: HadithGrade;
  sample_disclosure_en: string;
  sample_disclosure_ar: string;
  narrators: Record<string, NarratorRecord>;
  routes: RouteRecord[];
  companion_census?: CompanionCensus;
  study_lenses?: StudyLensSection[];
  tazkiyah_sister_slug?: string;
  tags?: string[];
  /** ISO YYYY-MM-DD initial publication date. */
  published_at?: string;
  /** ISO YYYY-MM-DD last verified or updated date. */
  updated_at?: string;
}
