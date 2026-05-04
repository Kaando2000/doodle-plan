export const CURRENT_SCHEMA_VERSION = 1;
export const SCALE = 10; // SVG user units per cm

// ── Primitives ────────────────────────────────────────────────────────────────

export interface Point { x: number; y: number; }
export interface Rect  { x: number; y: number; width: number; height: number; }

// ── Config root ───────────────────────────────────────────────────────────────

export interface DoodlePlanConfig {
  type: 'custom:doodle-plan';
  floorplans: Record<string, FloorplanData>;
  activePlanId: string;
  title?: string;
}

// ── Floorplan data ────────────────────────────────────────────────────────────

export interface FloorplanData {
  id: string;
  name: string;
  createdAt: string;   // ISO 8601
  modifiedAt: string;
  version: number;
  nodes:        Record<string, FloorNode>;
  walls:        Record<string, FloorWall>;
  openings:     Record<string, FloorOpening>;
  assets:       Record<string, FloorAsset>;
  zones:        Record<string, FloorZone>;
  measurements: FloorMeasurement[];
  viewport:     ViewportState;
}

// ── Structural elements ───────────────────────────────────────────────────────

export interface FloorNode {
  id: string;
  x: number; // cm
  y: number; // cm
  locked: boolean; // true = stretch all connected walls; false = detach single endpoint
}

export type WallMaterial = 'solid' | 'glass' | 'partition' | 'exterior';

export interface FloorWall {
  id: string;
  startNodeId: string;
  endNodeId: string;
  thickness: number;     // cm, default 15
  material: WallMaterial;
  openingIds: string[];
}

export type OpeningType = 'door' | 'window' | 'sliding-door' | 'archway';

export interface FloorOpening {
  id: string;
  wallId: string;
  type: OpeningType;
  offset: number;          // cm from startNode along wall axis
  width: number;           // cm, fixed — maintained during wall stretch
  swingDirection?: 'left' | 'right';
  swingAngle?: number;     // 0 = closed, 90 = open
}

// ── Assets ────────────────────────────────────────────────────────────────────

export type AssetType = 'static' | 'dynamic';

export interface AssetBadge {
  showStateDot: boolean;
  showValue: boolean;
  showGlow: boolean;
  valueTemplate?: string; // e.g. "{{ value }} °C"
}

export interface FloorAsset {
  id: string;
  symbolId: string;       // key into asset library catalog
  x: number;              // cm, center
  y: number;              // cm, center
  width: number;          // cm
  height: number;         // cm
  rotation: number;       // degrees
  attachedWallId?: string;
  wallOffset?: number;    // cm from wall start node
  assetType: AssetType;
  entityId?: string;
  label?: string;
  badge?: AssetBadge;
  zoneId?: string;        // auto-assigned by zone detector
  colorOverride?: string;
}

// ── Zones & measurements ──────────────────────────────────────────────────────

export interface FloorZone {
  id: string;
  nodeIds: string[];      // ordered wall cycle, auto-detected
  polygon: Point[];       // denormalized, recomputed on wall edit
  label: string;
  haAreaId?: string;      // HA area registry link
  color: string;          // pastel fill
}

export interface FloorMeasurement {
  id: string;
  startPoint: Point;
  endPoint: Point;
  distanceCm: number;
  label?: string;
}

// ── View state ────────────────────────────────────────────────────────────────

export interface ViewportState {
  panX: number;
  panY: number;
  zoom: number;
}

export type EditorMode =
  | 'select'
  | 'draw-wall'
  | 'draw-door'
  | 'draw-window'
  | 'place-asset'
  | 'measure'
  | 'view';

export interface RuntimeViewState extends ViewportState {
  mode: EditorMode;
  selectedIds: Set<string>;
  hoveredId: string | null;
  gridVisible: boolean;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

export function createEmptyPlan(id: string, name: string): FloorplanData {
  const now = new Date().toISOString();
  return {
    id, name,
    createdAt: now, modifiedAt: now,
    version: CURRENT_SCHEMA_VERSION,
    nodes: {}, walls: {}, openings: {}, assets: {}, zones: {},
    measurements: [],
    viewport: { panX: 50, panY: 50, zoom: 1 },
  };
}

export function createDefaultConfig(): DoodlePlanConfig {
  const plan = createEmptyPlan('main', 'My Floor Plan');
  return {
    type: 'custom:doodle-plan',
    floorplans: { main: plan },
    activePlanId: 'main',
  };
}
