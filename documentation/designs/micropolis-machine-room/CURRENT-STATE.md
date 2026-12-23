# What MicropolisCore has today

Surveyed 23 December 2026, at commit 86d991a. Where the new cabinet starts from: what is built,
what is half built, what is missing. Older notes that say otherwise
(`../micropolis-playable-game-readiness.md` lists the HUD, toolbar and click-to-build as missing)
were written before batch 1 of the playable slice landed; this one supersedes their tables.

## The engine: `packages/micropolis-engine/`

The C++ simulation (Maxis/EA, GPL-3) built with Emscripten and Embind into
`micropolisengine.{js,wasm,data}`, committed into `apps/micropolis/src/lib/` so nobody needs
Emscripten to work on the UI. `emscripten.cpp` (1,282 lines) is the whole binding surface.

What Embind exposes, by kind:

| Kind | What |
|---|---|
| `Micropolis` methods | `init loadCity simTick simUpdate generateSomeRandomCity generateMap clearMap doTool getTile setTile setFunds setSpeed setPasses setCityTax setGameLevel setCityName setYear pause resume doBudget doScoreCard doNewGame updateFunds updateMaps updateGraphs updateEvaluation updateBudget animateTiles getActiveSprites getDemands getResidentialHistory getCommercialHistory getIndustrialHistory`, the disasters (`makeMeltdown makeFireBombs makeEarthquake makeFire makeFlood setFire fireBomb`), the options (`setEnableDisasters setAutoBudget setAutoBulldoze setAutoGoto setEnableSound setDoAnimation`), random seeding, `getMapAddress/Size getMopAddress/Size` |
| `Micropolis` properties | about 100: funds, date, population by kind, score and its delta, class, averages (traffic, pollution, crime, land value), valves and caps, effects (road, police, fire), counts of stations and plants, power counts, cash flow, tax and its average, the options, the message state, `heatSteps heatFlow heatRule heatWrap` (the cellular automaton toy), `graph10Max graph120Max` |
| Overlay maps | `MapByte1 MapByte2 MapByte4 MapShort8` classes with `get set fill clear onMap worldGet worldSet getBase getTotalByteSize`: population density, traffic, pollution, crime, land value, power, rate of growth, police and fire coverage, as typed views |
| Enums | `MapTileBits EditingTool MessageNumber HistoryType HistoryScale MapType SpriteType ConnectTileCommand ToolResult Scenario ZoneType CityVotingProblems CityClass GameLevel Tiles` |
| `SimSprite` | every field of a moving sprite (train, helicopter, airplane, ship, monster, tornado, explosion, bus) |
| `ToolEffects`, `Position`, `FrontendMessage` | the tool machinery: a tool computes its effects, then they are applied if funds allow; messages from tools to the front end |
| `Callback` | 35 calls from the engine up to the UI, listed below |

The callbacks (`callback.h`, `apps/micropolis/src/lib/wasm/callbacks.ts`): `autoGoto
didGenerateMap didLoadCity didLoadScenario didLoseGame didSaveCity didTool didWinGame didntLoadCity
didntSaveCity makeSound newGame saveCityAs sendMessage showBudgetAndWait showZoneStatus
simulateRobots simulateChurch startEarthquake startGame startScenario updateBudget updateCityName
updateDate updateDemand updateEvaluation updateFunds updateGameLevel updateHistory updateMap
updateOptions updatePasses updatePaused updateSpeed updateTaxRate`. These are the descendants of
the Tcl `UI*` hooks (`UISetFunds`, `UIUpdateBudget`...) and of the messages `sim` sent to
HyperLook. They are the one place the engine speaks first, so every front end (Svelte, Tcl,
NeWS, JSON) is an implementation of this list.

**Gaps in the binding** that the full UI will need, to check one by one against `micropolis.h`:
the budget's funding percentages and requests (road, police, fire), the evaluation's problem
votes and order (`problemVotes`, `problemOrder`: what the public thinks is wrong), the history
arrays for crime, pollution, money and the 120-year scale (only R, C, I histories have getters),
`doTool` with drag semantics (the classic tools draw lines and fill as you drag), the scenario
start, saving a city to bytes, the "Mop" overlay format. Most are a line each in `emscripten.cpp`.

## The app: `apps/micropolis/`

SvelteKit 2, Svelte 5 runes, Vite 5, `adapter-static`, published to micropolisweb.com only when
the "Build Wasm Library with Emscripten" workflow runs with deploy checked. **That site stays as
it is; the cabinet is built beside it, not in place of it.**

The game page is `/play/micropolis`, one component, `MicropolisView.svelte`, which stacks:

| Layer | File | State |
|---|---|---|
| Tool palette | `Toolbar.svelte`, `gameTools.ts`, `ToolState.svelte.ts` | built: 16 tools in groups (inspect, clear, transport, zones, civic, major), costs from `gCostOf[]`, keyboard shortcuts, the active tool and the hovered tile as runes |
| The map | `TileView.svelte` (889 lines) | built: pan and zoom (mouse, keys with a ramp), click and drag to apply the tool through `poke.doTool`. Uses the **canvas** renderer on purpose ("playable batch 1"); WebGPU exists in the package and is not chosen here |
| Sprites | `sprites/SoftwareSpriteLayer.svelte`, `syncEngineSprites.ts`, `spriteRegistry.svelte.ts`, `classicPack.ts` | built: engine sprites read with `getActiveSprites` each frame and drawn as DOM sprites; an atmospheric layer for scalar overlays (`layers/`, colormaps); a skywriting plugin that writes milestones in the sky |
| Tool cursor | `input/CursorLayer.svelte`, `viewportTileFrame.ts` | built: the tool's footprint under the pointer, as a "presence" with a player id, ready for several players |
| Input | `input/MapGestureController.ts`, `VirtualPointerController.ts`, `pointer.svelte.ts`, `PointerGrabToggle.svelte` | partly built: the virtual pointer (pointer lock, a drawn cursor) of `../virtual-pointer-and-pie-cursors.md` |
| HUD | `GameHud.svelte` | built: funds, date, population, demand |
| Query | `ZoneStatusPanel.svelte` | built: the engine's `showZoneStatus` shown as a panel |
| Budget | `BudgetModal.svelte` | minimal: accept, auto-budget switch. No funding sliders, no numbers |
| Messages | `MessageOverlay.svelte`, `engineMessages.ts` | built: the engine's advisories as text |
| Help | `HelpModal.svelte`, `helpShortcuts.ts` | built: the keys |
| Pie menu | `PieMenu.svelte` (1,629 lines) | the **old** stub, mostly commented out. Superseded by `@micropolis/pie`, below; not yet used in the game |

**Not there at all:** the map overview window, graphs, evaluation, the disasters menu, file
dialogs (load, save, scenarios, new city), options, the editor at other zooms in more than one
window, notices with pictures, sound (`makeSound` is a no-op), the date-and-speed control as a
control, any window but the one.

### The reactive façade: `MicropolisReactive.svelte.ts`

This is where the interface is glued on, and it is the piece to keep and grow. One module of
`$state` runes, fed by a singleton object passed to Embind as the `JSCallback`. It offers:

- getters for each scalar (`totalFunds`, `cityYear`, `demandR`, ...), reactive in any component;
- **revision counters** (`mapRevision`, `budgetRevision`, `evaluationRevision`,
  `historyRevision`, `mapCameraRevision`) that a component reads to know when to pull the data
  behind them, so big arrays are never copied into runes;
- `peek` (fresh reads of ~25 scalars and a tile), `poke` (mutations through Embind that bump the
  right revisions), `memory` (the map and overlay `Uint16Array` views straight onto the WASM heap,
  their byte addresses, bounds);
- `getSnapshot()`, a plain object for JSON, MCP and tests.

Its limits, which the cabinet has to fix:

- It is **one module-level singleton**: one engine, one city per page. The engine itself holds one city per loaded module: a second `Micropolis` in the same module crashes when its callback is set (CABINET.md, known limits), so several cities need several copies of the module. A cabinet wants several
  machines on a page (two cities side by side, a city in a Snap! sprite, a viewer of a remote
  city). It has to become a class, `new CityModel(engine)`, with the singleton as one instance.
- The callback handlers drop most arguments (`makeSound`, `didTool`, `startEarthquake`, `autoGoto`
  are mostly empty or bump a counter). The cabinet needs them as **events** too, on a stream that
  the recorder, the scripting layer and other players can subscribe to.
- `MicropolisSimulator.ts` owns the tick loop with `setInterval` and a speed table
  (`keyFramesPerSecondValues`, `keyPassesValues`). The Machine Room has its own clock and
  scheduler for machines; the cabinet's simulator should be stepped by it.

### The command bus: `@micropolis/commands`, on `@micropolis/stream`

Every action is a command on one bus (`packages/commands`, shared with the Machine Room): an id
(`sim.toggle-pause`, `view.zoom-in`, `tax.increase`, `tool.apply`...), typed arguments (from which
MCP schemas, usage lines and command-line parsing are made), a source (`button`, `keyboard`,
`pointer`, `pie-menu`, `llm`, `chat`, `script`, `replay`), a risk level, an LLM policy and
approval, proposals, preview, undo, shortcuts and aliases. `CommandLog` records each command as an
event on `@micropolis/stream` (`[tick, "command", "do", id, args, source, actor]`) in simulator
ticks, and `commandSink` replays them. The app's bus, log and MCP surface are in
`apps/micropolis/src/lib/commands.ts`; its commands in `micropolisCommands.ts`. Map editing goes
through `tool.apply`. The plan and decisions: `EVENTS.md`.

## The packages the cabinet reuses

| Package | What it is | Use in the cabinet |
|---|---|---|
| `@micropolis/city` (`packages/city`) | Pure TypeScript: constants, `.cty`/`.mop` read and write byte for byte, analysis, text maps, metadata (tools, disasters, levels, overlays, string tables), **the shared `SimCity` API**, `FileCity`, `RemoteCity`/`serveCity` (JSON lines), `ChatAgent` | The cabinet's model speaks `SimCity`; the HyperLook adaptor and the JSON protocol are built on `RemoteCity`. WWSFF already builds this package |
| `@micropolis/pie` (`packages/pie`) | Pie menus in layers: shape, layouts, contents, a DOM-free tracker, `PieMenu.svelte`; linear menus, info items read aloud, check and radio items, edge slide, colour profiles, previews while you point | The tool pies, the query pie, the disaster pie, the overlay pie. Already used across the Machine Room |
| `@micropolis/tile-renderer` | `createMapTileRenderer` (WebGPU, canvas; WebGL opt-in, frozen), tile sets, overlays, viewport | The map views. The cabinet should use WebGPU by default, and draw several views of one city from one upload of the map |
| `@micropolis/render-core` | WebGPU device, holodeck stage (a z-buffered frame graph with object-id picking), `MapViewport`, display lists, frame layout, measurement, software raster | The common renderer under the map, sprites, cursors and pies (`../unified-webgpu-renderer.md`, `../render-core-package.md`) |
| `vitamoo`, `mooshow`, `sims-io` | Sims characters and animation on WebGPU | Later: Sims walking in the city, mayors as characters (`../soul-city.md`) |

## Design notes already in this repo that this project carries out

Read these, do not repeat them:

- `../one-simcity-api.md`: the shared API, the wire protocol, **HyperLook SimCity on WASM
  Micropolis** (the `sim` messages, the open questions about the wire format, shared canvases
  and the connection), the portability circle.
- `../../notes/machine-room-sparcstation.md`: the SPARCstation, its NeWS workstation, both 1990s
  Unix SimCitys on it, where MicropolisCore touches it.
- `../simcity-tool-palette-design.md`: the tool pie hierarchy and the "totem pole" palette that
  maps the pies (tools of different shapes, pairs side by side, not a grid).
- `../GONZO-UI-MANIFEST.md`, `../../notes/PIE-TAB-WINDOWS.md`: pies, tab windows, stacks,
  overlays.
- `../callback-interface-roadmap.md`, `../wasm-bridge-and-testing-trajectory.md`: the bridge.
- `../unified-webgpu-renderer.md`, `../render-core-package.md`, `../map-compositing-and-measurement.md`.
- `../lockstep-multiplayer.md`, `../micropolis-role-sheets.md`, `../command-path-collaboration-modes.md`:
  playing together, roles, advisors.
- `../pie-menus-in-the-world.md`, `../safe-triangle-and-pie-menus.md`,
  `../virtual-pointer-and-pie-cursors.md`, `../tile-functions.md`.
