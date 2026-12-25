# How the map is drawn, and the plan for one WebGPU renderer

## How the Micropolis map is drawn today

The simulator is the original SimCity C++ engine compiled to WebAssembly
([packages/micropolis-engine](../../packages/micropolis-engine/)). Its map is a 120 by 100 array
of 16-bit cells in WebAssembly memory ([map_type.h](../../packages/micropolis-engine/src/map_type.h)). The low 10 bits of each cell pick one of 960 tile images;
the upper bits are flags the simulator uses. A second array of the same size, called the mop,
holds a tile set number for each cell, so every cell can be drawn in a different style. The web
app reads both arrays in place, through typed array views on the WebAssembly heap, with no copying
in JavaScript ([MicropolisSimulator.ts](../../apps/micropolis/src/lib/MicropolisSimulator.ts)).

The tile art is one image, [all.png](../../apps/micropolis/src/lib/images/tilesets/all.png):
512 pixels wide and 5120 tall, ten tile sets stacked one above the other (Classic, Monochrome,
Asia, Earth, Future, Medieval, Moon, Snow, Wild West, Motherboard; the list is in
[tileSets.ts](../../apps/micropolis/src/lib/tileSets.ts)). Tiles are 16 by 16 pixels, 32 to a
row. A set needs only 30 rows for its 960 tiles but takes 32 rows (512 pixels) in the image, so
the renderers are told `rowsPerSet: 32` rather than working it out from the tile count. The row
of a tile in the atlas is `tile / 32 + set * rowsPerSet`.

[TileView.svelte](../../apps/micropolis/src/lib/TileView.svelte) owns the map canvas. It calls
`createMapTileRenderer` from [packages/tile-renderer](../../packages/tile-renderer/), which tries
backends in order and returns the first that works:

- WebGPU ([WebGPUTileRenderer.ts](../../packages/tile-renderer/src/WebGPUTileRenderer.ts)) is
  the default. Each frame it uploads the map and mop arrays as two small 16-bit textures and
  draws one full-screen quad. The fragment shader works out which map cell each screen pixel
  falls in, looks up the cell's tile number and tile set, and samples that tile from the atlas.
  Past the map's edge it draws plain dirt, so the view can be centred anywhere. Zoomed far out,
  it jitters the sample point inside each pixel's footprint from frame to frame, so moving
  traffic averages out instead of shimmering as moiré.
- WebGL 2 ([WebGLTileRenderer.ts](../../packages/tile-renderer/src/WebGLTileRenderer.ts)) is next,
  for browsers without WebGPU (Safari before 26, for one). Its shaders are the WebGPU shaders in
  GLSL, line for line: tiles, quads and frames, drawn in the same order on one canvas, so it draws
  the same pixels as WebGPU.
- Canvas 2D ([CanvasTileRenderer.ts](../../packages/tile-renderer/src/CanvasTileRenderer.ts)) is
  last, for browsers with neither. It renders the visible view on the CPU with
  `renderMicropolisMapSoftware` from
  [render-core's software rasterizer](../../packages/render-core/src/raster/software.ts), keeps
  the result, and renders it again only when the map or the view changes. The same rasterizer
  runs in Node for exports, with no GPU.

A browser may offer a backend that then fails to start, such as WebGPU with no adapter. TileView
then tries the next one on a fresh canvas, since a canvas gives out one kind of context only.
`?renderer=webgl` (or `canvas`, `webgpu`) in the URL puts one first. All three use the same atlas
layout, including `rowsPerSet`.

Every backend draws the layers over the tiles itself, after the tiles, from the same numbers
([mapOverlays.ts](../../packages/tile-renderer/src/overlay/mapOverlays.ts)):
SimCity's sprites (train, helicopter, plane, ship, monster, tornado, explosions) and any extra
layers as textured quads ([overlayGpu.ts](../../packages/tile-renderer/src/overlay/overlayGpu.ts)),
then the tool cursor as a nine-slice frame around the tiles a tool will change
([frameGpu.ts](../../packages/tile-renderer/src/overlay/frameGpu.ts)), then the mouse pointers,
local and remote. WebGL draws them with the same shaders in GLSL; Canvas 2D paints them with
[overlayCanvas.ts](../../packages/tile-renderer/src/overlay/overlayCanvas.ts), which decides
each pixel of a frame as the frame shader does.

Pie menus are not drawn by the renderer. They are a Svelte component that draws SVG over the
canvas ([PieMenu.svelte](../../packages/pie/src/PieMenu.svelte)). While a pie is open, TileView
stops drawing the pointer in the renderer and the pie draws it on top of itself.

Pan and zoom go through `MapViewport`
([MapViewport.ts](../../packages/render-core/src/viewport/MapViewport.ts)), which converts
between screen pixels, map tiles and world pixels (the engine's own coordinates, which sprites
use). Every backend uses it, so a click maps to the same tile whichever one is drawing.

## What else draws with WebGPU in this repo

[VitaMoo](../../packages/vitamoo/) plays The Sims 1 characters and their animations in the
browser ([vitamoo.space](https://vitamoo.space)). Its renderer
([renderer.ts](../../packages/vitamoo/vitamoo/renderer.ts)) opens its own WebGPU device and draws
skinned character meshes, with the skinning and animation done in compute shaders. It also
writes an object ID for every pixel into extra render targets, so `readObjectIdAt(x, y)` can say
which character or object is under the mouse. [mooshow](../../packages/mooshow/) is the runtime
around that renderer: camera, stage, picking and input. Its current state is in
[webgpu-renderer-status.md](../vitamoo/webgpu-renderer-status.md).

[packages/render-core](../../packages/render-core/) holds the pieces both sides share:
`MapViewport`, the render description schema, display list types, pick ID types, the software
rasterizer, and `HolodeckStage`. "Holodeck" is the name the Sims 1 team gave its layered 2.5D
renderer, and the code uses it for the shared compositor. `HolodeckStage` exists: it creates a
WebGPU device on a canvas, keeps a depth buffer and pick render targets, sorts plugins by layer,
calls each plugin's `render`, and answers `readObjectIdAt` and layout queries from DOM overlays.
No app draws through it yet. TileView uses `WebGPUTileRenderer` directly, and VitaMoo uses its own
renderer.

So today there are two separate WebGPU renderers with two devices: one for the city map, one for
Sims characters.

## The plan: one device for everything

The goal is one WebGPU device per canvas, with one depth buffer, one set of pick targets and one
frame loop, drawing city maps, Sims lots (terrain, floors, walls, roofs), characters, sprites,
cursors and pie menus. Clicking a tile, a Sim, a wall or a pie slice would then go through the
same `readObjectIdAt` call. This matters for [Soul City](soul-city.md), the plan to run
Micropolis and The Sims together, where a city map and a Sims lot share a screen.

Nothing below this point is built yet unless it says so.

### Packages

| Package | Today | Planned |
|---------|-------|---------|
| [render-core](../../packages/render-core/) | Shared viewport, schemas, pick types, software rasterizer, `HolodeckStage` shell | Runs the display list for every plugin |
| [vitamoo](../../packages/vitamoo/) | Own WebGPU device; character meshes, GPU skinning, picking | Character drawing becomes a plugin on the shared stage |
| [mooshow](../../packages/mooshow/) | Character stage, camera, picking, input | Produces character entries for the display list |
| [tile-renderer](../../packages/tile-renderer/) | The three map backends above, sprite and cursor overlays | WebGPU map shader moves into a map plugin; Canvas and software paths stay as fallbacks |
| micropolis-render | Does not exist | Map and sprite plugins for the shared stage |
| [micropolis-engine](../../packages/micropolis-engine/) | The simulator, map and mop arrays, sprite list | Unchanged |

The interactive shared stage will be WebGPU only. Canvas and WebGL will not implement
`HolodeckStage`. They stay as they are now: ways to draw a map where WebGPU is missing, and the
software rasterizer for headless export and tests.

### Draw order

One camera per canvas: orthographic and top-down for the city, perspective for a Sims lot. Layer
numbers are the `HolodeckLayer` values in
[holodeck/types.ts](../../packages/render-core/src/holodeck/types.ts); lower draws first.

| Layer | Value | What |
|-------|-------|------|
| Terrain | 10 | Ground under a lot |
| Floor | 20 | Floor tiles |
| Walls | 30 | Walls, then roofs |
| Micropolis map | 40 | The city tiles, as a ground layer or top-down |
| Props | 50 | Objects on a lot |
| Characters | 60 | Skinned Sims |
| Micropolis sprites | 65 | Train, helicopter, monster, tornado |
| World feedback | 70 | Hover highlight, selection |
| Tool cursor | 71 | Nine-slice frame around the tiles a tool will change |
| Pie menu backdrop | 90 | Dimmed, desaturated scene behind an open pie |
| Pie menu | 100 | Slices, shadow, head in the centre |
| HUD | 110 | Screen-space controls |
| Pointers | 115 | Mouse pointers, local and remote |

Speech and thought bubbles may stay in the DOM or become screen-space entries; see
[ui-overlay-encyclopedia.md](../vitamoo/ui-overlay-encyclopedia.md).

### Pick IDs

Every clickable draw writes `(idType, objectId, subObjectId)` into the pick targets. The app maps
the result back to a Sim, an object, a map cell or a pie slice. These values are defined as
`HolodeckIdType` in [holodeck/types.ts](../../packages/render-core/src/holodeck/types.ts):

| `idType` | Meaning |
|----------|---------|
| 0 | Nothing, background |
| 1 | Character (`subObjectId` is the body mesh) |
| 2 | Object or prop |
| 3 | Wall |
| 4 | Floor tile |
| 5 | Terrain |
| 6 | Selection marker (the Sims plumb bob) |
| 7 | Micropolis map cell |
| 8 | Micropolis sprite |
| 9 | UI: pie slice, toolbar, query button |

VitaMoo's renderer does not use these numbers yet. It has its own `ObjectIdType` in
[renderer.ts](../../packages/vitamoo/vitamoo/renderer.ts), with the same kinds numbered 16 to 21
(character 16 through plumb bob 21); [mooshow](../../packages/mooshow/) currently picks only
characters and plumb bobs. The two tables have to be merged before both draw on one stage. The map
renderer does not write pick IDs at all; TileView turns a click into a tile with
`MapViewport.screenToWorldTile`.

### Plugins and the display list

A plugin is an object with an `id`, a `layer`, and `render(ctx)`, plus optional `initialize`,
`resize`, `measure` and `dispose`. That interface exists in
[holodeck/types.ts](../../packages/render-core/src/holodeck/types.ts). The planned addition is
`collect()`, which returns display list entries for the stage to draw, instead of each plugin
encoding its own draws.

Display list entries come in four kinds, from VitaMoo's
[display-list.ts](../../packages/vitamoo/vitamoo/display-list.ts) and render-core's
[display-list/types.ts](../../packages/render-core/src/display-list/types.ts):

| `kind` | Used for |
|--------|----------|
| `static` | Terrain, floors, walls, roofs, props, map cells, sprites, plumb bobs |
| `skinned` | Sims bodies and accessories, and the head in the centre of a pie menu |
| `ui` | Full-screen desaturation, pie slices and shadow, HUD, in screen coordinates |
| `frame` | Nine-slice borders for the tool cursor and window chrome ([ui-frame-nine-slice.md](ui-frame-nine-slice.md)) |

Planned plugins, roughly in the order of
[webgpu-renderer-design.md §4](../vitamoo/webgpu-renderer-design.md#4-implementation-order):

1. Environment: terrain and floors.
2. Architecture: walls and roofs.
3. Micropolis map: the map and mop arrays and the tile atlas, reusing the WebGPU tile shader and
   its uniforms, writing pick type 7.
4. Micropolis sprites: the engine's sprite list, placed through `MapViewport`.
5. Characters: VitaMoo's existing character pipeline.
6. Interaction: hover, selection and click feedback.
7. Pie menu (below).
8. Floor grid feedback: grid lines and zone tint over the map.
9. Speech bubbles.

### The map inside the shared stage

| Mode | Camera | How the map draws |
|------|--------|-------------------|
| City (playing Micropolis) | Orthographic, `MapViewport` pan and zoom | Top-down tile pass, as now |
| Sims lot | Perspective Sims camera | The map as a ground layer under walls and characters |
| Catalog preview | Browser or headless Chromium | The same plugins; software raster only where there is no GPU |

Sprites stay in world pixels, the engine's coordinates, and are converted through
`MapViewport.worldPixelToScreen`, so they line up with the tiles without being part of the tile
shader. A shared `HolodeckViewport` type, `MapViewport` plus a 3D camera, is planned so plugins
get one object for both modes. Plugins that DOM overlays need to line up with answer layout
queries through `measure()`; see
[map-compositing-and-measurement.md §3](map-compositing-and-measurement.md#3-holodeck-measurement-api).

### Pie menus on the GPU

The Sims draws its pie menu over a dimmed, desaturated copy of the scene, with the selected Sim's
animated head in the centre. The plan is to do the same as ordinary display list entries on the
overlay layers, following
[webgpu-renderer-design.md §3.9](../vitamoo/webgpu-renderer-design.md#39-pie-menu) and
[ui-overlay-encyclopedia.md](../vitamoo/ui-overlay-encyclopedia.md):

1. A full-screen quad that samples the finished scene and desaturates it.
2. A radial fade at the edge of the menu, with no depth write.
3. A soft drop shadow under the menu.
4. The slices, each writing pick type 9.
5. The Sim's head as a `skinned` entry, centred in the menu.

Svelte would still handle layout and input; the GPU would draw the pixels and pick IDs. Until
then pie menus stay as the SVG component described above.

## 7. Fallback raster (not the product GPU path)

In the browser the shared stage is WebGPU. In Node, maps and their software overlays are drawn by
`renderMicropolisMapSoftware`
([map-compositing-and-measurement.md](map-compositing-and-measurement.md)), so a server can make
images without a GPU. Graphics are uploaded from the client only after the user approves them.

Where a browser has no WebGPU, the map falls back to Canvas, and other views to a software export
or a static preview. There will be no WebGL version of the shared stage. Headless Chromium batch
jobs should use WebGPU in the browser when the machine has a GPU.

## Phases

| Phase | Work | Status |
|-------|------|--------|
| A | `MapViewport`, `createMapTileRenderer`, WebGPU and Canvas map backends | Done |
| B | VitaMoo characters on WebGPU, with picking and GPU skinning and animation | Done ([webgpu-renderer-status.md](../vitamoo/webgpu-renderer-status.md)) |
| C | `HolodeckStage` running display lists: sort by layer, draw `static`, `skinned` and `ui` entries | Stage shell and plugin interface done; display list not started |
| D | Environment plugin: terrain, floors, floor grid feedback | Not started |
| E | Micropolis map plugin: move the WebGPU tile shader onto the shared device | Not started |
| F | Micropolis sprites plugin, hover and selection | Not started (sprites and cursor are drawn today inside `WebGPUTileRenderer`) |
| G | Pie menu plugin: desaturation, fade, shadow, head | Not started |
| H | TileView draws through `HolodeckStage` instead of its own tile canvas | Not started |
| I | [vitamoospace](../../apps/vitamoospace/) lot view on one canvas with everything | Characters in progress; environment not started |

When this is done there should be one WebGPU device per interactive canvas, one picking path for
everything clickable, a pie menu over a desaturated scene with a live head that does not break
depth order, and city and lot views that share `MapViewport` and differ only in camera and
plugins.

## Related documents

| Document | About |
|----------|-------|
| [webgpu-renderer-design.md](../vitamoo/webgpu-renderer-design.md) | VitaMoo's WebGPU design: layering, object IDs, shaders, display list, implementation order |
| [webgpu-renderer-status.md](../vitamoo/webgpu-renderer-status.md) | What VitaMoo's renderer does today |
| [ui-overlay-encyclopedia.md](../vitamoo/ui-overlay-encyclopedia.md) | Pie shadow and fade, selection marker, speech bubbles |
| [render-core-package.md](render-core-package.md) | What render-core is for |
| [map-compositing-and-measurement.md](map-compositing-and-measurement.md) | Software and WebGPU paths, overlay layers, layout queries |
| [renderer-plugin-roadmap.md](renderer-plugin-roadmap.md) | Wiring into the Micropolis app, fallbacks, to-do list |
| [virtual-pointer-and-pie-cursors.md](virtual-pointer-and-pie-cursors.md) | Drawn pointers, pie behaviour, autoscroll, other players' cursors |
| [ui-frame-nine-slice.md](ui-frame-nine-slice.md) | Nine-slice frames for the tool cursor and window chrome |
| [simcity-tool-palette-design.md](simcity-tool-palette-design.md) | The tool palette and tool pie menus |
| [piecraft/README.md](piecraft/README.md) | Research on pie menus that can be edited while running |

GPU details belong in [webgpu-renderer-design.md](../vitamoo/webgpu-renderer-design.md); how the
packages fit together belongs here.
