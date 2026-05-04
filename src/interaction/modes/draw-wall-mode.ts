import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState, Point } from '../../types/floorplan-types.js';
import type { PlanMutation } from '../../commands/command-types.js';
import { screenToCm, snapPointGrid, SCALE } from '../../engine/coordinate.js';
import { snap90WallEnd, SNAP_RADIUS_CM } from '../../engine/snap.js';
import { wallCorners } from '../../engine/geometry.js';
import { addNode, addWall, findNearbyNode } from '../../engine/graph.js';

type CommitFn = (mutation: PlanMutation) => void;

export class DrawWallMode {
  /** Node ID chain for the current drawing session. */
  private _chain: string[] = [];
  private _cursor: Point = { x: 0, y: 0 };
  private _snapped = false;
  private _svgRect: DOMRect | null = null;

  constructor(
    private readonly _getPlan: () => FloorplanData,
    private readonly _getView: () => RuntimeViewState,
    private readonly _commit: CommitFn,
    private readonly _getSvgRect: () => DOMRect,
  ) {}

  onPointerMove(e: PointerEvent): void {
    this._svgRect = this._getSvgRect();
    const view = this._getView();
    const raw = screenToCm(e.clientX, e.clientY, this._svgRect, view);
    let snapped = snapPointGrid(raw);

    if (this._chain.length > 0) {
      const plan = this._getPlan();
      const lastNode = plan.nodes[this._chain[this._chain.length - 1]];
      if (lastNode) {
        const result = snap90WallEnd({ x: lastNode.x, y: lastNode.y }, snapped);
        if (result.snapped) {
          snapped = snapPointGrid(result.point);
          this._snapped = true;
        } else {
          this._snapped = false;
        }
      }
    }
    this._cursor = snapped;
  }

  onPointerDown(e: PointerEvent): void {
    if (e.button !== 0) return;
    this._svgRect = this._getSvgRect();
    const view = this._getView();
    const plan = this._getPlan();
    const raw = screenToCm(e.clientX, e.clientY, this._svgRect, view);
    let pt = snapPointGrid(raw);

    if (this._chain.length > 0) {
      const lastNode = plan.nodes[this._chain[this._chain.length - 1]];
      if (lastNode) {
        const result = snap90WallEnd({ x: lastNode.x, y: lastNode.y }, pt);
        if (result.snapped) pt = snapPointGrid(result.point);
      }
    }

    // Check if clicking near an existing node
    const nearby = findNearbyNode(plan, pt.x, pt.y, SNAP_RADIUS_CM);
    const targetId = nearby?.id ?? null;

    // Check for loop closure
    if (this._chain.length >= 2 && targetId === this._chain[0]) {
      // Close the loop: add wall back to first node
      this._commit((p) => {
        const [p2, ] = addWall(p, this._chain[this._chain.length - 1], this._chain[0]);
        return p2;
      });
      this._chain = [];
      return;
    }

    // Place new node or reuse existing
    let newNodeId: string;
    if (targetId) {
      newNodeId = targetId;
    } else {
      let tmp = plan;
      [tmp, newNodeId] = addNode(tmp, pt.x, pt.y, true);
      const capturedId = newNodeId;
      this._commit((_p) => {
        const [p2, ] = addNode(_p, pt.x, pt.y, true);
        // We can't get the generated ID here; see note below.
        return p2;
      });
      // Refresh after commit to find the newly placed node
      const updatedPlan = this._getPlan();
      const placed = Object.values(updatedPlan.nodes).find(
        n => Math.abs(n.x - pt.x) < 0.5 && Math.abs(n.y - pt.y) < 0.5,
      );
      if (!placed) return;
      newNodeId = placed.id;
    }

    if (this._chain.length > 0) {
      const prevId = this._chain[this._chain.length - 1];
      this._commit((p) => {
        const [p2, ] = addWall(p, prevId, newNodeId);
        return p2;
      });
    }

    this._chain.push(newNodeId);
  }

  onDoubleClick(_e: MouseEvent): void {
    this._chain = [];
  }

  onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') this._chain = [];
  }

  deactivate(): void {
    this._chain = [];
  }

  ghostSvg(): TemplateResult | null {
    if (this._chain.length === 0) return null;
    const plan = this._getPlan();
    const lastNode = plan.nodes[this._chain[this._chain.length - 1]];
    if (!lastNode) return null;

    const THICKNESS = 15; // default wall thickness
    const corners = wallCorners(
      { x: lastNode.x, y: lastNode.y },
      this._cursor,
      THICKNESS,
    );
    const pointsStr = corners.map(c =>
      `${(c.x * SCALE).toFixed(1)},${(c.y * SCALE).toFixed(1)}`
    ).join(' ');

    const snapIcon = this._snapped
      ? svg`
          <g class="dp-snap-icon" transform="translate(${(this._cursor.x * SCALE).toFixed(1)}, ${(this._cursor.y * SCALE).toFixed(1)})">
            <line x1="0" y1="-8" x2="0" y2="0" />
            <line x1="0" y1="0" x2="8" y2="0" />
          </g>`
      : null;

    return svg`
      <polygon points=${pointsStr} class="dp-ghost-wall" />
      ${snapIcon}
    `;
  }
}
