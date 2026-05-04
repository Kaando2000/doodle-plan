import { LitElement, html, css } from 'lit';
import { state } from 'lit/decorators.js';
import { ASSET_LIBRARY, getByCategory } from '../assets/asset-library.js';
import type { AssetCategory, AssetDefinition } from '../assets/asset-library.js';

const CATS: AssetCategory[] = ['furniture', 'appliances', 'devices'];
const CAT_LABELS: Record<AssetCategory, string> = {
  furniture: '🛋 Furniture',
  appliances: '🍳 Appliances',
  devices: '💡 Devices',
};

export class DoodleAssetPanel extends LitElement {
  @state() private _cat: AssetCategory = 'furniture';
  @state() private _search = '';

  static styles = css`
    :host {
      display: flex; flex-direction: column;
      background: var(--dp-toolbar-bg);
      border: 3px solid var(--dp-outline);
      border-radius: 10px;
      box-shadow: var(--dp-shadow);
      width: 200px; max-height: 400px;
      overflow: hidden;
    }
    .tabs { display: flex; border-bottom: 2px solid var(--dp-outline); }
    .tab {
      flex: 1; padding: 6px 2px; font-size: 11px; font-weight: 600;
      border: none; background: transparent; cursor: pointer;
      border-bottom: 3px solid transparent; transition: all 0.15s;
    }
    .tab.active { border-bottom-color: var(--dp-select); background: var(--dp-baby-blue); }
    input {
      margin: 6px; padding: 4px 8px; border: 2px solid var(--dp-outline);
      border-radius: 4px; font-size: 12px; background: var(--dp-bg);
      color: var(--dp-outline);
    }
    .list { overflow-y: auto; flex: 1; padding: 0 4px 4px; }
    .item {
      display: flex; align-items: center; gap: 8px;
      padding: 6px 8px; border-radius: 6px; cursor: pointer;
      font-size: 12px; font-weight: 600;
      border: 2px solid transparent;
      transition: all 0.15s;
    }
    .item:hover { background: var(--dp-mint); border-color: var(--dp-outline); }
    .item svg { flex-shrink: 0; }
  `;

  private _items(): AssetDefinition[] {
    const items = getByCategory(this._cat);
    if (!this._search) return items;
    const q = this._search.toLowerCase();
    return items.filter(a => a.name.toLowerCase().includes(q));
  }

  render() {
    return html`
      <div class="tabs">
        ${CATS.map(c => html`
          <button class="tab ${this._cat === c ? 'active' : ''}"
            @click=${() => { this._cat = c; this._search = ''; }}
          >${c === 'furniture' ? '🛋' : c === 'appliances' ? '🍳' : '💡'}</button>
        `)}
      </div>
      <input
        type="search" placeholder="Search…"
        .value=${this._search}
        @input=${(e: Event) => { this._search = (e.target as HTMLInputElement).value; }}
      />
      <div class="list">
        ${this._items().map(def => html`
          <div class="item"
            @click=${() => this.dispatchEvent(new CustomEvent('asset-selected', {
              detail: def, bubbles: true, composed: true,
            }))}
          >
            <svg width="28" height="28" viewBox="-50 -50 100 100"
              style="fill:var(--dp-peach);stroke:var(--dp-outline);stroke-width:2;">
              ${def.svgContent}
            </svg>
            ${def.name}
          </div>
        `)}
      </div>
    `;
  }
}

customElements.define('dp-asset-panel', DoodleAssetPanel);
