import { css } from 'lit';

export const TOKEN_STYLES = css`
  :host {
    /* ── Light palette ──────────────────────────────────────────── */
    --dp-bg:          #fafaf7;
    --dp-canvas-bg:   #f5f5f0;
    --dp-mint:        #b8f5d8;
    --dp-peach:       #ffd6b8;
    --dp-baby-blue:   #b8d6ff;
    --dp-lavender:    #e8b8ff;
    --dp-outline:     #2d2d2d;
    --dp-wall-fill:   #f0ece0;
    --dp-select:      #4a90d9;
    --dp-grid-dot:    #c8c8b8;
    --dp-zone-fill-1: #b8f5d840;
    --dp-zone-fill-2: #ffd6b840;
    --dp-zone-fill-3: #b8d6ff40;
    --dp-zone-fill-4: #e8b8ff40;
    --dp-label-bg:    #ffffffcc;
    --dp-label-border:#2d2d2d;
    --dp-badge-on:    #4caf50;
    --dp-badge-off:   #9e9e9e;
    --dp-toolbar-bg:  #ffffffee;
    --dp-shadow:      2px 3px 0 #2d2d2d;

    /* ── Sizing ─────────────────────────────────────────────────── */
    --dp-outline-width: 3px;
    --dp-radius:        6px;
    --dp-node-r:        6px;
    --dp-handle-r:      5px;

    /* ── Transitions ────────────────────────────────────────────── */
    --dp-theme-transition:
      background-color 0.6s ease,
      color 0.4s ease,
      fill 0.4s ease,
      stroke 0.4s ease,
      border-color 0.4s ease;
  }

  /* ── Dark palette (triggered by :host([dark])) ──────────────── */
  :host([dark]) {
    --dp-bg:          #1a1a2e;
    --dp-canvas-bg:   #16213e;
    --dp-mint:        #4a9b72;
    --dp-peach:       #9b6b4a;
    --dp-baby-blue:   #4a6b9b;
    --dp-lavender:    #7b4a9b;
    --dp-outline:     #e0d8c8;
    --dp-wall-fill:   #2d2d4a;
    --dp-select:      #4a90d9;
    --dp-grid-dot:    #3a3a5a;
    --dp-zone-fill-1: #4a9b7240;
    --dp-zone-fill-2: #9b6b4a40;
    --dp-zone-fill-3: #4a6b9b40;
    --dp-zone-fill-4: #7b4a9b40;
    --dp-label-bg:    #1a1a2ecc;
    --dp-label-border:#e0d8c8;
    --dp-badge-on:    #66bb6a;
    --dp-badge-off:   #616161;
    --dp-toolbar-bg:  #1a1a2eee;
    --dp-shadow:      2px 3px 0 #e0d8c880;
  }
`;

export const ZONE_COLORS_LIGHT = [
  'var(--dp-zone-fill-1)',
  'var(--dp-zone-fill-2)',
  'var(--dp-zone-fill-3)',
  'var(--dp-zone-fill-4)',
];
