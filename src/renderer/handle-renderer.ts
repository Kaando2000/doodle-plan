import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState } from '../types/floorplan-types.js';
import { SCALE } from '../engine/coordinate.js';

export function renderHandles(
  plan: FloorplanData,
  viewState: RuntimeViewState,
): TemplateResult {
  const { selectedIds, mode } = viewState;
  if (mode !== 'select' || selectedIds.size === 0) return svg`<g id="layer-handles"></g>`;

  const elems: TemplateResult[] = [];

  for (const id of selectedIds) {
    const asset = plan.assets[id];
    if (!asset) continue;

    const hw = (asset.width  / 2) * SCALE;
    const hh = (asset.height / 2) * SCALE;
    const cx = asset.x * SCALE;
    const cy = asset.y * SCALE;
    const cos = Math.cos(asset.rotation * Math.PI / 180);
    const sin = Math.sin(asset.rotation * Math.PI / 180);

    const corners: Array<[number, number, string]> = [
      [-hw, -hh, 'nw'], [hw, -hh, 'ne'], [hw, hh, 'se'], [-hw, hh, 'sw'],
    ];

    for (const [lx, ly, corner] of corners) {
      const rx = cx + lx * cos - ly * sin;
      const ry = cy + lx * sin + ly * cos;
      elems.push(svg`
        <circle
          data-id=${id}
          data-type="scale-handle"
          data-corner=${corner}
          cx=${rx.toFixed(1)}
          cy=${ry.toFixed(1)}
          r="6"
          class="dp-scale-handle"
        />
      `);
    }

    // Rotate arc handle above the asset
    const rotHandleX = cx + (-0 * cos - (-hh - 20) * sin);
    const rotHandleY = cy + (-0 * sin + (-hh - 20) * cos);
    elems.push(svg`
      <circle
        data-id=${id}
        data-type="rotate-handle"
        cx=${rotHandleX.toFixed(1)}
        cy=${rotHandleY.toFixed(1)}
        r="7"
        class="dp-rotate-handle"
      />
    `);
  }

  return svg`<g id="layer-handles">${elems}</g>`;
}
