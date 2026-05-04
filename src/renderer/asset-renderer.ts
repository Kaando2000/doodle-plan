import { svg } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState } from '../types/floorplan-types.js';
import type { HomeAssistant } from '../types/ha-types.js';
import { SCALE } from '../engine/coordinate.js';
import { ASSET_LIBRARY } from '../assets/asset-library.js';
import { isEntityActive, getEntityDisplayValue, getEntity } from '../ha/ha-bridge.js';

export function renderAssets(
  plan: FloorplanData,
  viewState: RuntimeViewState,
  hass: HomeAssistant | undefined,
): TemplateResult {
  const { selectedIds } = viewState;

  // Build <defs> with one <symbol> per unique symbolId in use
  const usedSymbolIds = new Set(Object.values(plan.assets).map(a => a.symbolId));
  const defsContent: TemplateResult[] = [];
  for (const sid of usedSymbolIds) {
    const def = ASSET_LIBRARY.find(a => a.id === sid);
    if (!def) continue;
    defsContent.push(svg`
      <symbol id="dp-sym-${sid}" viewBox="-50 -50 100 100" overflow="visible">
        ${unsafeSVG(def.svgContent)}
      </symbol>
    `);
  }

  defsContent.push(svg`
    <filter id="dp-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  `);

  const assetElems: TemplateResult[] = [];

  for (const asset of Object.values(plan.assets)) {
    const isSelected = selectedIds.has(asset.id);
    const entity  = getEntity(hass, asset.entityId);
    const active  = isEntityActive(entity);
    const useGlow = asset.badge?.showGlow && active;

    const sx = (asset.width  / 100) * SCALE;
    const sy = (asset.height / 100) * SCALE;
    const tx = (asset.x * SCALE).toFixed(1);
    const ty = (asset.y * SCALE).toFixed(1);
    const transform = `translate(${tx},${ty}) rotate(${asset.rotation}) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;

    let badge: TemplateResult | string = '';
    if (asset.assetType === 'dynamic' && entity && asset.badge) {
      const dotColor = active ? 'var(--dp-badge-on)' : 'var(--dp-badge-off)';
      const hw = (asset.width  / 2) * SCALE;
      const hh = (asset.height / 2) * SCALE;
      const cos = Math.cos(asset.rotation * Math.PI / 180);
      const sin = Math.sin(asset.rotation * Math.PI / 180);
      const bx = asset.x * SCALE + hw * cos + hh * sin;
      const by = asset.y * SCALE + hw * sin - hh * cos;

      badge = svg`
        <g pointer-events="none">
          ${asset.badge.showStateDot ? svg`
            <circle cx=${bx.toFixed(1)} cy=${by.toFixed(1)} r="6"
              style="fill:${dotColor};stroke:var(--dp-bg);stroke-width:2px;"/>
          ` : ''}
          ${asset.badge.showValue ? svg`
            <text
              x=${(asset.x * SCALE).toFixed(1)}
              y=${(asset.y * SCALE + hh + 12).toFixed(1)}
              text-anchor="middle"
              style="font-size:10px;font-family:monospace;fill:var(--dp-outline);font-weight:700;
                     paint-order:stroke;stroke:var(--dp-bg);stroke-width:3px;"
            >${getEntityDisplayValue(entity)}</text>
          ` : ''}
        </g>
      `;
    }

    assetElems.push(svg`
      <g data-id=${asset.id} data-type="asset"
         style="${useGlow ? 'filter:url(#dp-glow);' : ''}">
        <use
          href="#dp-sym-${asset.symbolId}"
          transform=${transform}
          class="dp-asset${isSelected ? ' dp-asset--selected' : ''}"
          style="pointer-events:bounding-box;"
        />
        ${badge}
      </g>
    `);
  }

  return svg`
    <g id="layer-assets">
      <defs>${defsContent}</defs>
      ${assetElems}
    </g>
  `;
}
