import { svg } from 'lit';
import type { TemplateResult } from 'lit';

export interface DragLabel {
  x: number;   // screen px
  y: number;   // screen px
  lines: string[];
}

export function renderLabels(labels: DragLabel[]): TemplateResult {
  if (!labels.length) return svg`<g id="layer-ui-overlay"></g>`;

  const elems = labels.map(label => {
    const lineHeight = 16;
    const width  = Math.max(...label.lines.map(l => l.length * 7)) + 16;
    const height = label.lines.length * lineHeight + 10;
    return svg`
      <g transform="translate(${label.x + 12}, ${label.y - height / 2})">
        <rect width=${width} height=${height} rx="4"
          style="fill:var(--dp-label-bg);stroke:var(--dp-label-border);stroke-width:1.5px;" />
        ${label.lines.map((line, i) => svg`
          <text
            x="8" y=${10 + i * lineHeight}
            style="font-size:11px;font-family:monospace;fill:var(--dp-outline);font-weight:600;"
          >${line}</text>
        `)}
      </g>
    `;
  });

  return svg`<g id="layer-ui-overlay" pointer-events="none">${elems}</g>`;
}
