import type { FloorAsset, FloorWall, FloorNode, Point } from '../types/floorplan-types.js';
import { wallCorners } from './geometry.js';

// ── AABB ──────────────────────────────────────────────────────────────────────

export interface AABB { minX: number; minY: number; maxX: number; maxY: number; }

export function assetAABB(asset: FloorAsset): AABB {
  const hw = asset.width  / 2;
  const hh = asset.height / 2;
  if (asset.rotation === 0) {
    return { minX: asset.x - hw, minY: asset.y - hh, maxX: asset.x + hw, maxY: asset.y + hh };
  }
  // Rotated — compute envelope from corners
  const corners = assetCorners(asset);
  return {
    minX: Math.min(...corners.map(c => c.x)),
    minY: Math.min(...corners.map(c => c.y)),
    maxX: Math.max(...corners.map(c => c.x)),
    maxY: Math.max(...corners.map(c => c.y)),
  };
}

export function aabbOverlap(a: AABB, b: AABB): boolean {
  return a.minX < b.maxX && a.maxX > b.minX && a.minY < b.maxY && a.maxY > b.minY;
}

// ── SAT ───────────────────────────────────────────────────────────────────────

export function assetCorners(asset: FloorAsset): Point[] {
  const hw = asset.width  / 2;
  const hh = asset.height / 2;
  const cos = Math.cos(asset.rotation * Math.PI / 180);
  const sin = Math.sin(asset.rotation * Math.PI / 180);
  return [
    [-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh],
  ].map(([lx, ly]) => ({
    x: asset.x + lx * cos - ly * sin,
    y: asset.y + lx * sin + ly * cos,
  }));
}

function projectOntoAxis(pts: Point[], axis: Point): [number, number] {
  const dots = pts.map(p => p.x * axis.x + p.y * axis.y);
  return [Math.min(...dots), Math.max(...dots)];
}

function axesFromPolygon(pts: Point[]): Point[] {
  const axes: Point[] = [];
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length;
    const dx = pts[j].x - pts[i].x;
    const dy = pts[j].y - pts[i].y;
    const len = Math.hypot(dx, dy) || 1;
    axes.push({ x: -dy / len, y: dx / len });
  }
  return axes;
}

export function satOverlap(polyA: Point[], polyB: Point[]): boolean {
  const axes = [...axesFromPolygon(polyA), ...axesFromPolygon(polyB)];
  for (const axis of axes) {
    const [minA, maxA] = projectOntoAxis(polyA, axis);
    const [minB, maxB] = projectOntoAxis(polyB, axis);
    if (maxA <= minB || maxB <= minA) return false;
  }
  return true;
}

// ── Wall polygon collision ────────────────────────────────────────────────────

export function wallPolygon(
  wall: FloorWall,
  nodes: Record<string, FloorNode>,
): Point[] | null {
  const s = nodes[wall.startNodeId];
  const e = nodes[wall.endNodeId];
  if (!s || !e) return null;
  return wallCorners({ x: s.x, y: s.y }, { x: e.x, y: e.y }, wall.thickness);
}

// ── Spatial grid (50 cm cells) ───────────────────────────────────────────────

export class SpatialGrid {
  private readonly _cells = new Map<string, string[]>();
  private readonly _cellSize: number;

  constructor(cellSize = 50) {
    this._cellSize = cellSize;
  }

  private _key(gx: number, gy: number): string { return `${gx},${gy}`; }

  insert(id: string, aabb: AABB): void {
    const cs = this._cellSize;
    const x0 = Math.floor(aabb.minX / cs);
    const y0 = Math.floor(aabb.minY / cs);
    const x1 = Math.floor(aabb.maxX / cs);
    const y1 = Math.floor(aabb.maxY / cs);
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        const k = this._key(x, y);
        if (!this._cells.has(k)) this._cells.set(k, []);
        this._cells.get(k)!.push(id);
      }
    }
  }

  query(aabb: AABB): string[] {
    const cs = this._cellSize;
    const x0 = Math.floor(aabb.minX / cs);
    const y0 = Math.floor(aabb.minY / cs);
    const x1 = Math.floor(aabb.maxX / cs);
    const y1 = Math.floor(aabb.maxY / cs);
    const result = new Set<string>();
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        for (const id of this._cells.get(this._key(x, y)) ?? []) {
          result.add(id);
        }
      }
    }
    return [...result];
  }

  clear(): void { this._cells.clear(); }
}

// ── Asset vs wall collision check ─────────────────────────────────────────────

export function assetCollidesWithWalls(
  asset: FloorAsset,
  walls: Record<string, FloorWall>,
  nodes: Record<string, FloorNode>,
): boolean {
  if (asset.attachedWallId) return false; // wall-mounted assets are allowed

  const grid = new SpatialGrid(50);
  const aabb = assetAABB(asset);

  // Populate grid with wall IDs
  for (const [wid, wall] of Object.entries(walls)) {
    const poly = wallPolygon(wall, nodes);
    if (!poly) continue;
    const wAABB: AABB = {
      minX: Math.min(...poly.map(p => p.x)),
      minY: Math.min(...poly.map(p => p.y)),
      maxX: Math.max(...poly.map(p => p.x)),
      maxY: Math.max(...poly.map(p => p.y)),
    };
    grid.insert(wid, wAABB);
  }

  const candidates = grid.query(aabb);
  const assetPoly = assetCorners(asset);

  for (const wid of candidates) {
    const wall = walls[wid];
    if (!wall) continue;
    const wallPoly = wallPolygon(wall, nodes);
    if (!wallPoly) continue;
    if (aabbOverlap(aabb, {
      minX: Math.min(...wallPoly.map(p => p.x)),
      minY: Math.min(...wallPoly.map(p => p.y)),
      maxX: Math.max(...wallPoly.map(p => p.x)),
      maxY: Math.max(...wallPoly.map(p => p.y)),
    }) && satOverlap(assetPoly, wallPoly)) {
      return true;
    }
  }
  return false;
}
