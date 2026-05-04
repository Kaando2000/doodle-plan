import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState } from '../types/floorplan-types.js';
import type { HomeAssistant } from '../types/ha-types.js';
import { renderGrid } from './grid-renderer.js';
import { renderZones } from './zone-renderer.js';
import { renderWalls } from './wall-renderer.js';
import { renderOpenings } from './opening-renderer.js';
import { renderAssets } from './asset-renderer.js';
import { renderHandles } from './handle-renderer.js';
import { renderMeasurements } from './measurement-renderer.js';
import { renderLabels } from './label-renderer.js';

export function renderCanvas(
  plan: FloorplanData,
  viewState: RuntimeViewState,
  hass: HomeAssistant | undefined,
  vpWidth: number,
  vpHeight: number,
  ghostSvg?: TemplateResult,
  dragLabel?: TemplateResult,
): TemplateResult {
  const { panX, panY, zoom } = viewState;
  const transform = `translate(${panX.toFixed(1)}, ${panY.toFixed(1)}) scale(${zoom.toFixed(4)})`;

  return svg`
    <svg
      class="dp-svg-canvas"
      xmlns="http://www.w3.org/2000/svg"
      width=${vpWidth}
      height=${vpHeight}
      viewBox="0 0 ${vpWidth} ${vpHeight}"
    >
      ${viewState.gridVisible ? renderGrid(viewState, vpWidth, vpHeight) : ''}

      <g id="world" transform=${transform}>
        ${renderZones(plan)}
        ${renderWalls(plan, viewState)}
        ${renderOpenings(plan, viewState)}
        ${renderAssets(plan, viewState, hass)}
        ${renderHandles(plan, viewState)}
        ${renderMeasurements(plan, viewState)}
        ${ghostSvg ?? ''}
      </g>

      <!-- Floating labels stay in screen space -->
      ${dragLabel ?? ''}
    </svg>
  `;
}
