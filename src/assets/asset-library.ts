import { FURNITURE_SYMBOLS } from './symbols/furniture.js';
import { APPLIANCE_SYMBOLS } from './symbols/appliances.js';
import { DEVICE_SYMBOLS }    from './symbols/devices.js';

export type AssetCategory = 'furniture' | 'appliances' | 'devices';

export interface AssetDefinition {
  id: string;
  name: string;
  category: AssetCategory;
  svgContent: string;
  defaultWidth: number;   // cm
  defaultHeight: number;  // cm
  wallAttachable: boolean;
  suggestEntityDomain?: string; // 'light', 'climate', 'media_player', etc.
}

const FURNITURE: AssetDefinition[] = [
  { id: 'sofa',          name: 'Sofa',          category: 'furniture', svgContent: FURNITURE_SYMBOLS.sofa,          defaultWidth: 200, defaultHeight: 80,  wallAttachable: false },
  { id: 'armchair',      name: 'Armchair',       category: 'furniture', svgContent: FURNITURE_SYMBOLS.armchair,      defaultWidth: 80,  defaultHeight: 80,  wallAttachable: false },
  { id: 'bed_single',    name: 'Single Bed',     category: 'furniture', svgContent: FURNITURE_SYMBOLS.bed_single,    defaultWidth: 90,  defaultHeight: 200, wallAttachable: true  },
  { id: 'bed_double',    name: 'Double Bed',     category: 'furniture', svgContent: FURNITURE_SYMBOLS.bed_double,    defaultWidth: 160, defaultHeight: 200, wallAttachable: true  },
  { id: 'dining_table',  name: 'Dining Table',   category: 'furniture', svgContent: FURNITURE_SYMBOLS.dining_table,  defaultWidth: 120, defaultHeight: 80,  wallAttachable: false },
  { id: 'chair',         name: 'Chair',          category: 'furniture', svgContent: FURNITURE_SYMBOLS.chair,         defaultWidth: 50,  defaultHeight: 50,  wallAttachable: false },
  { id: 'desk',          name: 'Desk',           category: 'furniture', svgContent: FURNITURE_SYMBOLS.desk,          defaultWidth: 140, defaultHeight: 70,  wallAttachable: true  },
  { id: 'wardrobe',      name: 'Wardrobe',       category: 'furniture', svgContent: FURNITURE_SYMBOLS.wardrobe,      defaultWidth: 120, defaultHeight: 60,  wallAttachable: true  },
  { id: 'bookshelf',     name: 'Bookshelf',      category: 'furniture', svgContent: FURNITURE_SYMBOLS.bookshelf,     defaultWidth: 100, defaultHeight: 30,  wallAttachable: true  },
  { id: 'coffee_table',  name: 'Coffee Table',   category: 'furniture', svgContent: FURNITURE_SYMBOLS.coffee_table,  defaultWidth: 90,  defaultHeight: 60,  wallAttachable: false },
  { id: 'tv_unit',       name: 'TV Unit',        category: 'furniture', svgContent: FURNITURE_SYMBOLS.tv_unit,       defaultWidth: 160, defaultHeight: 50,  wallAttachable: true  },
  { id: 'bathtub',       name: 'Bathtub',        category: 'furniture', svgContent: FURNITURE_SYMBOLS.bathtub,       defaultWidth: 170, defaultHeight: 80,  wallAttachable: true  },
  { id: 'toilet',        name: 'Toilet',         category: 'furniture', svgContent: FURNITURE_SYMBOLS.toilet,        defaultWidth: 40,  defaultHeight: 70,  wallAttachable: true  },
  { id: 'sink',          name: 'Sink',           category: 'furniture', svgContent: FURNITURE_SYMBOLS.sink,          defaultWidth: 60,  defaultHeight: 50,  wallAttachable: true  },
];

const APPLIANCES: AssetDefinition[] = [
  { id: 'fridge',         name: 'Fridge',          category: 'appliances', svgContent: APPLIANCE_SYMBOLS.fridge,         defaultWidth: 70,  defaultHeight: 70,  wallAttachable: true  },
  { id: 'washing_machine',name: 'Washing Machine',  category: 'appliances', svgContent: APPLIANCE_SYMBOLS.washing_machine, defaultWidth: 60,  defaultHeight: 60,  wallAttachable: true  },
  { id: 'dishwasher',     name: 'Dishwasher',       category: 'appliances', svgContent: APPLIANCE_SYMBOLS.dishwasher,      defaultWidth: 60,  defaultHeight: 60,  wallAttachable: true  },
  { id: 'oven_stove',     name: 'Oven/Stove',       category: 'appliances', svgContent: APPLIANCE_SYMBOLS.oven_stove,      defaultWidth: 80,  defaultHeight: 70,  wallAttachable: true  },
  { id: 'microwave',      name: 'Microwave',        category: 'appliances', svgContent: APPLIANCE_SYMBOLS.microwave,       defaultWidth: 60,  defaultHeight: 35,  wallAttachable: true  },
  { id: 'ac_unit',        name: 'AC Unit',          category: 'appliances', svgContent: APPLIANCE_SYMBOLS.ac_unit,         defaultWidth: 100, defaultHeight: 25,  wallAttachable: true,  suggestEntityDomain: 'climate'       },
  { id: 'tv',             name: 'TV',               category: 'appliances', svgContent: APPLIANCE_SYMBOLS.tv,              defaultWidth: 140, defaultHeight: 40,  wallAttachable: true,  suggestEntityDomain: 'media_player'  },
  { id: 'computer',       name: 'Computer',         category: 'appliances', svgContent: APPLIANCE_SYMBOLS.computer,        defaultWidth: 60,  defaultHeight: 50,  wallAttachable: false, suggestEntityDomain: 'media_player'  },
  { id: 'printer',        name: 'Printer',          category: 'appliances', svgContent: APPLIANCE_SYMBOLS.printer,         defaultWidth: 50,  defaultHeight: 40,  wallAttachable: false },
  { id: 'water_heater',   name: 'Water Heater',     category: 'appliances', svgContent: APPLIANCE_SYMBOLS.water_heater,    defaultWidth: 60,  defaultHeight: 60,  wallAttachable: true  },
  { id: 'range_hood',     name: 'Range Hood',       category: 'appliances', svgContent: APPLIANCE_SYMBOLS.range_hood,      defaultWidth: 90,  defaultHeight: 55,  wallAttachable: true  },
];

const DEVICES: AssetDefinition[] = [
  { id: 'light_ceiling',  name: 'Ceiling Light',   category: 'devices', svgContent: DEVICE_SYMBOLS.light_ceiling,  defaultWidth: 40,  defaultHeight: 40,  wallAttachable: false, suggestEntityDomain: 'light'  },
  { id: 'light_floor',    name: 'Floor Lamp',      category: 'devices', svgContent: DEVICE_SYMBOLS.light_floor,    defaultWidth: 30,  defaultHeight: 30,  wallAttachable: false, suggestEntityDomain: 'light'  },
  { id: 'thermostat',     name: 'Thermostat',      category: 'devices', svgContent: DEVICE_SYMBOLS.thermostat,     defaultWidth: 30,  defaultHeight: 50,  wallAttachable: true,  suggestEntityDomain: 'climate'         },
  { id: 'motion_sensor',  name: 'Motion Sensor',   category: 'devices', svgContent: DEVICE_SYMBOLS.motion_sensor,  defaultWidth: 25,  defaultHeight: 25,  wallAttachable: true,  suggestEntityDomain: 'binary_sensor'   },
  { id: 'door_sensor',    name: 'Door Sensor',     category: 'devices', svgContent: DEVICE_SYMBOLS.door_sensor,    defaultWidth: 20,  defaultHeight: 40,  wallAttachable: true,  suggestEntityDomain: 'binary_sensor'   },
  { id: 'camera',         name: 'Camera',          category: 'devices', svgContent: DEVICE_SYMBOLS.camera,         defaultWidth: 40,  defaultHeight: 25,  wallAttachable: true,  suggestEntityDomain: 'camera'          },
  { id: 'smoke_detector', name: 'Smoke Detector',  category: 'devices', svgContent: DEVICE_SYMBOLS.smoke_detector, defaultWidth: 30,  defaultHeight: 30,  wallAttachable: false, suggestEntityDomain: 'binary_sensor'   },
  { id: 'light_switch',   name: 'Light Switch',    category: 'devices', svgContent: DEVICE_SYMBOLS.light_switch,   defaultWidth: 20,  defaultHeight: 30,  wallAttachable: true,  suggestEntityDomain: 'switch'          },
  { id: 'power_outlet',   name: 'Power Outlet',    category: 'devices', svgContent: DEVICE_SYMBOLS.power_outlet,   defaultWidth: 25,  defaultHeight: 25,  wallAttachable: true  },
  { id: 'speaker',        name: 'Speaker',         category: 'devices', svgContent: DEVICE_SYMBOLS.speaker,        defaultWidth: 30,  defaultHeight: 50,  wallAttachable: false, suggestEntityDomain: 'media_player'    },
  { id: 'router',         name: 'Router',          category: 'devices', svgContent: DEVICE_SYMBOLS.router,         defaultWidth: 40,  defaultHeight: 25,  wallAttachable: false  },
  { id: 'media_player',   name: 'Media Player',    category: 'devices', svgContent: DEVICE_SYMBOLS.media_player,   defaultWidth: 70,  defaultHeight: 30,  wallAttachable: false, suggestEntityDomain: 'media_player'    },
];

export const ASSET_LIBRARY: AssetDefinition[] = [...FURNITURE, ...APPLIANCES, ...DEVICES];

const _index = new Map<string, AssetDefinition>(ASSET_LIBRARY.map(a => [a.id, a]));

export function getAssetDef(id: string): AssetDefinition | undefined {
  return _index.get(id);
}

export function getByCategory(cat: AssetCategory): AssetDefinition[] {
  return ASSET_LIBRARY.filter(a => a.category === cat);
}
