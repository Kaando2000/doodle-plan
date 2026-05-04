import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { FloorplanData } from '../types/floorplan-types.js';
import { SCALE } from '../engine/coordinate.js';
import { polygonCentroid } from '../engine/geometry.js';

export function renderZones(plan: FloorplanData): TemplateResult {
  const elems: TemplateResult[] = [];

  for (const zone of Object.values(plan.zones)) {
    if (zone.polygon.length < 3) continue;

    const pts = zone.polygon.map(p =>
      `${(p.x * SCALE).toFixed(1)},${(p.y * SCALE).toFixed(1)}`
    ).join(' ');

    const centroid = polygonCentroid(zone.polygon);

    elems.push(svg`
      <polygon
        data-id=${zone.id}
        data-type="zone"
        points=${pts}
        style="fill: ${zone.color}; stroke: none; pointer-events: fill;"
      />
      <text
        x=${(centroid.x * SCALE).toFixed(1)}
        y=${(centroid.y * SCALE).toFixed(1)}
        text-anchor="middle"
        dominant-baseline="middle"
        style="
          font-size: 13px;
          font-family: sans-serif;
          font-weight: 600;
          fill: var(--dp-outline);
          pointer-events: none;
          opacity: 0.7;
        "
      >${zone.label}</text>
    `);
  }

  return svg`<g id="layer-zones" pointer-events="none">${elems}</g>`;
}
