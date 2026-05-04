import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState, Point, FloorMeasurement } from '../../types/floorplan-types.js';
import type { PlanMutation } from '../../commands/command-types.js';
import { screenToCm, snapPointGrid, SCALE } from '../../engine/coordinate.js';
import { distance } from '../../engine/geometry.js';
import { generateId } from '../../engine/graph.js';
import { findNearbyNode } from '../../engine/graph.js';

const SNAP_R = 8; // cm snap radius

type CommitFn = (mutation: PlanMutation) => void;

export class MeasureMode {
  private _startPt: Point | null = null;
  private _cursor: Point = { x: 0, y: 0 };
  private _svgRect: DOMRect | null = null;

  constructor(
    private readonly _getPlan: () => FloorplanData,
    private readonly _getView: () => RuntimeViewState,
    private readonly _commit: CommitFn,
    private readonly _getSvgRect: () => DOMRect,
  ) {}

  private _snapToNode(pt: Point): Point {
    const plan = this._getPlan();
    const node = findNearbyNode(plan, pt.x, pt.y, SNAP_R);
    return node ? { x: node.x, y: node.y } : pt;
  }

  onPointerMove(e: PointerEvent): void {
    this._svgRect = this._getSvgRect();
    const view = this._getView();
    const raw = screenToCm(e.clientX, e.clientY, this._svgRect, view);
    this._cursor = this._snapToNode(snapPointGrid(raw));
  }

  onPointerDown(e: PointerEvent): void {
    if (e.button !== 0) return;
    if (!this._startPt) {
      this._startPt = this._cursor;
    } else {
      const start = this._startPt;
      const end   = this._cursor;
      const dist  = distance(start, end);
      this._commit((plan) => {
        const m: FloorMeasurement = {
          id: generateId(),
          startPoint: start, endPoint: end,
          distanceCm: Math.round(dist),
        };
        return { ...plan, measurements: [...plan.measurements, m] };
      });
      this._startPt = null;
    }
  }

  onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') this._startPt = null;
  }

  deactivate(): void { this._startPt = null; }

  ghostSvg(): TemplateResult | null {
    if (!this._startPt) return null;
    const s = this._startPt;
    const e = this._cursor;
    const dist = distance(s, e).toFixed(0);
    const mx = ((s.x + e.x) / 2 * SCALE).toFixed(1);
    const my = ((s.y + e.y) / 2 * SCALE - 12).toFixed(1);

    return svg`
      <g pointer-events="none">
        <line
          x1=${(s.x*SCALE).toFixed(1)} y1=${(s.y*SCALE).toFixed(1)}
          x2=${(e.x*SCALE).toFixed(1)} y2=${(e.y*SCALE).toFixed(1)}
          style="stroke:var(--dp-select);stroke-width:2px;stroke-dasharray:5 3;"
        />
        <circle cx=${(s.x*SCALE).toFixed(1)} cy=${(s.y*SCALE).toFixed(1)} r="4" style="fill:var(--dp-select);"/>
        <circle cx=${(e.x*SCALE).toFixed(1)} cy=${(e.y*SCALE).toFixed(1)} r="4" style="fill:var(--dp-select);"/>
        <rect x=${(parseFloat(mx)-22).toFixed(1)} y=${(parseFloat(my)-9).toFixed(1)} width="44" height="16" rx="3"
          style="fill:var(--dp-label-bg);stroke:var(--dp-select);stroke-width:1px;"/>
        <text x=${mx} y=${my} text-anchor="middle" dominant-baseline="middle"
          style="font-size:10px;font-family:monospace;fill:var(--dp-outline);font-weight:700;"
        >${dist} cm</text>
      </g>
    `;
  }
}
