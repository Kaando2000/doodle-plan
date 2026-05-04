// SVG path data for furniture symbols — all fit in a 100×100 viewBox centered at (0,0)
export const FURNITURE_SYMBOLS: Record<string, string> = {
  sofa: `
    <rect x="-48" y="-18" width="96" height="36" rx="8" class="dp-asset-body"/>
    <rect x="-48" y="-28" width="20" height="20" rx="6" class="dp-asset-body"/>
    <rect x="28"  y="-28" width="20" height="20" rx="6" class="dp-asset-body"/>
    <rect x="-48" y="-18" width="96" height="10" rx="4" class="dp-asset-detail"/>
  `,
  armchair: `
    <rect x="-30" y="-22" width="60" height="44" rx="8" class="dp-asset-body"/>
    <rect x="-30" y="-22" width="14" height="44" rx="6" class="dp-asset-body"/>
    <rect x="16"  y="-22" width="14" height="44" rx="6" class="dp-asset-body"/>
    <rect x="-16" y="-22" width="32" height="14" rx="4" class="dp-asset-detail"/>
  `,
  bed_single: `
    <rect x="-28" y="-46" width="56" height="92" rx="6" class="dp-asset-body"/>
    <rect x="-28" y="-46" width="56" height="22" rx="6" class="dp-asset-detail"/>
    <ellipse cx="0" cy="8" rx="20" ry="26" class="dp-asset-accent"/>
  `,
  bed_double: `
    <rect x="-44" y="-46" width="88" height="92" rx="6" class="dp-asset-body"/>
    <rect x="-44" y="-46" width="88" height="22" rx="6" class="dp-asset-detail"/>
    <ellipse cx="-15" cy="8" rx="16" ry="26" class="dp-asset-accent"/>
    <ellipse cx="15"  cy="8" rx="16" ry="26" class="dp-asset-accent"/>
  `,
  dining_table: `
    <rect x="-44" y="-28" width="88" height="56" rx="4" class="dp-asset-body"/>
    <rect x="-44" y="-38" width="88" height="10" rx="2" class="dp-asset-detail"/>
    <rect x="-44" y="28"  width="88" height="10" rx="2" class="dp-asset-detail"/>
    <rect x="-54" y="-28" width="10" height="56" rx="2" class="dp-asset-detail"/>
    <rect x="44"  y="-28" width="10" height="56" rx="2" class="dp-asset-detail"/>
  `,
  chair: `
    <rect x="-18" y="-18" width="36" height="36" rx="4" class="dp-asset-body"/>
    <rect x="-18" y="-28" width="36" height="12" rx="4" class="dp-asset-detail"/>
  `,
  desk: `
    <rect x="-46" y="-24" width="92" height="48" rx="4" class="dp-asset-body"/>
    <rect x="-46" y="-24" width="28" height="48" rx="3" class="dp-asset-detail"/>
    <rect x="-46" y="-24" width="92" height="10" rx="2" class="dp-asset-accent"/>
  `,
  wardrobe: `
    <rect x="-40" y="-46" width="80" height="92" rx="4" class="dp-asset-body"/>
    <line x1="0" y1="-46" x2="0" y2="46" class="dp-asset-outline"/>
    <circle cx="-10" cy="0" r="3" class="dp-asset-detail"/>
    <circle cx="10"  cy="0" r="3" class="dp-asset-detail"/>
  `,
  bookshelf: `
    <rect x="-40" y="-44" width="80" height="88" rx="3" class="dp-asset-body"/>
    <line x1="-40" y1="-22" x2="40" y2="-22" class="dp-asset-outline"/>
    <line x1="-40" y1="0"   x2="40" y2="0"   class="dp-asset-outline"/>
    <line x1="-40" y1="22"  x2="40" y2="22"  class="dp-asset-outline"/>
    <rect x="-36" y="-42" width="8"  height="18" rx="1" class="dp-asset-accent"/>
    <rect x="-24" y="-42" width="12" height="18" rx="1" class="dp-asset-accent"/>
    <rect x="-8"  y="-42" width="6"  height="18" rx="1" class="dp-asset-accent"/>
  `,
  coffee_table: `
    <rect x="-36" y="-22" width="72" height="44" rx="12" class="dp-asset-body"/>
    <rect x="-30" y="-16" width="60" height="32" rx="8"  class="dp-asset-detail"/>
  `,
  tv_unit: `
    <rect x="-46" y="-16" width="92" height="32" rx="3" class="dp-asset-body"/>
    <line x1="-20" y1="-16" x2="-20" y2="16" class="dp-asset-outline"/>
    <line x1="20"  y1="-16" x2="20"  y2="16" class="dp-asset-outline"/>
  `,
  bathtub: `
    <rect x="-42" y="-22" width="84" height="44" rx="20" class="dp-asset-body"/>
    <rect x="-36" y="-16" width="72" height="32" rx="16" class="dp-asset-detail"/>
    <circle cx="32" cy="0" r="6" class="dp-asset-accent"/>
  `,
  toilet: `
    <rect x="-12" y="-42" width="24" height="20" rx="3" class="dp-asset-body"/>
    <ellipse cx="0" cy="10" rx="22" ry="30" class="dp-asset-body"/>
    <ellipse cx="0" cy="10" rx="15" ry="22" class="dp-asset-detail"/>
  `,
  sink: `
    <rect x="-24" y="-22" width="48" height="44" rx="6" class="dp-asset-body"/>
    <ellipse cx="0" cy="4" rx="16" ry="14" class="dp-asset-detail"/>
    <circle cx="0" cy="4" r="3" class="dp-asset-accent"/>
    <rect x="-3" y="-22" width="6" height="12" rx="2" class="dp-asset-accent"/>
  `,
};
