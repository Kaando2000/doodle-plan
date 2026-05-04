import type { Point, ViewportState } from '../types/floorplan-types.js';

export const SCALE = 10; // SVG user units per cm at zoom 1.0
export const ZOOM_MIN = 0.1;
export const ZOOM_MAX = 10.0;

export function screenToCm(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  view: ViewportState,
): Point {
  return {
    x: (clientX - rect.left - view.panX) / (SCALE * view.zoom),
    y: (clientY - rect.top  - view.panY) / (SCALE * view.zoom),
  };
}

export function cmToScreen(
  pt: Point,
  view: ViewportState,
): Point {
  return {
    x: pt.x * SCALE * view.zoom + view.panX,
    y: pt.y * SCALE * view.zoom + view.panY,
  };
}

export function cmToSvg(pt: Point): Point {
  return { x: pt.x * SCALE, y: pt.y * SCALE };
}

export function svgToCm(pt: Point): Point {
  return { x: pt.x / SCALE, y: pt.y / SCALE };
}

export function clampZoom(zoom: number): number {
  return Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, zoom));
}

/** Snap a cm value to the nearest 1cm grid point. */
export function snapGrid(v: number): number {
  return Math.round(v);
}

/** Snap a cm point to the nearest 1cm grid. */
export function snapPointGrid(pt: Point): Point {
  return { x: snapGrid(pt.x), y: snapGrid(pt.y) };
}
