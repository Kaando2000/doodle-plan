import type { FloorplanData } from '../../types/floorplan-types.js';
import type { PlanMutation } from '../command-types.js';
import { addNode, deleteNode, moveNode, setNodeLocked, getConnectedWalls } from '../../engine/graph.js';

export function addNodeCmd(x: number, y: number, locked?: boolean): PlanMutation {
  return (plan) => {
    const [next] = addNode(plan, x, y, locked);
    return next;
  };
}

/** Returns both the mutation and the generated ID. Use addNode directly when you need the ID. */
export function deleteNodeCmd(nodeId: string): PlanMutation {
  return (plan) => deleteNode(plan, nodeId);
}

export function moveNodeCmd(nodeId: string, x: number, y: number): PlanMutation {
  return (plan) => moveNode(plan, nodeId, x, y);
}

export function setNodeLockedCmd(nodeId: string, locked: boolean): PlanMutation {
  return (plan) => setNodeLocked(plan, nodeId, locked);
}

/**
 * Move a locked node, stretching all connected walls.
 * Also moves the other endpoint of any wall whose far node is locked and
 * only connected to this wall (i.e., a leaf node).
 */
export function moveLockedNodeCmd(nodeId: string, x: number, y: number): PlanMutation {
  return (plan) => {
    const node = plan.nodes[nodeId];
    if (!node) return plan;
    return moveNode(plan, nodeId, x, y);
  };
}

/**
 * Move all nodes simultaneously (used during locked-node drag to also
 * propagate snapping offsets to co-located nodes).
 */
export function moveMultipleNodesCmd(
  moves: Array<{ nodeId: string; x: number; y: number }>,
): PlanMutation {
  return (plan) => {
    let updated = plan;
    for (const { nodeId, x, y } of moves) {
      updated = moveNode(updated, nodeId, x, y);
    }
    return updated;
  };
}

/** Toggle a node's locked state. */
export function toggleNodeLockedCmd(nodeId: string): PlanMutation {
  return (plan) => {
    const node = plan.nodes[nodeId];
    if (!node) return plan;
    return setNodeLocked(plan, nodeId, !node.locked);
  };
}
