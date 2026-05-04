# Doodle Plan

A Home Assistant custom card for creating interactive, comic-pastel floorplans — draw rooms, place furniture, and bind live sensor/device data directly onto your floor layout.

![Doodle Plan](https://img.shields.io/badge/HA-Custom%20Card-blue) ![Version](https://img.shields.io/badge/version-0.1.0-green) ![License](https://img.shields.io/badge/license-MIT-brightgreen)

---

## Features

### Architecture Tools
- **Wall drawing** — click-chain walls into rooms; nodes connect and snap to grid (1 cm precision)
- **Locked / Unlocked nodes** — locked nodes stretch all connected walls; unlocked nodes move a single endpoint independently
- **Wall Edge Push** — drag a wall's midpoint to slide it parallel, stretching adjacent walls automatically
- **90° Snap** — walls within ±5° of a right angle lock to a perfect 90° with a visual corner indicator
- **Doors & Windows** — snap to any wall, slide along its axis, maintain fixed size when the wall is stretched
- **Auto Room Detection** — closed wall loops automatically become colored zone polygons with room labels

### Asset Library (37 symbols)
| Category | Symbols |
|---|---|
| Furniture | Sofa, Armchair, Single Bed, Double Bed, Dining Table, Chair, Desk, Wardrobe, Bookshelf, Coffee Table, TV Unit, Bathtub, Toilet, Sink |
| Appliances | Fridge, Washing Machine, Dishwasher, Oven/Stove, Microwave, AC Unit, TV, Computer, Printer, Water Heater, Range Hood |
| Devices | Ceiling Light, Floor Lamp, Thermostat, Motion Sensor, Door Sensor, Camera, Smoke Detector, Light Switch, Power Outlet, Speaker, Router, Media Player |

- Collision detection (AABB + SAT) — assets cannot be placed inside walls
- Wall-attachable assets snap to the nearest wall
- Drag-and-drop placement with a live green/red collision ghost

### Home Assistant Integration
- **Entity Binding** — bind any asset to any HA entity (lights, climate, sensors, media players…)
- **State Dot** — green/grey indicator on the asset corner for on/off state
- **Live Value Badge** — display temperature, humidity, or any sensor value directly on the asset
- **Glow Effect** — soft pastel radial glow on lights and TVs when they are active

### Interaction
- Shapr3D-style **corner scale handles** and **rotate arc** on selected assets
- **Measurement Tool** — point-to-point ruler that snaps to nodes and asset corners, displays in cm
- **Floating dimension labels** during drag (current size + distance to nearest walls)
- Scroll-wheel zoom (0.1× – 10×), middle-mouse / Alt+drag pan
- Two-finger pinch-zoom on touch devices
- **Undo / Redo** — 30-step command history (Ctrl+Z / Ctrl+Y)

### Plan Library
- Save multiple named layouts ("Winter Layout", "Renovation Plan")
- Switch, rename, and delete plans from the toolbar
- All data stored as JSON in HA's dashboard storage — no external helpers required

### Visual Identity
- **Comic-Pastel** aesthetic — 3–4 px bold outlines, rounded corners, cel-shaded fills
- Palette: Mint · Peach · Baby Blue · Lavender
- **Dark Pastel Mode** — automatically triggered when `sun.sun` is `below_horizon`; all colors transition over 0.6 s

---

## Installation

### Via HACS (recommended)

1. Open HACS → **Frontend** → **+ Explore & Download Repositories**
2. Search for **Doodle Plan** and install
3. Reload the browser

### Manual

1. Download `doodle-plan.js` from the [latest release](../../releases/latest)
2. Copy it to `/config/www/doodle-plan/doodle-plan.js`
3. In HA go to **Settings → Dashboards → Resources** and add:

```yaml
url: /local/doodle-plan/doodle-plan.js
type: module
```

4. Reload the browser

---

## Usage

Add the card to any dashboard:

```yaml
type: custom:doodle-plan-card
```

That's it. The card creates an empty plan automatically. No YAML configuration is required — everything is done through the card's own UI.

### Optional config

```yaml
type: custom:doodle-plan-card
title: "My Home"
```

| Key | Type | Default | Description |
|---|---|---|---|
| `title` | string | — | Optional label shown in the HA card editor |

All floorplan data is stored automatically inside the card's config by HA's Lovelace storage engine.

---

## Drawing a Floorplan

### Step 1 — Draw walls

1. The card opens in **Wall mode** (▬) by default
2. **Click** to place the first node
3. **Click again** to extend the wall chain
4. **Click the first node** (or a nearby existing node) to close the room loop → a colored zone polygon appears automatically
5. **Double-click** or press **Escape** to end an open chain without closing

### Step 2 — Adjust geometry

| Action | How |
|---|---|
| Move a corner | Switch to **Select (↖)**, drag a node |
| Slide a whole wall | Drag the midpoint circle that appears on hover |
| Unlock a node | Double-click a node to toggle locked ↔ unlocked |
| Delete a wall/node | Select it, press **Delete** |

### Step 3 — Add doors & windows

1. Click **Door (🚪)** or **Window (⬜)** in the toolbar
2. Hover over a wall — a ghost opening snaps to the nearest wall
3. Click to place; drag it along the wall in Select mode

### Step 4 — Place assets

1. Click **Assets (🛋)** to open the asset panel
2. Browse **Furniture / Appliances / Devices** categories or use the search box
3. Click an asset — a collision ghost follows your cursor (green = valid, red = blocked)
4. Click to drop the asset; it detects which room it's in automatically

### Step 5 — Bind HA entities

1. In **Select** mode, double-click any asset to open its config dialog
2. Search for and select an entity
3. Toggle **State dot**, **Value badge**, and **Glow** options
4. Click **Done** — the asset now reflects live state

### Step 6 — Measure

1. Click **Measure (📏)** in the toolbar
2. Click a start point (snaps to nodes and asset corners)
3. Click an end point — a permanent annotation appears with the distance in cm
4. Press **Escape** to cancel a measurement in progress

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Ctrl + Z` | Undo |
| `Ctrl + Y` / `Ctrl + Shift + Z` | Redo |
| `Escape` | Cancel current action / deselect |
| `Delete` / `Backspace` | Delete selected element |

---

## Plan Library

The **Plan Selector** dropdown (top of the card, next to the toolbar) lets you:

- **Switch** between saved plans
- **Save As** — deep-clone the active plan under a new name
- **Rename** — click the pencil icon next to any plan
- **Delete** — click the bin icon (requires at least two plans to exist)

All plans are persisted inside HA's dashboard storage as a single JSON blob. No helper entities, `input_text`, or file storage is needed.

---

## Night / Dark Mode

The card reads the `sun.sun` entity state. When `sun.sun` is `below_horizon`, the card automatically switches to its **Dark Pastel** palette:

| Color | Light | Dark |
|---|---|---|
| Background | `#fafaf7` | `#1a1a2e` |
| Mint | `#b8f5d8` | `#4a9b72` |
| Peach | `#ffd6b8` | `#9b6b4a` |
| Baby Blue | `#b8d6ff` | `#4a6b9b` |
| Lavender | `#e8b8ff` | `#7b4a9b` |
| Outline | `#2d2d2d` | `#e0d8c8` |

The transition takes 0.4–0.6 s. No configuration is needed — just make sure `sun.sun` is available in your HA instance (it is by default).

---

## Development

### Prerequisites

- Node.js 20+
- npm 9+

### Setup

```bash
git clone https://github.com/your-org/doodle-plan
cd doodle-plan
npm install
```

### Commands

```bash
npm run build     # production build → dist/doodle-plan.js
npm start         # watch mode with source maps
npm run typecheck # TypeScript type check (no emit)
```

### Project Structure

```
src/
├── index.ts                    ← entry point, customElements.define
├── doodle-plan-card.ts         ← root LitElement card
├── doodle-plan-editor.ts       ← HA visual config editor
├── types/                      ← TypeScript interfaces & JSON schema
├── engine/                     ← pure math: coordinates, geometry, graph, snap, zones, collision
├── commands/                   ← immutable mutations + 30-step undo/redo history
├── interaction/                ← pointer routing + all interaction modes
├── renderer/                   ← SVG layer renderers (grid, walls, zones, openings, assets, …)
├── assets/                     ← 37 SVG symbol definitions + asset library catalog
├── ui/                         ← Lit sub-components (toolbar, panels, dialogs)
├── ha/                         ← HA bridge (dark mode, entity helpers, config dispatch)
└── styles/                     ← CSS tokens (light + dark), comic-pastel rules
```

### Coordinate System

All floorplan data is stored in **cm**. The SVG canvas uses `1 cm = 10 SVG user units` (`SCALE = 10`) at zoom 1.0. Zoom is clamped to `[0.1, 10.0]`.

### Data Persistence

The entire floorplan state is stored as a JSON blob inside the card's Lovelace config under the `floorplans` key. Every structural change dispatches a `config-changed` CustomEvent which HA's Lovelace engine intercepts and writes to `.storage/lovelace.*`. A typical 3-bedroom layout serializes to 20–80 KB.

---

## Contributing

Pull requests are welcome. Please open an issue first for significant changes.

---

## License

MIT
