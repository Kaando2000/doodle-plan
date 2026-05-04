import type { HomeAssistant, HassEntity } from '../types/ha-types.js';

/** Returns true when sun.sun is below the horizon (triggers dark mode). */
export function isDarkMode(hass: HomeAssistant | undefined): boolean {
  if (!hass) return false;
  return hass.states['sun.sun']?.state === 'below_horizon';
}

/** Human-readable display value for an entity (state + unit). */
export function getEntityDisplayValue(entity: HassEntity | undefined): string {
  if (!entity) return '';
  const unit = entity.attributes.unit_of_measurement;
  return unit ? `${entity.state} ${unit}` : entity.state;
}

/** True when entity state is considered "on" / active. */
export function isEntityActive(entity: HassEntity | undefined): boolean {
  if (!entity) return false;
  return ['on', 'open', 'unlocked', 'home', 'active', 'playing'].includes(
    entity.state.toLowerCase(),
  );
}

/** Resolve entity from hass.states safely. */
export function getEntity(
  hass: HomeAssistant | undefined,
  entityId: string | undefined,
): HassEntity | undefined {
  if (!hass || !entityId) return undefined;
  return hass.states[entityId];
}
