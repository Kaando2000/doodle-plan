import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState } from '../types/floorplan-types.js';
import { SCALE } from '../engine/coordinate.js';

export function renderMeasurements(
  plan: FloorplanData,
  _viewState: RuntimeViewState,
): TemplateResult {
  const elems: TemplateResult[] = [];

  for (const m of plan.measurements) {
    const x1 = (m.startPoint.x * SCALE).toFixed(1);
    const y1 = (m.startPoint.y * SCALE).toFixed(1);
    const x2 = (m.endPoint.x   * SCALE).toFixed(1);
    const y2 = (m.endPoint.y   * SCALE).toFixed(1);
    const mx = ((m.startPoint.x + m.endPoint.x) / 2 * SCALE).toFixed(1);
    const my = ((m.startPoint.y + m.endPoint.y) / 2 * SCALE - 10).toFixed(1);
    const label = `${m.distanceCm.toFixed(0)} cm`;

    elems.push(svg`
      <g data-id=${m.id} data-type="measurement">
        <line x1=${x1} y1=${y1} x2=${x2} y2=${y2}
          style="stroke:var(--dp-select);stroke-width:1.5px;stroke-dasharray:5 3;" />
        <circle cx=${x1} cy=${y1} r="3" style="fill:var(--dp-select);" />
        <circle cx=${x2} cy=${y2} r="3" style="fill:var(--dp-select);" />
        <rect
          x=${(parseFloat(mx) - 22).toFixed(1)} y=${(parseFloat(my) - 9).toFixed(1)}
          width="44" height="16" rx="3"
          style="fill:var(--dp-label-bg);stroke:var(--dp-select);stroke-width:1px;"
        />
        <text x=${mx} y=${my}
          text-anchor="middle" dominant-baseline="middle"
          style="font-size:10px;font-family:sans-serif;fill:var(--dp-outline);font-weight:600;"
        >${label}</text>
      </g>
    `);
  }

  return svg`<g id="layer-measurement" pointer-events="none">${elems}</g>`;
}
