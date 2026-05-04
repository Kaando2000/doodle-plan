import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import type { EditorMode } from '../types/floorplan-types.js';

interface ModeBtn { mode: EditorMode; icon: string; title: string; }

const MODES: ModeBtn[] = [
  { mode: 'select',    icon: '↖',  title: 'Select (S)' },
  { mode: 'draw-wall', icon: '▬',  title: 'Draw Wall (W)' },
  { mode: 'draw-door', icon: '🚪', title: 'Place Door (D)' },
  { mode: 'draw-window',icon: '⬜', title: 'Place Window (N)' },
  { mode: 'place-asset',icon: '🛋', title: 'Place Asset (A)' },
  { mode: 'measure',   icon: '📏', title: 'Measure (M)' },
];

export class DoodleToolbar extends LitElement {
  @property() mode: EditorMode = 'select';
  @property({ type: Boolean }) canUndo = false;
  @property({ type: Boolean }) canRedo = false;

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: 4px;
      background: var(--dp-toolbar-bg, #ffffffee);
      border: 3px solid var(--dp-outline, #2d2d2d);
      border-radius: 10px;
      padding: 8px 6px;
      box-shadow: var(--dp-shadow, 2px 3px 0 #2d2d2d);
      user-select: none;
    }
    button {
      width: 38px; height: 38px;
      border: 2px solid transparent;
      border-radius: 6px;
      background: transparent;
      cursor: pointer;
      font-size: 18px;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.15s, border-color 0.15s;
    }
    button:hover { background: var(--dp-baby-blue, #b8d6ff); border-color: var(--dp-outline, #2d2d2d); }
    button.active { background: var(--dp-select, #4a90d9); color: #fff; border-color: var(--dp-outline, #2d2d2d); }
    button:disabled { opacity: 0.3; cursor: not-allowed; }
    hr { border: none; border-top: 2px solid var(--dp-outline, #2d2d2d); margin: 2px 0; }
  `;

  render() {
    return html`
      ${MODES.map(b => html`
        <button
          title=${b.title}
          class=${this.mode === b.mode ? 'active' : ''}
          @click=${() => this.dispatchEvent(new CustomEvent('mode-changed', { detail: { mode: b.mode }, bubbles: true, composed: true }))}
        >${b.icon}</button>
      `)}
      <hr />
      <button title="Undo (Ctrl+Z)" ?disabled=${!this.canUndo}
        @click=${() => this.dispatchEvent(new CustomEvent('undo', { bubbles: true, composed: true }))}>↩</button>
      <button title="Redo (Ctrl+Y)" ?disabled=${!this.canRedo}
        @click=${() => this.dispatchEvent(new CustomEvent('redo', { bubbles: true, composed: true }))}>↪</button>
    `;
  }
}

customElements.define('dp-toolbar', DoodleToolbar);
