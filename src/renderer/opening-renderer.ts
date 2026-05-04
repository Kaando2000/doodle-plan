import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState } from '../types/floorplan-types.js';
import { SCALE } from '../engine/coordinate.js';
import { wallOffsetPoint } from '../engine/snap.js';
import { normalize, sub, perpendicular, add, scale } from '../engine/geometry.js';

export function renderOpenings(
  plan: FloorplanData,
  viewState: RuntimeViewState,
): TemplateResult {
  const elems: TemplateResult[] = [];
  const { selectedIds } = viewState;

  for (const opening of Object.values(plan.openings)) {
    const wall = plan.walls[opening.wallId];
    if (!wall) continue;
    const sNode = plan.nodes[wall.startNodeId];
    const eNode = plan.nodes[wall.endNodeId];
    if (!sNode || !eNode) continue;

    const wallStart = { x: sNode.x, y: sNode.y };
    const wallEnd   = { x: eNode.x, y: eNode.y };
    const dir   = normalize(sub(wallEnd, wallStart));
    const norm  = perpendicular(dir);
    const half  = opening.width / 2;
    const thick = wall.thickness / 2;

    const center = wallOffsetPoint(wallStart, wallEnd, opening.offset);
    const p1 = add(center, scale(dir, -half));
    const p2 = add(center, scale(dir,  half));
    const isSelected = selectedIds.has(opening.id);

    if (opening.type === 'door' || opening.type === 'sliding-door') {
      // Gap in wall (white fill to erase wall), swing arc
      const gapPts = [
        add(p1, scale(norm,  thick)),
        add(p2, scale(norm,  thick)),
        add(p2, scale(norm, -thick)),
        add(p1, scale(norm, -thick)),
      ].map(p => `${(p.x * SCALE).toFixed(1)},${(p.y * SCALE).toFixed(1)}`).join(' ');

      // Swing arc: quarter circle from p1 toward wall interior
      const swingAngle = opening.swingAngle ?? 90;
      const swingDir = opening.swingDirection === 'right' ? -1 : 1;
      const rad = opening.width;
      const hinge = p1;
      // Arc endpoint
      const angleRad = Math.atan2(dir.y, dir.x) + swingDir * swingAngle * Math.PI / 180;
      const arcEnd = {
        x: hinge.x + Math.cos(angleRad) * rad,
        y: hinge.y + Math.sin(angleRad) * rad,
      };
      const sweep = swingDir > 0 ? 0 : 1;

      elems.push(svg`
        <g data-id=${opening.id} data-type="opening">
          <!-- wall gap -->
          <polygon points=${gapPts} style="fill:var(--dp-canvas-bg);stroke:none;" />
          <!-- door lines -->
          <line
            x1=${(p1.x * SCALE).toFixed(1)} y1=${(p1.y * SCALE).toFixed(1)}
            x2=${(p2.x * SCALE).toFixed(1)} y2=${(p2.y * SCALE).toFixed(1)}
            style="stroke:var(--dp-outline);stroke-width:3px;"
          />
          <!-- swing arc -->
          <path
            d="M ${(hinge.x * SCALE).toFixed(1)} ${(hinge.y * SCALE).toFixed(1)}
               L ${(p2.x * SCALE).toFixed(1)} ${(p2.y * SCALE).toFixed(1)}
               A ${(rad * SCALE).toFixed(1)} ${(rad * SCALE).toFixed(1)} 0 0 ${sweep}
               ${(arcEnd.x * SCALE).toFixed(1)} ${(arcEnd.y * SCALE).toFixed(1)} Z"
            style="fill:var(--dp-baby-blue);fill-opacity:0.25;stroke:var(--dp-outline);stroke-width:1.5px;stroke-dasharray:4 3;"
          />
          ${isSelected ? svg`<line
            x1=${(p1.x*SCALE).toFixed(1)} y1=${(p1.y*SCALE).toFixed(1)}
            x2=${(p2.x*SCALE).toFixed(1)} y2=${(p2.y*SCALE).toFixed(1)}
            style="stroke:var(--dp-select);stroke-width:5px;opacity:0.5;"
          />` : ''}
        </g>
      `);

    } else if (opening.type === 'window') {
      // Gap + glazing lines
      const gapPts = [
        add(p1, scale(norm,  thick)),
        add(p2, scale(norm,  thick)),
        add(p2, scale(norm, -thick)),
        add(p1, scale(norm, -thick)),
      ].map(p => `${(p.x * SCALE).toFixed(1)},${(p.y * SCALE).toFixed(1)}`).join(' ');

      const g1 = add(center, scale(norm,  thick * 0.4));
      const g2 = add(center, scale(norm, -thick * 0.4));
      const e1 = add(g1, scale(dir, -half));
      const e2 = add(g1, scale(dir,  half));
      const e3 = add(g2, scale(dir, -half));
      const e4 = add(g2, scale(dir,  half));

      elems.push(svg`
        <g data-id=${opening.id} data-type="opening">
          <polygon points=${gapPts} style="fill:var(--dp-canvas-bg);stroke:none;" />
          <line x1=${(p1.x*SCALE).toFixed(1)} y1=${(p1.y*SCALE).toFixed(1)} x2=${(p2.x*SCALE).toFixed(1)} y2=${(p2.y*SCALE).toFixed(1)} style="stroke:var(--dp-outline);stroke-width:3px;" />
          <line x1=${(e1.x*SCALE).toFixed(1)} y1=${(e1.y*SCALE).toFixed(1)} x2=${(e2.x*SCALE).toFixed(1)} y2=${(e2.y*SCALE).toFixed(1)} style="stroke:var(--dp-outline);stroke-width:1.5px;" />
          <line x1=${(e3.x*SCALE).toFixed(1)} y1=${(e3.y*SCALE).toFixed(1)} x2=${(e4.x*SCALE).toFixed(1)} y2=${(e4.y*SCALE).toFixed(1)} style="stroke:var(--dp-outline);stroke-width:1.5px;" />
        </g>
      `);

    } else if (opening.type === 'archway') {
      const gapPts = [
        add(p1, scale(norm,  thick)),
        add(p2, scale(norm,  thick)),
        add(p2, scale(norm, -thick)),
        add(p1, scale(norm, -thick)),
      ].map(p => `${(p.x * SCALE).toFixed(1)},${(p.y * SCALE).toFixed(1)}`).join(' ');

      elems.push(svg`
        <g data-id=${opening.id} data-type="opening">
          <polygon points=${gapPts} style="fill:var(--dp-canvas-bg);stroke:none;" />
          <line x1=${(p1.x*SCALE).toFixed(1)} y1=${(p1.y*SCALE).toFixed(1)} x2=${(p2.x*SCALE).toFixed(1)} y2=${(p2.y*SCALE).toFixed(1)} style="stroke:var(--dp-outline);stroke-width:3px;stroke-linecap:round;" />
        </g>
      `);
    }
  }

  return svg`<g id="layer-openings">${elems}</g>`;
}
