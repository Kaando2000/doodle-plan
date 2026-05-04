import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import type { FloorAsset } from '../../types/floorplan-types.js';
import type { HomeAssistant } from '../../types/ha-types.js';
import type { AssetDefinition } from '../../assets/asset-library.js';
import '../entity-picker.js';

export class AssetConfigDialog extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ attribute: false }) asset?: FloorAsset;
  @property({ attribute: false }) def?: AssetDefinition;

  static styles = css`
    :host { display: block; }
    .overlay {
      position: fixed; inset: 0; z-index: 500;
      background: rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
    }
    .dialog {
      background: var(--dp-bg); border: 3px solid var(--dp-outline);
      border-radius: 10px; padding: 20px; min-width: 280px;
      box-shadow: var(--dp-shadow);
    }
    h3 { margin: 0 0 16px; font-size: 16px; }
    label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; }
    input, select {
      width: 100%; padding: 6px 8px; border: 2px solid var(--dp-outline);
      border-radius: 4px; font-size: 13px; box-sizing: border-box;
      background: var(--dp-bg); color: var(--dp-outline); margin-bottom: 12px;
    }
    .row { display: flex; gap: 8px; margin-bottom: 12px; }
    .row label { flex: 1; margin-bottom: 0; display: flex; align-items: center; gap: 6px; }
    .actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px; }
    button {
      padding: 8px 16px; border: 2px solid var(--dp-outline); border-radius: 6px;
      background: var(--dp-bg); cursor: pointer; font-weight: 600; font-size: 13px;
      transition: background 0.15s;
    }
    button.primary { background: var(--dp-select); color: #fff; }
    button:hover { background: var(--dp-mint); }
    button.primary:hover { background: var(--dp-select); filter: brightness(1.1); }
  `;

  render() {
    if (!this.asset) return html``;
    return html`
      <div class="overlay" @click=${(e: Event) => { if (e.target === e.currentTarget) this._close(); }}>
        <div class="dialog">
          <h3>${this.def?.name ?? 'Asset'} Settings</h3>

          <label>Label</label>
          <input
            type="text"
            .value=${this.asset.label ?? ''}
            @change=${(e: Event) => this._emit('label', (e.target as HTMLInputElement).value)}
          />

          <label>Entity Binding</label>
          <dp-entity-picker
            .hass=${this.hass}
            .value=${this.asset.entityId}
            .suggestDomain=${this.def?.suggestEntityDomain}
            @entity-selected=${(e: CustomEvent) => this._emit('entity', e.detail)}
          ></dp-entity-picker>

          <label>Badge Options</label>
          <div class="row">
            <label><input type="checkbox"
              ?checked=${this.asset.badge?.showStateDot ?? true}
              @change=${(e: Event) => this._emitBadge('showStateDot', (e.target as HTMLInputElement).checked)}
            /> State dot</label>
            <label><input type="checkbox"
              ?checked=${this.asset.badge?.showValue ?? false}
              @change=${(e: Event) => this._emitBadge('showValue', (e.target as HTMLInputElement).checked)}
            /> Value</label>
            <label><input type="checkbox"
              ?checked=${this.asset.badge?.showGlow ?? true}
              @change=${(e: Event) => this._emitBadge('showGlow', (e.target as HTMLInputElement).checked)}
            /> Glow</label>
          </div>

          <div class="actions">
            <button @click=${this._close}>Cancel</button>
            <button class="primary" @click=${this._close}>Done</button>
          </div>
        </div>
      </div>
    `;
  }

  private _close(): void {
    this.dispatchEvent(new CustomEvent('dialog-closed', { bubbles: true, composed: true }));
  }

  private _emit(type: string, value: unknown): void {
    this.dispatchEvent(new CustomEvent('asset-config-changed', {
      detail: { type, value }, bubbles: true, composed: true,
    }));
  }

  private _emitBadge(key: string, value: boolean): void {
    this.dispatchEvent(new CustomEvent('asset-config-changed', {
      detail: { type: 'badge', key, value }, bubbles: true, composed: true,
    }));
  }
}

customElements.define('dp-asset-config-dialog', AssetConfigDialog);
