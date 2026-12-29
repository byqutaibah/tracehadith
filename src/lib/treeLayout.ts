import type {
  ClassicalRouteStatus,
  HadithBundle,
  IcmaRouteRole,
  NarratorRecord,
  RouteStatus,
} from '../types/hadith';
import type { NormalizedHadithBundle } from './hadiths';
import {
  getClassicalRouteStatus,
  getIcmaRouteRole,
  getRouteStatus,
} from './routeStatus';

export const NODE_W = 196;
export const NODE_H = 74;
export const NODE_W_SMALL = 216;
export const NODE_H_SMALL = 80;
export const PROPHET_W = 240;
export const PROPHET_H = 78;
export const X_GAP = 24;
export const MIN_X_GAP = 14;
export const Y_GAP = 104;
export const PADDING_X = 48;
export const PADDING_Y = 48;
export const MAX_CANVAS_WIDTH = 3000;
export const SINGLE_STRAND_MAX_WIDTH = 560;
export const FOCUS_TARGET_VIEWPORT_W = 1152;
export const FOCUS_MIN_SCALE = 0.85;

export type NodeRole =
  | 'common_link'
  | 'partial_common_link'
  | 'origin'
  | 'collector'
  | 'transmitter';

export interface TreeLayoutOptions {
  lang?: 'en' | 'ar';
  /** `all` (default) draws every route; `counted` shows standalone valid routes only. */
  scope?: 'all' | 'counted';
}

export interface FocusBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CommonLinkFocusBox extends FocusBox {
  nodeId: string;
}

export interface Waypoint {
  x: number;
  y: number;
}

export interface TreeNode {
  id: string;
  narrator: NarratorRecord;
  layer: number;
  rowIndex: number;
  x: number;
  y: number;
  cx: number;
  cy: number;
  width: number;
  height: number;
  role: NodeRole;
  parents: string[];
  children: string[];
  routeIds: string[];
  /** Not `counted` only when every route through this node lacks standalone validity. */
  status: RouteStatus;
  /** Strongest classical route status across routes passing through this node. */
  classicalStatus: ClassicalRouteStatus;
  /** Most structurally independent ICMA role across routes passing through this node. */
  icmaRole: IcmaRouteRole;
  arLines: string[];
  enLines: string[];
}

export interface TreeEdge {
  id: string;
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  mx: number;
  my: number;
  gapX: number;
  gapY: number;
  waypoints: Waypoint[];
  path: string;
  routeIds: string[];
  terms: string[];
  termLabel: string;
  isTadlis: boolean;
  isBroken: boolean;
  is_broken?: boolean;
  /** Not `counted` only when every route on this link lacks standalone validity. */
  status: RouteStatus;
  /** Strongest classical route status across routes sharing this link. */
  classicalStatus: ClassicalRouteStatus;
  /** Most structurally independent ICMA role across routes sharing this link. */
  icmaRole: IcmaRouteRole;
}

export interface NormalizedRouteChain {
  routeId: string;
  chain: string[];
  terms: string[];
  direction: 'early_to_late' | 'late_to_early';
}

export interface TreeLayoutResult {
  width: number;
  height: number;
  nodeW: number;
  nodeH: number;
  xGap: number;
  yGap: number;
  lang: 'en' | 'ar';
  isRtl: boolean;
  isSingleStrand: boolean;
  nodes: TreeNode[];
  nodeMap: Record<string, TreeNode>;
  edges: TreeEdge[];
  parents: Record<string, string[]>;
  children: Record<string, string[]>;
  parentsById: Record<string, string[]>;
  childrenById: Record<string, string[]>;
  peerOrderByTier: Record<number, string[]>;
  nodeRoutes: Record<string, string[]>;
  edgeRoutes: Record<string, string[]>;
  edgeTerms: Record<string, string[]>;
  edgeTadlis: Record<string, boolean>;
  edgeBroken: Record<string, boolean>;
  commonLinkId: string | null;
  partialCommonLinks: string[];
  commonLinkFocusBox: CommonLinkFocusBox;
  routeFocusBoxes: Record<string, FocusBox>;
  normalizedRoutes: Record<string, NormalizedRouteChain>;
}

const ARABIC_TASHKEEL_PATTERN =
  '[\\u0610-\\u061A\\u064B-\\u065F\\u0670\\u06D6-\\u06DC\\u06DF-\\u06E4\\u06E7\\u06E8\\u06EA-\\u06ED]*';
export const CONCEALED_TERM_RE = new RegExp(
  `^(?:${ARABIC_TASHKEEL_PATTERN}ع${ARABIC_TASHKEEL_PATTERN}ن${ARABIC_TASHKEEL_PATTERN}(?:\\s|\\(|$)|${ARABIC_TASHKEEL_PATTERN}أ${ARABIC_TASHKEEL_PATTERN}ن${ARABIC_TASHKEEL_PATTERN}(?:\\s*\\(|$)|${ARABIC_TASHKEEL_PATTERN}ق${ARABIC_TASHKEEL_PATTERN}ا${ARABIC_TASHKEEL_PATTERN}ل${ARABIC_TASHKEEL_PATTERN}$)`,
);
const BROKEN_TERM_RE = /(?:انقطاع|منقطع|\/\/|\[gap\]|\bbroken\b)/i;

/** Strongest classical display standing among routes that share a node or link. */
function mergeStatus(current: RouteStatus | undefined, next: RouteStatus): RouteStatus {
  if (current === 'counted' || next === 'counted') return 'counted';
  if (current === 'corroborative_only' || next === 'corroborative_only') {
    return 'corroborative_only';
  }
  if (current === 'needs_verification' || next === 'needs_verification') {
    return 'needs_verification';
  }
  return 'rejected';
}

/** Strongest classical Hadith status among routes that share a node or link. */
function mergeClassicalStatus(
  current: ClassicalRouteStatus | undefined,
  next: ClassicalRouteStatus,
): ClassicalRouteStatus {
  if (current === 'standalone_valid' || next === 'standalone_valid') {
    return 'standalone_valid';
  }
  if (current === 'corroborative_only' || next === 'corroborative_only') {
    return 'corroborative_only';
  }
  if (current === 'needs_verification' || next === 'needs_verification') {
    return 'needs_verification';
  }
  return 'rejected';
}

const ICMA_ROLE_RANK: Record<IcmaRouteRole, number> = {
  independent_branch: 5,
  single_strand: 4,
  dive: 3,
  text_stub: 2,
  excluded_anachronism: 1,
};

/** Most structurally independent ICMA role among routes that share a node or link. */
function mergeIcmaRole(
  current: IcmaRouteRole | undefined,
  next: IcmaRouteRole,
): IcmaRouteRole {
  if (!current) return next;
  return ICMA_ROLE_RANK[next] > ICMA_ROLE_RANK[current] ? next : current;
}

function makeEdgeKey(from: string, to: string): string {
  return `${from}->${to}`;
}

/**
 * Word-boundary wrapping helper producing clean wrapped lines (max 2 lines
 * per script, zero mid-word truncation).
 */
export function wrapNodeLabel(
  text: string,
  maxCharsPerLine: number,
  maxLines = 2,
): string[] {
  const normalized = text.trim().replace(/\s+/g, ' ');
  if (!normalized) return [];
  if (maxLines <= 1 || normalized.length <= maxCharsPerLine) {
    return [normalized];
  }

  const words = normalized.split(' ');
  if (words.length === 1) {
    return [normalized];
  }

  if (maxLines === 2) {
    let bestSplit = 1;
    let bestScore = Number.POSITIVE_INFINITY;

    for (let i = 1; i < words.length; i += 1) {
      const left = words.slice(0, i).join(' ');
      const right = words.slice(i).join(' ');
      const overflowPenalty =
        Math.max(0, left.length - maxCharsPerLine) * 4 +
        Math.max(0, right.length - maxCharsPerLine) * 4;
      const balancePenalty = Math.abs(left.length - right.length);
      const maxLen = Math.max(left.length, right.length);
      const score = overflowPenalty * 100 + maxLen * 10 + balancePenalty;
      if (score < bestScore) {
        bestScore = score;
        bestSplit = i;
      }
    }

    return [
      words.slice(0, bestSplit).join(' '),
      words.slice(bestSplit).join(' '),
    ];
  }

  const lines: string[] = [];
  let current = '';
  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    if (!current) {
      current = word;
      continue;
    }
    const candidate = `${current} ${word}`;
    if (candidate.length <= maxCharsPerLine || lines.length >= maxLines - 1) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function detectChainDirection(
  chain: string[],
  narrators: Record<string, NarratorRecord>,
): 'early_to_late' | 'late_to_early' {
  if (chain.length < 2) return 'early_to_late';

  const firstGrade = narrators[chain[0]]?.grade;
  const lastGrade = narrators[chain[chain.length - 1]]?.grade;

  const isOriginGrade = (g: string | undefined): boolean =>
    g === 'prophet' || g === 'companion';

  if (isOriginGrade(firstGrade) && !isOriginGrade(lastGrade)) {
    return 'early_to_late';
  }
  if (isOriginGrade(lastGrade) && !isOriginGrade(firstGrade)) {
    return 'late_to_early';
  }

  const deaths: number[] = [];
  for (const nid of chain) {
    const d = narrators[nid]?.death_ah;
    if (typeof d === 'number' && Number.isFinite(d)) {
      deaths.push(d);
    }
  }
  if (deaths.length >= 2 && deaths[0] > deaths[deaths.length - 1]) {
    return 'late_to_early';
  }

  return 'early_to_late';
}

function clampLayer(value: number): number {
  return Math.max(0, Math.min(8, Math.round(value)));
}

function resolveBaseTabaqah(narrator: NarratorRecord): number {
  if (typeof narrator.tabaqah === 'number' && Number.isFinite(narrator.tabaqah)) {
    return clampLayer(narrator.tabaqah);
  }
  if (typeof narrator.tabaqah === 'string') {
    const parsed = Number.parseInt(narrator.tabaqah, 10);
    if (Number.isFinite(parsed)) {
      return clampLayer(parsed);
    }
  }

  if (narrator.grade === 'prophet') return 0;
  if (narrator.grade === 'companion') return 1;
  if (narrator.grade === 'collector') return 8;

  const death = narrator.death_ah;
  if (typeof death === 'number' && Number.isFinite(death)) {
    if (death <= 110) return 2;
    if (death <= 150) return 3;
    if (death <= 190) return 4;
    if (death <= 220) return 5;
    if (death <= 250) return 6;
    if (death <= 300) return 7;
    return 8;
  }

  return 4;
}

function getFallbackNarrator(id: string): NarratorRecord {
  return {
    id,
    name_ar: id,
    name_en: id,
    grade: 'unknown',
    tabaqah: 4,
    death_ah: null,
  };
}

function resolveCommonLinks(
  nodeIds: string[],
  narrators: Record<string, NarratorRecord>,
  children: Record<string, string[]>,
  nodeRoutes: Record<string, string[]>,
  layerMap: Map<string, number>,
  explicitCommonLinkHints: Map<string, number>,
  icmaCommonLinkId?: string | null,
): { commonLinkId: string | null; partialCommonLinks: string[] } {
  const nodeSet = new Set(nodeIds);
  const candidates = nodeIds.filter((id) => {
    const grade = narrators[id]?.grade;
    if (grade === 'prophet' || grade === 'collector') {
      return false;
    }
    return (children[id]?.length ?? 0) >= 3;
  });

  let commonLinkId: string | null = null;
  if (icmaCommonLinkId === null) {
    // Explicit null means multi-Companion dispersion with no single whole-Hadith CL.
    commonLinkId = null;
  } else if (
    icmaCommonLinkId &&
    nodeSet.has(icmaCommonLinkId) &&
    narrators[icmaCommonLinkId]?.grade !== 'prophet'
  ) {
    commonLinkId = icmaCommonLinkId;
  } else {
    const nonCompanionCandidates = candidates.filter(
      (id) => narrators[id]?.grade !== 'companion',
    );
    const pool = nonCompanionCandidates.length > 0 ? nonCompanionCandidates : candidates;

    if (pool.length > 0) {
      pool.sort((a, b) => {
        const studentsDiff = (children[b]?.length ?? 0) - (children[a]?.length ?? 0);
        if (studentsDiff !== 0) return studentsDiff;

        const routesDiff = (nodeRoutes[b]?.length ?? 0) - (nodeRoutes[a]?.length ?? 0);
        if (routesDiff !== 0) return routesDiff;

        const hintDiff =
          (explicitCommonLinkHints.get(b) ?? 0) - (explicitCommonLinkHints.get(a) ?? 0);
        if (hintDiff !== 0) return hintDiff;

        const layerDiff = (layerMap.get(a) ?? 4) - (layerMap.get(b) ?? 4);
        if (layerDiff !== 0) return layerDiff;

        const deathA = narrators[a]?.death_ah ?? 9999;
        const deathB = narrators[b]?.death_ah ?? 9999;
        if (deathA !== deathB) return deathA - deathB;

        return a.localeCompare(b, 'en');
      });
      commonLinkId = pool[0];
    }
  }

  const partialCommonLinks = nodeIds.filter((id) => {
    if (id === commonLinkId) return false;
    const grade = narrators[id]?.grade;
    if (grade === 'prophet' || grade === 'collector') {
      return false;
    }
    return (children[id]?.length ?? 0) >= 2;
  });

  return { commonLinkId, partialCommonLinks };
}

function getNodeDimensions(
  narrator: NarratorRecord,
  baseW: number,
  baseH: number,
): { w: number; h: number } {
  if (narrator.grade === 'prophet') {
    return { w: PROPHET_W, h: PROPHET_H };
  }
  return { w: baseW, h: baseH };
}

function packLayerCoordinates(
  orderedIds: string[],
  desiredX: Map<string, number>,
  nodeWidths: Map<string, number>,
  gap: number,
): Map<string, number> {
  const result = new Map<string, number>();
  const count = orderedIds.length;
  if (count === 0) return result;

  const centers = orderedIds.map((id) => desiredX.get(id) ?? 0);
  const widths = orderedIds.map((id) => nodeWidths.get(id) ?? NODE_W);
  const minSep = (i: number): number => (widths[i - 1] + widths[i]) / 2 + gap;

  // Left-to-right pass to enforce minimum separation between card edges
  for (let i = 1; i < count; i += 1) {
    const req = centers[i - 1] + minSep(i);
    if (centers[i] < req) {
      centers[i] = req;
    }
  }

  // Right-to-left relaxation toward desired targets while preserving separation
  for (let i = count - 2; i >= 0; i -= 1) {
    const maxAllowed = centers[i + 1] - minSep(i + 1);
    if (centers[i] > maxAllowed) {
      centers[i] = maxAllowed;
    }
  }

  // Re-center shift around average desired center
  let desiredSum = 0;
  let actualSum = 0;
  for (let i = 0; i < count; i += 1) {
    desiredSum += desiredX.get(orderedIds[i]) ?? 0;
    actualSum += centers[i];
  }
  const shift = (desiredSum - actualSum) / count;
  for (let i = 0; i < count; i += 1) {
    centers[i] += shift;
  }

  // Final left-to-right safety clamp
  for (let i = 1; i < count; i += 1) {
    const req = centers[i - 1] + minSep(i);
    if (centers[i] < req) {
      centers[i] = req;
    }
  }

  for (let i = 0; i < count; i += 1) {
    result.set(orderedIds[i], centers[i]);
  }
  return result;
}

/**
 * Clamp a layer's centers symmetrically inside [minCenter, maxCenter]
 * while keeping cards strictly separated with zero overlap.
 */
function clampLayerSpan(
  orderedIds: string[],
  centersMap: Map<string, number>,
  nodeWidths: Map<string, number>,
  gap: number,
  maxInnerWidth: number,
): void {
  const count = orderedIds.length;
  if (count === 0) return;

  const widths = orderedIds.map((id) => nodeWidths.get(id) ?? NODE_W);
  const totalWidth =
    widths.reduce((acc, w) => acc + w, 0) + Math.max(0, count - 1) * gap;
  if (totalWidth > maxInnerWidth) return;

  const halfBound = maxInnerWidth / 2;
  const xs = orderedIds.map((id) => centersMap.get(id) ?? 0);

  // Pull right overflow inward
  const lastRight = xs[count - 1] + widths[count - 1] / 2;
  if (lastRight > halfBound) {
    xs[count - 1] = halfBound - widths[count - 1] / 2;
    for (let i = count - 2; i >= 0; i -= 1) {
      const maxAllowed = xs[i + 1] - (widths[i] + widths[i + 1]) / 2 - gap;
      if (xs[i] > maxAllowed) xs[i] = maxAllowed;
    }
  }

  // Pull left overflow inward
  const firstLeft = xs[0] - widths[0] / 2;
  if (firstLeft < -halfBound) {
    xs[0] = -halfBound + widths[0] / 2;
    for (let i = 1; i < count; i += 1) {
      const minAllowed = xs[i - 1] + (widths[i - 1] + widths[i]) / 2 + gap;
      if (xs[i] < minAllowed) xs[i] = minAllowed;
    }
  }

  for (let i = 0; i < count; i += 1) {
    centersMap.set(orderedIds[i], xs[i]);
  }
}

/**
 * Compute collision-free waypoint coordinates for edges spanning skipped tiers
 * so SVG paths thread cleanly through inter-card channels instead of cutting
 * through intermediate narrator cards.
 */
function routeSkippedTierWaypoints(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  fromRow: number,
  toRow: number,
  rowNodesMap: Map<number, TreeNode[]>,
  claimedSlotsByRow: Map<number, number[]>,
  canvasWidth: number,
): Waypoint[] {
  const span = toRow - fromRow;
  if (span <= 1) return [];

  const waypoints: Waypoint[] = [];
  const clearance = 12;
  const minSlotSpacing = 8;

  for (let r = fromRow + 1; r < toRow; r += 1) {
    const rowNodes = rowNodesMap.get(r);
    if (!rowNodes || rowNodes.length === 0) continue;

    const t = (r - fromRow) / span;
    const idealX = x1 + (x2 - x1) * t;
    const rowY = rowNodes[0].cy;

    const sorted = [...rowNodes].sort((a, b) => a.x - b.x);
    let chosenX = idealX;

    // Check if idealX falls inside any expanded node box
    const colliding = sorted.find(
      (n) => idealX >= n.x - clearance && idealX <= n.x + n.width + clearance,
    );

    if (colliding) {
      // Collect safe gap candidates between adjacent cards and outside ends
      const candidates: number[] = [];
      candidates.push(Math.max(18, sorted[0].x - clearance - 6));
      for (let i = 0; i < sorted.length - 1; i += 1) {
        const leftEnd = sorted[i].x + sorted[i].width;
        const rightStart = sorted[i + 1].x;
        if (rightStart - leftEnd >= 10) {
          candidates.push((leftEnd + rightStart) / 2);
        }
      }
      candidates.push(
        Math.min(
          canvasWidth - 18,
          sorted[sorted.length - 1].x + sorted[sorted.length - 1].width + clearance + 6,
        ),
      );

      let bestDist = Number.POSITIVE_INFINITY;
      for (const cand of candidates) {
        const d = Math.abs(cand - idealX);
        if (d < bestDist) {
          bestDist = d;
          chosenX = cand;
        }
      }
    }

    // Lightly stagger parallel skip-edges sharing the same gap channel
    const claimed = claimedSlotsByRow.get(r) ?? [];
    const hitCount = claimed.filter((cx) => Math.abs(cx - chosenX) < minSlotSpacing).length;
    if (hitCount > 0) {
      const sign = hitCount % 2 === 1 ? 1 : -1;
      const offset = Math.ceil(hitCount / 2) * 5 * sign;
      const staggered = Math.max(12, Math.min(canvasWidth - 12, chosenX + offset));
      const stillCollides = sorted.some(
        (n) => staggered > n.x - 4 && staggered < n.x + n.width + 4,
      );
      if (!stillCollides) {
        chosenX = staggered;
      }
    }
    claimed.push(chosenX);
    claimedSlotsByRow.set(r, claimed);

    waypoints.push({
      x: Number(chosenX.toFixed(1)),
      y: Number(rowY.toFixed(1)),
    });
  }

  return waypoints;
}

/**
 * Build a smooth cubic SVG path through ordered points with vertical departure
 * and arrival tangents at the source and target card ports.
 */
function buildSmoothWaypointPath(points: Waypoint[]): {
  path: string;
  mx: number;
  my: number;
} {
  if (points.length < 2) {
    const p = points[0] ?? { x: 0, y: 0 };
    return { path: `M ${p.x} ${p.y}`, mx: p.x, my: p.y };
  }

  if (points.length === 2) {
    const [a, b] = points;
    const dy = b.y - a.y;
    const cy1 = Number((a.y + dy * 0.45).toFixed(1));
    const cy2 = Number((b.y - dy * 0.45).toFixed(1));
    const path = `M ${a.x} ${a.y} C ${a.x} ${cy1}, ${b.x} ${cy2}, ${b.x} ${b.y}`;
    const mx = Number((0.125 * a.x + 0.375 * a.x + 0.375 * b.x + 0.125 * b.x).toFixed(1));
    const my = Number((0.125 * a.y + 0.375 * cy1 + 0.375 * cy2 + 0.125 * b.y).toFixed(1));
    return { path, mx, my };
  }

  const segments: string[] = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const dy = p1.y - p0.y;
    const cy1 = Number((p0.y + dy * 0.44).toFixed(1));
    const cy2 = Number((p1.y - dy * 0.44).toFixed(1));
    const c1x = i === 0 ? p0.x : Number((p0.x + (p1.x - (points[i - 1]?.x ?? p0.x)) * 0.16).toFixed(1));
    const c2x =
      i === points.length - 2
        ? p1.x
        : Number((p1.x - ((points[i + 2]?.x ?? p1.x) - p0.x) * 0.16).toFixed(1));
    segments.push(`C ${c1x} ${cy1}, ${c2x} ${cy2}, ${p1.x} ${p1.y}`);
  }

  // Midpoint along the central segment for audition pill / gap marker placement
  const midIdx = Math.floor((points.length - 1) / 2);
  const a = points[midIdx];
  const b = points[midIdx + 1];
  const mx = Number(((a.x + b.x) / 2).toFixed(1));
  const my = Number(((a.y + b.y) / 2).toFixed(1));

  return { path: segments.join(' '), mx, my };
}

function clampBoxToCanvas(
  x: number,
  y: number,
  w: number,
  h: number,
  canvasW: number,
  canvasH: number,
): FocusBox {
  const width = Math.min(canvasW, Math.max(120, Math.round(w)));
  const height = Math.min(canvasH, Math.max(100, Math.round(h)));
  const clampedX = Math.max(0, Math.min(Math.max(0, canvasW - width), Math.round(x)));
  const clampedY = Math.max(0, Math.min(Math.max(0, canvasH - height), Math.round(y)));
  return { x: clampedX, y: clampedY, width, height };
}

function buildNodesBoundingBox(
  targetNodes: TreeNode[],
  padX: number,
  padY: number,
  canvasW: number,
  canvasH: number,
): FocusBox {
  if (targetNodes.length === 0) {
    return clampBoxToCanvas(0, 0, Math.min(canvasW, 1280), Math.min(canvasH, 720), canvasW, canvasH);
  }
  let minX = Number.POSITIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;
  for (const n of targetNodes) {
    if (n.x < minX) minX = n.x;
    if (n.y < minY) minY = n.y;
    if (n.x + n.width > maxX) maxX = n.x + n.width;
    if (n.y + n.height > maxY) maxY = n.y + n.height;
  }
  return clampBoxToCanvas(
    minX - padX,
    minY - padY,
    maxX - minX + padX * 2,
    maxY - minY + padY * 2,
    canvasW,
    canvasH,
  );
}

export function buildTreeLayout(
  bundle: HadithBundle | NormalizedHadithBundle,
  options?: TreeLayoutOptions,
): TreeLayoutResult {
  const lang: 'en' | 'ar' = options?.lang === 'ar' ? 'ar' : 'en';
  const isRtl = lang === 'ar';
  const narrators = bundle.narrators ?? {};
  const parents: Record<string, string[]> = {};
  const children: Record<string, string[]> = {};
  const nodeRoutes: Record<string, string[]> = {};
  const edgeRoutes: Record<string, string[]> = {};
  const edgeTerms: Record<string, string[]> = {};
  const edgeTadlis: Record<string, boolean> = {};
  const edgeBroken: Record<string, boolean> = {};
  const normalizedRoutes: Record<string, NormalizedRouteChain> = {};

  const firstRouteOrder = new Map<string, number>();
  const explicitCommonLinkHints = new Map<string, number>();
  const edgePairs: Array<{ from: string; to: string; key: string }> = [];
  const edgeSeen = new Set<string>();
  const allRoutes = bundle.routes ?? [];
  const countedRoutes = allRoutes.filter((route) => getRouteStatus(route) === 'counted');
  const routeList =
    options?.scope === 'counted' && countedRoutes.length > 0 ? countedRoutes : allRoutes;
  const nodeStatus: Record<string, RouteStatus> = {};
  const edgeStatus: Record<string, RouteStatus> = {};
  const nodeClassicalStatus: Record<string, ClassicalRouteStatus> = {};
  const edgeClassicalStatus: Record<string, ClassicalRouteStatus> = {};
  const nodeIcmaRole: Record<string, IcmaRouteRole> = {};
  const edgeIcmaRole: Record<string, IcmaRouteRole> = {};
  // Common Link detection reads these, so rejected routes can never create a branch.
  const countedChildren: Record<string, string[]> = {};
  const countedNodeRoutes: Record<string, string[]> = {};
  const isSingleStrand = routeList.length === 1;

  const registerNode = (nid: string, routeOrderIdx: number): void => {
    if (!firstRouteOrder.has(nid)) {
      firstRouteOrder.set(nid, routeOrderIdx);
    }
    if (!parents[nid]) parents[nid] = [];
    if (!children[nid]) children[nid] = [];
    if (!nodeRoutes[nid]) nodeRoutes[nid] = [];
  };

  // Links carried by a counted route take their wording from counted routes only.
  const countedEdgeKeys = new Set<string>();
  for (const route of countedRoutes) {
    const c = Array.isArray(route.chain) ? route.chain : [];
    const ordered = detectChainDirection(c, narrators) === 'late_to_early' ? [...c].reverse() : c;
    for (let i = 0; i < ordered.length - 1; i += 1) {
      countedEdgeKeys.add(makeEdgeKey(ordered[i], ordered[i + 1]));
    }
  }

  let appearanceCounter = 0;
  let primaryRouteChain: string[] = [];

  for (let ri = 0; ri < routeList.length; ri += 1) {
    const routeRecord = routeList[ri] as unknown as {
      id?: string;
      route_id?: string;
      chain?: string[];
      transmission_terms?: string[];
      common_link_id?: string | null;
      is_primary?: boolean;
      broken_links?: number[];
      edge_flags?: Record<string, { is_broken?: boolean }>;
      is_broken?: boolean;
      classical_route_status?: string;
      icma_route_role?: string;
      status?: string;
    };
    const routeClassical = getClassicalRouteStatus(routeRecord);
    const routeIcma = getIcmaRouteRole(routeRecord);
    const routeStatus = getRouteStatus(routeRecord);
    const isCounted = routeStatus === 'counted' && routeIcma !== 'excluded_anachronism';
    const routeId = routeRecord.id ?? routeRecord.route_id ?? `R${ri + 1}`;
    const rawChain = Array.isArray(routeRecord.chain) ? routeRecord.chain : [];
    const rawTerms = Array.isArray(routeRecord.transmission_terms)
      ? routeRecord.transmission_terms
      : [];
    const direction = detectChainDirection(rawChain, narrators);
    const chain =
      direction === 'late_to_early' ? [...rawChain].reverse() : [...rawChain];
    const terms =
      direction === 'late_to_early' ? [...rawTerms].reverse() : [...rawTerms];

    if (ri === 0 || routeRecord.is_primary) {
      primaryRouteChain = chain;
    }

    normalizedRoutes[routeId] = {
      routeId,
      chain,
      terms,
      direction,
    };

    if (isCounted && routeRecord.common_link_id) {
      explicitCommonLinkHints.set(
        routeRecord.common_link_id,
        (explicitCommonLinkHints.get(routeRecord.common_link_id) ?? 0) + 1,
      );
    }

    for (const nid of chain) {
      registerNode(nid, appearanceCounter);
      appearanceCounter += 1;
      if (!nodeRoutes[nid].includes(routeId)) {
        nodeRoutes[nid].push(routeId);
        if (isCounted) (countedNodeRoutes[nid] ??= []).push(routeId);
      }
      nodeStatus[nid] = mergeStatus(nodeStatus[nid], routeStatus);
      nodeClassicalStatus[nid] = mergeClassicalStatus(nodeClassicalStatus[nid], routeClassical);
      nodeIcmaRole[nid] = mergeIcmaRole(nodeIcmaRole[nid], routeIcma);
    }

    const brokenSet = new Set<number>(
      Array.isArray(routeRecord.broken_links)
        ? routeRecord.broken_links.map((idx) =>
            direction === 'late_to_early' ? chain.length - 2 - idx : idx,
          )
        : [],
    );

    for (let i = 0; i < chain.length - 1; i += 1) {
      const from = chain[i];
      const to = chain[i + 1];
      if (from === to) continue;

      if (!children[from].includes(to)) {
        children[from].push(to);
      }
      if (!parents[to].includes(from)) {
        parents[to].push(from);
      }

      const key = makeEdgeKey(from, to);
      if (!edgeSeen.has(key)) {
        edgeSeen.add(key);
        edgePairs.push({ from, to, key });
      }

      if (!edgeRoutes[key]) edgeRoutes[key] = [];
      if (!edgeRoutes[key].includes(routeId)) {
        edgeRoutes[key].push(routeId);
      }
      edgeStatus[key] = mergeStatus(edgeStatus[key], routeStatus);
      edgeClassicalStatus[key] = mergeClassicalStatus(edgeClassicalStatus[key], routeClassical);
      edgeIcmaRole[key] = mergeIcmaRole(edgeIcmaRole[key], routeIcma);
      if (isCounted) {
        const kids = (countedChildren[from] ??= []);
        if (!kids.includes(to)) kids.push(to);
      }

      if (!(key in edgeTadlis)) edgeTadlis[key] = false;
      if (!(key in edgeBroken)) edgeBroken[key] = false;
      if (!isCounted && countedEdgeKeys.has(key)) {
        edgeTerms[key] ??= [];
        continue;
      }

      if (!edgeTerms[key]) edgeTerms[key] = [];
      const term = (terms[i] ?? '').trim();
      if (term && !edgeTerms[key].includes(term)) {
        edgeTerms[key].push(term);
      }

      const teacherGrade = narrators[from]?.grade ?? 'unknown';
      const studentTadlis = narrators[to]?.tadlis_flag === true;
      const isNonOriginTeacher =
        teacherGrade !== 'prophet' && teacherGrade !== 'companion';
      if (isNonOriginTeacher && studentTadlis && CONCEALED_TERM_RE.test(term)) {
        edgeTadlis[key] = true;
      } else if (!(key in edgeTadlis)) {
        edgeTadlis[key] = false;
      }

      const explicitBroken =
        brokenSet.has(i) ||
        Boolean(routeRecord.edge_flags?.[key]?.is_broken) ||
        BROKEN_TERM_RE.test(term);
      if (explicitBroken) {
        edgeBroken[key] = true;
      } else if (!(key in edgeBroken)) {
        edgeBroken[key] = false;
      }
    }
  }

  const nodeIds = Array.from(firstRouteOrder.keys());
  // Card size follows the full graph so both scopes draw identical cards.
  const graphSize = new Set(allRoutes.flatMap((route) => route.chain ?? [])).size;
  const baseW = graphSize > 12 ? NODE_W : NODE_W_SMALL;
  const baseH = graphSize > 12 ? NODE_H : NODE_H_SMALL;

  if (nodeIds.length === 0) {
    const emptyFocus: CommonLinkFocusBox = {
      x: 0,
      y: 0,
      width: baseW + PADDING_X * 2,
      height: baseH + PADDING_Y * 2,
      nodeId: '',
    };
    return {
      width: baseW + PADDING_X * 2,
      height: baseH + PADDING_Y * 2,
      nodeW: baseW,
      nodeH: baseH,
      xGap: X_GAP,
      yGap: Y_GAP,
      lang,
      isRtl,
      isSingleStrand,
      nodes: [],
      nodeMap: {},
      edges: [],
      parents,
      children,
      parentsById: parents,
      childrenById: children,
      peerOrderByTier: {},
      nodeRoutes,
      edgeRoutes,
      edgeTerms,
      edgeTadlis,
      edgeBroken,
      commonLinkId: null,
      partialCommonLinks: [],
      commonLinkFocusBox: emptyFocus,
      routeFocusBoxes: {},
      normalizedRoutes,
    };
  }

  const primaryNodeSet = new Set(primaryRouteChain);
  const nodeDims = new Map<string, { w: number; h: number }>();
  const nodeWidths = new Map<string, number>();
  for (const nid of nodeIds) {
    const rec = narrators[nid] ?? getFallbackNarrator(nid);
    const dims = getNodeDimensions(rec, baseW, baseH);
    nodeDims.set(nid, dims);
    nodeWidths.set(nid, dims.w);
  }

  // Assign base tabaqah layers (0..8) and relax downward so every edge points down
  const layerMap = new Map<string, number>();
  for (const nid of nodeIds) {
    const rec = narrators[nid] ?? getFallbackNarrator(nid);
    layerMap.set(nid, resolveBaseTabaqah(rec));
  }

  for (let pass = 0; pass < nodeIds.length; pass += 1) {
    let changed = false;
    for (const edge of edgePairs) {
      const fromLayer = layerMap.get(edge.from) ?? 0;
      const toLayer = layerMap.get(edge.to) ?? 0;
      if (toLayer <= fromLayer) {
        layerMap.set(edge.to, Math.min(12, fromLayer + 1));
        changed = true;
      }
    }
    if (!changed) break;
  }

  // Group into sorted non-empty layers
  const rawLayerBuckets = new Map<number, string[]>();
  for (const nid of nodeIds) {
    const layer = layerMap.get(nid) ?? 0;
    const bucket = rawLayerBuckets.get(layer) ?? [];
    bucket.push(nid);
    rawLayerBuckets.set(layer, bucket);
  }

  const sortedLayerNums = Array.from(rawLayerBuckets.keys()).sort((a, b) => a - b);
  const layers: string[][] = sortedLayerNums.map((layerNum) => {
    const bucket = rawLayerBuckets.get(layerNum) ?? [];
    return [...bucket].sort((a, b) => {
      const aPrimary = primaryNodeSet.has(a) ? 0 : 1;
      const bPrimary = primaryNodeSet.has(b) ? 0 : 1;
      if (aPrimary !== bPrimary) return aPrimary - bPrimary;
      const orderDiff = (firstRouteOrder.get(a) ?? 0) - (firstRouteOrder.get(b) ?? 0);
      if (orderDiff !== 0) return orderDiff;
      return a.localeCompare(b, 'en');
    });
  });

  // Determine tightest horizontal gap that guarantees width <= MAX_CANVAS_WIDTH
  const maxInnerBudget = MAX_CANVAS_WIDTH - PADDING_X * 2;
  let activeXGap = X_GAP;
  for (const layer of layers) {
    if (layer.length <= 1) continue;
    const widthSum = layer.reduce((acc, nid) => acc + (nodeWidths.get(nid) ?? baseW), 0);
    const maxFittingGap = Math.floor((maxInnerBudget - widthSum) / (layer.length - 1));
    if (maxFittingGap < activeXGap) {
      activeXGap = Math.max(MIN_X_GAP, maxFittingGap);
    }
  }

  // If a very wide future Hadith still exceeds MAX_CANVAS_WIDTH at MIN_X_GAP,
  // split overflowing tiers onto staggered sub-rows so cards never overlap.
  const expandedLayers: string[][] = [];
  for (const layer of layers) {
    if (layer.length <= 1) {
      expandedLayers.push(layer);
      continue;
    }
    const widthSum = layer.reduce((acc, nid) => acc + (nodeWidths.get(nid) ?? baseW), 0);
    const needed = widthSum + (layer.length - 1) * activeXGap;
    if (needed <= maxInnerBudget) {
      expandedLayers.push(layer);
      continue;
    }
    const chunks: string[][] = [];
    let current: string[] = [];
    let curW = 0;
    for (const nid of layer) {
      const w = nodeWidths.get(nid) ?? baseW;
      const addW = current.length === 0 ? w : activeXGap + w;
      if (current.length > 0 && curW + addW > maxInnerBudget) {
        chunks.push(current);
        current = [nid];
        curW = w;
      } else {
        current.push(nid);
        curW += addW;
      }
    }
    if (current.length > 0) chunks.push(current);
    for (const chunk of chunks) expandedLayers.push(chunk);
  }

  // Replace working layers list with non-overflowing expanded layers
  const finalLayers = expandedLayers;

  // 8 Sugiyama barycenter sweeps (alternating top-down and bottom-up)
  const buildPosIndex = (): Map<string, number> => {
    const pos = new Map<string, number>();
    for (const layer of finalLayers) {
      const len = Math.max(1, layer.length);
      layer.forEach((nid, idx) => {
        pos.set(nid, (idx + 0.5) / len);
      });
    }
    return pos;
  };

  if (!isSingleStrand) {
    for (let sweep = 0; sweep < 8; sweep += 1) {
      const topDown = sweep % 2 === 0;
      const start = topDown ? 1 : finalLayers.length - 2;
      const end = topDown ? finalLayers.length : -1;
      const step = topDown ? 1 : -1;

      for (let li = start; li !== end; li += step) {
        const pos = buildPosIndex();
        const currentLayer = finalLayers[li];
        const currentOrder = new Map<string, number>();
        currentLayer.forEach((nid, idx) => currentOrder.set(nid, idx));

        const scored = currentLayer.map((nid, idx) => {
          const neighbors = topDown ? parents[nid] ?? [] : children[nid] ?? [];
          const validNeighbors = neighbors.filter((adj) => pos.has(adj));
          let barycenter: number;
          if (validNeighbors.length > 0) {
            const sum = validNeighbors.reduce((acc, adj) => acc + (pos.get(adj) ?? 0.5), 0);
            barycenter = sum / validNeighbors.length;
          } else {
            barycenter = pos.get(nid) ?? (idx + 0.5) / Math.max(1, currentLayer.length);
          }
          // Tiny nudge so primary_route leans toward inline-start on exact ties
          if (primaryNodeSet.has(nid)) {
            barycenter -= 1e-4;
          }
          return { nid, barycenter, prevIdx: currentOrder.get(nid) ?? idx };
        });

        scored.sort((a, b) => {
          const diff = a.barycenter - b.barycenter;
          if (Math.abs(diff) > 1e-6) return diff;
          return a.prevIdx - b.prevIdx;
        });

        finalLayers[li] = scored.map((item) => item.nid);
      }
    }
  }

  // Initial X center coordinates per layer
  const xCenters = new Map<string, number>();
  for (const layer of finalLayers) {
    if (isSingleStrand || layer.length === 1) {
      for (const nid of layer) xCenters.set(nid, 0);
      continue;
    }
    const widths = layer.map((nid) => nodeWidths.get(nid) ?? baseW);
    const totalW = widths.reduce((a, b) => a + b, 0) + (layer.length - 1) * activeXGap;
    let cursor = -totalW / 2;
    layer.forEach((nid, idx) => {
      xCenters.set(nid, cursor + widths[idx] / 2);
      cursor += widths[idx] + activeXGap;
    });
  }

  // 4 X relaxation passes with horizontal width clamp (<= MAX_CANVAS_WIDTH)
  if (!isSingleStrand) {
    for (let pass = 0; pass < 4; pass += 1) {
      const topDown = pass % 2 === 0;
      const orderIndices = topDown
        ? finalLayers.map((_, idx) => idx)
        : finalLayers.map((_, idx) => finalLayers.length - 1 - idx);

      for (const li of orderIndices) {
        const layer = finalLayers[li];
        const desired = new Map<string, number>();

        for (const nid of layer) {
          const pList = parents[nid] ?? [];
          const cList = children[nid] ?? [];
          let weightedSum = 0;
          let totalWeight = 0;

          for (const p of pList) {
            const px = xCenters.get(p);
            if (px !== undefined) {
              const w = topDown ? 2 : 1;
              weightedSum += px * w;
              totalWeight += w;
            }
          }
          for (const c of cList) {
            const cx = xCenters.get(c);
            if (cx !== undefined) {
              const w = topDown ? 1 : 2;
              weightedSum += cx * w;
              totalWeight += w;
            }
          }

          desired.set(
            nid,
            totalWeight > 0 ? weightedSum / totalWeight : (xCenters.get(nid) ?? 0),
          );
        }

        const packed = packLayerCoordinates(layer, desired, nodeWidths, activeXGap);
        for (const [nid, nx] of packed.entries()) {
          xCenters.set(nid, nx);
        }
        clampLayerSpan(layer, xCenters, nodeWidths, activeXGap, maxInnerBudget);
      }
    }
  }

  // Compute tight bounding width from card edges
  let minEdgeX = Number.POSITIVE_INFINITY;
  let maxEdgeX = Number.NEGATIVE_INFINITY;
  for (const nid of nodeIds) {
    const cx = xCenters.get(nid) ?? 0;
    const hw = (nodeWidths.get(nid) ?? baseW) / 2;
    if (cx - hw < minEdgeX) minEdgeX = cx - hw;
    if (cx + hw > maxEdgeX) maxEdgeX = cx + hw;
  }
  if (!Number.isFinite(minEdgeX)) minEdgeX = -baseW / 2;
  if (!Number.isFinite(maxEdgeX)) maxEdgeX = baseW / 2;

  const naturalWidth = Math.ceil(maxEdgeX - minEdgeX + PADDING_X * 2);
  const width = isSingleStrand
    ? Math.min(SINGLE_STRAND_MAX_WIDTH, Math.max(360, naturalWidth))
    : Math.min(MAX_CANVAS_WIDTH, naturalWidth);

  const shiftX = isSingleStrand
    ? width / 2
    : PADDING_X - minEdgeX + Math.max(0, (width - naturalWidth) / 2);

  // Compute vertical row heights cleanly using max card height per row
  const rowHeights = finalLayers.map((layer) =>
    layer.reduce((maxH, nid) => Math.max(maxH, nodeDims.get(nid)?.h ?? baseH), baseH),
  );
  const rowTopY: number[] = [];
  let cursorY = PADDING_Y;
  for (let ri = 0; ri < finalLayers.length; ri += 1) {
    rowTopY.push(cursorY);
    cursorY += rowHeights[ri] + (ri < finalLayers.length - 1 ? Y_GAP : 0);
  }
  const height = Math.ceil(cursorY + PADDING_Y);

  const icmaLens = 'icma_lens' in bundle ? bundle.icma_lens : undefined;
  const hasExplicitCommonLinkField = Boolean(
    icmaLens && 'common_link_id' in icmaLens,
  );
  const icmaCommonLinkId = hasExplicitCommonLinkField
    ? icmaLens?.common_link_id
    : undefined;

  const { commonLinkId, partialCommonLinks } = resolveCommonLinks(
    nodeIds,
    narrators,
    countedChildren,
    countedNodeRoutes,
    layerMap,
    explicitCommonLinkHints,
    icmaCommonLinkId,
  );
  const pclSet = new Set(partialCommonLinks);

  const nodes: TreeNode[] = [];
  const nodeMap: Record<string, TreeNode> = {};
  const rowNodesMap = new Map<number, TreeNode[]>();
  const peerOrderByTier: Record<number, string[]> = {};

  for (let rowIndex = 0; rowIndex < finalLayers.length; rowIndex += 1) {
    const rowNodes: TreeNode[] = [];
    for (const nid of finalLayers[rowIndex]) {
      const rec = narrators[nid] ?? getFallbackNarrator(nid);
      const dims = nodeDims.get(nid) ?? { w: baseW, h: baseH };
      const ltrLeft = Math.round((xCenters.get(nid) ?? 0) + shiftX - dims.w / 2);
      const x = isRtl ? Math.round(width - ltrLeft - dims.w) : ltrLeft;
      const clampedX = Math.max(8, Math.min(width - dims.w - 8, x));
      const y = rowTopY[rowIndex] + Math.round((rowHeights[rowIndex] - dims.h) / 2);
      const childCount =
        (nodeStatus[nid] === 'counted' ? countedChildren : children)[nid]?.length ?? 0;

      let role: NodeRole = 'transmitter';
      if (nid === commonLinkId) {
        role = 'common_link';
      } else if (rec.grade === 'prophet' || rec.grade === 'companion') {
        role = 'origin';
      } else if (pclSet.has(nid)) {
        role = 'partial_common_link';
      } else if (rec.grade === 'collector' || childCount === 0) {
        role = 'collector';
      }

      const isProphet = rec.grade === 'prophet';
      const arChars = isProphet ? 26 : baseW <= 196 ? 21 : 23;
      const enChars = isProphet ? 28 : baseW <= 196 ? 23 : 26;

      const treeNode: TreeNode = {
        id: nid,
        narrator: rec,
        layer: layerMap.get(nid) ?? 0,
        rowIndex,
        x: clampedX,
        y,
        cx: Number((clampedX + dims.w / 2).toFixed(1)),
        cy: Number((y + dims.h / 2).toFixed(1)),
        width: dims.w,
        height: dims.h,
        role,
        parents: [...(parents[nid] ?? [])],
        children: [...(children[nid] ?? [])],
        routeIds: [...(nodeRoutes[nid] ?? [])],
        status: nodeStatus[nid] ?? 'counted',
        classicalStatus: nodeClassicalStatus[nid] ?? 'standalone_valid',
        icmaRole: nodeIcmaRole[nid] ?? 'independent_branch',
        arLines: wrapNodeLabel(rec.name_ar, arChars, 2),
        enLines: wrapNodeLabel(rec.name_en, enChars, 2),
      };

      nodes.push(treeNode);
      nodeMap[nid] = treeNode;
      rowNodes.push(treeNode);
    }

    rowNodesMap.set(rowIndex, rowNodes);
    // Peer order sorted inline-start -> inline-end for keyboard ArrowLeft/ArrowRight
    peerOrderByTier[rowIndex] = [...rowNodes]
      .sort((a, b) => (isRtl ? b.cx - a.cx : a.cx - b.cx))
      .map((n) => n.id);
  }

  // Sort parents/children deterministically left-to-right for port distribution
  const sortedChildrenPortMap = new Map<string, string[]>();
  const sortedParentsPortMap = new Map<string, string[]>();
  for (const node of nodes) {
    sortedChildrenPortMap.set(
      node.id,
      [...node.children].sort((a, b) => (nodeMap[a]?.cx ?? 0) - (nodeMap[b]?.cx ?? 0)),
    );
    sortedParentsPortMap.set(
      node.id,
      [...node.parents].sort((a, b) => (nodeMap[a]?.cx ?? 0) - (nodeMap[b]?.cx ?? 0)),
    );
  }

  const edges: TreeEdge[] = [];
  const claimedSlotsByRow = new Map<number, number[]>();

  for (const pair of edgePairs) {
    const fromNode = nodeMap[pair.from];
    const toNode = nodeMap[pair.to];
    if (!fromNode || !toNode) continue;

    const outPortSpan = fromNode.width * 0.62;
    const inPortSpan = toNode.width * 0.62;

    const outList = sortedChildrenPortMap.get(pair.from) ?? [pair.to];
    const outIdx = Math.max(0, outList.indexOf(pair.to));
    const outOffset =
      outList.length <= 1
        ? 0
        : ((outIdx + 1) / (outList.length + 1) - 0.5) * outPortSpan;

    const inList = sortedParentsPortMap.get(pair.to) ?? [pair.from];
    const inIdx = Math.max(0, inList.indexOf(pair.from));
    const inOffset =
      inList.length <= 1
        ? 0
        : ((inIdx + 1) / (inList.length + 1) - 0.5) * inPortSpan;

    const x1 = Number((fromNode.cx + outOffset).toFixed(1));
    const y1 = Number((fromNode.y + fromNode.height).toFixed(1));
    const x2 = Number((toNode.cx + inOffset).toFixed(1));
    const y2 = Number(toNode.y.toFixed(1));

    const waypoints =
      toNode.rowIndex - fromNode.rowIndex > 1
        ? routeSkippedTierWaypoints(
            x1,
            y1,
            x2,
            y2,
            fromNode.rowIndex,
            toNode.rowIndex,
            rowNodesMap,
            claimedSlotsByRow,
            width,
          )
        : [];

    const allPoints: Waypoint[] = [{ x: x1, y: y1 }, ...waypoints, { x: x2, y: y2 }];
    const { path, mx, my } = buildSmoothWaypointPath(allPoints);
    const terms = edgeTerms[pair.key] ?? [];
    const isBroken = Boolean(edgeBroken[pair.key]);

    edges.push({
      id: pair.key,
      from: pair.from,
      to: pair.to,
      x1,
      y1,
      x2,
      y2,
      mx,
      my,
      gapX: mx,
      gapY: my,
      waypoints,
      path,
      routeIds: [...(edgeRoutes[pair.key] ?? [])],
      terms: [...terms],
      termLabel: terms.join(' / '),
      isTadlis: Boolean(edgeTadlis[pair.key]),
      isBroken,
      is_broken: isBroken,
      status: edgeStatus[pair.key] ?? 'counted',
      classicalStatus: edgeClassicalStatus[pair.key] ?? 'standalone_valid',
      icmaRole: edgeIcmaRole[pair.key] ?? 'independent_branch',
    });
  }

  // Build routeFocusBoxes for each route (so selecting R1..Rn frames it >= 85% readable)
  const routeFocusBoxes: Record<string, FocusBox> = {};
  for (const [routeId, norm] of Object.entries(normalizedRoutes)) {
    const rNodes = norm.chain
      .map((nid) => nodeMap[nid])
      .filter((n): n is TreeNode => Boolean(n));
    routeFocusBoxes[routeId] = buildNodesBoundingBox(rNodes, 48, 44, width, height);
  }

  // Build commonLinkFocusBox sized so on a 1152px viewport it renders >= 80% CSS scale
  const maxFocusW = Math.floor(FOCUS_TARGET_VIEWPORT_W / FOCUS_MIN_SCALE);
  let focusAnchorId = commonLinkId ?? '';
  if (!focusAnchorId && primaryRouteChain.length > 0) {
    focusAnchorId = primaryRouteChain[0];
  }
  if (!focusAnchorId && nodes.length > 0) {
    const prophetNode = nodes.find((n) => n.narrator.grade === 'prophet');
    focusAnchorId = prophetNode ? prophetNode.id : nodes[0].id;
  }

  let commonLinkFocusBox: CommonLinkFocusBox;
  const anchorNode = focusAnchorId ? nodeMap[focusAnchorId] : undefined;
  if (isSingleStrand) {
    commonLinkFocusBox = {
      x: 0,
      y: 0,
      width,
      height,
      nodeId: focusAnchorId,
    };
  } else if (anchorNode) {
    const neighborhood: TreeNode[] = [anchorNode];
    for (const pid of anchorNode.parents) {
      if (nodeMap[pid]) neighborhood.push(nodeMap[pid]);
    }
    for (const cid of anchorNode.children) {
      if (nodeMap[cid]) neighborhood.push(nodeMap[cid]);
    }
    const rawBox = buildNodesBoundingBox(neighborhood, 64, 56, width, height);
    const cappedW = Math.min(width, Math.min(maxFocusW, Math.max(880, rawBox.width)));
    const cappedH = Math.min(height, Math.max(540, rawBox.height));
    const centeredX = anchorNode.cx - cappedW / 2;
    const centeredY = Math.min(rawBox.y, anchorNode.cy - cappedH / 3);
    const clamped = clampBoxToCanvas(centeredX, centeredY, cappedW, cappedH, width, height);
    commonLinkFocusBox = {
      ...clamped,
      nodeId: focusAnchorId,
    };
  } else {
    const firstRouteId = Object.keys(routeFocusBoxes)[0];
    const fallbackBox =
      (firstRouteId ? routeFocusBoxes[firstRouteId] : undefined) ??
      clampBoxToCanvas(0, 0, Math.min(width, 1280), Math.min(height, 720), width, height);
    commonLinkFocusBox = {
      ...fallbackBox,
      nodeId: focusAnchorId,
    };
  }

  return {
    width,
    height,
    nodeW: baseW,
    nodeH: baseH,
    xGap: activeXGap,
    yGap: Y_GAP,
    lang,
    isRtl,
    isSingleStrand,
    nodes,
    nodeMap,
    edges,
    parents,
    children,
    parentsById: parents,
    childrenById: children,
    peerOrderByTier,
    nodeRoutes,
    edgeRoutes,
    edgeTerms,
    edgeTadlis,
    edgeBroken,
    commonLinkId,
    partialCommonLinks,
    commonLinkFocusBox,
    routeFocusBoxes,
    normalizedRoutes,
  };
}
