import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { ViewportState } from '../types/floorplan-types.js';
import { SCALE } from '../engine/coordinate.js';

/**
 * Render a 1cm dot grid that sub-samples at low zoom levels.
 * Only called when viewState.gridVisible is true.
 */
export function renderGrid(
  viewState: ViewportState,
  vpWidth: number,
  vpHeight: number,
): TemplateResult {
  const { panX, panY, zoom } = viewState;

  // Reduce dot density at low zoom to avoid visual overload
  const cmStep = zoom < 0.3 ? 10 : zoom < 0.7 ? 5 : 1;
  const pxStep = cmStep * SCALE * zoom;

  // Find first dot position in screen space
  const startX = (((-panX) % pxStep) + pxStep) % pxStep;
  const startY = (((-panY) % pxStep) + pxStep) % pxStep;

  const dots: TemplateResult[] = [];
  for (let x = startX; x < vpWidth; x += pxStep) {
    for (let y = startY; y < vpHeight; y += pxStep) {
      dots.push(svg`<circle cx=${x.toFixed(1)} cy=${y.toFixed(1)} r="1.2" class="dp-grid-dot" />`);
    }
  }

  return svg`<g id="layer-grid" pointer-events="none">${dots}</g>`;
}
