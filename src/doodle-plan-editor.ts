import { LitElement, html, css } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { HomeAssistant } from './types/ha-types.js';
import type { DoodlePlanConfig } from './types/floorplan-types.js';
import { dispatchConfigChanged } from './ha/ha-config-service.js';

export class DoodlePlanEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _config?: DoodlePlanConfig;

  setConfig(config: DoodlePlanConfig): void {
    this._config = config;
  }

  static styles = css`
    .card-config { padding: 16px; }
    .row { margin-bottom: 16px; }
    label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; color: var(--primary-text-color); }
    ha-textfield { display: block; }
    .hint { font-size: 11px; color: var(--secondary-text-color); margin-top: 4px; }
    .section-title { font-weight: 700; font-size: 13px; margin: 16px 0 8px; border-bottom: 1px solid var(--divider-color); padding-bottom: 4px; }
    .plans-list { display: flex; flex-direction: column; gap: 4px; }
    .plan-entry { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px; border-radius: 4px; background: var(--secondary-background-color); font-size: 12px; }
    .plan-active { font-weight: 700; color: var(--primary-color); }
  `;

  render() {
    if (!this._config) return html``;
    const plans = Object.values(this._config.floorplans);

    return html`
      <div class="card-config">
        <div class="row">
          <label>Card Title</label>
          <ha-textfield
            label="Title (optional)"
            .value=${this._config.title ?? ''}
            @change=${(e: Event) => this._updateConfig({ title: (e.target as HTMLInputElement).value })}
          ></ha-textfield>
        </div>

        <div class="section-title">Saved Plans (${plans.length})</div>
        <div class="plans-list">
          ${plans.map(p => html`
            <div class="plan-entry">
              <span class="${p.id === this._config!.activePlanId ? 'plan-active' : ''}">${p.name}</span>
              <span style="color:var(--secondary-text-color);font-size:10px;">
                ${Object.keys(p.walls).length} walls · ${Object.keys(p.assets).length} assets
              </span>
            </div>
          `)}
        </div>

        <div class="hint">
          Use the card's Plan Selector (top toolbar) to create, rename, or switch plans.
          Changes auto-save to HA dashboard storage.
        </div>
      </div>
    `;
  }

  private _updateConfig(patch: Partial<DoodlePlanConfig>): void {
    if (!this._config) return;
    dispatchConfigChanged(this, { ...this._config, ...patch });
  }
}
