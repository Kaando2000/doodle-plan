import { LitElement, html, css } from 'lit';
import { state } from 'lit/decorators.js';

export class SaveAsDialog extends LitElement {
  @state() private _name = '';

  static styles = css`
    :host { display: block; }
    .overlay {
      position: fixed; inset: 0; z-index: 500;
      background: rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
    }
    .dialog {
      background: var(--dp-bg); border: 3px solid var(--dp-outline);
      border-radius: 10px; padding: 24px; min-width: 280px;
      box-shadow: var(--dp-shadow);
    }
    h3 { margin: 0 0 16px; }
    input {
      width: 100%; padding: 8px 10px; border: 2px solid var(--dp-outline);
      border-radius: 6px; font-size: 14px; box-sizing: border-box;
      background: var(--dp-bg); color: var(--dp-outline); margin-bottom: 16px;
    }
    .actions { display: flex; justify-content: flex-end; gap: 8px; }
    button {
      padding: 8px 18px; border: 2px solid var(--dp-outline); border-radius: 6px;
      background: var(--dp-bg); cursor: pointer; font-weight: 600; font-size: 13px;
    }
    button.primary { background: var(--dp-select); color: #fff; }
  `;

  render() {
    return html`
      <div class="overlay" @click=${(e: Event) => { if (e.target === e.currentTarget) this._cancel(); }}>
        <div class="dialog">
          <h3>Save Plan As…</h3>
          <input
            type="text"
            placeholder="Plan name…"
            .value=${this._name}
            @input=${(e: Event) => { this._name = (e.target as HTMLInputElement).value; }}
            @keydown=${(e: KeyboardEvent) => { if (e.key === 'Enter') this._save(); if (e.key === 'Escape') this._cancel(); }}
            autofocus
          />
          <div class="actions">
            <button @click=${this._cancel}>Cancel</button>
            <button class="primary" ?disabled=${!this._name.trim()} @click=${this._save}>Save</button>
          </div>
        </div>
      </div>
    `;
  }

  private _save(): void {
    if (!this._name.trim()) return;
    this.dispatchEvent(new CustomEvent('save-as', {
      detail: { name: this._name.trim() }, bubbles: true, composed: true,
    }));
    this._name = '';
  }

  private _cancel(): void {
    this._name = '';
    this.dispatchEvent(new CustomEvent('dialog-closed', { bubbles: true, composed: true }));
  }
}

customElements.define('dp-save-as-dialog', SaveAsDialog);
