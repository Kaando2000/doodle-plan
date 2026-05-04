import { LitElement, html, css } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { DoodlePlanConfig } from '../types/floorplan-types.js';
import './dialogs/save-as-dialog.js';

export class DoodlePlanSelector extends LitElement {
  @property({ attribute: false }) config?: DoodlePlanConfig;
  @state() private _open = false;
  @state() private _showSaveAs = false;

  static styles = css`
    :host { display: block; position: relative; }
    .trigger {
      display: flex; align-items: center; gap: 6px;
      padding: 6px 12px; border: 2px solid var(--dp-outline);
      border-radius: 6px; background: var(--dp-toolbar-bg);
      cursor: pointer; font-size: 13px; font-weight: 600;
      box-shadow: var(--dp-shadow); transition: background 0.15s;
    }
    .trigger:hover { background: var(--dp-mint); }
    .dropdown {
      position: absolute; top: 100%; left: 0; z-index: 200; min-width: 220px;
      background: var(--dp-toolbar-bg); border: 2px solid var(--dp-outline);
      border-radius: 8px; box-shadow: var(--dp-shadow); margin-top: 4px; overflow: hidden;
    }
    .plan-item {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 12px; cursor: pointer; transition: background 0.1s;
    }
    .plan-item:hover { background: var(--dp-mint); }
    .plan-item.active { background: var(--dp-baby-blue); }
    .plan-name { font-weight: 600; font-size: 13px; }
    .plan-date { font-size: 10px; color: var(--dp-badge-off); }
    .actions { display: flex; gap: 4px; }
    .icon-btn {
      width: 24px; height: 24px; border: none; background: transparent;
      cursor: pointer; font-size: 14px; border-radius: 4px;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.1s;
    }
    .icon-btn:hover { background: var(--dp-peach); }
    hr { border: none; border-top: 1px solid var(--dp-outline); margin: 0; }
    .add-btn {
      padding: 8px 12px; font-size: 13px; font-weight: 600; cursor: pointer;
      display: flex; align-items: center; gap: 6px; transition: background 0.1s;
    }
    .add-btn:hover { background: var(--dp-mint); }
  `;

  render() {
    if (!this.config) return html``;
    const plans = Object.values(this.config.floorplans);
    const active = this.config.floorplans[this.config.activePlanId];

    return html`
      <div class="trigger" @click=${() => { this._open = !this._open; }}>
        📋 ${active?.name ?? 'Plan'}
        <span style="font-size:10px;margin-left:2px;">▾</span>
      </div>

      ${this._open ? html`
        <div class="dropdown">
          ${plans.map(p => html`
            <div class="plan-item ${p.id === this.config!.activePlanId ? 'active' : ''}"
              @click=${() => this._selectPlan(p.id)}
            >
              <div>
                <div class="plan-name">${p.name}</div>
                <div class="plan-date">${new Date(p.modifiedAt).toLocaleDateString()}</div>
              </div>
              <div class="actions" @click=${(e: Event) => e.stopPropagation()}>
                <button class="icon-btn" title="Rename" @click=${() => this._rename(p.id)}>✏</button>
                ${plans.length > 1 ? html`
                  <button class="icon-btn" title="Delete" @click=${() => this._delete(p.id)}>🗑</button>
                ` : ''}
              </div>
            </div>
          `)}
          <hr />
          <div class="add-btn" @click=${() => { this._showSaveAs = true; this._open = false; }}>
            ＋ Save As New Plan…
          </div>
        </div>
      ` : ''}

      ${this._showSaveAs ? html`
        <dp-save-as-dialog
          @save-as=${(e: CustomEvent) => this._saveAs(e.detail.name)}
          @dialog-closed=${() => { this._showSaveAs = false; }}
        ></dp-save-as-dialog>
      ` : ''}
    `;
  }

  private _selectPlan(id: string): void {
    this._open = false;
    this.dispatchEvent(new CustomEvent('plan-selected', {
      detail: { planId: id }, bubbles: true, composed: true,
    }));
  }

  private _rename(id: string): void {
    const plan = this.config?.floorplans[id];
    if (!plan) return;
    const name = prompt('Rename plan:', plan.name);
    if (name?.trim()) {
      this.dispatchEvent(new CustomEvent('plan-renamed', {
        detail: { planId: id, name: name.trim() }, bubbles: true, composed: true,
      }));
    }
  }

  private _delete(id: string): void {
    const plan = this.config?.floorplans[id];
    if (!plan) return;
    if (!confirm(`Delete "${plan.name}"? This cannot be undone.`)) return;
    this.dispatchEvent(new CustomEvent('plan-deleted', {
      detail: { planId: id }, bubbles: true, composed: true,
    }));
  }

  private _saveAs(name: string): void {
    this._showSaveAs = false;
    this.dispatchEvent(new CustomEvent('plan-save-as', {
      detail: { name }, bubbles: true, composed: true,
    }));
  }
}

customElements.define('dp-plan-selector', DoodlePlanSelector);
