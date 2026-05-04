import type { DoodlePlanConfig } from '../types/floorplan-types.js';

/**
 * Dispatch a 'config-changed' CustomEvent so HA's Lovelace engine
 * persists the updated card configuration.
 */
export function dispatchConfigChanged(
  element: HTMLElement,
  config: DoodlePlanConfig,
): void {
  element.dispatchEvent(
    new CustomEvent('config-changed', {
      bubbles: true,
      composed: true,
      detail: { config },
    }),
  );
}
