import { LitElement, html } from 'lit';
import { state, query } from 'lit/decorators.js';
import type { HomeAssistant } from './types/ha-types.js';
import type {
  DoodlePlanConfig, FloorplanData, RuntimeViewState, EditorMode, FloorAsset,
} from './types/floorplan-types.js';
import { createDefaultConfig } from './types/floorplan-types.js';
import type { PlanMutation } from './commands/command-types.js';
import { HistoryManager } from './commands/history-manager.js';
import { InteractionManager } from './interaction/interaction-manager.js';
import { renderCanvas } from './renderer/canvas-renderer.js';
import { isDarkMode } from './ha/ha-bridge.js';
import { dispatchConfigChanged } from './ha/ha-config-service.js';
import { rebuildZones } from './engine/zone-detector.js';
import type { AssetDefinition } from './assets/asset-library.js';
import { getAssetDef } from './assets/asset-library.js';
import { bindEntityCmd, setAssetLabelCmd, rotateAssetCmd, resizeAssetCmd } from './commands/commands/asset-commands.js';
import { TOKEN_STYLES }       from './styles/tokens.js';
import { COMIC_PASTEL_STYLES } from './styles/comic-pastel.js';
import { CARD_STYLES }         from './styles/card-styles.js';

// UI sub-components (imported for side-effects = custom element registration)
import './ui/toolbar.js';
import './ui/asset-panel.js';
import './ui/plan-selector.js';
import './ui/dialogs/asset-config-dialog.js';
import './ui/dialogs/save-as-dialog.js';

export class DoodlePlanCard extends LitElement {
  @state() private _config: DoodlePlanConfig = createDefaultConfig();
  @state() private _view: RuntimeViewState = {
    panX: 50, panY: 50, zoom: 1,
    mode: 'draw-wall',
    selectedIds: new Set(),
    hoveredId: null,
    gridVisible: false,
  };
  @state() private _showAssetPanel = false;
  @state() private _configDialogAssetId: string | null = null;

  @query('.dp-svg-canvas') private _svgEl?: SVGSVGElement;
  @query('.dp-card')       private _cardEl?: HTMLElement;

  private _history    = new HistoryManager();
  private _interactionManager?: InteractionManager;
  private _hass?: HomeAssistant;
  private _vpWidth  = 800;
  private _vpHeight = 600;

  static styles = [TOKEN_STYLES, COMIC_PASTEL_STYLES, CARD_STYLES];

  // ── HA lifecycle ─────────────────────────────────────────────────────────

  setConfig(config: DoodlePlanConfig): void {
    if (!config) throw new Error('doodle-plan: config required');
    const defaults = createDefaultConfig();
    this._config = {
      ...defaults,
      ...config,
      floorplans: { ...defaults.floorplans, ...(config.floorplans ?? {}) },
    };
    if (!this._config.activePlanId || !this._config.floorplans[this._config.activePlanId]) {
      this._config.activePlanId = Object.keys(this._config.floorplans)[0] ?? 'main';
    }
    this._history.clear();
  }

  @state()
  set hass(hass: HomeAssistant | undefined) {
    this._hass = hass;
    isDarkMode(hass) ? this.setAttribute('dark', '') : this.removeAttribute('dark');
    this.requestUpdate('hass');
  }
  get hass(): HomeAssistant | undefined { return this._hass; }

  getCardSize(): number { return 8; }

  static getConfigElement(): HTMLElement {
    return document.createElement('doodle-plan-editor');
  }

  static getStubConfig(): DoodlePlanConfig {
    return createDefaultConfig();
  }

  // ── Lit lifecycle ─────────────────────────────────────────────────────────

  firstUpdated(): void {
    if (!this._svgEl) return;
    this._interactionManager = new InteractionManager(
      () => this._activePlan,
      () => this._view,
      (mut) => this._execute(mut),
      (patch) => { this._view = { ...this._view, ...patch }; },
      () => this._undo(),
      () => this._redo(),
    );
    this._interactionManager.attach(this._svgEl);
    this._measureViewport();

    new ResizeObserver(() => this._measureViewport()).observe(this._cardEl ?? this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._interactionManager?.detach();
  }

  // ── Accessors ─────────────────────────────────────────────────────────────

  private get _activePlan(): FloorplanData {
    return this._config.floorplans[this._config.activePlanId];
  }

  // ── Mutations ─────────────────────────────────────────────────────────────

  private _execute(mutation: PlanMutation, rebuildZonesAfter = true): void {
    const before = this._activePlan;
    this._history.push(before);
    let after = mutation(before);
    if (rebuildZonesAfter) after = rebuildZones(after);
    after = { ...after, modifiedAt: new Date().toISOString() };
    this._savePlan(after);
  }

  private _savePlan(plan: FloorplanData): void {
    this._config = {
      ...this._config,
      floorplans: { ...this._config.floorplans, [this._config.activePlanId]: plan },
    };
    dispatchConfigChanged(this, this._config);
    this.requestUpdate();
  }

  private _undo(): void {
    const prev = this._history.undo(this._activePlan);
    if (!prev) return;
    this._savePlan(prev);
  }

  private _redo(): void {
    const next = this._history.redo(this._activePlan);
    if (!next) return;
    this._savePlan(next);
  }

  // ── Plan library ──────────────────────────────────────────────────────────

  private _selectPlan(planId: string): void {
    if (!this._config.floorplans[planId]) return;
    this._config = { ...this._config, activePlanId: planId };
    this._history.clear();
    dispatchConfigChanged(this, this._config);
    this.requestUpdate();
  }

  private _renamePlan(planId: string, name: string): void {
    const plan = this._config.floorplans[planId];
    if (!plan) return;
    const updated = { ...plan, name };
    this._config = {
      ...this._config,
      floorplans: { ...this._config.floorplans, [planId]: updated },
    };
    dispatchConfigChanged(this, this._config);
    this.requestUpdate();
  }

  private _deletePlan(planId: string): void {
    if (Object.keys(this._config.floorplans).length <= 1) return;
    const floorplans = { ...this._config.floorplans };
    delete floorplans[planId];
    const activePlanId = planId === this._config.activePlanId
      ? Object.keys(floorplans)[0]
      : this._config.activePlanId;
    this._config = { ...this._config, floorplans, activePlanId };
    this._history.clear();
    dispatchConfigChanged(this, this._config);
    this.requestUpdate();
  }

  private _saveAs(name: string): void {
    const { generateId } = (() => ({ generateId: () => Math.random().toString(36).slice(2, 10) }))();
    const newId = name.toLowerCase().replace(/\s+/g, '-') + '-' + generateId();
    const now = new Date().toISOString();
    const clone = structuredClone(this._activePlan);
    clone.id = newId;
    clone.name = name;
    clone.createdAt = now;
    clone.modifiedAt = now;
    this._config = {
      ...this._config,
      floorplans: { ...this._config.floorplans, [newId]: clone },
      activePlanId: newId,
    };
    this._history.clear();
    dispatchConfigChanged(this, this._config);
    this.requestUpdate();
  }

  // ── Asset config ──────────────────────────────────────────────────────────

  private _openAssetConfig(assetId: string): void {
    this._configDialogAssetId = assetId;
  }

  private _handleAssetConfigChanged(e: CustomEvent): void {
    const assetId = this._configDialogAssetId;
    if (!assetId) return;
    const { type, value, key } = e.detail;
    if (type === 'entity') {
      this._execute(bindEntityCmd(assetId, value, {}));
    } else if (type === 'label') {
      this._execute(setAssetLabelCmd(assetId, value));
    } else if (type === 'badge') {
      const asset = this._activePlan.assets[assetId];
      if (!asset) return;
      const badge = { ...(asset.badge ?? { showStateDot: true, showValue: false, showGlow: true }), [key]: value };
      this._execute((plan) => ({ ...plan, assets: { ...plan.assets, [assetId]: { ...plan.assets[assetId], badge } } }));
    }
  }

  // ── UI events ────────────────────────────────────────────────────────────

  private _onModeChanged(e: CustomEvent<{ mode: EditorMode }>): void {
    const mode = e.detail.mode;
    if (mode === 'place-asset') {
      this._showAssetPanel = !this._showAssetPanel;
    } else {
      this._showAssetPanel = false;
      this._interactionManager?.switchMode(mode);
    }
  }

  private _onAssetSelected(e: CustomEvent<AssetDefinition>): void {
    this._showAssetPanel = false;
    this._interactionManager?.switchMode('place-asset', e.detail);
  }

  private _measureViewport(): void {
    const el = this._cardEl;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    if (width > 0 && height > 0) {
      this._vpWidth  = width;
      this._vpHeight = height;
      this.requestUpdate();
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────

  render() {
    const plan = this._activePlan;
    const ghost = this._interactionManager?.getGhostSvg();

    const configAsset = this._configDialogAssetId
      ? plan.assets[this._configDialogAssetId]
      : undefined;
    const configDef = configAsset ? getAssetDef(configAsset.symbolId) : undefined;

    return html`
      <ha-card>
        <div class="dp-card">
          ${renderCanvas(plan, this._view, this._hass, this._vpWidth, this._vpHeight, ghost)}

          <!-- Toolbar -->
          <div class="dp-toolbar-float">
            <dp-toolbar
              .mode=${this._view.mode}
              .canUndo=${this._history.canUndo}
              .canRedo=${this._history.canRedo}
              @mode-changed=${this._onModeChanged}
              @undo=${() => this._undo()}
              @redo=${() => this._redo()}
            ></dp-toolbar>
          </div>

          <!-- Plan selector -->
          <div class="dp-plan-selector-float">
            <dp-plan-selector
              .config=${this._config}
              @plan-selected=${(e: CustomEvent) => this._selectPlan(e.detail.planId)}
              @plan-renamed=${(e: CustomEvent) => this._renamePlan(e.detail.planId, e.detail.name)}
              @plan-deleted=${(e: CustomEvent) => this._deletePlan(e.detail.planId)}
              @plan-save-as=${(e: CustomEvent) => this._saveAs(e.detail.name)}
            ></dp-plan-selector>
          </div>

          <!-- Asset panel (shown when place-asset mode is active) -->
          ${this._showAssetPanel ? html`
            <div class="dp-asset-panel-float">
              <dp-asset-panel
                @asset-selected=${this._onAssetSelected}
              ></dp-asset-panel>
            </div>
          ` : ''}

          <!-- Asset config dialog -->
          ${configAsset ? html`
            <dp-asset-config-dialog
              .hass=${this._hass}
              .asset=${configAsset}
              .def=${configDef}
              @asset-config-changed=${this._handleAssetConfigChanged}
              @dialog-closed=${() => { this._configDialogAssetId = null; }}
            ></dp-asset-config-dialog>
          ` : ''}
        </div>
      </ha-card>
    `;
  }
}
