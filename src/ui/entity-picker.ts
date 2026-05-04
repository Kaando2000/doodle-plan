import { LitElement, html, css } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { HomeAssistant } from '../types/ha-types.js';

export class DoodleEntityPicker extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property() suggestDomain?: string;
  @property() value?: string;
  @state() private _search = '';

  static styles = css`
    :host { display: block; }
    .wrap { position: relative; }
    input {
      width: 100%; padding: 6px 8px; border: 2px solid var(--dp-outline);
      border-radius: 4px; font-size: 13px; box-sizing: border-box;
      background: var(--dp-bg); color: var(--dp-outline);
    }
    .dropdown {
      position: absolute; top: 100%; left: 0; right: 0; z-index: 100;
      background: var(--dp-toolbar-bg); border: 2px solid var(--dp-outline);
      border-radius: 6px; max-height: 200px; overflow-y: auto;
      box-shadow: var(--dp-shadow);
    }
    .option {
      padding: 6px 10px; font-size: 12px; cursor: pointer;
      transition: background 0.1s;
    }
    .option:hover { background: var(--dp-mint); }
    .option-id { font-weight: 600; }
    .option-state { color: var(--dp-badge-off); font-size: 11px; }
  `;

  private _options() {
    if (!this.hass) return [];
    const q = this._search.toLowerCase();
    return Object.values(this.hass.states)
      .filter(e => {
        if (this.suggestDomain && !e.entity_id.startsWith(this.suggestDomain + '.')) {
          // Still show other domains but sort suggested ones first
        }
        return !q || e.entity_id.includes(q) ||
          (e.attributes.friendly_name ?? '').toLowerCase().includes(q);
      })
      .sort((a, b) => {
        const aDom = a.entity_id.startsWith((this.suggestDomain ?? '') + '.') ? 0 : 1;
        const bDom = b.entity_id.startsWith((this.suggestDomain ?? '') + '.') ? 0 : 1;
        return aDom - bDom || a.entity_id.localeCompare(b.entity_id);
      })
      .slice(0, 50);
  }

  render() {
    const showDrop = this._search.length > 0;
    return html`
      <div class="wrap">
        <input
          type="text"
          placeholder="Search entity…"
          .value=${this._search || this.value || ''}
          @input=${(e: Event) => { this._search = (e.target as HTMLInputElement).value; }}
          @focus=${() => { if (this.value) this._search = this.value; }}
        />
        ${showDrop ? html`
          <div class="dropdown">
            <div class="option" @click=${() => { this._search = ''; this.dispatchEvent(new CustomEvent('entity-selected', { detail: undefined, bubbles: true, composed: true })); }}>
              <span style="color:var(--dp-badge-off);">None (remove binding)</span>
            </div>
            ${this._options().map(e => html`
              <div class="option" @click=${() => {
                this._search = '';
                this.dispatchEvent(new CustomEvent('entity-selected', { detail: e.entity_id, bubbles: true, composed: true }));
              }}>
                <div class="option-id">${e.attributes.friendly_name ?? e.entity_id}</div>
                <div class="option-state">${e.entity_id} · ${e.state}</div>
              </div>
            `)}
          </div>
        ` : ''}
      </div>
    `;
  }
}

customElements.define('dp-entity-picker', DoodleEntityPicker);
