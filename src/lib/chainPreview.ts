import { getAllHadiths, type NormalizedHadithBundle, type NormalizedRouteRecord } from './hadiths';
import { buildTreeLayout, type NodeRole, type TreeLayoutResult } from './treeLayout';
import type { ClassicalRouteStatus, RouteStatus } from '../types/hadith';

export interface PreviewNode {
  id: string;
  cx: number;
  cy: number;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  lines: string[];
  grade: string;
  role: NodeRole;
  roleLabel: string;
  routeCount: number;
  status: RouteStatus;
  classicalStatus: ClassicalRouteStatus;
  connectedNodeIds: string[];
  connectedEdgeIds: string[];
}

export interface PreviewEdge {
  id: string;
  from: string;
  to: string;
  path: string;
  status: RouteStatus;
  classicalStatus: ClassicalRouteStatus;
  isTadlis: boolean;
  isBroken: boolean;
}

export interface ChainPreviewSlide {
  slug: string;
  folioCode: string;
  href: string;
  tabLabel: string;
  title: string;
  caption: string;
  stats: string;
  viewBox: string;
  width: number;
  height: number;
  nodeCount: number;
  edgeCount: number;
  nodes: PreviewNode[];
  edges: PreviewEdge[];
}

interface SlideSpec {
  slug: string;
  folioCode: string;
  tabLabel_en: string;
  tabLabel_ar: string;
  title_en: string;
  title_ar: string;
  caption_en: string;
  caption_ar: string;
  buildSubset: (bundle: NormalizedHadithBundle) => NormalizedHadithBundle;
}

function sliceRoute(
  route: NormalizedRouteRecord,
  maxLen: number,
): NormalizedRouteRecord {
  const chain = route.chain.slice(0, maxLen);
  const terms = route.transmission_terms.slice(0, Math.max(0, chain.length - 1));
  return { ...route, chain, transmission_terms: terms };
}

function pickFirstRouteByCompanion(
  bundle: NormalizedHadithBundle,
  companionId: string,
  maxLen: number,
): NormalizedRouteRecord | undefined {
  return bundle.routes
    .filter(
      (r) =>
        r.classical_route_status === 'standalone_valid' &&
        r.chain.slice(0, 2).includes(companionId),
    )
    .map((r) => sliceRoute(r, maxLen))
    .find((r) => r.chain.length >= 2);
}

function pickRouteById(
  bundle: NormalizedHadithBundle,
  routeId: string,
  maxLen?: number,
): NormalizedRouteRecord | undefined {
  const found = bundle.routes.find((r) => r.id === routeId || r.route_id === routeId);
  if (!found) return undefined;
  return typeof maxLen === 'number' ? sliceRoute(found, maxLen) : found;
}

function pickFirstRouteByStudentAfter(
  bundle: NormalizedHadithBundle,
  pivotId: string,
  studentId: string,
  companionId: string,
  hopsAfterPivot: number,
): NormalizedRouteRecord | undefined {
  for (const r of bundle.routes) {
    if (r.classical_route_status !== 'standalone_valid') continue;
    if (!r.chain.includes(companionId)) continue;
    const idx = r.chain.indexOf(pivotId);
    if (idx === -1 || r.chain[idx + 1] !== studentId) continue;
    return sliceRoute(r, idx + 1 + hopsAfterPivot);
  }
  return undefined;
}

function buildSubsetBundle(
  bundle: NormalizedHadithBundle,
  routes: NormalizedRouteRecord[],
  overrideCommonLink?: string | null,
): NormalizedHadithBundle {
  const usedIds = new Set<string>();
  for (const r of routes) {
    for (const nid of r.chain) usedIds.add(nid);
  }
  const narrators: NormalizedHadithBundle['narrators'] = {};
  for (const nid of usedIds) {
    if (bundle.narrators[nid]) {
      narrators[nid] = bundle.narrators[nid];
    }
  }
  return {
    ...bundle,
    narrators,
    routes,
    icma_lens: bundle.icma_lens
      ? {
          ...bundle.icma_lens,
          common_link_id:
            overrideCommonLink !== undefined
              ? overrideCommonLink
              : bundle.icma_lens.common_link_id,
        }
      : undefined,
  };
}

const SLIDE_SPECS: SlideSpec[] = [
  {
    slug: 'man-kadhaba-alayya',
    folioCode: 'F01',
    tabLabel_en: 'Mass Dispersion',
    tabLabel_ar: 'انتشار متواتر',
    title_en: 'Mass-Transmitted Dispersion',
    title_ar: 'انتشار متواتر عبر عشرات الصحابة',
    caption_en:
      'Independent Companion strands fan out directly from the Prophet with no late bottleneck. Preview shows 7 of 33 mapped Companions across the early layers.',
    caption_ar:
      'تتفرع أسانيد مستقلة مباشرة من النبي ﷺ عبر صحابة كثيرين دون مدار متأخر واحد. تعرض المعاينة 7 من أصل 33 صحابيا مرسوما في الطبقات الأولى.',
    buildSubset: (bundle) => {
      const comps = [
        'C_ANAS',
        'C_ALI',
        'C_ABU_HURAYRAH',
        'C_IBN_MASUD',
        'C_IBN_AMR',
        'C_ZUBAYR',
        'C_ABU_SAID',
      ];
      const routes = comps
        .map((cid) => pickFirstRouteByCompanion(bundle, cid, 3))
        .filter((r): r is NormalizedRouteRecord => Boolean(r));
      return buildSubsetBundle(bundle, routes, null);
    },
  },
  {
    slug: 'innama-al-amal-bi-l-niyyat',
    folioCode: 'F02',
    tabLabel_en: 'Common Link Burst',
    tabLabel_ar: 'تفرّع المدار',
    title_en: 'Single Strand to Mass Explosion',
    title_ar: 'من إسناد فردي إلى انتشار واسع عند المدار',
    caption_en:
      'A narrow single strand passes through Umar, Alqamah, and Muhammad ibn Ibrahim before exploding outward from Yahya ibn Said al-Ansari to dozens of students. Preview highlights 9 major branches.',
    caption_ar:
      'يمر السند الفردي عبر عمر وعلقمة ومحمد بن إبراهيم ثم ينطلق متشعبا من يحيى بن سعيد الأنصاري إلى عشرات التلاميذ. تعرض المعاينة 9 فروع رئيسية.',
    buildSubset: (bundle) => {
      const students = [
        'NAR_MALIK',
        'NAR_YAZID_HARUN',
        'NAR_HAMMAD_ZAYD',
        'NAR_SUFYAN_UYAYNAH',
        'NAR_SUFYAN_THAWRI',
        'NAR_IBN_MUBARAK',
        'NAR_LAYTH',
        'NAR_ABD_WAHHAB_THAQAF',
        'NAR_AWZAI',
      ];
      const routes = students
        .map((sid) =>
          pickFirstRouteByStudentAfter(
            bundle,
            'NAR_YAHYA_ANSARI',
            sid,
            'COMP_UMAR',
            1,
          ),
        )
        .filter((r): r is NormalizedRouteRecord => Boolean(r));
      return buildSubsetBundle(bundle, routes, 'NAR_YAHYA_ANSARI');
    },
  },
  {
    slug: 'hadith-jibril',
    folioCode: 'F03',
    tabLabel_en: 'Three Companions',
    tabLabel_ar: 'تلاقي ثلاث طرق',
    title_en: 'Multi-Companion Convergence',
    title_ar: 'التقاء أسانيد ثلاثة من الصحابة',
    caption_en:
      'Three distinct Companion lines carry the famous dialogue of Jibril across separate regional transmitters before meeting in major canonical compilations.',
    caption_ar:
      'تنقل ثلاثة أسانيد صحابية مستقلة حديث جبريل المشهور عبر رواة متعددين حتى تستقر في أمهات كتب السنة.',
    buildSubset: (bundle) => {
      const picks: Array<[string, number]> = [
        ['R1', 5],
        ['R9', 6],
        ['R10', 6],
        ['R12', 5],
        ['R13', 5],
        ['R15', 5],
        ['R16', 5],
        ['R19', 5],
        ['R20', 5],
      ];
      const routes = picks
        .map(([id, len]) => pickRouteById(bundle, id, len))
        .filter((r): r is NormalizedRouteRecord => Boolean(r));
      return buildSubsetBundle(bundle, routes, null);
    },
  },
  {
    slug: 'min-husn-islam-al-mar',
    folioCode: 'F13',
    tabLabel_en: 'Disputed Chain',
    tabLabel_ar: 'خلاف في الوصل',
    title_en: 'Where Scholars Disputed a Chain',
    title_ar: 'موضع خلاف النقاد في الوصل والإرسال',
    caption_en:
      'Classical critics weighed an earlier disconnected route against later connected paths. Dashed lines mark rejected attributions alongside corroborative routes through al-Zuhri.',
    caption_ar:
      'وازن نقاد الحديث بين طريق مرسل متقدم وطرق موصولة لاحقة. تميز الخطوط المتقطعة الأسانيد الساقطة بجانب الروايات الشاهدة عبر الزهري.',
    buildSubset: (bundle) => {
      const picks: Array<[string, number]> = [
        ['R1', 4],
        ['R3', 5],
        ['R5', 5],
        ['R9', 5],
        ['R8', 5],
        ['R17', 5],
        ['R20', 5],
      ];
      const routes = picks
        .map(([id, len]) => pickRouteById(bundle, id, len))
        .filter((r): r is NormalizedRouteRecord => Boolean(r));
      return buildSubsetBundle(bundle, routes, 'NAR_ZUHRI');
    },
  },
];

function getRoleLabel(role: NodeRole, grade: string, lang: 'en' | 'ar'): string {
  const isAr = lang === 'ar';
  if (grade === 'prophet') return isAr ? 'النبي ﷺ' : 'Prophet';
  if (role === 'common_link') return isAr ? 'مدار الحديث' : 'Common Link';
  if (role === 'partial_common_link') return isAr ? 'مدار فرعي' : 'Partial Hub';
  if (grade === 'companion') return isAr ? 'صحابي' : 'Companion';
  if (role === 'collector' || grade === 'collector') return isAr ? 'المصنِّف' : 'Compiler';
  return isAr ? 'راوٍ' : 'Transmitter';
}

function getFullFolioStats(
  bundle: NormalizedHadithBundle,
  lang: 'en' | 'ar',
): string {
  const isAr = lang === 'ar';
  const routesCount = bundle.routes.length;
  const narratorsCount = Object.keys(bundle.narrators).length;
  const census = bundle.companion_census;
  const mappedComp =
    typeof census?.mapped_count === 'number'
      ? census.mapped_count
      : typeof census?.documented_count === 'number'
        ? census.documented_count
        : null;

  if (isAr) {
    const parts = [`${routesCount} طريقا`, `${narratorsCount} راويا`];
    if (mappedComp !== null) {
      parts.push(`${mappedComp} ${mappedComp === 1 ? 'صحابي' : 'صحابة'} في الرسم`);
    }
    return parts.join(' · ');
  }

  const parts = [
    `${routesCount} ${routesCount === 1 ? 'route' : 'routes'}`,
    `${narratorsCount} narrators`,
  ];
  if (mappedComp !== null) {
    parts.push(`${mappedComp} ${mappedComp === 1 ? 'Companion' : 'Companions'} mapped`);
  }
  return parts.join(' · ');
}

function mapLayoutToSlide(
  spec: SlideSpec,
  bundle: NormalizedHadithBundle,
  layout: TreeLayoutResult,
  lang: 'en' | 'ar',
): ChainPreviewSlide {
  const isAr = lang === 'ar';
  const href = isAr ? `/ar/hadith/${spec.slug}/` : `/hadith/${spec.slug}/`;

  const edges: PreviewEdge[] = layout.edges.map((edge) => ({
    id: edge.id,
    from: edge.from,
    to: edge.to,
    path: edge.path,
    status: edge.status,
    classicalStatus: edge.classicalStatus,
    isTadlis: edge.isTadlis,
    isBroken: edge.isBroken,
  }));

  const edgesByNode = new Map<string, string[]>();
  const neighborsByNode = new Map<string, Set<string>>();
  for (const edge of layout.edges) {
    (edgesByNode.get(edge.from) ?? edgesByNode.set(edge.from, []).get(edge.from)!).push(edge.id);
    (edgesByNode.get(edge.to) ?? edgesByNode.set(edge.to, []).get(edge.to)!).push(edge.id);
    (neighborsByNode.get(edge.from) ?? neighborsByNode.set(edge.from, new Set()).get(edge.from)!).add(edge.to);
    (neighborsByNode.get(edge.to) ?? neighborsByNode.set(edge.to, new Set()).get(edge.to)!).add(edge.from);
  }

  const nodes: PreviewNode[] = layout.nodes.map((node) => {
    const label = isAr ? node.narrator.name_ar : node.narrator.name_en;
    const lines = isAr ? node.arLines : node.enLines;
    const connectedSet = new Set<string>([node.id, ...(neighborsByNode.get(node.id) ?? [])]);
    return {
      id: node.id,
      cx: node.cx,
      cy: node.cy,
      x: node.x,
      y: node.y,
      width: node.width,
      height: node.height,
      label,
      lines: lines.length > 0 ? lines : [label],
      grade: node.narrator.grade,
      role: node.role,
      roleLabel: getRoleLabel(node.role, node.narrator.grade, lang),
      routeCount: node.routeIds.length,
      status: node.status,
      classicalStatus: node.classicalStatus,
      connectedNodeIds: Array.from(connectedSet),
      connectedEdgeIds: edgesByNode.get(node.id) ?? [],
    };
  });

  const padTrim = Math.min(24, Math.floor(Math.min(layout.width, layout.height) * 0.03));
  const vbX = padTrim;
  const vbY = padTrim;
  const vbW = layout.width - padTrim * 2;
  const vbH = layout.height - padTrim * 2;

  return {
    slug: spec.slug,
    folioCode: spec.folioCode,
    href,
    tabLabel: isAr ? spec.tabLabel_ar : spec.tabLabel_en,
    title: isAr ? spec.title_ar : spec.title_en,
    caption: isAr ? spec.caption_ar : spec.caption_en,
    stats: getFullFolioStats(bundle, lang),
    viewBox: `${vbX} ${vbY} ${vbW} ${vbH}`,
    width: vbW,
    height: vbH,
    nodeCount: nodes.length,
    edgeCount: edges.length,
    nodes,
    edges,
  };
}

export function getChainPreviewSlides(lang: 'en' | 'ar'): ChainPreviewSlide[] {
  const bySlug = new Map(getAllHadiths().map((h) => [h.slug, h]));
  const slides: ChainPreviewSlide[] = [];

  for (const spec of SLIDE_SPECS) {
    const bundle = bySlug.get(spec.slug);
    if (!bundle) continue;
    const subset = spec.buildSubset(bundle);
    const layout = buildTreeLayout(subset, { lang, scope: 'all' });
    slides.push(mapLayoutToSlide(spec, bundle, layout, lang));
  }

  return slides;
}
