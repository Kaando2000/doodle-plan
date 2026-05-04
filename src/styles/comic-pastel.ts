import { css } from 'lit';

export const COMIC_PASTEL_STYLES = css`
  .dp-card {
    position: relative;
    background: var(--dp-canvas-bg);
    overflow: hidden;
    border-radius: var(--dp-radius);
    transition: var(--dp-theme-transition);
  }

  .dp-svg-canvas {
    display: block;
    width: 100%;
    height: 100%;
    cursor: crosshair;
    touch-action: none;
    user-select: none;
  }

  /* ── Walls ─────────────────────────────────────────────────────────── */
  .dp-wall {
    style: fill var(--dp-wall-fill);
    stroke: var(--dp-outline);
    stroke-width: var(--dp-outline-width);
    stroke-linejoin: round;
    transition: fill 0.4s ease, stroke 0.4s ease;
  }
  .dp-wall--hovered { fill: var(--dp-baby-blue); }
  .dp-wall--selected { stroke: var(--dp-select); stroke-width: 4px; }

  /* ── Nodes ─────────────────────────────────────────────────────────── */
  .dp-node {
    fill: var(--dp-peach);
    stroke: var(--dp-outline);
    stroke-width: 2.5px;
    cursor: grab;
    transition: fill 0.15s;
  }
  .dp-node:hover, .dp-node--hovered { fill: var(--dp-mint); }
  .dp-node--selected { fill: var(--dp-select); }
  .dp-node--unlocked { fill: var(--dp-lavender); stroke-dasharray: 3 2; }

  /* ── Midpoint drag handles ─────────────────────────────────────────── */
  .dp-wall-midpoint {
    fill: var(--dp-baby-blue);
    stroke: var(--dp-outline);
    stroke-width: 2px;
    cursor: move;
    opacity: 0;
    transition: opacity 0.15s;
  }
  .dp-wall-midpoint:hover { opacity: 1; }

  /* ── Ghost (draw preview) ──────────────────────────────────────────── */
  .dp-ghost-wall {
    stroke: var(--dp-outline);
    stroke-width: 2px;
    stroke-dasharray: 6 4;
    fill: var(--dp-wall-fill);
    fill-opacity: 0.4;
    pointer-events: none;
  }

  /* ── 90° snap indicator ────────────────────────────────────────────── */
  .dp-snap-icon {
    stroke: var(--dp-select);
    stroke-width: 2.5px;
    fill: none;
    pointer-events: none;
  }

  /* ── Shapr3D-style selection handles ───────────────────────────────── */
  .dp-scale-handle {
    fill: #fff;
    stroke: var(--dp-select);
    stroke-width: 2.5px;
    cursor: nwse-resize;
    filter: drop-shadow(1px 1px 0 rgba(0,0,0,0.3));
  }
  .dp-rotate-handle {
    fill: var(--dp-select);
    stroke: #fff;
    stroke-width: 2px;
    cursor: grab;
    filter: drop-shadow(1px 1px 0 rgba(0,0,0,0.3));
  }

  /* ── Assets ────────────────────────────────────────────────────────── */
  .dp-asset .dp-asset-body    { fill: var(--dp-peach);     stroke: var(--dp-outline); stroke-width: 2px; }
  .dp-asset .dp-asset-detail  { fill: var(--dp-lavender);  stroke: var(--dp-outline); stroke-width: 1.5px; }
  .dp-asset .dp-asset-accent  { fill: var(--dp-mint);      stroke: var(--dp-outline); stroke-width: 1.5px; }
  .dp-asset .dp-asset-outline { fill: none;                stroke: var(--dp-outline); stroke-width: 1.5px; }
  .dp-asset--selected .dp-asset-body { stroke: var(--dp-select); stroke-width: 3px; }

  /* ── Grid dots ─────────────────────────────────────────────────────── */
  .dp-grid-dot { fill: var(--dp-grid-dot); }

  /* ── Toolbar overlay ───────────────────────────────────────────────── */
  .dp-toolbar-float {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
  }

  .dp-asset-panel-float {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
  }

  .dp-plan-selector-float {
    position: absolute;
    top: 10px;
    left: 60px;
    z-index: 10;
  }
`;
