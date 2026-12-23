# What the cabinet plugs into

The Machine Room lives in [WillWrightShowForFood](https://github.com/SimHacker/WillWrightShowForFood)
(WWSFF), checked out beside this repository: the emulators and tools in `packages/cabinet`, the
site and its machine pages in `apps/ties` (SvelteKit, Svelte 5 runes, JavaScript with JSDoc
types; the packages are TypeScript built to `dist/`). Surveyed 23 December 2026. Paths below are
in WWSFF.

## How a machine joins the room

There is no machine interface type to implement yet. SKETCHPAD.md promises "one small interface,
worked out on Sketchpad first" for engines that are not CPU emulators (Sketchpad, Micropolis,
Snap!, SqueakJS). Micropolis is the second such engine, so it is where that interface gets
written down. Today a machine is:

1. **A catalog entry** in YAML. Programs that run in the browser with no old machine under them
   go in `packages/cabinet/web/catalog.yml`:
   ```yaml
   - id: micropolis
     path: applications/micropolis
     runs: { machine: micropolis }
     was: [simcity]
     # picture, tags, description, guide, intro, inputs ...
   ```
   `apps/ties/src/lib/catalog.js` gathers every `catalog.yml`; `routes/machine/[...path]` renders
   each entry in `CatalogShell.svelte` (tree, intro, guide, picture, machine). `inputs` are values
   settable from the URL (a city, a scenario, a seed, a skin).
2. **A frame** in `apps/ties/src/lib/machines.js`: `micropolis: { title, fresh: false, adapter:
   () => import('./machines/MicropolisMachine.svelte') }`.
3. **The adapter component**, props `{ entry, values }`. It builds the page from the room's parts:
   - places on the outline: `shelf.places = [{id, title, hint, group, essential?}]` (`shelf.svelte.js`),
     each rendered as an `Outline.svelte` node, ordered by `outline-order.svelte.js`, detachable
     into a window (`NodeWindowHost.svelte`);
   - the toolbar: `bar.offer(id, label, snippet, kind, defaultPinnedIn)` (`toolbar.svelte.js`,
     `MachineToolbar.svelte`, `PlacesPie.svelte`);
   - the room's standard places: viewer (`WebPanel`), guide (`GuideDoc`), videos, tape
     (`TapePanel`), snapshots (`SnapshotsPanel`), pie guide, prefs, about;
   - page state that recordings replay: `pagePart(id, get, set)` (`page-state.svelte.js`);
   - an input stack: `stackFor(name)` (`input-stack.js`, devices in `packages/cabinet/input/`).

## Sketchpad, the template

Alex Warth's TypeScript Sketchpad (MIT) was wrapped without changing it. Files:
`apps/ties/src/lib/machines/SketchpadMachine.svelte` (835 lines), `lib/sketchpad/port.svelte.js`
(the one way in), `read.js` (reads his live objects from outside), `act.js` (commands), `pies.js`
(`rootPie`, `thingPie` with `pie()` from `@micropolis/pie`), `tools.js`, `videos.js`; the guide
`packages/cabinet/guides/sketchpad.md`; the design `packages/cabinet/SKETCHPAD.md`.

What it does, and what Micropolis does instead:

| Sketchpad | Micropolis |
|---|---|
| His built program runs unchanged in an iframe; the port is injected before his module | The engine is ours: it runs in the page as a WASM module, no frame needed |
| `Port.install` patches the frame's `requestAnimationFrame`, clock and event listeners so a recording replays exactly | The CityModel's clock is the room's: the engine is stepped by ticks, and the engine is deterministic given its seed and the commands (`../lockstep-multiplayer.md`) |
| `look(win)` polls his objects every 100 ms into runes | The engine's callbacks feed runes directly; big data is read from heap views on revision |
| `port.command(name, ...args)` is the single funnel, so it records | `city.do(id, args)`, the command list, the same rule |
| Right press opens `PieMenu` with items `{label, about, action, submenu, disabled, preview}` | The same, for tools, tiles, overlays, disasters (UI-INVENTORY.yml) |
| Snapshot: `sketchpad.json` (his `exportState`) plus settings | Snapshot: the `.cty` (or `.mop`) bytes plus the page's state; the engine's RNG seed and tick so replay agrees |
| Recording starts by loading his program afresh, since his undo history isn't saved | Recording starts from the snapshot; commands stamped with the city's tick |

## What the room gives for free

The catalog entry and its URL, the outline with places and their order, the pinned toolbar, pie
preferences, snapshots on the person's own storage (OPFS, `snapshot-shelf.js`, zip files from
`packages/cabinet/src/save/`), record and replay (`@wwsff/cabinet/stream`: `Tape`, `Stream`, events
`[cycle, device, ...]`; `machine-tape.svelte.js`), the viewer panel, guide documents, video series,
credits (`CREDITS.yml`) and pictures, input devices (Engelbart's mouse and keyset, gamepads, hand
tracking), and pie menus everywhere.

## What it does not have yet, that Micropolis needs

- **No shared tile engine, sprite engine or WebGPU renderer** in WWSFF. MicropolisCore's
  `render-core` and `tile-renderer` would be the first; DEVICES.md already plans "SimCity map from
  Micropolis's tile renderer" as a display device.
- **Window modes**: only the outline exists; tabs, tiling and overlapping windows are planned
  (WEBTOP.md, ROADMAP §18). Micropolis needs several editors and a map at once, so it pushes this.
- **No MCP server** yet: the tool list carries MCP schemas (`packages/cabinet/src/tools/tool.ts`:
  `Tool {name, aliases, about, args, run, text}`, `schemaOf`), surfaced by the `mx` CLI
  (`scripts/mx.mjs`). TOOLS.md says each machine "says what it can do, and `mx ls` lists it";
  Micropolis adds its city's calls.
- **No host-call card on the Apple.** The nearest hook is the 2651 serial card (`$CE00`, slot 4
  space) that Don's Forth terminal uses, and `Line`, `cable()`, `plug(a, b)` in
  `packages/cabinet/src/lines/line.ts`: plug the card's line into the city's JSON-lines link and
  AppleSoft or Forth can drive a city today, as text. A Korz slot that traps a `JSR` could be a
  faster card later.

## How the repos are joined

WWSFF depends on MicropolisCore packages by path to the sibling checkout:
`"@micropolis/city": "link:../../../MicropolisCore/packages/city"` and the same for
`@micropolis/pie`, in `apps/ties/package.json` (city also in `packages/cabinet` and
`packages/simcitynet`). `apps/ties/vite.config.js` allows the city package in `server.fs.allow`.
A new package (`@micropolis/ui`, `render-core`, `tile-renderer`, the engine) needs a `link:`
dependency and an `fs.allow` entry; the WASM and data files need to be served. The site build
clones MicropolisCore beside WWSFF if missing (`scripts/lib/micropoliscore.sh`).

## SimCity already in the room

- `@wwsff/simcitynet` (`packages/simcitynet`): SimCity for X11's Tcl over any byte port, as the
  shared `SimCity` API (`SimCityTcl`, `SimCityCity`, `SimCityPort`). SimCity for X11 on the
  emulated SPARCstation dials the room's virtual host Titan (192.168.60.1, port 7777) and speaks a
  line protocol; files come back on a second connection.
- The machine link (`packages/cabinet/src/link/link.ts`): JSON lines `{id, op, ...}` with roles
  viewer, player, owner, and `city.*` ops; `LinkMachine.simcity()` returns any `SimCity`.
- Catalog entries: `simcity-hyperlook` (HyperLook SimCity with the real `sim` binary on the
  SPARCstation), `simcity-hyperlook-detroit`, `simcitynet-x11`, `simcity-x11-two`, `hyperlook`,
  `pizzatool`; guides `sparc-hyperlook.md`, `multi-player-simcity.md`.
- Plans: SIMCITYNET.md (the layers, ending in lockstep Micropolis rooms and Soul City),
  VIRTUAL-NETWORK.md, LINES.md ("SimCity as a service"), PLAYING-TOGETHER.md, and ROADMAP §17,
  **the Micropolis CPU**: the engine as a cabinet machine whose 16 simulation phases are slots
  (rungs: `wasm`, `switch`, `interpret`, `resolve`, `compile`), with Gingold's diagrams bound to
  the slots. Its step 2, "the `wasm` rung as a cabinet machine page, with the map drawn by
  MicropolisCore's tile renderer", is stage 1 of `PLAN.md` here.
- ARCHITECTURE-AND-LINEAGE.md, "Wrapping engines that already exist": a thin wrapper supplying
  `step()`, state as memory or device properties, events as device events.
