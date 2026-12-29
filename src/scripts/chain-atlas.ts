interface FocusBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CommonLinkFocusBox extends FocusBox {
  nodeId: string;
}

type NodeLabelTuple = [string, string];
type CubicSeg = [number, number, number, number, number, number, number, number];
type RouteView = 'counted' | 'all';
type TraceMode = 'upstream' | 'downstream' | 'both';

interface SlimRouteMeta {
  id: string;
  collection: string;
  chain: string[];
  status?: 'corroborative_only' | 'needs_verification' | 'rejected';
  classicalStatus?: string;
  icmaRole?: string;
  verdict?: { title: string; summary: string; critics: string; note: string };
}

interface NodeDef {
  id: string;
  w: number;
  h: number;
  lines: string[];
  nameEn: string;
  nameAr: string;
  grade: string;
  role: string;
  roleTag: string;
  death: string;
  routeCount: number;
  isProphet: boolean;
  isCl: boolean;
  isPcl: boolean;
  isUncounted: boolean;
  status: string;
  classicalStatus: string;
  icmaRole: string;
  routeIds: string[];
}

interface EdgeDef {
  id: string;
  from: string;
  to: string;
  termLabel: string;
  isTadlis: boolean;
  isBroken: boolean;
  isUncounted: boolean;
  status: string;
  statusLabel: string;
  classicalStatus: string;
  icmaRole: string;
  routeIds: string[];
}

interface EdgeGeomData {
  s: CubicSeg[];
  b: [number, number, number, number];
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  mx: number;
  my: number;
  gx: number;
  gy: number;
}

interface ViewGraphPayload {
  width: number;
  height: number;
  commonLinkFocusBox: CommonLinkFocusBox;
  routeFocusBoxes: Record<string, FocusBox>;
  parentsById: Record<string, string[]>;
  childrenById: Record<string, string[]>;
  peerOrderByTier: Record<string, string[]>;
  nodePos: Record<string, [number, number]>;
  edgeGeom: Record<string, EdgeGeomData>;
}

interface ActiveNode {
  def: NodeDef;
  x: number;
  y: number;
}

interface ActiveEdge {
  def: EdgeDef;
  geom: EdgeGeomData;
}

interface AtlasGraphPayload {
  hadithSlug: string;
  lang: 'en' | 'ar';
  isRtl: boolean;
  isSingleStrand: boolean;
  biosUrl: string;
  initialFocusNodeId: string;
  commonLinkId: string | null;
  gradeShortLabels: Record<string, string>;
  nodeLabels: Record<string, NodeLabelTuple>;
  routeIds: string[];
  routeMeta: Record<string, SlimRouteMeta>;
  nodeDefs: NodeDef[];
  edgeDefs: EdgeDef[];
  countedView: ViewGraphPayload;
  fullView: ViewGraphPayload | null;
  gapLabel: string;
  i18n: {
    uncounted: { show: string; hide: string; noteHidden: string; noteShown: string };
    classicalLensLabel: string;
    icmaLensLabel: string;
    statusTags: Record<string, string>;
    classicalTags: Record<string, string>;
    classicalTooltips: Record<string, string>;
    icmaTags: Record<string, string>;
    icmaTooltips: Record<string, string>;
    criticsLabel: string;
    allRoutesLabel: string;
    countedRoutesLabel: string;
    onlyUncountedNote: string;
    routePrefix: string;
    narratorPrefix: string;
    edgePrefix: string;
    deathLabel: string;
    deathUnknown: string;
    regionLabel: string;
    regionUnknown: string;
    layerLabel: string;
    layerPrefix: string;
    roleLabel: string;
    roleNames: Record<string, string>;
    tadlisWarningTitle: string;
    tadlisNarratorNote: string;
    tadlisEdgeNote: string;
    verdictSection: string;
    classicalRulingLabel: string;
    sourceLabel: string;
    teachersHeading: string;
    studentsHeading: string;
    routesHeading: string;
    crossLinksHeading: string;
    routeCountUnit: string;
    routeCountSingle: string;
    noItems: string;
    loadingBio: string;
    bioLoadError: string;
    retryLabel: string;
    enterFullscreen: string;
    exitFullscreen: string;
    hintEmbedded: string;
    hintFullscreen: string;
    wheelHint: string;
    narratorDPrefix: string;
    narratorDSuffix: string;
  };
}

interface SidecarCrossOccurrence {
  slug: string;
  href_en: string;
  href_ar: string;
  folio_number?: string;
  title_en: string;
  title_ar: string;
  route_ids: string[];
  route_count: number;
}

interface SidecarNarrator {
  id: string;
  slug?: string | null;
  profile_href_en?: string | null;
  profile_href_ar?: string | null;
  name_en: string;
  name_ar: string;
  grade: string;
  grade_label_en: string;
  grade_label_ar: string;
  death_ah: number | null;
  death_note_en?: string;
  death_note_ar?: string;
  region_en?: string;
  region_ar?: string;
  tabaqah: number | string | null;
  tabaqah_en?: string;
  tabaqah_ar?: string;
  tadlis_flag?: boolean;
  tadlis_note_en?: string;
  tadlis_note_ar?: string;
  grade_source_en?: string;
  grade_source_ar?: string;
  verdict_ar?: string;
  notes_en?: string;
  notes_ar?: string;
  verdicts?: Array<{
    critic_en: string;
    critic_ar: string;
    ruling_en: string;
    ruling_ar: string;
    source?: string;
  }>;
  role: string;
  routeIds: string[];
  status?: string;
  crossOccurrences?: SidecarCrossOccurrence[];
}

interface SidecarRouteMeta {
  id: string;
  label_en: string;
  label_ar: string;
  collection_en: string;
  collection_ar: string;
  citation: string;
  citation_ar: string;
}

interface SidecarPayload {
  slug: string;
  updated_at?: string | null;
  narrators: Record<string, SidecarNarrator>;
  routeMeta?: Record<string, SidecarRouteMeta>;
}

interface CanvasPalette {
  paperBase: string;
  paperCard: string;
  paperDeep: string;
  inkDark: string;
  inkSoft: string;
  inkMuted: string;
  rule: string;
  ruleStrong: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  edgeRest: string;
  edgeActive: string;
  edgeTadlis: string;
  gradeColors: Record<string, string>;
  gradeWashes: Record<string, string>;
  fontUiEn: string;
  fontUiAr: string;
  fontArProse: string;
}

const MIN_SCALE = 0.1;
const MAX_SCALE = 4.0;
const GRID_CELL = 256;
const LOD_PILLS_MIN_SCALE = 0.35;
const LOD_DETAIL_MIN_SCALE = 0.3;

const GRADE_KEYS = [
  'prophet',
  'companion',
  'thiqah',
  'saduq',
  'maqbul',
  'weak',
  'matruk',
  'accused_fabricator',
  'unknown',
  'collector',
] as const;

const GRADE_CSS_VAR: Record<string, [string, string]> = {
  prophet: ['--grade-prophet', '--grade-prophet-wash'],
  companion: ['--grade-companion', '--grade-companion-wash'],
  thiqah: ['--grade-thiqah', '--grade-thiqah-wash'],
  saduq: ['--grade-saduq', '--grade-saduq-wash'],
  maqbul: ['--grade-maqbul', '--grade-maqbul-wash'],
  weak: ['--grade-weak', '--grade-weak-wash'],
  matruk: ['--grade-matruk', '--grade-matruk-wash'],
  accused_fabricator: ['--grade-accused-fabricator', '--grade-accused-fabricator-wash'],
  unknown: ['--grade-unknown', '--grade-unknown-wash'],
  collector: ['--grade-collector', '--grade-collector-wash'],
};

const GRADE_FALLBACK_HEX: Record<string, [string, string]> = {
  prophet: ['#1F334F', 'rgba(31, 51, 79, 0.10)'],
  companion: ['#29513E', 'rgba(41, 81, 62, 0.10)'],
  thiqah: ['#22503D', 'rgba(34, 80, 61, 0.10)'],
  saduq: ['#274E66', 'rgba(39, 78, 102, 0.10)'],
  maqbul: ['#695125', 'rgba(105, 81, 37, 0.10)'],
  weak: ['#8A481E', 'rgba(138, 72, 30, 0.10)'],
  matruk: ['#7C2626', 'rgba(124, 38, 38, 0.10)'],
  accused_fabricator: ['#6B1D1D', 'rgba(107, 29, 29, 0.10)'],
  unknown: ['#5A544B', 'rgba(90, 84, 75, 0.10)'],
  collector: ['#3B3630', 'rgba(59, 54, 48, 0.10)'],
};

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function readPalette(sourceEl: Element): CanvasPalette {
  const cs = window.getComputedStyle(sourceEl);
  const v = (name: string, fallback: string): string => {
    const val = cs.getPropertyValue(name).trim();
    return val || fallback;
  };
  const gradeColors: Record<string, string> = {};
  const gradeWashes: Record<string, string> = {};
  for (const g of GRADE_KEYS) {
    const [cv, wv] = GRADE_CSS_VAR[g];
    const [cf, wf] = GRADE_FALLBACK_HEX[g];
    gradeColors[g] = v(cv, cf);
    gradeWashes[g] = v(wv, wf);
  }
  return {
    paperBase: v('--paper-base', '#F4EFE6'),
    paperCard: v('--paper-card', '#FAF7F1'),
    paperDeep: v('--paper-deep', '#E8E0D3'),
    inkDark: v('--ink-dark', '#1C1917'),
    inkSoft: v('--ink-soft', '#574F45'),
    inkMuted: v('--ink-muted', '#665E54'),
    rule: v('--rule', '#CEC4B6'),
    ruleStrong: v('--rule-strong', '#B5A897'),
    accent: v('--accent', '#9E4B32'),
    accentSoft: v('--accent-soft', 'rgba(158, 75, 50, 0.08)'),
    accentText: v('--accent-text', '#8C3F28'),
    edgeRest: v('--edge-rest', '#8C8173'),
    edgeActive: v('--edge-active', '#9E4B32'),
    edgeTadlis: v('--edge-tadlis', '#8A481E'),
    gradeColors,
    gradeWashes,
    fontUiEn: v('--font-ui-en', '"IBM Plex Sans", system-ui, sans-serif'),
    fontUiAr: v('--font-ui-ar', '"IBM Plex Sans Arabic", system-ui, sans-serif'),
    fontArProse: v('--font-ar-prose', '"Amiri", Georgia, serif'),
  };
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawGradeIcon(
  ctx: CanvasRenderingContext2D,
  grade: string,
  cx: number,
  cy: number,
  color: string,
  paperCard: string,
): void {
  ctx.save();
  ctx.translate(cx - 6, cy - 6);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  switch (grade) {
    case 'prophet': {
      ctx.beginPath();
      ctx.moveTo(6, 0.6);
      ctx.lineTo(7.35, 2.5);
      ctx.lineTo(9.62, 1.98);
      ctx.lineTo(9.44, 4.3);
      ctx.lineTo(11.4, 5.56);
      ctx.lineTo(9.44, 6.82);
      ctx.lineTo(9.62, 9.14);
      ctx.lineTo(7.35, 8.62);
      ctx.lineTo(6, 10.52);
      ctx.lineTo(4.65, 8.62);
      ctx.lineTo(2.38, 9.14);
      ctx.lineTo(2.56, 6.82);
      ctx.lineTo(0.6, 5.56);
      ctx.lineTo(2.56, 4.3);
      ctx.lineTo(2.38, 1.98);
      ctx.lineTo(4.65, 2.5);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'companion': {
      ctx.beginPath();
      ctx.moveTo(6, 1);
      ctx.lineTo(11, 6);
      ctx.lineTo(6, 11);
      ctx.lineTo(1, 6);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'thiqah': {
      ctx.beginPath();
      ctx.arc(6, 6, 4.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'saduq': {
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(6, 6, 4.3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(6, 6, 4.3, -Math.PI / 2, Math.PI / 2);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'maqbul': {
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(6, 6, 4.1, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'weak': {
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(6, 1.7);
      ctx.lineTo(10.5, 9.9);
      ctx.lineTo(1.5, 9.9);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'matruk': {
      ctx.lineWidth = 1.35;
      ctx.strokeRect(1.8, 1.8, 8.4, 8.4);
      ctx.beginPath();
      ctx.moveTo(2.2, 9.8);
      ctx.lineTo(9.8, 2.2);
      ctx.stroke();
      break;
    }
    case 'accused_fabricator': {
      ctx.beginPath();
      ctx.moveTo(3.9, 1);
      ctx.lineTo(8.1, 1);
      ctx.lineTo(11, 3.9);
      ctx.lineTo(11, 8.1);
      ctx.lineTo(8.1, 11);
      ctx.lineTo(3.9, 11);
      ctx.lineTo(1, 8.1);
      ctx.lineTo(1, 3.9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = paperCard;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(4, 4);
      ctx.lineTo(8, 8);
      ctx.moveTo(8, 4);
      ctx.lineTo(4, 8);
      ctx.stroke();
      break;
    }
    case 'collector': {
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(1.4, 2.7);
      ctx.lineTo(6, 3.9);
      ctx.lineTo(10.6, 2.7);
      ctx.lineTo(10.6, 9.6);
      ctx.lineTo(6, 10.7);
      ctx.lineTo(1.4, 9.6);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(6, 3.9);
      ctx.lineTo(6, 10.7);
      ctx.stroke();
      break;
    }
    default: {
      ctx.lineWidth = 1.3;
      ctx.strokeRect(1.6, 1.6, 8.8, 8.8);
      ctx.beginPath();
      ctx.moveTo(4.5, 4.5);
      ctx.quadraticCurveTo(6, 2.8, 7.4, 4.5);
      ctx.quadraticCurveTo(7.5, 5.9, 6, 6.4);
      ctx.lineTo(6, 7.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(6, 9, 0.7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
  ctx.restore();
}

function pointToCubicDistSq(
  px: number,
  py: number,
  seg: CubicSeg,
  steps = 12,
): number {
  const [x0, y0, c1x, c1y, c2x, c2y, x3, y3] = seg;
  let best = Number.POSITIVE_INFINITY;
  let prevX = x0;
  let prevY = y0;
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const mt = 1 - t;
    const mt2 = mt * mt;
    const t2 = t * t;
    const bx = mt2 * mt * x0 + 3 * mt2 * t * c1x + 3 * mt * t2 * c2x + t2 * t * x3;
    const by = mt2 * mt * y0 + 3 * mt2 * t * c1y + 3 * mt * t2 * c2y + t2 * t * y3;
    const vx = bx - prevX;
    const vy = by - prevY;
    const wx = px - prevX;
    const wy = py - prevY;
    const lenSq = vx * vx + vy * vy;
    const u = lenSq > 1e-6 ? Math.max(0, Math.min(1, (wx * vx + wy * vy) / lenSq)) : 0;
    const dx = px - (prevX + u * vx);
    const dy = py - (prevY + u * vy);
    const dSq = dx * dx + dy * dy;
    if (dSq < best) best = dSq;
    prevX = bx;
    prevY = by;
  }
  return best;
}

function truncateText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string {
  if (!text || ctx.measureText(text).width <= maxWidth) return text;
  const ell = '…';
  let lo = 0;
  let hi = text.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ctx.measureText(text.slice(0, mid) + ell).width <= maxWidth) lo = mid;
    else hi = mid - 1;
  }
  return lo > 0 ? text.slice(0, lo) + ell : ell;
}

function initChainAtlas(): void {
  const rootEl = document.getElementById('chain-atlas');
  const shellEl = document.getElementById('atlas-canvas-shell');
  const dataEl = document.getElementById('atlas-graph-data');
  const viewportEl = document.getElementById('atlas-viewport');
  const canvasEl = document.getElementById('atlas-canvas') as HTMLCanvasElement | null;

  if (!rootEl || !shellEl || !dataEl || !viewportEl || !canvasEl) return;
  const ctx = canvasEl.getContext('2d');
  if (!ctx) return;

  let data: AtlasGraphPayload;
  try {
    data = JSON.parse(dataEl.textContent || '{}') as AtlasGraphPayload;
  } catch {
    return;
  }
  if (!data.countedView || !data.nodeDefs || !data.edgeDefs) return;

  const isAr = data.lang === 'ar';
  const isRtl = Boolean(data.isRtl || isAr);
  const biosUrl = rootEl.dataset.biosUrl || data.biosUrl;

  const allRoutesBtn = document.getElementById('atlas-all-routes-btn') as HTMLButtonElement | null;
  const traceButtons = Array.from(shellEl.querySelectorAll<HTMLButtonElement>('[data-trace-mode]'));
  const focusClBtn = shellEl.querySelector<HTMLButtonElement>('[data-focus-cl]');
  const fitBtn = shellEl.querySelector<HTMLButtonElement>('[data-fit-tree]');
  const zoomInBtn = document.getElementById('atlas-zoom-in') as HTMLButtonElement | null;
  const zoomOutBtn = document.getElementById('atlas-zoom-out') as HTMLButtonElement | null;
  const zoomReadoutEl = shellEl.querySelector<HTMLElement>('[data-zoom-readout]');
  const fullscreenBtn = shellEl.querySelector<HTMLButtonElement>('[data-toggle-fullscreen]');
  const selectionPillEl = document.getElementById('atlas-selection-pill');
  const selectionLabelEl = document.getElementById('atlas-selection-label');
  const clearBtn = document.getElementById('atlas-clear-btn') as HTMLButtonElement | null;
  const liveStatusEl = document.getElementById('atlas-live-status');
  const canvasHintEl = document.getElementById('atlas-canvas-hint');
  const wheelHintEl = document.getElementById('atlas-wheel-hint');
  let wheelHintTimer: number | null = null;

  function showWheelHint(): void {
    if (!wheelHintEl || isFullscreen) return;
    wheelHintEl.classList.add('is-visible');
    if (wheelHintTimer !== null) {
      window.clearTimeout(wheelHintTimer);
    }
    wheelHintTimer = window.setTimeout(() => {
      wheelHintEl.classList.remove('is-visible');
      wheelHintTimer = null;
    }, 1600);
  }

  function hideWheelHint(): void {
    if (wheelHintTimer !== null) {
      window.clearTimeout(wheelHintTimer);
      wheelHintTimer = null;
    }
    wheelHintEl?.classList.remove('is-visible');
  }
  const uncountedToggles = Array.from(
    rootEl.querySelectorAll<HTMLButtonElement>('[data-toggle-uncounted]'),
  );
  const uncountedNotes = Array.from(rootEl.querySelectorAll<HTMLElement>('[data-uncounted-note]'));
  const verdictEl = document.getElementById('atlas-verdict-banner');

  const drawerBackdrop = document.getElementById('atlas-drawer-backdrop');
  const drawerEl = document.getElementById('atlas-narrator-drawer');
  const drawerTitleEl = document.getElementById('drawer-narrator-name');
  const drawerSubEl = document.getElementById('drawer-narrator-sub');
  const drawerBodyEl = document.getElementById('drawer-body');
  const drawerCloseBtn = document.getElementById('drawer-close-btn') as HTMLButtonElement | null;

  const nodeDefById = new Map<string, NodeDef>();
  for (const nd of data.nodeDefs) nodeDefById.set(nd.id, nd);

  const edgeDefById = new Map<string, EdgeDef>();
  for (const ed of data.edgeDefs) edgeDefById.set(ed.id, ed);

  const getNodeName = (id: string): string => data.nodeLabels[id]?.[0] ?? id;
  const getNodeGrade = (id: string): string => data.nodeLabels[id]?.[1] ?? 'unknown';

  let palette = readPalette(rootEl);
  let routeView: RouteView = data.fullView ? 'counted' : 'all';
  let activeView: ViewGraphPayload = data.countedView;

  let activeNodes: ActiveNode[] = [];
  let activeNodeMap = new Map<string, ActiveNode>();
  let activeEdges: ActiveEdge[] = [];
  let activeEdgeMap = new Map<string, ActiveEdge>();
  let tierByNode = new Map<string, { tierKey: string; index: number }>();
  let spatialGrid = new Map<string, ActiveNode[]>();

  function cellKey(cx: number, cy: number): string {
    return `${cx},${cy}`;
  }

  function rebuildActiveGraph(): void {
    activeNodes = [];
    activeNodeMap = new Map();
    activeEdges = [];
    activeEdgeMap = new Map();
    tierByNode = new Map();
    spatialGrid = new Map();

    for (const nd of data.nodeDefs) {
      const pos = activeView.nodePos[nd.id];
      if (!pos) continue;
      const item: ActiveNode = { def: nd, x: pos[0], y: pos[1] };
      activeNodes.push(item);
      activeNodeMap.set(nd.id, item);

      const minCx = Math.floor(item.x / GRID_CELL);
      const maxCx = Math.floor((item.x + nd.w) / GRID_CELL);
      const minCy = Math.floor(item.y / GRID_CELL);
      const maxCy = Math.floor((item.y + nd.h) / GRID_CELL);
      for (let gx = minCx; gx <= maxCx; gx += 1) {
        for (let gy = minCy; gy <= maxCy; gy += 1) {
          const k = cellKey(gx, gy);
          let bucket = spatialGrid.get(k);
          if (!bucket) {
            bucket = [];
            spatialGrid.set(k, bucket);
          }
          bucket.push(item);
        }
      }
    }

    for (const ed of data.edgeDefs) {
      const geom = activeView.edgeGeom[ed.id];
      if (!geom) continue;
      const item: ActiveEdge = { def: ed, geom };
      activeEdges.push(item);
      activeEdgeMap.set(ed.id, item);
    }

    for (const [tierKey, ids] of Object.entries(activeView.peerOrderByTier)) {
      ids.forEach((nid, index) => tierByNode.set(nid, { tierKey, index }));
    }
  }

  rebuildActiveGraph();

  const prophetNodeId =
    Object.entries(data.nodeLabels).find(([, tuple]) => tuple[1] === 'prophet')?.[0] ||
    data.initialFocusNodeId;
  const getFirstCompilerId = (): string =>
    Object.entries(data.nodeLabels).find(
      ([id, tuple]) => tuple[1] === 'collector' && activeNodeMap.has(id),
    )?.[0] ||
    (() => {
      const keys = Object.keys(activeView.peerOrderByTier).sort((a, b) => Number(b) - Number(a));
      return keys.length > 0 ? activeView.peerOrderByTier[keys[0]][0] : data.initialFocusNodeId;
    })();
  const commonLinkAnchorId =
    data.commonLinkId || data.countedView.commonLinkFocusBox?.nodeId || data.initialFocusNodeId;

  // Interactive state
  let traceMode: TraceMode = 'both';
  let pinnedNodeId: string | null = null;
  let hoveredNodeId: string | null = null;
  let pinnedRouteId: string | null = null;
  let pinnedEdgeId: string | null = null;
  let hoveredEdgeId: string | null = null;
  let focusedNodeId: string | null = data.initialFocusNodeId || null;
  let isDrawerOpen = false;
  let isFullscreen = false;
  let drawerNodeId: string | null = null;
  let savedBodyOverflow: string | null = null;
  let lastFocusedTrigger: HTMLElement | null = null;

  // Cached highlight sets
  let hasFilter = false;
  let hlNodes = new Set<string>();
  let hlEdges = new Set<string>();

  // Camera state (world top-left + CSS px per world unit)
  let cssW = 0;
  let cssH = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cam = { x: 0, y: 0, scale: 1 };

  // Dirty-flag rAF scheduler (0% idle CPU)
  let rafId = 0;
  let dirty = false;

  // Cached pill width measurements keyed by font+text
  const pillWidthCache = new Map<string, number>();

  // Lazy sidecar biography cache
  let sidecarCache: SidecarPayload | null = null;
  let sidecarPromise: Promise<SidecarPayload> | null = null;

  function requestDraw(): void {
    dirty = true;
    if (rafId === 0) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  function renderFrame(): void {
    rafId = 0;
    if (!dirty) return;
    dirty = false;
    draw();
  }

  function syncCanvasSize(): boolean {
    if (!viewportEl || !canvasEl) return false;
    const rect = viewportEl.getBoundingClientRect();
    const w = Math.max(0, Math.round(rect.width));
    const h = Math.max(0, Math.round(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === cssW && h === cssH && nextDpr === dpr) return false;
    cssW = w;
    cssH = h;
    dpr = nextDpr;
    if (w > 0 && h > 0) {
      canvasEl.width = Math.max(1, Math.round(w * dpr));
      canvasEl.height = Math.max(1, Math.round(h * dpr));
      pillWidthCache.clear();
      requestDraw();
      return true;
    }
    return false;
  }

  function clampCamera(): void {
    cam.scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, cam.scale));
    if (cssW <= 0 || cssH <= 0) return;
    const visW = cssW / cam.scale;
    const visH = cssH / cam.scale;
    const worldW = activeView.width;
    const worldH = activeView.height;
    const padX = Math.max(visW * 0.42, Math.max(0, (visW - worldW) / 2) + 40);
    const padY = Math.max(visH * 0.42, Math.max(0, (visH - worldH) / 2) + 40);
    const minCamX = -padX;
    const maxCamX = worldW - visW + padX;
    const minCamY = -padY;
    const maxCamY = worldH - visH + padY;
    if (minCamX <= maxCamX) cam.x = Math.max(minCamX, Math.min(maxCamX, cam.x));
    else cam.x = (worldW - visW) / 2;
    if (minCamY <= maxCamY) cam.y = Math.max(minCamY, Math.min(maxCamY, cam.y));
    else cam.y = (worldH - visH) / 2;
  }

  function updateZoomReadout(): void {
    if (!zoomReadoutEl) return;
    zoomReadoutEl.textContent = `${Math.round(cam.scale * 100)}%`;
  }

  function applyCameraChange(): void {
    clampCamera();
    updateZoomReadout();
    requestDraw();
  }

  function announceStatus(message: string): void {
    if (!liveStatusEl) return;
    liveStatusEl.textContent = '';
    window.requestAnimationFrame(() => {
      if (liveStatusEl) liveStatusEl.textContent = message;
    });
  }

  function fitBox(
    box: FocusBox,
    padRatio = 0.04,
    announceLabel?: string,
    maxScale = MAX_SCALE,
  ): void {
    if (cssW <= 0 || cssH <= 0) return;
    const paddedW = Math.max(240, box.width * (1 + padRatio * 2));
    const paddedH = Math.max(180, box.height * (1 + padRatio * 2));
    const nextScale = Math.min(cssW / paddedW, cssH / paddedH, maxScale);
    cam.scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, nextScale));
    const visW = cssW / cam.scale;
    const visH = cssH / cam.scale;
    cam.x = box.x + box.width / 2 - visW / 2;
    cam.y = box.y + box.height / 2 - visH / 2;
    applyCameraChange();
    if (announceLabel) {
      announceStatus(`${announceLabel}: ${Math.round(cam.scale * 100)}%`);
    }
  }

  function fitTree(announce = false): void {
    fitBox(
      { x: 0, y: 0, width: activeView.width, height: activeView.height },
      0.03,
      announce ? (isAr ? 'عرض الشجرة كاملة' : 'Fit full tree') : undefined,
      1.0,
    );
  }

  function fitCommonLink(announce = false): void {
    if (cssW <= 0 || cssH <= 0) return;
    const box = activeView.commonLinkFocusBox;
    if (!box || data.isSingleStrand) {
      fitTree(announce);
      return;
    }
    const targetW = Math.min(activeView.width, Math.max(640, box.width));
    const targetH = Math.min(activeView.height, Math.max(360, box.height));
    let nextScale = Math.min(cssW / targetW, cssH / targetH, 1.0);
    if (cssW >= 900) {
      nextScale = Math.max(0.8, Math.min(1.0, nextScale));
    }
    cam.scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, nextScale));
    const visW = cssW / cam.scale;
    const visH = cssH / cam.scale;
    cam.x = box.x + box.width / 2 - visW / 2;
    cam.y = box.y + Math.min(box.height * 0.48, visH * 0.48) - visH / 2;
    applyCameraChange();
    if (commonLinkAnchorId) focusedNodeId = commonLinkAnchorId;
    if (announce) {
      announceStatus(
        isAr
          ? `التركيز على المدار: ${Math.round(cam.scale * 100)}%`
          : `Focused Common Link: ${Math.round(cam.scale * 100)}%`,
      );
    }
  }

  function ensureNodeVisible(nodeId: string): void {
    const item = activeNodeMap.get(nodeId);
    if (!item || cssW <= 0 || cssH <= 0) return;
    const visW = cssW / cam.scale;
    const visH = cssH / cam.scale;
    const margin = 48;
    let moved = false;
    if (item.x - margin < cam.x) {
      cam.x = item.x - margin;
      moved = true;
    } else if (item.x + item.def.w + margin > cam.x + visW) {
      cam.x = item.x + item.def.w + margin - visW;
      moved = true;
    }
    if (item.y - margin < cam.y) {
      cam.y = item.y - margin;
      moved = true;
    } else if (item.y + item.def.h + margin > cam.y + visH) {
      cam.y = item.y + item.def.h + margin - visH;
      moved = true;
    }
    if (moved) applyCameraChange();
  }

  function screenToWorld(sx: number, sy: number): { x: number; y: number } {
    return {
      x: cam.x + sx / cam.scale,
      y: cam.y + sy / cam.scale,
    };
  }

  function zoomAtScreenPoint(factor: number, sx: number, sy: number): void {
    if (cssW <= 0 || cssH <= 0) return;
    const wx = cam.x + sx / cam.scale;
    const wy = cam.y + sy / cam.scale;
    const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, cam.scale * factor));
    if (Math.abs(nextScale - cam.scale) < 1e-5) return;
    cam.scale = nextScale;
    cam.x = wx - sx / cam.scale;
    cam.y = wy - sy / cam.scale;
    applyCameraChange();
  }

  function zoomByCenter(factor: number): void {
    zoomAtScreenPoint(factor, cssW / 2, cssH / 2);
    announceStatus(
      isAr
        ? `مستوى التكبير: ${Math.round(cam.scale * 100)}%`
        : `Zoom: ${Math.round(cam.scale * 100)}%`,
    );
  }

  function collectNodeTrace(startId: string, mode: TraceMode): {
    nodes: Set<string>;
    edges: Set<string>;
  } {
    const traceNodes = new Set<string>([startId]);
    const traceEdges = new Set<string>();

    if (mode === 'upstream' || mode === 'both') {
      const queue = [startId];
      const visited = new Set<string>([startId]);
      while (queue.length > 0) {
        const curr = queue.shift() as string;
        for (const p of activeView.parentsById[curr] ?? []) {
          traceNodes.add(p);
          traceEdges.add(`${p}->${curr}`);
          if (!visited.has(p)) {
            visited.add(p);
            queue.push(p);
          }
        }
      }
    }

    if (mode === 'downstream' || mode === 'both') {
      const queue = [startId];
      const visited = new Set<string>([startId]);
      while (queue.length > 0) {
        const curr = queue.shift() as string;
        for (const c of activeView.childrenById[curr] ?? []) {
          traceNodes.add(c);
          traceEdges.add(`${curr}->${c}`);
          if (!visited.has(c)) {
            visited.add(c);
            queue.push(c);
          }
        }
      }
    }

    return { nodes: traceNodes, edges: traceEdges };
  }

  function refreshHighlightAndChrome(): void {
    if (hoveredNodeId && activeNodeMap.has(hoveredNodeId)) {
      const traced = collectNodeTrace(hoveredNodeId, traceMode);
      hasFilter = true;
      hlNodes = traced.nodes;
      hlEdges = traced.edges;
    } else if (hoveredEdgeId && activeEdgeMap.has(hoveredEdgeId)) {
      const e = activeEdgeMap.get(hoveredEdgeId) as ActiveEdge;
      hasFilter = true;
      hlNodes = new Set([e.def.from, e.def.to]);
      hlEdges = new Set([e.def.id]);
    } else if (pinnedRouteId && data.routeMeta[pinnedRouteId]) {
      const chain = data.routeMeta[pinnedRouteId].chain;
      const eSet = new Set<string>();
      for (let i = 0; i < chain.length - 1; i += 1) {
        eSet.add(`${chain[i]}->${chain[i + 1]}`);
      }
      hasFilter = true;
      hlNodes = new Set(chain);
      hlEdges = eSet;
    } else if (pinnedNodeId && activeNodeMap.has(pinnedNodeId)) {
      const traced = collectNodeTrace(pinnedNodeId, traceMode);
      hasFilter = true;
      hlNodes = traced.nodes;
      hlEdges = traced.edges;
    } else if (pinnedEdgeId && activeEdgeMap.has(pinnedEdgeId)) {
      const e = activeEdgeMap.get(pinnedEdgeId) as ActiveEdge;
      hasFilter = true;
      hlNodes = new Set([e.def.from, e.def.to]);
      hlEdges = new Set([e.def.id]);
    } else {
      hasFilter = false;
      hlNodes = new Set();
      hlEdges = new Set();
    }

    viewportEl?.classList.toggle('is-hovering-node', Boolean(hoveredNodeId));
    viewportEl?.classList.toggle('is-hovering-edge', !hoveredNodeId && Boolean(hoveredEdgeId));

    renderVerdict();

    if (allRoutesBtn) {
      const showAll = !pinnedRouteId && !pinnedNodeId && !pinnedEdgeId;
      allRoutesBtn.classList.toggle('is-active', showAll);
      allRoutesBtn.setAttribute('aria-pressed', showAll ? 'true' : 'false');
    }

    if (selectionPillEl && selectionLabelEl) {
      if (pinnedRouteId && data.routeMeta[pinnedRouteId]) {
        const r = data.routeMeta[pinnedRouteId];
        const clsTag = r.classicalStatus ? data.i18n.classicalTags[r.classicalStatus] : '';
        const icmaTag = r.icmaRole ? data.i18n.icmaTags[r.icmaRole] : '';
        const lensPart =
          clsTag || icmaTag
            ? ` (${[clsTag, icmaTag].filter(Boolean).join(' · ')})`
            : r.status
              ? ` (${data.i18n.statusTags[r.status] ?? r.status})`
              : '';
        selectionLabelEl.textContent = `${data.i18n.routePrefix} ${r.id}: ${r.collection}${lensPart}`;
        selectionPillEl.hidden = false;
      } else if (pinnedNodeId && data.nodeLabels[pinnedNodeId]) {
        selectionLabelEl.textContent = `${data.i18n.narratorPrefix}: ${getNodeName(pinnedNodeId)}`;
        selectionPillEl.hidden = false;
      } else if (pinnedEdgeId && edgeDefById.has(pinnedEdgeId)) {
        const e = edgeDefById.get(pinnedEdgeId) as EdgeDef;
        const joinWord = isAr ? ' إلى ' : ' to ';
        selectionLabelEl.textContent = `${data.i18n.edgePrefix}: ${getNodeName(e.from)}${joinWord}${getNodeName(e.to)}`;
        selectionPillEl.hidden = false;
      } else {
        selectionLabelEl.textContent = '';
        selectionPillEl.hidden = true;
      }
    }

    for (const card of Array.from(document.querySelectorAll<HTMLElement>('[data-route-card]'))) {
      card.classList.toggle(
        'is-active',
        Boolean(pinnedRouteId && card.dataset.routeCard === pinnedRouteId),
      );
    }

    requestDraw();
  }

  function drawDotBackground(c: CanvasRenderingContext2D): void {
    c.save();
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = palette.paperCard;
    c.fillRect(0, 0, cssW, cssH);

    // Subtle archival dot-grid aligned with camera world coordinates
    const step = 22 * cam.scale;
    if (step >= 7) {
      const ox = ((-cam.x * cam.scale) % step + step) % step;
      const oy = ((-cam.y * cam.scale) % step + step) % step;
      c.fillStyle = palette.rule;
      const dotR = Math.max(0.65, Math.min(1.15, 0.72 * cam.scale));
      c.beginPath();
      for (let x = ox; x < cssW; x += step) {
        for (let y = oy; y < cssH; y += step) {
          c.moveTo(x + dotR, y);
          c.arc(x, y, dotR, 0, Math.PI * 2);
        }
      }
      c.fill();
    }
    c.restore();
  }

  function traceCubicSegments(c: CanvasRenderingContext2D, segs: CubicSeg[]): void {
    if (segs.length === 0) return;
    c.beginPath();
    c.moveTo(segs[0][0], segs[0][1]);
    for (let i = 0; i < segs.length; i += 1) {
      const s = segs[i];
      c.bezierCurveTo(s[2], s[3], s[4], s[5], s[6], s[7]);
    }
  }

  function drawArrowhead(
    c: CanvasRenderingContext2D,
    seg: CubicSeg,
    color: string,
    scaleSize = 1,
  ): void {
    const [, , , , c2x, c2y, x2, y2] = seg;
    let dx = x2 - c2x;
    let dy = y2 - c2y;
    let len = Math.hypot(dx, dy);
    if (len < 0.01) {
      dx = x2 - seg[0];
      dy = y2 - seg[1];
      len = Math.hypot(dx, dy);
    }
    if (len < 0.01) return;
    const ux = dx / len;
    const uy = dy / len;
    const arrowLen = 7.2 * scaleSize;
    const halfW = 3.6 * scaleSize;
    const bx = x2 - ux * arrowLen;
    const by = y2 - uy * arrowLen;
    const px = -uy * halfW;
    const py = ux * halfW;

    c.fillStyle = color;
    c.beginPath();
    c.moveTo(x2, y2);
    c.lineTo(bx + px, by + py);
    c.lineTo(bx - px, by - py);
    c.closePath();
    c.fill();
  }

  function drawPill(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    label: string,
    fontSpec: string,
    height: number,
    fillColor: string,
    strokeColor: string,
    textColor: string,
    rtl: boolean,
    minW = 36,
    lineW = 1,
  ): void {
    c.save();
    c.font = fontSpec;
    const cacheKey = `${fontSpec}|${label}`;
    let w = pillWidthCache.get(cacheKey);
    if (w === undefined) {
      w = Math.max(minW, Math.ceil(c.measureText(label).width * 1.04 + 16));
      pillWidthCache.set(cacheKey, w);
    }
    roundRectPath(c, cx - w / 2, cy - height / 2, w, height, height / 2);
    c.fillStyle = fillColor;
    c.fill();
    c.strokeStyle = strokeColor;
    c.lineWidth = lineW;
    c.stroke();

    c.fillStyle = textColor;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if ('direction' in c) {
      c.direction = rtl ? 'rtl' : 'ltr';
    }
    c.fillText(label, cx, cy + 0.5);
    c.restore();
  }

  function drawEdge(
    c: CanvasRenderingContext2D,
    edge: ActiveEdge,
    isActive: boolean,
    isDimmed: boolean,
    drawDetail: boolean,
  ): void {
    const { def, geom } = edge;
    const segs = geom.s;
    if (segs.length === 0) return;

    const strokeColor = def.isBroken
      ? palette.gradeColors.matruk
      : def.isTadlis
        ? palette.edgeTadlis
        : isActive
          ? palette.edgeActive
          : def.isUncounted
            ? palette.inkMuted
            : palette.edgeRest;

    const baseWidth = isActive
      ? def.isUncounted
        ? 2.4
        : 2.5
      : def.isUncounted
        ? 1.9
        : 1.5;
    // Keep edges visible at very low zoom without becoming heavy hairballs
    const strokeW = Math.max(baseWidth, 0.85 / cam.scale);

    c.save();
    c.globalAlpha = isDimmed ? 0.18 : 1;

    // Optional halo behind active traced edges for clean visual separation
    if (isActive && drawDetail) {
      traceCubicSegments(c, segs);
      c.strokeStyle = palette.paperCard;
      c.lineWidth = strokeW + 3.6;
      c.lineCap = 'round';
      c.setLineDash([]);
      c.globalAlpha = 0.88;
      c.stroke();
      c.globalAlpha = 1;
    }

    traceCubicSegments(c, segs);
    c.strokeStyle = strokeColor;
    c.lineWidth = strokeW;
    if (def.isUncounted && !def.isBroken) {
      c.lineCap = 'butt';
      c.setLineDash([4, 5]);
    } else if (def.isBroken) {
      c.lineCap = 'round';
      c.setLineDash([3, 4]);
    } else if (def.isTadlis) {
      c.lineCap = 'round';
      c.setLineDash([5, 4]);
    } else {
      c.lineCap = 'round';
      c.setLineDash([]);
    }
    c.stroke();
    c.setLineDash([]);

    if (!def.isBroken) {
      const lastSeg = segs[segs.length - 1];
      const arrowColor =
        def.isUncounted && isActive && !def.isTadlis ? palette.inkDark : strokeColor;
      drawArrowhead(c, lastSeg, arrowColor, isActive ? 1.1 : 1.0);
    }

    if (drawDetail) {
      if (def.isBroken) {
        c.fillStyle = palette.paperCard;
        c.strokeStyle = palette.gradeColors.matruk;
        c.lineWidth = 1.6;
        c.beginPath();
        c.arc(geom.x1, geom.y1, 3.8, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.beginPath();
        c.arc(geom.x2, geom.y2, 3.8, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        drawPill(
          c,
          geom.gx,
          geom.gy,
          `// ${data.gapLabel}`,
          `700 9px ${isRtl ? palette.fontUiAr : palette.fontUiEn}`,
          18,
          palette.paperCard,
          palette.gradeColors.matruk,
          palette.gradeColors.matruk,
          isRtl,
          46,
          1,
        );
      } else if (def.isTadlis && !(isActive && def.termLabel)) {
        // Tadlis amber diamond with «عن»
        c.save();
        c.translate(geom.mx, geom.my);
        c.beginPath();
        c.moveTo(0, -13);
        c.lineTo(15, 0);
        c.lineTo(0, 13);
        c.lineTo(-15, 0);
        c.closePath();
        c.fillStyle = palette.gradeWashes.weak;
        c.fill();
        c.strokeStyle = palette.edgeTadlis;
        c.lineWidth = 1.25;
        c.stroke();
        c.font = `700 9.8px ${palette.fontArProse}`;
        c.fillStyle = palette.edgeTadlis;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        if ('direction' in c) c.direction = 'rtl';
        c.fillText('عن', 0, 0.5);
        c.restore();
      }

      if (!def.isBroken && def.termLabel && isActive) {
        drawPill(
          c,
          geom.mx,
          geom.my,
          def.termLabel,
          `700 10.6px ${palette.fontArProse}`,
          20,
          def.isTadlis ? palette.gradeWashes.weak : palette.paperCard,
          def.isTadlis ? palette.edgeTadlis : palette.accent,
          def.isTadlis ? palette.edgeTadlis : palette.accentText,
          true,
          36,
          1.1,
        );
      }

      if (def.isUncounted && def.statusLabel) {
        drawPill(
          c,
          geom.x2,
          geom.y2 - 20,
          def.statusLabel,
          `700 10px ${isRtl ? palette.fontUiAr : palette.fontUiEn}`,
          17,
          palette.paperCard,
          palette.inkMuted,
          palette.inkSoft,
          isRtl,
          56,
          1,
        );
      }
    }

    c.restore();
  }

  function drawNode(
    c: CanvasRenderingContext2D,
    item: ActiveNode,
    isActive: boolean,
    isDimmed: boolean,
    isSelectedOrFocused: boolean,
    drawFullDetail: boolean,
  ): void {
    const { def, x, y } = item;
    const { w, h, grade } = def;
    const gradeColor = palette.gradeColors[grade] ?? palette.inkSoft;
    const gradeWash = palette.gradeWashes[grade] ?? palette.paperDeep;
    const isHovered = hoveredNodeId === def.id;

    c.save();
    c.globalAlpha = isDimmed ? 0.28 : 1;

    // Soft outer highlight ring on pinned / keyboard-focused narrator
    if (isSelectedOrFocused) {
      roundRectPath(c, x - 3.5, y - 3.5, w + 7, h + 7, 7);
      c.strokeStyle = palette.edgeActive;
      c.lineWidth = Math.max(2, 1.5 / cam.scale);
      c.globalAlpha = isDimmed ? 0.28 : 0.42;
      c.stroke();
      c.globalAlpha = isDimmed ? 0.28 : 1;
    }

    // Dashed outer ring for Partial Common Link (PCL)
    if (def.isPcl) {
      roundRectPath(c, x - 3, y - 3, w + 6, h + 6, 6);
      c.strokeStyle = palette.accent;
      c.lineWidth = 1.2;
      c.setLineDash([4, 3]);
      c.stroke();
      c.setLineDash([]);
    }

    // Main card box
    roundRectPath(c, x, y, w, h, 4);
    c.fillStyle = isActive || isHovered
      ? palette.paperBase
      : def.isProphet
        ? palette.gradeWashes.prophet
        : palette.paperCard;
    c.fill();

    let borderColor = palette.edgeRest;
    let borderW = 1.2;
    if (isActive || isHovered) {
      borderColor = palette.edgeActive;
      borderW = 2.2;
    } else if (def.isProphet) {
      borderColor = palette.gradeColors.prophet;
      borderW = 1.7;
    } else if (def.isCl) {
      borderColor = palette.accent;
      borderW = 1.8;
    } else if (def.isUncounted) {
      borderColor = palette.inkMuted;
      borderW = 1.2;
    }
    c.strokeStyle = borderColor;
    c.lineWidth = Math.max(borderW, 0.7 / cam.scale);
    if (def.isUncounted && !isActive && !isHovered) {
      c.setLineDash([2, 4]);
    }
    c.stroke();
    c.setLineDash([]);

    // Inner double frame for CL / Prophet
    if ((def.isCl || def.isProphet) && drawFullDetail) {
      roundRectPath(c, x + 3, y + 3, w - 6, h - 6, 2.5);
      c.strokeStyle = def.isProphet ? palette.gradeColors.prophet : palette.accent;
      c.lineWidth = 1;
      c.stroke();
    }

    // Accent rail (left in LTR, right in RTL)
    const railX = isRtl ? x + w - 4 : x;
    c.fillStyle = gradeColor;
    roundRectPath(c, railX, y, 4, h, 1.5);
    c.fill();

    if (!drawFullDetail) {
      // Crisp low-zoom overview: compact badge dot + lightweight readable label
      const dotX = isRtl ? x + w - 16 : x + 16;
      c.fillStyle = gradeColor;
      c.beginPath();
      c.arc(dotX, y + 18, 4.5, 0, Math.PI * 2);
      c.fill();

      c.font = `600 13px ${isRtl ? palette.fontArProse : palette.fontUiEn}`;
      c.fillStyle = palette.inkDark;
      c.textAlign = isRtl ? 'right' : 'left';
      c.textBaseline = 'middle';
      if ('direction' in c) c.direction = isRtl ? 'rtl' : 'ltr';
      const label = truncateText(c, isRtl ? def.nameAr : def.nameEn, w - 34);
      c.fillText(label, isRtl ? x + w - 28 : x + 28, y + h / 2 + 4);
      c.restore();
      return;
    }

    // Full-detail node card
    const chipLabel = data.gradeShortLabels[grade] ?? grade;
    const chipFont = `600 ${isRtl ? '9.6px' : '9.2px'} ${isRtl ? palette.fontUiAr : palette.fontUiEn}`;
    c.font = chipFont;
    const chipW = Math.max(52, Math.min(126, Math.ceil(c.measureText(chipLabel).width + 24)));
    const chipX = isRtl ? x + w - 10 - chipW : x + 10;
    const chipY = y + 7;

    roundRectPath(c, chipX, chipY, chipW, 16, 3);
    c.fillStyle = gradeWash;
    c.fill();

    const iconCx = isRtl ? chipX + chipW - 9 : chipX + 9;
    drawGradeIcon(c, grade, iconCx, chipY + 8, gradeColor, palette.paperCard);

    c.fillStyle = gradeColor;
    c.textAlign = isRtl ? 'right' : 'left';
    c.textBaseline = 'middle';
    if ('direction' in c) c.direction = isRtl ? 'rtl' : 'ltr';
    c.fillText(chipLabel, isRtl ? chipX + chipW - 19 : chipX + 19, chipY + 8.3);

    // Subtle route-count dot badge in top corner opposite grade chip (when > 1 route)
    if (def.routeCount > 0 && w >= 180) {
      const rcText = `${def.routeCount}`;
      const rcFont = `600 8.5px ${palette.fontUiEn}`;
      c.font = rcFont;
      const rcW = Math.max(18, Math.ceil(c.measureText(rcText).width + 10));
      const rcX = isRtl ? x + 9 : x + w - rcW - 9;
      roundRectPath(c, rcX, chipY + 0.5, rcW, 15, 7.5);
      c.fillStyle = palette.paperDeep;
      c.fill();
      c.fillStyle = palette.inkSoft;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      if ('direction' in c) c.direction = 'ltr';
      c.fillText(rcText, rcX + rcW / 2, chipY + 8.3);
    }

    // Name lines (English + Arabic support)
    const padStart = isRtl ? x + w - 12 : x + 12;
    const maxNameW = w - 22;
    const lines = def.lines;
    const showSubAr = !isRtl && lines.length === 1 && Boolean(def.nameAr);
    const primaryFont = isRtl
      ? `700 12.6px ${palette.fontArProse}`
      : `600 11.4px ${palette.fontUiEn}`;
    c.font = primaryFont;
    c.fillStyle = palette.inkDark;
    c.textAlign = isRtl ? 'right' : 'left';
    c.textBaseline = 'alphabetic';
    if ('direction' in c) c.direction = isRtl ? 'rtl' : 'ltr';

    if (lines.length >= 2) {
      c.fillText(truncateText(c, lines[0], maxNameW), padStart, y + 35);
      c.fillText(truncateText(c, lines[1], maxNameW), padStart, y + 48.5);
    } else if (lines.length === 1) {
      c.fillText(truncateText(c, lines[0], maxNameW), padStart, showSubAr ? y + 36 : y + 41);
      if (showSubAr) {
        c.font = `400 11px ${palette.fontArProse}`;
        c.fillStyle = palette.inkSoft;
        c.textAlign = 'left';
        if ('direction' in c) c.direction = 'rtl';
        c.fillText(truncateText(c, def.nameAr, maxNameW), padStart, y + 51.5);
      }
    }

    // Role tag (CL / PCL)
    const metaY = y + h - 9;
    let tagReserve = 0;
    if (def.roleTag) {
      const tagFont = `700 8.6px ${isRtl ? palette.fontUiAr : palette.fontUiEn}`;
      c.font = tagFont;
      const tagW = Math.max(24, Math.ceil(c.measureText(def.roleTag).width + 10));
      tagReserve = tagW + 6;
      const tagX = isRtl ? x + 9 : x + w - tagW - 9;
      roundRectPath(c, tagX, metaY - 11.5, tagW, 14.5, 2.5);
      c.fillStyle = def.isCl ? palette.accentSoft : palette.paperCard;
      c.fill();
      c.strokeStyle = palette.accent;
      c.lineWidth = 0.9;
      if (def.isPcl) c.setLineDash([2.5, 2]);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = palette.accentText;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      if ('direction' in c) c.direction = isRtl ? 'rtl' : 'ltr';
      c.fillText(def.roleTag, tagX + tagW / 2, metaY - 4);
    }

    // Bottom meta: death year + compact route count
    const unit = def.routeCount === 1
      ? data.i18n.routeCountSingle
      : data.i18n.routeCountUnit;
    const metaText = `${def.death} · ${def.routeCount} ${unit}`;
    const metaFont = `400 ${isRtl ? '9.8px' : '9.4px'} ${isRtl ? palette.fontUiAr : palette.fontUiEn}`;
    c.font = metaFont;
    c.fillStyle = palette.inkMuted;
    c.textAlign = isRtl ? 'right' : 'left';
    c.textBaseline = 'alphabetic';
    if ('direction' in c) c.direction = isRtl ? 'rtl' : 'ltr';
    const maxMetaW = w - 22 - tagReserve;
    const finalMeta = c.measureText(metaText).width <= maxMetaW ? metaText : def.death;
    c.fillText(truncateText(c, finalMeta, maxMetaW), padStart, metaY);

    c.restore();
  }

  function draw(): void {
    if (!ctx || cssW <= 0 || cssH <= 0) return;

    drawDotBackground(ctx);

    const pad = 80 / cam.scale + 48;
    const minX = cam.x - pad;
    const minY = cam.y - pad;
    const maxX = cam.x + cssW / cam.scale + pad;
    const maxY = cam.y + cssH / cam.scale + pad;

    const drawEdgePills = cam.scale >= LOD_PILLS_MIN_SCALE;
    const drawNodeDetail = cam.scale >= LOD_DETAIL_MIN_SCALE;

    ctx.save();
    ctx.setTransform(
      dpr * cam.scale,
      0,
      0,
      dpr * cam.scale,
      -cam.x * cam.scale * dpr,
      -cam.y * cam.scale * dpr,
    );

    // 1. Edges: culled inactive pass, then active pass on top
    const activeEdgeQueue: ActiveEdge[] = [];
    for (let i = 0; i < activeEdges.length; i += 1) {
      const edge = activeEdges[i];
      const b = edge.geom.b;
      if (b[2] < minX || b[0] > maxX || b[3] < minY || b[1] > maxY) continue;
      if (hasFilter && hlEdges.has(edge.def.id)) {
        activeEdgeQueue.push(edge);
      } else {
        drawEdge(ctx, edge, false, hasFilter, drawEdgePills);
      }
    }
    for (let i = 0; i < activeEdgeQueue.length; i += 1) {
      drawEdge(ctx, activeEdgeQueue[i], true, false, drawEdgePills);
    }

    // 2. Nodes: culled inactive pass, then active pass on top
    const activeNodeQueue: ActiveNode[] = [];
    for (let i = 0; i < activeNodes.length; i += 1) {
      const item = activeNodes[i];
      if (
        item.x + item.def.w < minX ||
        item.x > maxX ||
        item.y + item.def.h < minY ||
        item.y > maxY
      ) {
        continue;
      }
      if (hasFilter && hlNodes.has(item.def.id)) {
        activeNodeQueue.push(item);
      } else {
        const isSel = pinnedNodeId === item.def.id || focusedNodeId === item.def.id;
        drawNode(ctx, item, false, hasFilter, isSel, drawNodeDetail);
      }
    }
    for (let i = 0; i < activeNodeQueue.length; i += 1) {
      const item = activeNodeQueue[i];
      const isSel = pinnedNodeId === item.def.id || focusedNodeId === item.def.id;
      drawNode(ctx, item, true, false, isSel, drawNodeDetail);
    }

    ctx.restore();
  }

  // Hit-testing in world coordinates using spatial grid for nodes & bbox+bezier distance for edges
  function hitTestNode(wx: number, wy: number): string | null {
    const gx = Math.floor(wx / GRID_CELL);
    const gy = Math.floor(wy / GRID_CELL);
    const bucket = spatialGrid.get(cellKey(gx, gy));
    if (!bucket) return null;
    for (let i = bucket.length - 1; i >= 0; i -= 1) {
      const item = bucket[i];
      if (
        wx >= item.x &&
        wx <= item.x + item.def.w &&
        wy >= item.y &&
        wy <= item.y + item.def.h
      ) {
        return item.def.id;
      }
    }
    return null;
  }

  function hitTestEdge(wx: number, wy: number): string | null {
    const tol = Math.max(8, 10 / cam.scale);
    const tolSq = tol * tol;
    let bestId: string | null = null;
    let bestDistSq = tolSq;
    for (let i = 0; i < activeEdges.length; i += 1) {
      const edge = activeEdges[i];
      const b = edge.geom.b;
      if (
        wx < b[0] - tol ||
        wx > b[2] + tol ||
        wy < b[1] - tol ||
        wy > b[3] + tol
      ) {
        continue;
      }
      const segs = edge.geom.s;
      for (let s = 0; s < segs.length; s += 1) {
        const dSq = pointToCubicDistSq(wx, wy, segs[s], 12);
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestId = edge.def.id;
        }
      }
    }
    return bestId;
  }

  // Anchor capture/restore when switching between counted and all routes
  const sharedNodeIds: string[] = [];
  if (data.fullView) {
    for (const ids of Object.values(data.countedView.peerOrderByTier)) {
      for (const id of ids) sharedNodeIds.push(id);
    }
  }
  const sharedNodeIdSet = new Set<string>(sharedNodeIds);

  function captureViewAnchor(): { nodeId: string; x: number; y: number } | null {
    if (sharedNodeIds.length === 0 || cssW <= 0 || cssH <= 0) return null;
    const visW = cssW / cam.scale;
    const visH = cssH / cam.scale;

    if (pinnedNodeId && sharedNodeIdSet.has(pinnedNodeId)) {
      const item = activeNodeMap.get(pinnedNodeId);
      if (
        item &&
        item.x + item.def.w >= cam.x &&
        item.x <= cam.x + visW &&
        item.y + item.def.h >= cam.y &&
        item.y <= cam.y + visH
      ) {
        return { nodeId: pinnedNodeId, x: item.x, y: item.y };
      }
    }

    const cx = cam.x + visW / 2;
    const cy = cam.y + visH / 2;
    let bestId = '';
    let bestX = 0;
    let bestY = 0;
    let bestDistSq = Number.POSITIVE_INFINITY;
    for (const id of sharedNodeIds) {
      const item = activeNodeMap.get(id);
      if (!item) continue;
      const dx = item.x + item.def.w / 2 - cx;
      const dy = item.y + item.def.h / 2 - cy;
      const dSq = dx * dx + dy * dy;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestId = id;
        bestX = item.x;
        bestY = item.y;
      }
    }
    return bestId ? { nodeId: bestId, x: bestX, y: bestY } : null;
  }

  function restoreViewAnchor(anchor: { nodeId: string; x: number; y: number } | null): void {
    if (!anchor) return;
    const nextItem = activeNodeMap.get(anchor.nodeId);
    if (!nextItem) return;
    cam.x += nextItem.x - anchor.x;
    cam.y += nextItem.y - anchor.y;
    applyCameraChange();
  }

  function setRouteView(next: RouteView): void {
    const full = data.fullView;
    if (!full || next === routeView) return;
    routeView = next;
    rootEl?.setAttribute('data-route-view', next);
    activeView = next === 'all' ? full : data.countedView;
    rebuildActiveGraph();

    hoveredNodeId = null;
    hoveredEdgeId = null;
    if (next === 'counted') {
      if (pinnedNodeId && !activeNodeMap.has(pinnedNodeId)) pinnedNodeId = null;
      if (pinnedRouteId && data.routeMeta[pinnedRouteId]?.status) pinnedRouteId = null;
      if (pinnedEdgeId && activeEdgeMap.get(pinnedEdgeId)?.def.isUncounted) pinnedEdgeId = null;
      if (focusedNodeId && !activeNodeMap.has(focusedNodeId)) {
        focusedNodeId = data.initialFocusNodeId;
      }
    }

    const showing = next === 'all';
    for (const btn of uncountedToggles) {
      btn.setAttribute('aria-pressed', showing ? 'true' : 'false');
      btn.textContent = showing ? data.i18n.uncounted.hide : data.i18n.uncounted.show;
    }
    for (const note of uncountedNotes) {
      note.textContent = showing ? data.i18n.uncounted.noteShown : data.i18n.uncounted.noteHidden;
    }
    if (allRoutesBtn) {
      allRoutesBtn.textContent = showing ? data.i18n.allRoutesLabel : data.i18n.countedRoutesLabel;
    }
    window.dispatchEvent(new CustomEvent('tracehadith:route-view', { detail: { view: next } }));
  }

  function renderVerdict(): void {
    if (!verdictEl) return;
    const route = pinnedRouteId ? data.routeMeta[pinnedRouteId] : null;
    const verdict = route?.verdict;
    verdictEl.hidden = !verdict;
    if (!route || !verdict) return;
    verdictEl.dataset.status = route.status ?? 'rejected';
    const clsSlot = verdictEl.querySelector<HTMLElement>('[data-verdict-classical]');
    if (clsSlot) {
      const clsKey = route.classicalStatus ?? '';
      const clsText = data.i18n.classicalTags[clsKey] ?? '';
      clsSlot.hidden = !clsText;
      clsSlot.textContent = clsText ? `${data.i18n.classicalLensLabel}: ${clsText}` : '';
      clsSlot.className = 'classical-status-badge';
      if (clsKey) clsSlot.setAttribute('data-classical-status', clsKey);
      clsSlot.title = data.i18n.classicalTooltips[clsKey] ?? '';
    }
    const icmaSlot = verdictEl.querySelector<HTMLElement>('[data-verdict-icma]');
    if (icmaSlot) {
      const icmaKey = route.icmaRole ?? '';
      const icmaText = data.i18n.icmaTags[icmaKey] ?? '';
      icmaSlot.hidden = !icmaText;
      icmaSlot.textContent = icmaText ? `${data.i18n.icmaLensLabel}: ${icmaText}` : '';
      icmaSlot.className = 'icma-role-badge';
      if (icmaKey) icmaSlot.setAttribute('data-icma-role', icmaKey);
      icmaSlot.title = data.i18n.icmaTooltips[icmaKey] ?? '';
    }
    const put = (selector: string, text: string): void => {
      const target = verdictEl.querySelector<HTMLElement>(selector);
      if (!target) return;
      target.textContent = text;
      target.hidden = !text;
    };
    put('.atlas-verdict-title', `${route.id}: ${verdict.title}`);
    put('.atlas-verdict-summary', verdict.summary);
    put('.atlas-verdict-critics', verdict.critics ? `${data.i18n.criticsLabel} ${verdict.critics}` : '');
    put('.atlas-verdict-note', verdict.note);
  }

  function syncUrlParams(): void {
    const url = new URL(window.location.href);
    url.searchParams.delete('node');
    url.searchParams.delete('route');
    if (pinnedNodeId) url.searchParams.set('node', pinnedNodeId);
    else if (pinnedRouteId) url.searchParams.set('route', pinnedRouteId);
    window.history.replaceState(null, '', url.toString());
  }

  function setTraceMode(nextMode: TraceMode): void {
    traceMode = nextMode;
    for (const btn of traceButtons) {
      const active = btn.dataset.traceMode === nextMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    refreshHighlightAndChrome();
    announceStatus(
      isAr
        ? `اتجاه التتبع: ${nextMode === 'upstream' ? 'إلى الأصل' : nextMode === 'downstream' ? 'إلى المصنِّف' : 'كلاهما'}`
        : `Trace direction: ${nextMode}`,
    );
  }

  function syncBodyScrollLock(): void {
    const shouldLock = isDrawerOpen || isFullscreen;
    if (shouldLock && savedBodyOverflow === null) {
      savedBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    } else if (!shouldLock && savedBodyOverflow !== null) {
      document.body.style.overflow = savedBodyOverflow;
      savedBodyOverflow = null;
    }
  }

  function loadSidecarBios(): Promise<SidecarPayload> {
    if (sidecarCache) return Promise.resolve(sidecarCache);
    if (sidecarPromise) return sidecarPromise;
    sidecarPromise = fetch(biosUrl, { credentials: 'same-origin' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SidecarPayload>;
      })
      .then((json) => {
        sidecarCache = json;
        return json;
      })
      .catch((err) => {
        sidecarPromise = null;
        throw err;
      });
    return sidecarPromise;
  }

  function formatNarratorDeath(n: SidecarNarrator): string {
    if (typeof n.death_ah === 'number' && Number.isFinite(n.death_ah)) {
      const base = `${data.i18n.narratorDPrefix}${n.death_ah}${data.i18n.narratorDSuffix}`;
      const extra = isAr ? n.death_note_ar : n.death_note_en;
      return extra && extra.length > base.length ? extra : base;
    }
    if (n.grade === 'prophet') return isAr ? 'توفي سنة 11 هـ' : 'd. 11 AH';
    return (isAr ? n.death_note_ar : n.death_note_en) || data.i18n.deathUnknown;
  }

  function getDrawerFocusable(): HTMLElement[] {
    if (!drawerEl) return [];
    const selector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(drawerEl.querySelectorAll<HTMLElement>(selector)).filter(
      (node) =>
        !node.hidden &&
        node.getAttribute('aria-hidden') !== 'true' &&
        node.getClientRects().length > 0,
    );
  }

  function showDrawerShell(nodeId: string): void {
    if (!drawerEl || !drawerBackdrop || !drawerTitleEl || !drawerSubEl) return;
    drawerNodeId = nodeId;
    if (data.nodeLabels[nodeId]) {
      drawerTitleEl.textContent = getNodeName(nodeId);
      drawerSubEl.textContent = '';
      drawerSubEl.setAttribute('dir', isAr ? 'ltr' : 'rtl');
      drawerSubEl.setAttribute('lang', isAr ? 'en' : 'ar');
    }

    if (!isDrawerOpen) {
      const active = document.activeElement;
      if (
        !lastFocusedTrigger &&
        active &&
        active !== document.body &&
        !drawerEl.contains(active) &&
        active instanceof HTMLElement
      ) {
        lastFocusedTrigger = active;
      }
      isDrawerOpen = true;
      syncBodyScrollLock();
    }

    drawerEl.classList.add('is-open');
    drawerEl.setAttribute('aria-hidden', 'false');
    drawerBackdrop.classList.add('is-open');
    drawerBackdrop.setAttribute('aria-hidden', 'false');
    drawerCloseBtn?.focus();
  }

  function renderDrawerContent(
    nodeId: string,
    payload: SidecarPayload,
    contextEdge?: EdgeDef | null,
  ): void {
    const n = payload.narrators[nodeId];
    if (!n || !drawerTitleEl || !drawerSubEl || !drawerBodyEl) return;

    drawerTitleEl.textContent = isAr ? n.name_ar : n.name_en;
    drawerSubEl.textContent = isAr ? n.name_en : n.name_ar;
    drawerBodyEl.replaceChildren();

    // 1. Grade & Role
    const topSection = el('section', 'drawer-section');
    const badgeRow = el('div', 'drawer-badge-row');
    const gradeLabel = isAr ? n.grade_label_ar : n.grade_label_en;
    const gradeBadge = el('span', 'grade-badge', gradeLabel);
    gradeBadge.setAttribute('data-grade', n.grade);
    badgeRow.appendChild(gradeBadge);

    if (n.role === 'common_link' || n.role === 'partial_common_link') {
      badgeRow.appendChild(el('span', 'grade-badge', data.i18n.roleNames[n.role] ?? n.role));
    }
    topSection.appendChild(badgeRow);
    if (n.status && n.status !== 'counted') {
      topSection.appendChild(el('p', 'drawer-uncounted-note', data.i18n.onlyUncountedNote));
    }

    const profileHref = isAr ? n.profile_href_ar : n.profile_href_en;
    if (profileHref) {
      const profileBtn = el(
        'a',
        'drawer-profile-btn',
        isAr ? 'عرض الترجمة الكاملة ←' : 'View full narrator profile →',
      );
      profileBtn.href = profileHref;
      topSection.appendChild(profileBtn);
    }

    if (n.tadlis_flag || contextEdge?.isTadlis) {
      const box = el('div', 'drawer-tadlis-note');
      box.appendChild(el('strong', undefined, `${data.i18n.tadlisWarningTitle}: `));
      const noteText =
        (isAr ? n.tadlis_note_ar : n.tadlis_note_en) ||
        (contextEdge?.isTadlis ? data.i18n.tadlisEdgeNote : data.i18n.tadlisNarratorNote);
      box.appendChild(document.createTextNode(noteText));
      topSection.appendChild(box);
    }

    const metaGrid = el('dl', 'drawer-meta-grid');
    const addMeta = (term: string, val: string, rtlVal = false): void => {
      const wrap = el('div');
      wrap.appendChild(el('dt', undefined, term));
      const dd = el('dd', undefined, val);
      if (rtlVal) dd.setAttribute('dir', 'rtl');
      wrap.appendChild(dd);
      metaGrid.appendChild(wrap);
    };

    addMeta(data.i18n.deathLabel, formatNarratorDeath(n), isAr);
    addMeta(
      data.i18n.regionLabel,
      (isAr ? n.region_ar : n.region_en) || data.i18n.regionUnknown,
      isAr,
    );
    let layerVal = isAr ? n.tabaqah_ar : n.tabaqah_en;
    if (!layerVal && n.tabaqah !== null && n.tabaqah !== undefined) {
      layerVal = `${data.i18n.layerPrefix} ${n.tabaqah}`;
    }
    addMeta(data.i18n.layerLabel, layerVal || data.i18n.regionUnknown, isAr);
    addMeta(
      data.i18n.roleLabel,
      data.i18n.roleNames[n.role] ?? data.i18n.roleNames.transmitter,
      isAr,
    );
    topSection.appendChild(metaGrid);
    drawerBodyEl.appendChild(topSection);

    // 2. Verdict & Bio
    const rulingSection = el('section', 'drawer-section');
    rulingSection.appendChild(el('h4', 'drawer-section-heading', data.i18n.verdictSection));

    if (n.verdict_ar) {
      const card = el('div', 'verdict-card');
      card.setAttribute('data-grade', n.grade);
      card.appendChild(el('p', 'verdict-critic', data.i18n.classicalRulingLabel));
      const p = el('p', 'verdict-ruling ar-prose', n.verdict_ar);
      p.setAttribute('dir', 'rtl');
      p.setAttribute('lang', 'ar');
      card.appendChild(p);
      rulingSection.appendChild(card);
    }

    const bio = isAr ? n.notes_ar : n.notes_en;
    if (bio) rulingSection.appendChild(el('p', 'drawer-bio-text', bio));

    const src = isAr ? n.grade_source_ar : n.grade_source_en;
    if (src) {
      rulingSection.appendChild(el('p', 'drawer-source-note', `${data.i18n.sourceLabel} ${src}`));
    }

    if (Array.isArray(n.verdicts) && n.verdicts.length > 0) {
      const wrap = el('div', 'drawer-verdicts');
      for (const v of n.verdicts) {
        const vCard = el('div', 'verdict-card');
        vCard.setAttribute('data-grade', n.grade);
        vCard.appendChild(el('p', 'verdict-critic', isAr ? v.critic_ar : v.critic_en));
        vCard.appendChild(el('p', 'verdict-ruling', isAr ? v.ruling_ar : v.ruling_en));
        wrap.appendChild(vCard);
      }
      rulingSection.appendChild(wrap);
    }
    drawerBodyEl.appendChild(rulingSection);

    // 3. Teachers & Students
    const addRelSection = (heading: string, ids: string[]): void => {
      const sec = el('section', 'drawer-section');
      sec.appendChild(el('h4', 'drawer-section-heading', heading));
      if (ids.length === 0) {
        sec.appendChild(el('p', 'drawer-empty-note', data.i18n.noItems));
      } else {
        const list = el('div', 'drawer-chip-list');
        for (const id of ids) {
          const btn = el('button', 'drawer-nav-chip', getNodeName(id));
          btn.type = 'button';
          if (data.nodeLabels[id]) btn.setAttribute('data-grade', getNodeGrade(id));
          btn.addEventListener('click', () => selectNarrator(id, true, false));
          list.appendChild(btn);
        }
        sec.appendChild(list);
      }
      drawerBodyEl.appendChild(sec);
    };

    addRelSection(data.i18n.teachersHeading, activeView.parentsById[nodeId] ?? []);
    addRelSection(data.i18n.studentsHeading, activeView.childrenById[nodeId] ?? []);

    // 4. Routes
    const routesSec = el('section', 'drawer-section');
    routesSec.appendChild(el('h4', 'drawer-section-heading', data.i18n.routesHeading));
    const rIds = n.routeIds ?? [];
    if (rIds.length === 0) {
      routesSec.appendChild(el('p', 'drawer-empty-note', data.i18n.noItems));
    } else {
      const ul = el('ul', 'drawer-route-list');
      for (const rid of rIds) {
        const rMeta = payload.routeMeta?.[rid];
        const slimR = data.routeMeta[rid];
        if (!slimR && !rMeta) continue;
        const li = el('li');
        const btn = el('button', 'drawer-route-btn');
        btn.type = 'button';
        const col = rMeta ? (isAr ? rMeta.collection_ar : rMeta.collection_en) : slimR.collection;
        btn.appendChild(el('span', 'drawer-route-btn-head', `${rid}: ${col}`));
        if (slimR?.classicalStatus || slimR?.icmaRole) {
          const badgeRowEl = el('span', 'dual-lens-badge-row drawer-route-badges');
          if (slimR.classicalStatus && data.i18n.classicalTags[slimR.classicalStatus]) {
            const clsTag = el(
              'span',
              'classical-status-badge',
              data.i18n.classicalTags[slimR.classicalStatus],
            );
            clsTag.setAttribute('data-classical-status', slimR.classicalStatus);
            clsTag.title = `${data.i18n.classicalLensLabel}: ${data.i18n.classicalTooltips[slimR.classicalStatus] ?? ''}`;
            badgeRowEl.appendChild(clsTag);
          }
          if (slimR.icmaRole && data.i18n.icmaTags[slimR.icmaRole]) {
            const icmaTag = el('span', 'icma-role-badge', data.i18n.icmaTags[slimR.icmaRole]);
            icmaTag.setAttribute('data-icma-role', slimR.icmaRole);
            icmaTag.title = `${data.i18n.icmaLensLabel}: ${data.i18n.icmaTooltips[slimR.icmaRole] ?? ''}`;
            badgeRowEl.appendChild(icmaTag);
          }
          btn.appendChild(badgeRowEl);
        } else if (slimR?.status) {
          const tag = el(
            'span',
            'route-status-tag',
            data.i18n.statusTags[slimR.status] ?? slimR.status,
          );
          tag.setAttribute('data-status', slimR.status);
          btn.appendChild(tag);
        }
        if (rMeta) {
          btn.appendChild(
            el('span', 'drawer-route-btn-meta', isAr ? rMeta.citation_ar : rMeta.citation),
          );
        }
        btn.addEventListener('click', () => {
          closeDrawer(false);
          selectRoute(rid, false);
        });
        li.appendChild(btn);
        ul.appendChild(li);
      }
      routesSec.appendChild(ul);
    }
    drawerBodyEl.appendChild(routesSec);

    // 5. Cross-hadith links
    const occs = n.crossOccurrences ?? [];
    if (occs.length > 0) {
      const crossSec = el('section', 'drawer-section');
      crossSec.appendChild(el('h4', 'drawer-section-heading', data.i18n.crossLinksHeading));
      const ul = el('ul', 'drawer-crosslinks');
      for (const occ of occs) {
        const li = el('li');
        const baseHref = isAr ? occ.href_ar : occ.href_en;
        const a = el('a', undefined, isAr ? occ.title_ar : occ.title_en);
        a.href = `${baseHref}?node=${encodeURIComponent(nodeId)}`;
        li.appendChild(a);
        const unit = occ.route_count === 1 ? data.i18n.routeCountSingle : data.i18n.routeCountUnit;
        li.appendChild(document.createTextNode(` (${occ.route_count} ${unit})`));
        ul.appendChild(li);
      }
      crossSec.appendChild(ul);
      drawerBodyEl.appendChild(crossSec);
    }

    announceStatus(
      isAr
        ? `فُتحت ترجمة الراوي: ${n.name_ar}`
        : `Opened biography for ${n.name_en}`,
    );
  }

  function openDrawer(nodeId: string, contextEdge?: EdgeDef | null): void {
    if (!drawerBodyEl) return;
    showDrawerShell(nodeId);

    if (sidecarCache) {
      renderDrawerContent(nodeId, sidecarCache, contextEdge);
      return;
    }

    drawerBodyEl.replaceChildren(el('p', 'drawer-loading', data.i18n.loadingBio));
    loadSidecarBios()
      .then((payload) => {
        if (drawerNodeId !== nodeId) return;
        renderDrawerContent(nodeId, payload, contextEdge);
      })
      .catch(() => {
        if (drawerNodeId !== nodeId) return;
        const errWrap = el('div', 'drawer-error');
        errWrap.appendChild(el('p', undefined, data.i18n.bioLoadError));
        const retryBtn = el('button', 'atlas-btn', data.i18n.retryLabel);
        retryBtn.type = 'button';
        retryBtn.addEventListener('click', () => openDrawer(nodeId, contextEdge));
        errWrap.appendChild(retryBtn);
        drawerBodyEl.replaceChildren(errWrap);
      });
  }

  function closeDrawer(restoreFocus = true): void {
    if (!drawerEl || !drawerBackdrop) return;
    drawerEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
    drawerBackdrop.classList.remove('is-open');
    drawerBackdrop.setAttribute('aria-hidden', 'true');
    drawerNodeId = null;
    if (isDrawerOpen) {
      isDrawerOpen = false;
      syncBodyScrollLock();
    }
    if (restoreFocus && lastFocusedTrigger) {
      const target = lastFocusedTrigger;
      lastFocusedTrigger = null;
      target.focus({ preventScroll: true });
    } else if (!restoreFocus) {
      lastFocusedTrigger = null;
    }
  }

  function selectNarrator(nodeId: string, shouldOpenDrawer = true, focusViewport = false): void {
    if (!data.nodeLabels[nodeId]) return;
    if (!activeNodeMap.has(nodeId)) {
      setRouteView('all');
      fitCommonLink(false);
      focusViewport = true;
    }
    pinnedNodeId = nodeId;
    focusedNodeId = nodeId;
    pinnedRouteId = null;
    pinnedEdgeId = null;
    hoveredNodeId = null;
    hoveredEdgeId = null;
    if (focusViewport) ensureNodeVisible(nodeId);
    refreshHighlightAndChrome();
    syncUrlParams();
    if (shouldOpenDrawer) {
      openDrawer(nodeId, null);
    } else {
      announceStatus(
        isAr
          ? `تم تحديد الراوي: ${getNodeName(nodeId)}`
          : `Selected narrator: ${getNodeName(nodeId)}`,
      );
    }
  }

  function selectRoute(routeId: string, scrollIntoView = false): void {
    const r = data.routeMeta[routeId];
    if (!r) return;
    if (r.status) setRouteView('all');
    pinnedRouteId = routeId;
    pinnedNodeId = null;
    pinnedEdgeId = null;
    hoveredNodeId = null;
    hoveredEdgeId = null;
    refreshHighlightAndChrome();
    const box = activeView.routeFocusBoxes[routeId];
    if (box) fitBox(box, 0.05);
    else fitTree();
    syncUrlParams();
    announceStatus(
      isAr
        ? `تم تحديد الطريق ${r.id}: ${r.collection}`
        : `Selected route ${r.id}: ${r.collection}`,
    );
    if (scrollIntoView) {
      rootEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function clearSelection(): void {
    pinnedNodeId = null;
    pinnedRouteId = null;
    pinnedEdgeId = null;
    hoveredNodeId = null;
    hoveredEdgeId = null;
    refreshHighlightAndChrome();
    syncUrlParams();
    announceStatus(isAr ? 'تم مسح التحديد' : 'Selection cleared');
  }

  function setFullscreen(next: boolean): void {
    if (!shellEl) return;
    isFullscreen = next;
    shellEl.classList.toggle('is-fullscreen', next);
    hideWheelHint();
    if (canvasHintEl) {
      canvasHintEl.textContent = next ? data.i18n.hintFullscreen : data.i18n.hintEmbedded;
    }
    if (fullscreenBtn) {
      fullscreenBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
      fullscreenBtn.textContent = next ? data.i18n.exitFullscreen : data.i18n.enterFullscreen;
    }
    syncBodyScrollLock();

    window.requestAnimationFrame(() => {
      syncCanvasSize();
      if (next) {
        if (pinnedRouteId && activeView.routeFocusBoxes[pinnedRouteId]) {
          fitBox(activeView.routeFocusBoxes[pinnedRouteId], 0.05);
        } else {
          fitCommonLink(false);
        }
        fullscreenBtn?.focus({ preventScroll: true });
      } else {
        clampCamera();
        updateZoomReadout();
        requestDraw();
      }
    });
  }

  // Toolbar controls
  allRoutesBtn?.addEventListener('click', () => clearSelection());

  for (const btn of traceButtons) {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.traceMode as TraceMode | undefined;
      if (mode === 'upstream' || mode === 'downstream' || mode === 'both') {
        setTraceMode(mode);
      }
    });
  }

  focusClBtn?.addEventListener('click', () => fitCommonLink(true));

  for (const btn of uncountedToggles) {
    btn.addEventListener('click', () => {
      const anchor = captureViewAnchor();
      setRouteView(routeView === 'all' ? 'counted' : 'all');
      restoreViewAnchor(anchor);
      refreshHighlightAndChrome();
      syncUrlParams();
      announceStatus(
        routeView === 'all' ? data.i18n.uncounted.noteShown : data.i18n.uncounted.noteHidden,
      );
    });
  }

  fitBtn?.addEventListener('click', () => fitTree(true));
  zoomInBtn?.addEventListener('click', () => zoomByCenter(1.25));
  zoomOutBtn?.addEventListener('click', () => zoomByCenter(0.8));
  clearBtn?.addEventListener('click', () => {
    closeDrawer(false);
    clearSelection();
  });
  fullscreenBtn?.addEventListener('click', () => setFullscreen(!isFullscreen));

  // Pointer pan, hover hit-test, click selection & pinch zoom
  const pointers = new Map<number, { x: number; y: number }>();
  let isDragging = false;
  let dragMoved = false;
  let dragStartClientX = 0;
  let dragStartClientY = 0;
  let dragStartCamX = 0;
  let dragStartCamY = 0;
  let lastPinchDist = 0;

  function getCanvasLocalPoint(clientX: number, clientY: number): { x: number; y: number } {
    const rect = canvasEl?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  canvasEl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    canvasEl.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      isDragging = true;
      dragMoved = false;
      dragStartClientX = e.clientX;
      dragStartClientY = e.clientY;
      dragStartCamX = cam.x;
      dragStartCamY = cam.y;
    } else if (pointers.size === 2) {
      isDragging = false;
      const pts = Array.from(pointers.values());
      lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    }
  });

  canvasEl.addEventListener('pointermove', (e) => {
    if (pointers.has(e.pointerId)) {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) {
        const pts = Array.from(pointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        if (lastPinchDist > 4 && dist > 4) {
          const mid = getCanvasLocalPoint(
            (pts[0].x + pts[1].x) / 2,
            (pts[0].y + pts[1].y) / 2,
          );
          zoomAtScreenPoint(dist / lastPinchDist, mid.x, mid.y);
        }
        lastPinchDist = dist;
        dragMoved = true;
        return;
      }

      if (isDragging) {
        const dx = e.clientX - dragStartClientX;
        const dy = e.clientY - dragStartClientY;
        if (!dragMoved && Math.hypot(dx, dy) < 5) return;
        dragMoved = true;
        viewportEl.classList.add('is-panning');
        cam.x = dragStartCamX - dx / cam.scale;
        cam.y = dragStartCamY - dy / cam.scale;
        applyCameraChange();
        return;
      }
    }

    // Hover hit-testing when not dragging
    if (e.pointerType !== 'touch') {
      const local = getCanvasLocalPoint(e.clientX, e.clientY);
      const world = screenToWorld(local.x, local.y);
      const nextNode = hitTestNode(world.x, world.y);
      const nextEdge = nextNode ? null : hitTestEdge(world.x, world.y);
      if (nextNode !== hoveredNodeId || nextEdge !== hoveredEdgeId) {
        hoveredNodeId = nextNode;
        hoveredEdgeId = nextEdge;
        refreshHighlightAndChrome();
      }
    }
  });

  function endPointer(e: PointerEvent): void {
    if (!pointers.has(e.pointerId)) return;
    const wasSingleClick =
      e.type === 'pointerup' && pointers.size === 1 && isDragging && !dragMoved;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) lastPinchDist = 0;
    if (pointers.size === 0) {
      isDragging = false;
      viewportEl?.classList.remove('is-panning');
      if (wasSingleClick) {
        const local = getCanvasLocalPoint(e.clientX, e.clientY);
        const world = screenToWorld(local.x, local.y);
        const nid = hitTestNode(world.x, world.y);
        if (nid) {
          lastFocusedTrigger = canvasEl;
          selectNarrator(nid, true, false);
          return;
        }
        const eid = hitTestEdge(world.x, world.y);
        if (eid) {
          const edge = activeEdgeMap.get(eid)?.def;
          if (!edge) return;
          pinnedEdgeId = eid;
          pinnedNodeId = null;
          pinnedRouteId = null;
          hoveredEdgeId = null;
          refreshHighlightAndChrome();
          syncUrlParams();
          if (edge.isTadlis && data.nodeLabels[edge.to]) {
            lastFocusedTrigger = canvasEl;
            openDrawer(edge.to, edge);
          }
          return;
        }
      }
    }
  }

  canvasEl.addEventListener('pointerup', endPointer);
  canvasEl.addEventListener('pointercancel', endPointer);
  canvasEl.addEventListener('pointerleave', () => {
    if (hoveredNodeId || hoveredEdgeId) {
      hoveredNodeId = null;
      hoveredEdgeId = null;
      refreshHighlightAndChrome();
    }
  });

  // Wheel zoom-to-cursor: embedded mode requires Ctrl/Cmd (plain wheel scrolls page);
  // fullscreen mode allows plain mouse wheel zoom directly.
  canvasEl.addEventListener(
    'wheel',
    (e) => {
      if (!isFullscreen && !e.ctrlKey && !e.metaKey) {
        showWheelHint();
        return;
      }
      e.preventDefault();
      hideWheelHint();
      const local = getCanvasLocalPoint(e.clientX, e.clientY);
      const deltaFactor = e.deltaY < 0 ? 1.14 : 0.88;
      zoomAtScreenPoint(deltaFactor, local.x, local.y);
    },
    { passive: false },
  );

  // Keyboard navigation & shortcuts on canvas
  canvasEl.addEventListener('keydown', (e) => {
    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      zoomByCenter(1.2);
      return;
    }
    if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      zoomByCenter(0.84);
      return;
    }
    if (e.key === '0') {
      e.preventDefault();
      fitTree(true);
      return;
    }
    if (e.key === 'c' || e.key === 'C') {
      e.preventDefault();
      fitCommonLink(true);
      requestDraw();
      return;
    }
    if (e.key === 'Home' && prophetNodeId) {
      e.preventDefault();
      focusedNodeId = prophetNodeId;
      ensureNodeVisible(prophetNodeId);
      requestDraw();
      return;
    }
    if (e.key === 'End') {
      const compId = getFirstCompilerId();
      if (compId) {
        e.preventDefault();
        focusedNodeId = compId;
        ensureNodeVisible(compId);
        requestDraw();
      }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && focusedNodeId && activeNodeMap.has(focusedNodeId)) {
      e.preventDefault();
      lastFocusedTrigger = canvasEl;
      selectNarrator(focusedNodeId, true, false);
      return;
    }

    // Arrow keys navigate graph when a node is pinned/focused, else pan viewport
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (pinnedNodeId && activeNodeMap.has(pinnedNodeId)) {
        const cur = pinnedNodeId;
        let nextId: string | undefined;
        if (e.key === 'ArrowUp') nextId = activeView.parentsById[cur]?.[0];
        else if (e.key === 'ArrowDown') nextId = activeView.childrenById[cur]?.[0];
        else {
          const info = tierByNode.get(cur);
          if (info) {
            const peers = activeView.peerOrderByTier[info.tierKey];
            const delta = e.key === 'ArrowRight' ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
            const ni = info.index + delta;
            if (peers && ni >= 0 && ni < peers.length) nextId = peers[ni];
          }
        }
        if (nextId) {
          selectNarrator(nextId, false, true);
          return;
        }
      }
      const step = (cssW / cam.scale) * 0.1;
      if (e.key === 'ArrowLeft') cam.x -= step;
      else if (e.key === 'ArrowRight') cam.x += step;
      else if (e.key === 'ArrowUp') cam.y -= step;
      else cam.y += step;
      applyCameraChange();
    }
  });

  // MobileChainStepper wiring
  const stepperEl = rootEl.querySelector<HTMLElement>('[data-mobile-stepper]');
  if (stepperEl) {
    const pillBtns = Array.from(
      stepperEl.querySelectorAll<HTMLButtonElement>('[data-stepper-route-btn]'),
    );
    const panels = Array.from(
      stepperEl.querySelectorAll<HTMLDetailsElement>('[data-stepper-route-panel]'),
    );
    const openFsBtn = stepperEl.querySelector<HTMLButtonElement>('[data-open-fullscreen-canvas]');

    for (const btn of pillBtns) {
      btn.addEventListener('click', () => {
        const rid = btn.dataset.stepperRouteBtn;
        if (!rid) return;
        for (const pBtn of pillBtns) {
          const active = pBtn === btn;
          pBtn.classList.toggle('is-active', active);
          pBtn.setAttribute('aria-selected', active ? 'true' : 'false');
        }
        for (const panel of panels) {
          panel.open = panel.dataset.stepperRoutePanel === rid;
        }
        const count = data.routeMeta[rid]?.chain.length ?? 0;
        if (isAr) {
          const mod100 = count % 100;
          const unit =
            count === 1
              ? 'راوٍ واحد'
              : count === 2
                ? 'راويان'
                : mod100 >= 3 && mod100 <= 10
                  ? `${count} رواة`
                  : `${count} راويا`;
          announceStatus(`الطريق ${rid}: ${unit}`);
        } else {
          announceStatus(`Route ${rid}: ${count} ${count === 1 ? 'link' : 'links'}`);
        }
      });
    }

    stepperEl.addEventListener('click', (e) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-node-id]');
      if (!target || !stepperEl.contains(target)) return;
      const nid = target.dataset.nodeId;
      if (!nid || !data.nodeLabels[nid]) return;
      lastFocusedTrigger = target;
      openDrawer(nid, null);
    });

    window.addEventListener('tracehadith:route-view', () => {
      if (routeView !== 'counted') return;
      const active = pillBtns.find((btn) => btn.classList.contains('is-active'));
      if (!active || active.dataset.status === 'counted') return;
      pillBtns.find((btn) => btn.dataset.status === 'counted')?.click();
    });

    openFsBtn?.addEventListener('click', () => setFullscreen(true));
  }

  // Drawer close + focus trap + global Escape hierarchy
  drawerCloseBtn?.addEventListener('click', () => closeDrawer(true));
  drawerBackdrop?.addEventListener('click', () => closeDrawer(true));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && isDrawerOpen && drawerEl) {
      const focusables = getDrawerFocusable();
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !drawerEl.contains(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (isDrawerOpen) closeDrawer(true);
      else if (isFullscreen) setFullscreen(false);
      else if (pinnedNodeId || pinnedRouteId || pinnedEdgeId) clearSelection();
    }
  });

  // Cross-component events from HadithStudySections
  window.addEventListener('tracehadith:select-route', (event: Event) => {
    const custom = event as CustomEvent<{ routeId?: string; scroll?: boolean }>;
    const routeId = custom.detail?.routeId;
    if (!routeId) return;
    closeDrawer(false);
    selectRoute(routeId, custom.detail?.scroll !== false);
  });

  window.addEventListener('tracehadith:select-narrator', (event: Event) => {
    const custom = event as CustomEvent<{
      nodeId?: string;
      openDrawer?: boolean;
      scroll?: boolean;
    }>;
    const nodeId = custom.detail?.nodeId;
    if (!nodeId) return;
    if (custom.detail?.scroll !== false) {
      rootEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    selectNarrator(nodeId, custom.detail?.openDrawer !== false, true);
  });

  // Live theme sync (Parchment / Sepia / Night)
  if (typeof MutationObserver !== 'undefined') {
    const mo = new MutationObserver(() => {
      palette = readPalette(rootEl);
      pillWidthCache.clear();
      requestDraw();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
  }

  // Re-render crisp text once web fonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      pillWidthCache.clear();
      requestDraw();
    });
  }

  // ResizeObserver keeps HiDPI backing store sharp at every viewport size
  const initCamera = (): void => {
    const params = new URLSearchParams(window.location.search);
    const initNode = params.get('node');
    const initRoute = params.get('route');

    if (initNode && data.nodeLabels[initNode]) {
      fitCommonLink(false);
      selectNarrator(initNode, true, true);
    } else if (initRoute && data.routeMeta[initRoute]) {
      selectRoute(initRoute, false);
    } else {
      fitCommonLink(false);
    }
  };

  let initialized = false;
  const onResize = (): void => {
    const prevW = cssW;
    const changed = syncCanvasSize();
    if (!initialized && cssW > 0 && cssH > 0) {
      initialized = true;
      initCamera();
    } else if (changed && prevW > 0 && cssW > 0 && cssH > 0) {
      clampCamera();
      updateZoomReadout();
      requestDraw();
    }
  };

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => onResize());
    ro.observe(viewportEl);
  } else {
    window.addEventListener('resize', onResize);
  }

  // Run initial sizing synchronously if layout is already visible
  onResize();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChainAtlas);
} else {
  initChainAtlas();
}

export {};
