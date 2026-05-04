import { svg } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState, Point } from '../../types/floorplan-types.js';
import type { PlanMutation } from '../../commands/command-types.js';
import type { AssetDefinition } from '../../assets/asset-library.js';
import { screenToCm, SCALE } from '../../engine/coordinate.js';
import { snapPointGrid } from '../../engine/coordinate.js';
import { assetCollidesWithWalls } from '../../engine/collision.js';
import { addAssetCmd } from '../../commands/commands/asset-commands.js';

type CommitFn = (mutation: PlanMutation) => void;

export class AssetPlaceMode {
  private _cursor: Point = { x: 0, y: 0 };
  private _svgRect: DOMRect | null = null;

  constructor(
    private readonly _def: AssetDefinition,
    private readonly _getPlan: () => FloorplanData,
    private readonly _getView: () => RuntimeViewState,
    private readonly _commit: CommitFn,
    private readonly _getSvgRect: () => DOMRect,
    private readonly _onDone: () => void,
  ) {}

  onPointerMove(e: PointerEvent): void {
    this._svgRect = this._getSvgRect();
    const view = this._getView();
    const raw = screenToCm(e.clientX, e.clientY, this._svgRect, view);
    this._cursor = snapPointGrid(raw);
  }

  onPointerDown(e: PointerEvent): void {
    if (e.button !== 0) return;
    const { id, defaultWidth: w, defaultHeight: h } = this._def;
    this._commit(addAssetCmd(id, this._cursor.x, this._cursor.y, w, h));
    this._onDone(); // Switch back to select mode
  }

  ghostSvg(): TemplateResult | null {
    const plan = this._getPlan();
    const { id, defaultWidth: w, defaultHeight: h, svgContent } = this._def;

    // Check collision
    const testAsset = {
      id: '_ghost', symbolId: id,
      x: this._cursor.x, y: this._cursor.y,
      width: w, height: h, rotation: 0,
      assetType: 'static' as const,
    };
    const blocked = assetCollidesWithWalls(testAsset, plan.walls, plan.nodes);

    const sx = (w / 100) * SCALE;
    const sy = (h / 100) * SCALE;
    const tx = (this._cursor.x * SCALE).toFixed(1);
    const ty = (this._cursor.y * SCALE).toFixed(1);
    const transform = `translate(${tx},${ty}) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
    const color = blocked ? '#ff4444' : '#44cc88';

    return svg`
      <g opacity="0.7" pointer-events="none">
        <g transform=${transform} style="fill:${color};stroke:${color};stroke-width:1px;">
          ${unsafeSVG(svgContent)}
        </g>
      </g>
    `;
  }
}
