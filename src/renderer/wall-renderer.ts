import { svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { FloorplanData, RuntimeViewState } from '../types/floorplan-types.js';
import { SCALE } from '../engine/coordinate.js';
import { wallCorners, midpoint } from '../engine/geometry.js';

function pts(corners: { x: number; y: number }[], zoom: number): string {
  return corners.map(c => `${(c.x * SCALE).toFixed(1)},${(c.y * SCALE).toFixed(1)}`).join(' ');
}

export function renderWalls(
  plan: FloorplanData,
  viewState: RuntimeViewState,
): TemplateResult {
  const { selectedIds, hoveredId, mode } = viewState;
  const showNodes = mode === 'select' || mode === 'draw-wall';

  const wallElems: TemplateResult[] = [];
  const nodeElems: TemplateResult[] = [];
  const midpointElems: TemplateResult[] = [];

  for (const wall of Object.values(plan.walls)) {
    const sNode = plan.nodes[wall.startNodeId];
    const eNode = plan.nodes[wall.endNodeId];
    if (!sNode || !eNode) continue;

    const corners = wallCorners(
      { x: sNode.x, y: sNode.y },
      { x: eNode.x, y: eNode.y },
      wall.thickness,
    );
    const pointsStr = pts(corners, viewState.zoom);
    const isSelected = selectedIds.has(wall.id);
    const isHovered  = hoveredId === wall.id;

    const classes = [
      'dp-wall',
      isSelected ? 'dp-wall--selected' : '',
      isHovered  ? 'dp-wall--hovered'  : '',
    ].filter(Boolean).join(' ');

    wallElems.push(svg`
      <polygon
        data-id=${wall.id}
        data-type="wall"
        points=${pointsStr}
        class=${classes}
        style="pointer-events: stroke;"
      />
    `);

    // Wall midpoint drag handle
    const mid = midpoint({ x: sNode.x, y: sNode.y }, { x: eNode.x, y: eNode.y });
    midpointElems.push(svg`
      <circle
        data-id=${wall.id}
        data-type="wall-midpoint"
        cx=${(mid.x * SCALE).toFixed(1)}
        cy=${(mid.y * SCALE).toFixed(1)}
        r="7"
        class="dp-wall-midpoint"
      />
    `);
  }

  if (showNodes) {
    for (const node of Object.values(plan.nodes)) {
      const isSelected = selectedIds.has(node.id);
      const isHovered  = hoveredId === node.id;
      const classes = [
        'dp-node',
        isSelected ? 'dp-node--selected' : '',
        isHovered  ? 'dp-node--hovered'  : '',
        !node.locked ? 'dp-node--unlocked' : '',
      ].filter(Boolean).join(' ');

      nodeElems.push(svg`
        <circle
          data-id=${node.id}
          data-type="node"
          cx=${(node.x * SCALE).toFixed(1)}
          cy=${(node.y * SCALE).toFixed(1)}
          r="6"
          class=${classes}
        />
      `);
    }
  }

  return svg`
    <g id="layer-walls">${wallElems}${midpointElems}</g>
    <g id="layer-nodes">${nodeElems}</g>
  `;
}
