import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState, Point } from '../../types/floorplan-types.js';
import type { PlanMutation } from '../../commands/command-types.js';
import { screenToCm } from '../../engine/coordinate.js';
import { moveWallEdgeCmd } from '../../commands/commands/wall-commands.js';
import { moveLockedNodeCmd, moveMultipleNodesCmd } from '../../commands/commands/node-commands.js';
import { getConnectedWalls } from '../../engine/graph.js';

type CommitFn = (mutation: PlanMutation) => void;
type HoverFn  = (id: string | null) => void;

interface DragState {
  type: 'node' | 'wall-midpoint';
  id: string;
  startPt: Point;
  lastPt: Point;
  /** For locked-node drag: snapshot of all connected node IDs at drag start. */
  connectedNodeIds?: string[];
}

export class SelectMode {
  private _drag: DragState | null = null;
  private _svgRect: DOMRect | null = null;

  constructor(
    private readonly _getPlan: () => FloorplanData,
    private readonly _getView: () => RuntimeViewState,
    private readonly _commit: CommitFn,
    private readonly _setHover: HoverFn,
    private readonly _setSelected: (ids: Set<string>) => void,
    private readonly _getSvgRect: () => DOMRect,
  ) {}

  onPointerDown(e: PointerEvent): void {
    const view = this._getView();
    const plan = this._getPlan();
    this._svgRect = this._getSvgRect();
    const pt = screenToCm(e.clientX, e.clientY, this._svgRect, view);

    const target = e.target as Element;
    const dataId   = target.getAttribute('data-id');
    const dataType = target.getAttribute('data-type');

    if (!dataId) {
      this._setSelected(new Set());
      return;
    }

    if (dataType === 'node') {
      const node = plan.nodes[dataId];
      if (!node) return;
      this._setSelected(new Set([dataId]));

      // For a locked node, collect all connected node IDs so we can move them together
      const connected = node.locked
        ? getConnectedWalls(plan, dataId).flatMap(w => [w.startNodeId, w.endNodeId])
        : [];
      const connectedNodeIds = [...new Set(connected)];

      this._drag = { type: 'node', id: dataId, startPt: pt, lastPt: pt, connectedNodeIds };
      (e.target as Element).setPointerCapture(e.pointerId);

    } else if (dataType === 'wall-midpoint') {
      this._setSelected(new Set([dataId]));
      this._drag = { type: 'wall-midpoint', id: dataId, startPt: pt, lastPt: pt };
      (e.target as Element).setPointerCapture(e.pointerId);

    } else if (dataType === 'wall') {
      this._setSelected(new Set([dataId]));
    }
  }

  onPointerMove(e: PointerEvent): void {
    if (!this._drag || !this._svgRect) return;
    const view = this._getView();
    const pt = screenToCm(e.clientX, e.clientY, this._svgRect, view);
    const delta: Point = { x: pt.x - this._drag.lastPt.x, y: pt.y - this._drag.lastPt.y };
    this._drag.lastPt = pt;

    if (this._drag.type === 'node') {
      const plan = this._getPlan();
      const node = plan.nodes[this._drag.id];
      if (!node) return;

      if (node.locked && this._drag.connectedNodeIds) {
        // Move this node; adjacent walls stretch because shared nodes move
        this._commit(moveLockedNodeCmd(this._drag.id, pt.x, pt.y));
      } else {
        // Unlocked: move single endpoint
        this._commit(moveLockedNodeCmd(this._drag.id, pt.x, pt.y));
      }
    } else if (this._drag.type === 'wall-midpoint') {
      this._commit(moveWallEdgeCmd(this._drag.id, delta));
    }
  }

  onPointerUp(_e: PointerEvent): void {
    this._drag = null;
  }

  onPointerMoveHover(e: PointerEvent): void {
    if (this._drag) return;
    const target = e.target as Element;
    const id = target.getAttribute('data-id');
    this._setHover(id);
  }

  ghostSvg(): TemplateResult | null { return null; }
}
