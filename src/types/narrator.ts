import type {
  IcmaRouteRole,
  NarratorReliabilityGrade,
  VerificationStatus,
} from './hadith';

export type NarratorGroup =
  | 'prophet'
  | 'companion'
  | 'narrator'
  | 'compiler';

export type NarratorDeathPrecision =
  | 'exact'
  | 'approx'
  | 'disputed'
  | 'after'
  | 'unrecorded';

export type NarratorVerdictStance =
  | 'tadil'
  | 'jarh'
  | 'conditional'
  | 'synthesis'
  | 'consensus';

export interface ScholarVerdictAttribution {
  id: string;
  imam_en: string;
  imam_ar: string;
  imam_death_ah: number | null;
  stance: NarratorVerdictStance;
  quote_ar: string;
  is_verbatim_quote: boolean;
  summary_en: string;
  summary_ar: string;
  source_en: string;
  source_ar: string;
  turath_url: string | null;
  verification_status: VerificationStatus;
}

export interface NarratorDisagreement {
  has_disagreement: boolean;
  tadil_verdict_ids: string[];
  jarh_verdict_ids: string[];
  reconciliation_en: string;
  reconciliation_ar: string;
}

export interface NarratorDeathInfo {
  year_ah: number | null;
  precision: NarratorDeathPrecision;
  alternatives_ah: number[];
  note_en: string;
  note_ar: string;
  verification_status: VerificationStatus;
}

export interface NarratorFlags {
  tadlis: boolean;
  tadlis_note_en: string | null;
  tadlis_note_ar: string | null;
  ikhtilat: boolean;
  ikhtilat_note_en: string | null;
  ikhtilat_note_ar: string | null;
  sight_loss: boolean;
  sight_loss_note_en: string | null;
  sight_loss_note_ar: string | null;
  doctrinal_note_en: string | null;
  doctrinal_note_ar: string | null;
  sunni_companion_consensus: boolean;
}

export interface NarratorRelationship {
  id: string;
  slug: string;
  name_en: string;
  name_ar: string;
  source: 'chain' | 'biography' | 'both';
  published: boolean;
  route_ids: string[];
}

export interface NarratorAppearance {
  slug: string;
  href_en: string;
  href_ar: string;
  folio_number: string;
  title_en: string;
  title_ar: string;
  route_ids: string[];
  /** Subset of route_ids ruled corroborative only by classical critics. */
  corroborative_route_ids: string[];
  /** Subset of route_ids awaiting primary verification. */
  needs_verification_route_ids: string[];
  /** Subset of route_ids ruled rejected by classical critics. */
  rejected_route_ids: string[];
  /** Counts of routes through this narrator grouped by ICMA structural role. */
  icma_role_counts?: Partial<Record<IcmaRouteRole, number>>;
  collections_en: string[];
  collections_ar: string[];
  roles: string[];
}

export interface NarratorReferences {
  taqrib_number: string | null;
  taqrib_page: number | null;
  tahdhib_kamal_ref: string | null;
  mizan_ref: string | null;
  kashif_ref: string | null;
  isabah_ref: string | null;
  other_refs: string[];
  turath_urls: string[];
}

export interface NarratorVerification {
  status: 'verified' | 'partial' | 'needs_primary_verification';
  last_verified_at: string;
  sources_checked: string[];
  missing_fields: string[];
  notes_en: string;
  notes_ar: string;
}

export interface CanonicalNarratorProfile {
  id: string;
  slug: string;
  rijal_db_id?: number | null;
  former_slugs: string[];
  legacy_ids: string[];
  group: NarratorGroup;
  name_en: string;
  name_ar: string;
  short_en: string;
  short_ar: string;
  full_lineage_en: string | null;
  full_lineage_ar: string | null;
  kunya: string | null;
  laqab: string | null;
  aliases_en: string[];
  aliases_ar: string[];
  /** Local tree hop depth inside a Hadith bundle (0 to 8), NOT Ibn Hajar's Taqrib layer. */
  chain_depth: number | null;
  /** Ibn Hajar's Taqrib al-Tahdhib chronological generation layer (1 to 12), if explicitly attested. */
  ibn_hajar_tabaqah: number | null;
  /** Ibn Hajar's Taqrib al-Tahdhib evaluation rank (1 to 12), if explicitly attested. */
  taqrib_rank: number | null;
  death: NarratorDeathInfo;
  regions: string[];
  regions_ar: string[];
  region_en: string;
  region_ar: string;
  grade: NarratorReliabilityGrade;
  verdict_ar: string;
  notes_en: string;
  notes_ar: string;
  flags: NarratorFlags;
  references: NarratorReferences;
  verdicts: ScholarVerdictAttribution[];
  disagreement: NarratorDisagreement;
  teachers: NarratorRelationship[];
  students: NarratorRelationship[];
  verification: NarratorVerification;
}

export interface NarratorsRegistryFile {
  schema_version: string;
  updated_at: string;
  narrators: CanonicalNarratorProfile[];
}
