import type {
  FloorplanData,
  FloorNode,
  FloorWall,
  WallMaterial,
} from '../types/floorplan-types.js';

export function generateId(): string {
  return crypto.randomUUID().slice(0, 8);
}

// ── Node operations ───────────────────────────────────────────────────────────

export function addNode(
  plan: FloorplanData,
  x: number,
  y: number,
  locked = true,
): [FloorplanData, string] {
  const id = generateId();
  const node: FloorNode = { id, x, y, locked };
  return [{ ...plan, nodes: { ...plan.nodes, [id]: node } }, id];
}

export function deleteNode(plan: FloorplanData, nodeId: string): FloorplanData {
  const nodes = { ...plan.nodes };
  delete nodes[nodeId];
  // Remove all walls that reference this node
  const walls: Record<string, FloorWall> = {};
  const removedWallIds = new Set<string>();
  for (const [wid, wall] of Object.entries(plan.walls)) {
    if (wall.startNodeId === nodeId || wall.endNodeId === nodeId) {
      removedWallIds.add(wid);
    } else {
      walls[wid] = wall;
    }
  }
  // Remove openings on removed walls
  const openings = { ...plan.openings };
  for (const [oid, opening] of Object.entries(plan.openings)) {
    if (removedWallIds.has(opening.wallId)) delete openings[oid];
  }
  return { ...plan, nodes, walls, openings };
}

export function moveNode(
  plan: FloorplanData,
  nodeId: string,
  x: number,
  y: number,
): FloorplanData {
  const node = plan.nodes[nodeId];
  if (!node) return plan;
  return {
    ...plan,
    nodes: { ...plan.nodes, [nodeId]: { ...node, x, y } },
  };
}

export function setNodeLocked(
  plan: FloorplanData,
  nodeId: string,
  locked: boolean,
): FloorplanData {
  const node = plan.nodes[nodeId];
  if (!node) return plan;
  return {
    ...plan,
    nodes: { ...plan.nodes, [nodeId]: { ...node, locked } },
  };
}

// ── Wall operations ───────────────────────────────────────────────────────────

export function addWall(
  plan: FloorplanData,
  startNodeId: string,
  endNodeId: string,
  thickness = 15,
  material: WallMaterial = 'solid',
): [FloorplanData, string] {
  const id = generateId();
  const wall: FloorWall = {
    id, startNodeId, endNodeId, thickness, material, openingIds: [],
  };
  return [{ ...plan, walls: { ...plan.walls, [id]: wall } }, id];
}

export function deleteWall(plan: FloorplanData, wallId: string): FloorplanData {
  const walls = { ...plan.walls };
  const wall = walls[wallId];
  delete walls[wallId];
  const openings = { ...plan.openings };
  if (wall) {
    for (const oid of wall.openingIds) delete openings[oid];
  }
  return { ...plan, walls, openings };
}

/** Get all walls that share a given node. */
export function getConnectedWalls(
  plan: FloorplanData,
  nodeId: string,
): FloorWall[] {
  return Object.values(plan.walls).filter(
    w => w.startNodeId === nodeId || w.endNodeId === nodeId,
  );
}

/**
 * Split a wall at a given node (which must lie on the wall).
 * Replaces the original wall with two walls sharing the mid node.
 */
export function splitWallAtNode(
  plan: FloorplanData,
  wallId: string,
  midNodeId: string,
): FloorplanData {
  const wall = plan.walls[wallId];
  if (!wall) return plan;

  let updated = deleteWall(plan, wallId);
  let idA: string, idB: string;
  [updated, idA] = addWall(updated, wall.startNodeId, midNodeId, wall.thickness, wall.material);
  [updated, idB] = addWall(updated, midNodeId, wall.endNodeId, wall.thickness, wall.material);
  void idA; void idB;
  return updated;
}

/**
 * Find a node within snapRadius (cm) of point, excluding excludeIds.
 */
export function findNearbyNode(
  plan: FloorplanData,
  x: number,
  y: number,
  snapRadius: number,
  excludeIds: string[] = [],
): FloorNode | null {
  let best: FloorNode | null = null;
  let bestDist = snapRadius;
  for (const node of Object.values(plan.nodes)) {
    if (excludeIds.includes(node.id)) continue;
    const d = Math.hypot(node.x - x, node.y - y);
    if (d < bestDist) { bestDist = d; best = node; }
  }
  return best;
}

/** Wall length in cm. */
export function wallLength(plan: FloorplanData, wallId: string): number {
  const wall = plan.walls[wallId];
  if (!wall) return 0;
  const s = plan.nodes[wall.startNodeId];
  const e = plan.nodes[wall.endNodeId];
  if (!s || !e) return 0;
  return Math.hypot(e.x - s.x, e.y - s.y);
}

/** Clamp all openings on a wall to fit within current wall length. */
export function clampWallOpenings(
  plan: FloorplanData,
  wallId: string,
): FloorplanData {
  const wall = plan.walls[wallId];
  if (!wall) return plan;
  const len = wallLength(plan, wallId);
  let openings = { ...plan.openings };
  for (const oid of wall.openingIds) {
    const op = openings[oid];
    if (!op) continue;
    const half = op.width / 2;
    const clamped = Math.max(half, Math.min(len - half, op.offset));
    if (clamped !== op.offset) {
      openings = { ...openings, [oid]: { ...op, offset: clamped } };
    }
  }
  return { ...plan, openings };
}
