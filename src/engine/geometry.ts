import type { Point } from '../types/floorplan-types.js';

export function distance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function normalize(v: Point): Point {
  const len = Math.hypot(v.x, v.y);
  if (len === 0) return { x: 1, y: 0 };
  return { x: v.x / len, y: v.y / len };
}

export function perpendicular(v: Point): Point {
  return { x: -v.y, y: v.x };
}

export function dot(a: Point, b: Point): number {
  return a.x * b.x + a.y * b.y;
}

export function add(a: Point, b: Point): Point {
  return { x: a.x + b.x, y: a.y + b.y };
}

export function sub(a: Point, b: Point): Point {
  return { x: a.x - b.x, y: a.y - b.y };
}

export function scale(v: Point, s: number): Point {
  return { x: v.x * s, y: v.y * s };
}

/** Angle of segment (from → to) in degrees, 0 = right, CW. */
export function segmentAngle(from: Point, to: Point): number {
  return Math.atan2(to.y - from.y, to.x - from.x) * (180 / Math.PI);
}

/**
 * Project point p onto segment (a→b), return t ∈ [0,1] where
 * t=0 is at a and t=1 is at b.
 */
export function projectOntoSegmentT(p: Point, a: Point, b: Point): number {
  const ab = sub(b, a);
  const len2 = dot(ab, ab);
  if (len2 === 0) return 0;
  return Math.max(0, Math.min(1, dot(sub(p, a), ab) / len2));
}

/** Closest point on segment (a→b) to p. */
export function closestPointOnSegment(p: Point, a: Point, b: Point): Point {
  const t = projectOntoSegmentT(p, a, b);
  return add(a, scale(sub(b, a), t));
}

/** Distance from point p to segment (a→b). */
export function distanceToSegment(p: Point, a: Point, b: Point): number {
  return distance(p, closestPointOnSegment(p, a, b));
}

/**
 * Four corner points of a wall rectangle (thickness in same units as a/b coords).
 * Returns [A, B, C, D] in winding order where AB is the "right" side.
 */
export function wallCorners(
  a: Point,
  b: Point,
  thickness: number,
): [Point, Point, Point, Point] {
  const dir = normalize(sub(b, a));
  const n = perpendicular(dir);
  const half = thickness / 2;
  return [
    add(a, scale(n,  half)),  // A: start-right
    add(b, scale(n,  half)),  // B: end-right
    add(b, scale(n, -half)),  // C: end-left
    add(a, scale(n, -half)),  // D: start-left
  ];
}

/**
 * Move wall parallel by projecting dragDelta onto wall normal.
 * Returns { newStart, newEnd }.
 */
export function parallelMoveWall(
  start: Point,
  end: Point,
  dragDeltaCm: Point,
): { newStart: Point; newEnd: Point } {
  const dir = normalize(sub(end, start));
  const n = perpendicular(dir);
  const proj = dot(dragDeltaCm, n);
  return {
    newStart: add(start, scale(n, proj)),
    newEnd:   add(end,   scale(n, proj)),
  };
}

/** Signed area of polygon (positive = CCW). */
export function polygonSignedArea(pts: Point[]): number {
  let area = 0;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    area += pts[i].x * pts[j].y - pts[j].x * pts[i].y;
  }
  return area / 2;
}

export function polygonArea(pts: Point[]): number {
  return Math.abs(polygonSignedArea(pts));
}

export function polygonCentroid(pts: Point[]): Point {
  const n = pts.length;
  if (n === 0) return { x: 0, y: 0 };
  let cx = 0, cy = 0;
  let area = polygonSignedArea(pts);
  if (area === 0) {
    let sx = 0, sy = 0;
    pts.forEach(p => { sx += p.x; sy += p.y; });
    return { x: sx / n, y: sy / n };
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const cross = pts[i].x * pts[j].y - pts[j].x * pts[i].y;
    cx += (pts[i].x + pts[j].x) * cross;
    cy += (pts[i].y + pts[j].y) * cross;
  }
  return { x: cx / (6 * area), y: cy / (6 * area) };
}
