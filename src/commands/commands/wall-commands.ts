import type { FloorplanData, WallMaterial } from '../../types/floorplan-types.js';
import type { PlanMutation } from '../command-types.js';
import {
  addWall, deleteWall, splitWallAtNode, clampWallOpenings,
  getConnectedWalls, wallLength,
} from '../../engine/graph.js';
import { addNode, moveNode } from '../../engine/graph.js';
import { parallelMoveWall } from '../../engine/geometry.js';
import type { Point } from '../../types/floorplan-types.js';

export function addWallCmd(
  startNodeId: string,
  endNodeId: string,
  thickness?: number,
  material?: WallMaterial,
): PlanMutation {
  return (plan) => {
    const [next] = addWall(plan, startNodeId, endNodeId, thickness, material);
    return next;
  };
}

export function deleteWallCmd(wallId: string): PlanMutation {
  return (plan) => deleteWall(plan, wallId);
}

/**
 * Move a wall parallel to itself by projecting the drag delta onto the wall normal.
 * Moves both endpoint nodes.
 */
export function moveWallEdgeCmd(wallId: string, dragDeltaCm: Point): PlanMutation {
  return (plan) => {
    const wall = plan.walls[wallId];
    if (!wall) return plan;
    const sNode = plan.nodes[wall.startNodeId];
    const eNode = plan.nodes[wall.endNodeId];
    if (!sNode || !eNode) return plan;

    const { newStart, newEnd } = parallelMoveWall(
      { x: sNode.x, y: sNode.y },
      { x: eNode.x, y: eNode.y },
      dragDeltaCm,
    );
    let updated = moveNode(plan, wall.startNodeId, newStart.x, newStart.y);
    updated = moveNode(updated, wall.endNodeId, newEnd.x, newEnd.y);
    updated = clampWallOpenings(updated, wallId);
    return updated;
  };
}

/**
 * Split an existing wall by inserting a new node at the given position.
 * Returns the new plan (use graph.addNode then graph.splitWallAtNode directly
 * when you need the new node/wall IDs).
 */
export function splitWallAtPointCmd(wallId: string, x: number, y: number): PlanMutation {
  return (plan) => {
    let updated = plan;
    let newNodeId: string;
    [updated, newNodeId] = addNode(updated, x, y, true);
    updated = splitWallAtNode(updated, wallId, newNodeId);
    return updated;
  };
}

export function setWallThicknessCmd(wallId: string, thickness: number): PlanMutation {
  return (plan) => {
    const wall = plan.walls[wallId];
    if (!wall) return plan;
    return { ...plan, walls: { ...plan.walls, [wallId]: { ...wall, thickness } } };
  };
}

export function setWallMaterialCmd(wallId: string, material: WallMaterial): PlanMutation {
  return (plan) => {
    const wall = plan.walls[wallId];
    if (!wall) return plan;
    return { ...plan, walls: { ...plan.walls, [wallId]: { ...wall, material } } };
  };
}
