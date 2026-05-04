import type { Point } from '../types/floorplan-types.js';
import { snapPointGrid } from './coordinate.js';
import { sub, dot, add, scale, normalize } from './geometry.js';

export const SNAP_RADIUS_CM = 10;          // snap to existing node within 10cm
export const SNAP_90_THRESHOLD_DEG = 5;   // snap to 90° within ±5°

// ── Grid snap ─────────────────────────────────────────────────────────────────

export { snapPointGrid as snapToGrid };

// ── 90° angle snap ────────────────────────────────────────────────────────────

export function snapTo90(angleDeg: number): { angle: number; snapped: boolean } {
  const n = ((angleDeg % 360) + 360) % 360;
  const nearest = Math.round(n / 90) * 90;
  const delta = Math.abs(n - nearest);
  if (delta <= SNAP_90_THRESHOLD_DEG) {
    return { angle: nearest % 360, snapped: true };
  }
  return { angle: n, snapped: false };
}

/**
 * Given the last placed node (anchor) and a raw cursor point,
 * return the snapped endpoint such that the wall angle is locked to nearest 90°.
 */
export function snap90WallEnd(anchor: Point, raw: Point): { point: Point; snapped: boolean } {
  const dx = raw.x - anchor.x;
  const dy = raw.y - anchor.y;
  const angleDeg = Math.atan2(dy, dx) * (180 / Math.PI);
  const { angle, snapped } = snapTo90(angleDeg);
  if (!snapped) return { point: raw, snapped: false };

  const len = Math.hypot(dx, dy);
  const rad = angle * (Math.PI / 180);
  return {
    point: {
      x: anchor.x + Math.cos(rad) * len,
      y: anchor.y + Math.sin(rad) * len,
    },
    snapped: true,
  };
}

// ── Opening snap-to-wall ──────────────────────────────────────────────────────

/**
 * Project cursor point onto wall axis, returning offset (cm from start node)
 * clamped so opening (of given width) stays fully inside the wall.
 */
export function projectOntoWall(
  point: Point,
  wallStart: Point,
  wallEnd: Point,
  openingWidth: number,
): number {
  const ab = sub(wallEnd, wallStart);
  const len = Math.hypot(ab.x, ab.y);
  if (len === 0) return 0;
  const dir = normalize(ab);
  const t = dot(sub(point, wallStart), dir);
  const half = openingWidth / 2;
  return Math.max(half, Math.min(len - half, t));
}

/**
 * Point on wall axis at given offset from start node.
 */
export function wallOffsetPoint(
  wallStart: Point,
  wallEnd: Point,
  offset: number,
): Point {
  const ab = sub(wallEnd, wallStart);
  const len = Math.hypot(ab.x, ab.y);
  if (len === 0) return wallStart;
  return add(wallStart, scale(normalize(ab), offset));
}
