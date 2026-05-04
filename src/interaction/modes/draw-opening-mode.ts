import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState, Point, OpeningType } from '../../types/floorplan-types.js';
import type { PlanMutation } from '../../commands/command-types.js';
import { screenToCm } from '../../engine/coordinate.js';
import { projectOntoWall, wallOffsetPoint } from '../../engine/snap.js';
import { distanceToSegment, normalize, sub, add, scale, perpendicular } from '../../engine/geometry.js';
import { addOpeningCmd } from '../../commands/commands/opening-commands.js';
import { SCALE } from '../../engine/coordinate.js';

const WALL_SNAP_DISTANCE = 20; // cm

type CommitFn = (mutation: PlanMutation) => void;

export class DrawOpeningMode {
  private _hovered: { wallId: string; offset: number; pt: Point } | null = null;
  private _svgRect: DOMRect | null = null;

  constructor(
    private readonly _openingType: OpeningType,
    private readonly _openingWidth: number,
    private readonly _getPlan: () => FloorplanData,
    private readonly _getView: () => RuntimeViewState,
    private readonly _commit: CommitFn,
    private readonly _getSvgRect: () => DOMRect,
  ) {}

  onPointerMove(e: PointerEvent): void {
    this._svgRect = this._getSvgRect();
    const view = this._getView();
    const plan = this._getPlan();
    const pt = screenToCm(e.clientX, e.clientY, this._svgRect, view);

    let best: { wallId: string; offset: number; pt: Point } | null = null;
    let bestDist = WALL_SNAP_DISTANCE;

    for (const wall of Object.values(plan.walls)) {
      const sNode = plan.nodes[wall.startNodeId];
      const eNode = plan.nodes[wall.endNodeId];
      if (!sNode || !eNode) continue;
      const wallStart = { x: sNode.x, y: sNode.y };
      const wallEnd   = { x: eNode.x, y: eNode.y };
      const d = distanceToSegment(pt, wallStart, wallEnd);
      if (d < bestDist) {
        bestDist = d;
        const offset = projectOntoWall(pt, wallStart, wallEnd, this._openingWidth);
        const snapPt = wallOffsetPoint(wallStart, wallEnd, offset);
        best = { wallId: wall.id, offset, pt: snapPt };
      }
    }
    this._hovered = best;
  }

  onPointerDown(e: PointerEvent): void {
    if (e.button !== 0 || !this._hovered) return;
    const { wallId, offset } = this._hovered;
    this._commit(addOpeningCmd(wallId, this._openingType, offset, this._openingWidth));
    this._hovered = null;
  }

  ghostSvg(): TemplateResult | null {
    if (!this._hovered) return null;
    const plan = this._getPlan();
    const wall = plan.walls[this._hovered.wallId];
    if (!wall) return null;
    const sNode = plan.nodes[wall.startNodeId];
    const eNode = plan.nodes[wall.endNodeId];
    if (!sNode || !eNode) return null;

    const wallStart = { x: sNode.x, y: sNode.y };
    const wallEnd   = { x: eNode.x, y: eNode.y };
    const dir   = normalize(sub(wallEnd, wallStart));
    const norm  = perpendicular(dir);
    const half  = this._openingWidth / 2;
    const thick = wall.thickness / 2;
    const center = this._hovered.pt;
    const p1 = add(center, scale(dir, -half));
    const p2 = add(center, scale(dir,  half));

    const pts = [
      add(p1, scale(norm,  thick)),
      add(p2, scale(norm,  thick)),
      add(p2, scale(norm, -thick)),
      add(p1, scale(norm, -thick)),
    ].map(p => `${(p.x * SCALE).toFixed(1)},${(p.y * SCALE).toFixed(1)}`).join(' ');

    return svg`
      <polygon points=${pts} style="fill:var(--dp-mint);fill-opacity:0.5;stroke:var(--dp-select);stroke-width:2px;stroke-dasharray:5 3;" />
    `;
  }
}
