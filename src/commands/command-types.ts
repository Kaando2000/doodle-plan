import type { FloorplanData } from '../types/floorplan-types.js';

/** Every structural change is a function that transforms FloorplanData → FloorplanData. */
export type PlanMutation = (plan: FloorplanData) => FloorplanData;
