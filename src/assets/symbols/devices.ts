export const DEVICE_SYMBOLS: Record<string, string> = {
  light_ceiling: `
    <circle cx="0" cy="0" r="20" class="dp-asset-accent"/>
    <circle cx="0" cy="0" r="12" class="dp-asset-body"/>
    <line x1="0" y1="-20" x2="0"   y2="-32" class="dp-asset-outline"/>
    <line x1="-14" y1="-14" x2="-20" y2="-20" class="dp-asset-outline"/>
    <line x1="14"  y1="-14" x2="20"  y2="-20" class="dp-asset-outline"/>
  `,
  light_floor: `
    <circle cx="0" cy="-28" r="12" class="dp-asset-accent"/>
    <circle cx="0" cy="-28" r="6"  class="dp-asset-body"/>
    <rect   x="-2" y="-16" width="4" height="44" rx="2" class="dp-asset-body"/>
    <ellipse cx="0" cy="28" rx="12" ry="4" class="dp-asset-detail"/>
  `,
  thermostat: `
    <rect x="-18" y="-24" width="36" height="48" rx="6" class="dp-asset-body"/>
    <rect x="-12" y="-18" width="24" height="20" rx="3" class="dp-asset-detail"/>
    <circle cx="0" cy="14" r="6" class="dp-asset-accent"/>
  `,
  motion_sensor: `
    <rect x="-14" y="-14" width="28" height="28" rx="6" class="dp-asset-body"/>
    <circle cx="0" cy="0" r="8" class="dp-asset-accent"/>
    <circle cx="0" cy="0" r="4" class="dp-asset-detail"/>
  `,
  door_sensor: `
    <rect x="-10" y="-24" width="20" height="48" rx="4" class="dp-asset-body"/>
    <rect x="-6"  y="-8"  width="12" height="16" rx="2" class="dp-asset-accent"/>
    <circle cx="4" cy="0" r="3" class="dp-asset-detail"/>
  `,
  camera: `
    <rect x="-22" y="-14" width="32" height="28" rx="4" class="dp-asset-body"/>
    <circle cx="18" cy="0" r="12" class="dp-asset-body"/>
    <circle cx="18" cy="0" r="7"  class="dp-asset-detail"/>
    <circle cx="18" cy="0" r="3"  class="dp-asset-accent"/>
    <rect x="-22" y="-6" width="8" height="12" rx="2" class="dp-asset-detail"/>
  `,
  smoke_detector: `
    <circle cx="0" cy="0" r="24" class="dp-asset-body"/>
    <circle cx="0" cy="0" r="16" class="dp-asset-detail"/>
    <circle cx="0" cy="0" r="6"  class="dp-asset-accent"/>
  `,
  light_switch: `
    <rect x="-14" y="-20" width="28" height="40" rx="4" class="dp-asset-body"/>
    <rect x="-8"  y="-14" width="16" height="16" rx="2" class="dp-asset-detail"/>
    <rect x="-4"  y="-12" width="8"  height="8"  rx="1" class="dp-asset-accent"/>
  `,
  power_outlet: `
    <rect x="-16" y="-16" width="32" height="32" rx="4" class="dp-asset-body"/>
    <circle cx="-5" cy="-3" r="3.5" class="dp-asset-detail"/>
    <circle cx="5"  cy="-3" r="3.5" class="dp-asset-detail"/>
    <rect   x="-3"  cy="6"  width="6" height="5" rx="1" class="dp-asset-detail"/>
  `,
  speaker: `
    <rect x="-18" y="-28" width="36" height="56" rx="6" class="dp-asset-body"/>
    <circle cx="0" cy="-10" r="10" class="dp-asset-detail"/>
    <circle cx="0" cy="-10" r="5"  class="dp-asset-accent"/>
    <circle cx="0" cy="16"  r="6"  class="dp-asset-detail"/>
  `,
  router: `
    <rect x="-22" y="-12" width="44" height="24" rx="4" class="dp-asset-body"/>
    <line x1="-14" y1="-12" x2="-18" y2="-24" class="dp-asset-outline"/>
    <line x1="0"   y1="-12" x2="0"   y2="-26" class="dp-asset-outline"/>
    <line x1="14"  y1="-12" x2="18"  y2="-24" class="dp-asset-outline"/>
    <circle cx="-12" cy="0" r="3" class="dp-asset-accent"/>
    <circle cx="0"   cy="0" r="3" class="dp-asset-accent"/>
    <circle cx="12"  cy="0" r="3" class="dp-asset-accent"/>
  `,
  media_player: `
    <rect x="-36" y="-20" width="72" height="40" rx="4" class="dp-asset-body"/>
    <circle cx="-20" cy="0" r="12" class="dp-asset-detail"/>
    <circle cx="-20" cy="0" r="6"  class="dp-asset-accent"/>
    <rect x="2"  y="-12" width="28" height="6" rx="2" class="dp-asset-detail"/>
    <rect x="2"  y="-2"  width="20" height="6" rx="2" class="dp-asset-detail"/>
    <rect x="2"  y="8"   width="24" height="6" rx="2" class="dp-asset-detail"/>
  `,
};
