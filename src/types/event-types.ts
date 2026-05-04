import type { EditorMode } from './floorplan-types.js';

export interface ModeChangedDetail { mode: EditorMode; }
export interface ElementSelectedDetail { id: string | null; }
export interface PlanSavedDetail { planId: string; name: string; }
export interface ConfigChangedDetail { config: Record<string, unknown>; }

declare global {
  interface HTMLElementEventMap {
    'mode-changed':    CustomEvent<ModeChangedDetail>;
    'element-selected': CustomEvent<ElementSelectedDetail>;
    'plan-saved':      CustomEvent<PlanSavedDetail>;
    'config-changed':  CustomEvent<ConfigChangedDetail>;
  }
}
