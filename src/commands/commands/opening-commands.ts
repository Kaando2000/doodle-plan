import type { FloorplanData, FloorOpening, OpeningType } from '../../types/floorplan-types.js';
import type { PlanMutation } from '../command-types.js';
import { generateId } from '../../engine/graph.js';
import { clampWallOpenings } from '../../engine/graph.js';

export function addOpeningCmd(
  wallId: string,
  type: OpeningType,
  offset: number,
  width: number,
  swingDirection: 'left' | 'right' = 'left',
): PlanMutation {
  return (plan) => {
    const wall = plan.walls[wallId];
    if (!wall) return plan;
    const id = generateId();
    const opening: FloorOpening = {
      id, wallId, type, offset, width, swingDirection, swingAngle: 90,
    };
    const updatedWall = { ...wall, openingIds: [...wall.openingIds, id] };
    let updated: FloorplanData = {
      ...plan,
      walls: { ...plan.walls, [wallId]: updatedWall },
      openings: { ...plan.openings, [id]: opening },
    };
    updated = clampWallOpenings(updated, wallId);
    return updated;
  };
}

export function deleteOpeningCmd(openingId: string): PlanMutation {
  return (plan) => {
    const opening = plan.openings[openingId];
    if (!opening) return plan;
    const wall = plan.walls[opening.wallId];
    const updatedWall = wall
      ? { ...wall, openingIds: wall.openingIds.filter(id => id !== openingId) }
      : wall;
    const openings = { ...plan.openings };
    delete openings[openingId];
    return {
      ...plan,
      walls: updatedWall ? { ...plan.walls, [opening.wallId]: updatedWall } : plan.walls,
      openings,
    };
  };
}

export function slideOpeningCmd(openingId: string, newOffset: number): PlanMutation {
  return (plan) => {
    const opening = plan.openings[openingId];
    if (!opening) return plan;
    const updated = { ...plan, openings: { ...plan.openings, [openingId]: { ...opening, offset: newOffset } } };
    return clampWallOpenings(updated, opening.wallId);
  };
}

export function setOpeningSwingCmd(openingId: string, swingDirection: 'left' | 'right', swingAngle: number): PlanMutation {
  return (plan) => {
    const opening = plan.openings[openingId];
    if (!opening) return plan;
    return { ...plan, openings: { ...plan.openings, [openingId]: { ...opening, swingDirection, swingAngle } } };
  };
}
