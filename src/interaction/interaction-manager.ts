import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState, EditorMode } from '../types/floorplan-types.js';
import type { PlanMutation } from '../commands/command-types.js';
import type { AssetDefinition } from '../assets/asset-library.js';
import { clampZoom } from '../engine/coordinate.js';
import { deleteNode, deleteWall } from '../engine/graph.js';
import { SelectMode }      from './modes/select-mode.js';
import { DrawWallMode }    from './modes/draw-wall-mode.js';
import { DrawOpeningMode } from './modes/draw-opening-mode.js';
import { AssetPlaceMode }  from './modes/asset-place-mode.js';
import { MeasureMode }     from './modes/measure-mode.js';

type CommitFn     = (mutation: PlanMutation) => void;
type ViewUpdateFn = (patch: Partial<RuntimeViewState>) => void;
type UndoFn       = () => void;
type RedoFn       = () => void;

export class InteractionManager {
  private _svg!: SVGSVGElement;
  private _selectMode: SelectMode;
  private _drawWallMode: DrawWallMode;
  private _measureMode: MeasureMode;
  private _openingMode: DrawOpeningMode | null = null;
  private _assetMode: AssetPlaceMode | null = null;
  private _panStart: { clientX: number; clientY: number; panX: number; panY: number } | null = null;
  private _pinch: { dist: number; midX: number; midY: number } | null = null;
  private _activePointers = new Map<number, PointerEvent>();

  constructor(
    private readonly _getPlan: () => FloorplanData,
    private readonly _getView: () => RuntimeViewState,
    private readonly _commit: CommitFn,
    private readonly _updateView: ViewUpdateFn,
    private readonly _undo: UndoFn,
    private readonly _redo: RedoFn,
  ) {
    const getSvgRect  = () => this._svg.getBoundingClientRect();
    const setHover    = (id: string | null) => this._updateView({ hoveredId: id });
    const setSelected = (ids: Set<string>)  => this._updateView({ selectedIds: ids });

    this._selectMode = new SelectMode(
      _getPlan, _getView, _commit, setHover, setSelected, getSvgRect,
    );
    this._drawWallMode = new DrawWallMode(_getPlan, _getView, _commit, getSvgRect);
    this._measureMode  = new MeasureMode(_getPlan, _getView, _commit, getSvgRect);
  }

  attach(svgEl: SVGSVGElement): void {
    this._svg = svgEl;
    svgEl.addEventListener('pointerdown',   this._onPointerDown);
    svgEl.addEventListener('pointermove',   this._onPointerMove);
    svgEl.addEventListener('pointerup',     this._onPointerUp);
    svgEl.addEventListener('pointercancel', this._onPointerUp);
    svgEl.addEventListener('wheel',         this._onWheel, { passive: false });
    svgEl.addEventListener('dblclick',      this._onDblClick);
    window.addEventListener('keydown',      this._onKeyDown);
  }

  detach(): void {
    this._svg?.removeEventListener('pointerdown',   this._onPointerDown);
    this._svg?.removeEventListener('pointermove',   this._onPointerMove);
    this._svg?.removeEventListener('pointerup',     this._onPointerUp);
    this._svg?.removeEventListener('pointercancel', this._onPointerUp);
    this._svg?.removeEventListener('wheel',         this._onWheel);
    this._svg?.removeEventListener('dblclick',      this._onDblClick);
    window.removeEventListener('keydown', this._onKeyDown);
  }

  getGhostSvg(): TemplateResult | undefined {
    const view = this._getView();
    let ghost: TemplateResult | null = null;
    if (view.mode === 'draw-wall')     ghost = this._drawWallMode.ghostSvg();
    else if (view.mode === 'draw-door' || view.mode === 'draw-window')
                                       ghost = this._openingMode?.ghostSvg() ?? null;
    else if (view.mode === 'place-asset') ghost = this._assetMode?.ghostSvg() ?? null;
    else if (view.mode === 'measure')  ghost = this._measureMode.ghostSvg();
    return ghost ?? undefined;
  }

  switchMode(mode: EditorMode, payload?: AssetDefinition): void {
    const prev = this._getView().mode;
    if (prev === 'draw-wall')  this._drawWallMode.deactivate();
    if (prev === 'measure')    this._measureMode.deactivate();
    if (prev === 'place-asset') this._assetMode = null;

    if ((mode === 'draw-door' || mode === 'draw-window') && !this._openingMode) {
      const type   = mode === 'draw-door' ? 'door' : 'window';
      const width  = type === 'door' ? 90 : 100;
      this._openingMode = new DrawOpeningMode(
        type, width,
        this._getPlan, this._getView, this._commit,
        () => this._svg.getBoundingClientRect(),
      );
    } else if (mode !== 'draw-door' && mode !== 'draw-window') {
      this._openingMode = null;
    }

    if (mode === 'place-asset' && payload) {
      this._assetMode = new AssetPlaceMode(
        payload,
        this._getPlan, this._getView, this._commit,
        () => this._svg.getBoundingClientRect(),
        () => this.switchMode('select'),
      );
    }

    this._updateView({ mode, selectedIds: new Set() });
  }

  private _onPointerDown = (e: PointerEvent): void => {
    this._activePointers.set(e.pointerId, e);
    this._updateView({ gridVisible: true });
    const view = this._getView();

    // 2-finger pinch: only activate when second pointer arrives
    if (this._activePointers.size === 2) {
      const pts = [...this._activePointers.values()];
      this._pinch = this._getPinch(pts[0], pts[1]);
      this._panStart = null;
      return;
    }

    // Middle-mouse or Alt+drag = pan
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      this._panStart = { clientX: e.clientX, clientY: e.clientY, panX: view.panX, panY: view.panY };
      this._svg.setPointerCapture(e.pointerId);
      return;
    }

    if      (view.mode === 'select')    this._selectMode.onPointerDown(e);
    else if (view.mode === 'draw-wall') this._drawWallMode.onPointerDown(e);
    else if (view.mode === 'draw-door' || view.mode === 'draw-window') this._openingMode?.onPointerDown(e);
    else if (view.mode === 'place-asset') this._assetMode?.onPointerDown(e);
    else if (view.mode === 'measure')   this._measureMode.onPointerDown(e);
  };

  private _onPointerMove = (e: PointerEvent): void => {
    this._activePointers.set(e.pointerId, e);
    const view = this._getView();

    // 2-finger pinch-zoom
    if (this._activePointers.size === 2 && this._pinch) {
      const pts = [...this._activePointers.values()];
      const cur = this._getPinch(pts[0], pts[1]);
      const scaleFactor = cur.dist / (this._pinch.dist || 1);
      const newZoom = clampZoom(view.zoom * scaleFactor);
      const zr = newZoom / view.zoom;
      this._updateView({
        zoom: newZoom,
        panX: cur.midX - (this._pinch.midX - view.panX) * zr,
        panY: cur.midY - (this._pinch.midY - view.panY) * zr,
      });
      this._pinch = cur;
      return;
    }

    if (this._panStart) {
      const dx = e.clientX - this._panStart.clientX;
      const dy = e.clientY - this._panStart.clientY;
      this._updateView({ panX: this._panStart.panX + dx, panY: this._panStart.panY + dy });
      return;
    }

    if      (view.mode === 'select')    this._selectMode.onPointerMove(e);
    else if (view.mode === 'draw-wall') { this._drawWallMode.onPointerMove(e); this._updateView({ gridVisible: true }); }
    else if (view.mode === 'draw-door' || view.mode === 'draw-window') { this._openingMode?.onPointerMove(e); this._updateView({ gridVisible: view.gridVisible }); }
    else if (view.mode === 'place-asset') { this._assetMode?.onPointerMove(e); this._updateView({ gridVisible: view.gridVisible }); }
    else if (view.mode === 'measure')   { this._measureMode.onPointerMove(e); this._updateView({ gridVisible: view.gridVisible }); }
  };

  private _onPointerUp = (e: PointerEvent): void => {
    this._activePointers.delete(e.pointerId);
    if (this._activePointers.size < 2) this._pinch = null;
    this._updateView({ gridVisible: false });

    if (this._panStart) { this._panStart = null; return; }
    const view = this._getView();
    if (view.mode === 'select') this._selectMode.onPointerUp(e);
  };

  private _onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    const view = this._getView();
    const rect  = this._svg.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
    const newZoom = clampZoom(view.zoom * factor);
    const zr = newZoom / view.zoom;
    this._updateView({ zoom: newZoom, panX: mx - (mx - view.panX) * zr, panY: my - (my - view.panY) * zr });
  };

  private _onDblClick = (e: MouseEvent): void => {
    const view = this._getView();
    if (view.mode === 'draw-wall') this._drawWallMode.onDoubleClick(e);
  };

  private _onKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z') {
      e.preventDefault(); this._undo();
    } else if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) {
      e.preventDefault(); this._redo();
    } else if (e.key === 'Escape') {
      const view = this._getView();
      if (view.mode === 'draw-wall')  this._drawWallMode.onKeyDown(e);
      else if (view.mode === 'measure') this._measureMode.onKeyDown(e);
      else this._updateView({ selectedIds: new Set() });
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      this._deleteSelected();
    }
  };

  private _deleteSelected(): void {
    const view = this._getView();
    if (view.selectedIds.size === 0) return;
    const ids = [...view.selectedIds];
    this._commit((plan) => {
      let updated = plan;
      for (const id of ids) {
        if (updated.nodes[id]) {
          updated = deleteNode(updated, id);
        } else if (updated.walls[id]) {
          updated = deleteWall(updated, id);
        } else if (updated.assets[id]) {
          const assets = { ...updated.assets };
          delete assets[id];
          updated = { ...updated, assets };
        }
      }
      return updated;
    });
    this._updateView({ selectedIds: new Set() });
  }

  private _getPinch(a: PointerEvent, b: PointerEvent): { dist: number; midX: number; midY: number } {
    return {
      dist: Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY),
      midX: (a.clientX + b.clientX) / 2,
      midY: (a.clientY + b.clientY) / 2,
    };
  }
}
