import type {
  ClassicalRouteStatus,
  IcmaRouteRole,
  RouteStatus,
} from '../types/hadith';

/**
 * Dual-lens route taxonomy helpers separating classical Hadith validity
 * (الحكم الإسنادي) from secular ICMA structural role (موقع الطريق في الشجرة).
 *
 * Legacy unmigrated JSON routes lacking `classical_route_status` are resolved
 * safely without conflating the two lenses:
 * - missing or `counted` resolves to `standalone_valid`
 * - `rejected` resolves to `rejected`
 * - any other legacy non-counted marker resolves to `needs_verification`
 */
export interface RouteStatusSource {
  classical_route_status?: ClassicalRouteStatus | string | null;
  icma_route_role?: IcmaRouteRole | string | null;
  status?: RouteStatus | string | null;
}

export interface RouteStatusMeta {
  status: RouteStatus;
  /** Short tag for chips, for example "Rejected". */
  tag: string;
  /** Full label for banners and cards. */
  label: string;
  /** Non-colour cue drawn beside the tag. */
  mark: string;
}

export interface ClassicalStatusMeta {
  status: ClassicalRouteStatus;
  label: string;
  tooltip: string;
  mark: string;
}

export interface IcmaRoleMeta {
  role: IcmaRouteRole;
  label: string;
  tooltip: string;
  mark: string;
}

export const CLASSICAL_ROUTE_STATUS_ORDER: readonly ClassicalRouteStatus[] = [
  'standalone_valid',
  'corroborative_only',
  'needs_verification',
  'rejected',
] as const;

export const ICMA_ROUTE_ROLE_ORDER: readonly IcmaRouteRole[] = [
  'independent_branch',
  'single_strand',
  'dive',
  'text_stub',
  'excluded_anachronism',
] as const;

export function getLensLabels(lang: 'en' | 'ar'): {
  classical: string;
  icma: string;
  nonConflationNote: string;
} {
  if (lang === 'ar') {
    return {
      classical: 'الحكم الإسنادي',
      icma: 'موقع الطريق في الشجرة',
      nonConflationNote:
        'يُعرض الحكم الإسنادي الكلاسيكي منفصلا عن موقع الطريق في الشجرة وفق منهج تحليل الإسناد والمتن (ICMA)، إذ يقيس كل منهما معيارا مستقلا ولا يُترجم أحدهما تلقائيا إلى الآخر.',
    };
  }
  return {
    classical: 'Classical Validity',
    icma: 'ICMA Role',
    nonConflationNote:
      'Classical Hadith validity (الحكم الإسنادي) and ICMA structural role (موقع الطريق في الشجرة) are evaluated independently and are never mapped onto one another automatically.',
  };
}

export function getClassicalRouteStatus(
  route: RouteStatusSource | null | undefined,
): ClassicalRouteStatus {
  const explicit = route?.classical_route_status;
  if (
    explicit === 'standalone_valid' ||
    explicit === 'corroborative_only' ||
    explicit === 'rejected' ||
    explicit === 'needs_verification'
  ) {
    return explicit;
  }
  const legacy = route?.status;
  if (legacy === 'rejected') return 'rejected';
  if (legacy === 'corroborative_only') return 'corroborative_only';
  if (legacy === 'needs_verification') return 'needs_verification';
  if (typeof legacy === 'string' && legacy.length > 0 && legacy !== 'counted') {
    return 'needs_verification';
  }
  return 'standalone_valid';
}

export function getIcmaRouteRole(
  route: RouteStatusSource | null | undefined,
): IcmaRouteRole {
  const explicit = route?.icma_route_role;
  if (
    explicit === 'independent_branch' ||
    explicit === 'single_strand' ||
    explicit === 'dive' ||
    explicit === 'text_stub' ||
    explicit === 'excluded_anachronism'
  ) {
    return explicit;
  }
  const legacy = route?.status;
  if (legacy === 'rejected') return 'excluded_anachronism';
  if (typeof legacy === 'string' && legacy.length > 0 && legacy !== 'counted') {
    return 'single_strand';
  }
  return 'independent_branch';
}

export function getRouteStatus(
  route: RouteStatusSource | null | undefined,
): RouteStatus {
  const classical = getClassicalRouteStatus(route);
  if (classical === 'standalone_valid') return 'counted';
  return classical;
}

export function isCountedRoute(
  route: RouteStatusSource | null | undefined,
): boolean {
  return getClassicalRouteStatus(route) === 'standalone_valid';
}

export function getClassicalStatusMeta(
  status: ClassicalRouteStatus,
  lang: 'en' | 'ar',
): ClassicalStatusMeta {
  const isAr = lang === 'ar';
  switch (status) {
    case 'standalone_valid':
      return {
        status,
        label: isAr ? 'صالح للاحتجاج' : 'Standalone Valid',
        tooltip: isAr
          ? 'إسناد صحيح أو حسن صالح للاحتجاج به استقلالا.'
          : 'Authentic or good chain usable on its own as standalone proof.',
        mark: '✓',
      };
    case 'corroborative_only':
      return {
        status,
        label: isAr ? 'صالح للاعتبار' : 'Corroborative Only',
        tooltip: isAr
          ? 'إسناد فيه ضعف يسير لا يُحتج به وحده، ويصلح للاعتبار والمتابعة فقط.'
          : 'Lightly weak chain usable only for corroboration, never standalone proof.',
        mark: '≈',
      };
    case 'rejected':
      return {
        status,
        label: isAr ? 'ساقط' : 'Rejected',
        tooltip: isAr
          ? 'إسناد شديد الضعف أو متروك أو موضوع أو فيه علة قادحة، لا يصلح للاحتجاج ولا للاعتبار.'
          : 'Severely weak, abandoned, fabricated, or fatally defective chain excluded from proof and corroboration.',
        mark: '✕',
      };
    case 'needs_verification':
      return {
        status,
        label: isAr ? 'قيد التحقيق' : 'Needs Verification',
        tooltip: isAr
          ? 'حالة بحثية غير مكتملة بسبب نقص المصدر الأولي، وليست حكما نقديا نهائيا.'
          : 'Incomplete research status awaiting primary verification, not a scholarly grade.',
        mark: '?',
      };
  }
}

export function getIcmaRoleMeta(
  role: IcmaRouteRole,
  lang: 'en' | 'ar',
): IcmaRoleMeta {
  const isAr = lang === 'ar';
  switch (role) {
    case 'independent_branch':
      return {
        role,
        label: isAr ? 'طريق مستقل' : 'Independent Branch',
        tooltip: isAr
          ? 'فرع مستقل موثق يدخل في تحليل المدار ومقارنة الألفاظ.'
          : 'Verified independent branch counted in Common Link and wording analysis.',
        mark: '●',
      };
    case 'single_strand':
      return {
        role,
        label: isAr ? 'طريق فرد' : 'Single Strand',
        tooltip: isAr
          ? 'طريق فردي غير متابع يُعرض بشفافية ولا يُعد دليلا على تفرع متعدد.'
          : 'Lone uncorroborated strand displayed transparently, not multi-branch proof.',
        mark: '○',
      };
    case 'dive':
      return {
        role,
        label: isAr ? 'غوص إسنادي' : 'Dive',
        tooltip: isAr
          ? 'طريق يتجاوز المدار مباشرة إلى راوٍ أقدم أو صحابي دون المرور بتلاميذ المدار.'
          : 'Route bypassing a Common Link directly to an earlier transmitter or Companion.',
        mark: '↴',
      };
    case 'text_stub':
      return {
        role,
        label: isAr ? 'إحالة متنية' : 'Text Stub',
        tooltip: isAr
          ? 'متن مختصر (مثل نحوه أو بمعناه أو مثله) يبقى في الشجرة ويُستثنى من حساب تشابه الألفاظ.'
          : 'Shorthand wording reference kept in the chain tree and skipped in wording math.',
        mark: '≡',
      };
    case 'excluded_anachronism':
      return {
        role,
        label: isAr ? 'خلل زمني' : 'Excluded Anachronism',
        tooltip: isAr
          ? 'سلسلة مستحيلة زمنيا أو متأخرة الوضع، مستثناة من تقدير تاريخ التداول.'
          : 'Chronologically impossible link or proven late invention excluded from dating.',
        mark: '⊗',
      };
  }
}

export function getRouteStatusMeta(
  status: RouteStatus,
  lang: 'en' | 'ar',
): RouteStatusMeta {
  const isAr = lang === 'ar';
  if (status === 'rejected') {
    const meta = getClassicalStatusMeta('rejected', lang);
    return {
      status,
      tag: meta.label,
      label: isAr
        ? 'طريق ساقط غير معتبر في الاحتجاج'
        : 'Rejected route, not counted as proof',
      mark: meta.mark,
    };
  }
  if (status === 'corroborative_only') {
    const meta = getClassicalStatusMeta('corroborative_only', lang);
    return {
      status,
      tag: meta.label,
      label: isAr
        ? 'طريق صالح للاعتبار فقط، غير معتبر في الاحتجاج المستقل'
        : 'Corroborative only route, not standalone proof',
      mark: meta.mark,
    };
  }
  if (status === 'needs_verification') {
    const meta = getClassicalStatusMeta('needs_verification', lang);
    return {
      status,
      tag: meta.label,
      label: isAr
        ? 'طريق قيد التحقيق، غير معتبر بعد'
        : 'Route awaiting verification, not yet counted',
      mark: meta.mark,
    };
  }
  return { status, tag: '', label: '', mark: '' };
}

export interface RouteStatusCounts {
  total: number;
  counted: number;
  standalone_valid: number;
  corroborative_only: number;
  needs_verification: number;
  rejected: number;
  uncounted: number;
  icma: Record<IcmaRouteRole, number>;
}

export function countRouteStatuses(
  routes: readonly RouteStatusSource[] | null | undefined,
): RouteStatusCounts {
  let standalone_valid = 0;
  let corroborative_only = 0;
  let needs_verification = 0;
  let rejected = 0;
  const icma: Record<IcmaRouteRole, number> = {
    independent_branch: 0,
    single_strand: 0,
    dive: 0,
    text_stub: 0,
    excluded_anachronism: 0,
  };

  for (const route of routes ?? []) {
    const classical = getClassicalRouteStatus(route);
    if (classical === 'standalone_valid') standalone_valid += 1;
    else if (classical === 'corroborative_only') corroborative_only += 1;
    else if (classical === 'needs_verification') needs_verification += 1;
    else rejected += 1;

    const role = getIcmaRouteRole(route);
    icma[role] += 1;
  }

  const total = routes?.length ?? 0;
  const uncounted = corroborative_only + needs_verification + rejected;
  return {
    total,
    counted: standalone_valid,
    standalone_valid,
    corroborative_only,
    needs_verification,
    rejected,
    uncounted,
    icma,
  };
}

/** Human-readable summary of non-standalone routes matching what is present. */
export function describeUncounted(
  counts: RouteStatusCounts,
  lang: 'en' | 'ar',
): string {
  const isAr = lang === 'ar';
  const parts: string[] = [];
  if (counts.rejected > 0) parts.push(isAr ? 'ساقطة' : 'rejected');
  if (counts.corroborative_only > 0) {
    parts.push(isAr ? 'صالحة للاعتبار' : 'corroborative only');
  }
  if (counts.needs_verification > 0) {
    parts.push(isAr ? 'قيد التحقيق' : 'needs verification');
  }
  if (parts.length === 0) return isAr ? 'ساقطة' : 'rejected';
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) {
    return isAr ? `${parts[0]} أو ${parts[1]}` : `${parts[0]} or ${parts[1]}`;
  }
  return isAr
    ? `${parts[0]} أو ${parts[1]} أو ${parts[2]}`
    : `${parts[0]}, ${parts[1]}, or ${parts[2]}`;
}

/** Grammatically inflected Arabic route count (e.g. 3 طرق, 20 طريقا). */
export function formatArabicRoutes(
  count: number,
  grammaticalCase: 'nom' | 'acc' | 'gen' = 'nom',
): string {
  if (count === 1) {
    if (grammaticalCase === 'acc') return 'طريقا واحدا';
    return 'طريق واحد';
  }
  if (count === 2) {
    return grammaticalCase === 'nom' ? 'طريقان' : 'طريقين';
  }
  if (count === 0 || (count >= 3 && count <= 10)) {
    return `${count} طرق`;
  }
  return `${count} طريقا`;
}

/** Grammatically inflected Arabic standalone-valid route count. */
export function formatArabicCountedRoutes(count: number): string {
  if (count === 1) return 'طريق صالح للاحتجاج';
  if (count === 2) return 'طريقان صالحان للاحتجاج';
  if (count >= 3 && count <= 10) return `${count} طرق صالحة للاحتجاج`;
  return `${count} طريقا صالحا للاحتجاج`;
}

/** Grammatically inflected Arabic phrase matching the mix of non-standalone routes. */
export function formatArabicUncountedRoutes(
  counts: RouteStatusCounts,
  grammaticalCase: 'nom' | 'acc' = 'nom',
): string {
  const n = counts.uncounted;
  const onlyRejected =
    counts.rejected > 0 &&
    counts.corroborative_only === 0 &&
    counts.needs_verification === 0;
  const onlyCorrob =
    counts.corroborative_only > 0 &&
    counts.rejected === 0 &&
    counts.needs_verification === 0;
  const onlyVerify =
    counts.needs_verification > 0 &&
    counts.rejected === 0 &&
    counts.corroborative_only === 0;

  if (n === 1) {
    if (onlyCorrob) {
      return grammaticalCase === 'acc'
        ? 'طريقا صالحا للاعتبار'
        : 'طريق صالح للاعتبار';
    }
    if (onlyVerify) {
      return grammaticalCase === 'acc'
        ? 'طريقا قيد التحقيق'
        : 'طريق قيد التحقيق';
    }
    return grammaticalCase === 'acc' ? 'طريقا ساقطا' : 'طريق ساقط';
  }
  if (n === 2) {
    const noun = grammaticalCase === 'acc' ? 'طريقين' : 'طريقان';
    if (onlyRejected) {
      return grammaticalCase === 'acc'
        ? `${noun} ساقطين`
        : `${noun} ساقطان`;
    }
    if (onlyCorrob) {
      return grammaticalCase === 'acc'
        ? `${noun} صالحين للاعتبار`
        : `${noun} صالحان للاعتبار`;
    }
    if (onlyVerify) return `${noun} قيد التحقيق`;
    return `${noun} غير معتبرين (${describeUncounted(counts, 'ar')})`;
  }
  if (n >= 3 && n <= 10) {
    return `${n} طرق ${describeUncounted(counts, 'ar')}`;
  }
  if (onlyRejected) return `${n} طريقا ساقطا`;
  if (onlyCorrob) return `${n} طريقا صالحا للاعتبار`;
  if (onlyVerify) return `${n} طريقا قيد التحقيق`;
  return `${n} طريقا غير معتبر (${describeUncounted(counts, 'ar')})`;
}

/** Verb negation agreeing with Arabic non-standalone route count. */
export function uncountedVerbNegationAr(count: number): string {
  return count === 1 ? 'لا يدخل' : count === 2 ? 'لا يدخلان' : 'لا تدخل';
}

/** Grammatically inflected Arabic Companion word following a count. */
export function formatArabicCompanionWord(count: number): string {
  if (count === 1) return 'صحابي';
  if (count === 2) return 'صحابيين';
  if (count >= 3 && count <= 10) return 'صحابة';
  return 'صحابيا';
}

/** Grammatically inflected Arabic reported-count word following a count. */
export function formatArabicReportedWord(count: number): string {
  if (count === 1) return 'مروي';
  if (count === 2) return 'مرويان';
  if (count >= 3 && count <= 10) return 'مرويين';
  return 'مرويا';
}

/** Grammatically inflected Arabic collections count (e.g. 9 مصنفات, 14 مصنفا). */
export function formatArabicCollections(count: number): string {
  if (count === 1) return 'مصنف واحد';
  if (count === 2) return 'مصنفان';
  if (count === 0 || (count >= 3 && count <= 10)) return `${count} مصنفات`;
  return `${count} مصنفا`;
}
