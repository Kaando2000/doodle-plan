import type { FloorplanData, FloorZone, Point } from '../types/floorplan-types.js';
import { polygonCentroid } from './geometry.js';
import { generateId } from './graph.js';

const ZONE_PALETTE = [
  '#b8f5d840', '#ffd6b840', '#b8d6ff40', '#e8b8ff40',
  '#ffe4b840', '#d4f5b840', '#ffb8d640', '#b8ffd640',
];

// ── Cycle detection (DFS) ─────────────────────────────────────────────────────

function findCycles(adjacency: Map<string, string[]>): string[][] {
  const cycles: string[][] = [];
  const visited = new Set<string>();

  function dfs(start: string, current: string, path: string[], edgesUsed: Set<string>): void {
    for (const neighbor of adjacency.get(current) ?? []) {
      const edgeKey = [current, neighbor].sort().join('|');
      if (edgesUsed.has(edgeKey)) continue;

      if (neighbor === start && path.length >= 3) {
        cycles.push([...path]);
        return;
      }
      if (!path.includes(neighbor) && neighbor !== start) {
        edgesUsed.add(edgeKey);
        path.push(neighbor);
        dfs(start, neighbor, path, edgesUsed);
        path.pop();
        edgesUsed.delete(edgeKey);
      }
    }
  }

  for (const node of adjacency.keys()) {
    if (!visited.has(node)) {
      dfs(node, node, [node], new Set());
      visited.add(node);
    }
  }

  // Canonicalize + deduplicate: rotate to smallest ID first, normalize direction
  const seen = new Set<string>();
  return cycles.filter(cycle => {
    const minIdx = cycle.indexOf(cycle.reduce((a, b) => (a < b ? a : b)));
    const rotated = [...cycle.slice(minIdx), ...cycle.slice(0, minIdx)];
    // Try both directions, pick lexicographically smaller
    const reversed = [rotated[0], ...rotated.slice(1).reverse()];
    const key = (rotated.join(',') < reversed.join(',') ? rotated : reversed).join(',');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// ── Point-in-polygon (ray casting) ───────────────────────────────────────────

export function pointInPolygon(pt: Point, polygon: Point[]): boolean {
  let inside = false;
  const n = polygon.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = polygon[i].x, yi = polygon[i].y;
    const xj = polygon[j].x, yj = polygon[j].y;
    const intersect = (yi > pt.y) !== (yj > pt.y) &&
      pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// ── Main zone builder ─────────────────────────────────────────────────────────

export function buildZones(plan: FloorplanData): Record<string, FloorZone> {
  // Build adjacency from walls
  const adjacency = new Map<string, string[]>();
  for (const wall of Object.values(plan.walls)) {
    const s = wall.startNodeId, e = wall.endNodeId;
    if (!adjacency.has(s)) adjacency.set(s, []);
    if (!adjacency.has(e)) adjacency.set(e, []);
    adjacency.get(s)!.push(e);
    adjacency.get(e)!.push(s);
  }

  const cycles = findCycles(adjacency);

  // Keep existing zone labels/area links where node sets match
  const existingByKey = new Map<string, FloorZone>();
  for (const zone of Object.values(plan.zones)) {
    const key = [...zone.nodeIds].sort().join(',');
    existingByKey.set(key, zone);
  }

  const zones: Record<string, FloorZone> = {};
  let colorIdx = 0;

  for (const cycle of cycles) {
    const sortedKey = [...cycle].sort().join(',');
    const existing = existingByKey.get(sortedKey);
    const polygon = cycle.map(id => {
      const n = plan.nodes[id];
      return { x: n?.x ?? 0, y: n?.y ?? 0 };
    });

    const id = existing?.id ?? generateId();
    zones[id] = {
      id,
      nodeIds: cycle,
      polygon,
      label: existing?.label ?? `Room ${Object.keys(zones).length + 1}`,
      haAreaId: existing?.haAreaId,
      color: existing?.color ?? ZONE_PALETTE[colorIdx % ZONE_PALETTE.length],
    };
    colorIdx++;
  }

  return zones;
}

/** Rebuild zones and return updated plan. */
export function rebuildZones(plan: FloorplanData): FloorplanData {
  return { ...plan, zones: buildZones(plan) };
}

/** Return the zone ID that contains the given cm point, or null. */
export function detectZone(
  plan: FloorplanData,
  pt: Point,
): string | null {
  for (const zone of Object.values(plan.zones)) {
    if (pointInPolygon(pt, zone.polygon)) return zone.id;
  }
  return null;
}
