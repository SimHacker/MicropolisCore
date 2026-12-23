# The order of work

Six stages, each leaving something people can use. Stage numbers match `stage:` in
`UI-INVENTORY.yml`. micropolisweb.com is not touched by any of them: `apps/micropolis` keeps
building and deploying as it does, and can take up the shared components later, by choice.

## Stage 1: the cabinet, playable

The Micropolis machine in the Machine Room, with what the web app has today, done properly.

1. **`@hyperties/ui`**, a new package in MicropolisCore (`packages/ui`), TypeScript and Svelte 5:
   - `CityModel`, a class grown from `MicropolisReactive.svelte.ts`: one per city, runes and
     revision counters, the event stream with the callbacks' arguments kept, `do(id, args)`
     over the command list, the shared `SimCity` API of `@micropolis/city`. The web app's
     singleton becomes `new CityModel(engine)` with a shim, its tests kept passing.
   - The engine loader, usable from any page that serves the WASM and data files.
   - The skin layer: tokens as CSS custom properties, `Frame`, `Icon`, a skin as YAML; the
     `classic` and `room` skins.
   - The first components: `EditorView` (WebGPU by default, canvas fallback, several views
     sharing one map upload), `ToolPalette`, the tool pie data, `DateReadout`, `DemandGauge`,
     funds and tax readouts, `ZoneStatus`.
2. **The clock**: the model is stepped by its host (the room's scheduler, or a plain
   `requestAnimationFrame` loop in the web app), not by its own `setInterval`.
3. **Commands**: the tools, settings and disasters added to the command list; the list exported
   in the Machine Room's `Tool` shape (name, args, schema, run) so `mx` and MCP see it.
4. **In WWSFF**: the catalog entry, `machines.js`, `MicropolisMachine.svelte` with places
   (editor, palette, query, files), toolbar parts (date, funds, tax, demand, speed), snapshots
   (the `.cty` plus page state plus the tick), record and replay, the guide, credits. The
   `link:` dependencies and `fs.allow` entries for `@hyperties/ui`, `render-core`,
   `tile-renderer`; the engine's files served.
   - In the catalog, prominently, as the third of three generations side by side: HyperLook
     SimCity on NeWS, then the Tcl/Tk/X11 multiplayer SimCity, then Micropolis in the room.
   - The panels the web app shows as dialogs (budget, sound and voice) open as outliner nodes,
     each built on a panel model (`PANELS.md`).
5. **Engine binding**: tool down, drag and up; saving to bytes; the random seed for replay.

Done when: a city can be generated, built with every tool by palette, pie and key, saved,
snapshotted, recorded, replayed exactly, and played on hyperties.org/machine/.

## Stage 2: every window the earlier versions had

City chooser, overview map with overlays and editor rectangles, overlay pie, budget (complete),
evaluation, graphs, notices with live views, messages and the journal, options, disasters,
sound, help in the viewer, chalk, the tile pie, the skin chooser; skins `hyperlook`, `tk`,
`olpc`. Engine binding: budget percents and requests, problem votes and order, all histories.

Done when: everything in `LEGACY-UI-SPEC.md`'s inventory that is not left out is there, and a
person who played the Tk or HyperLook version finds every window they remember.

## Stage 3: looking inside

The inside view (Gingold's diagram, live), the city dashboard, data layers as small multiples,
the zone filter (dynamic queries), spreadsheet export and import, the object browser, scan jobs,
postcards, the console. Engine: report the phase; step a phase at a time (the Micropolis CPU's
first step in WWSFF ROADMAP §17).

## Stage 4: together

Rooms and lockstep play (`../lockstep-multiplayer.md`): one stream of commands, an engine in
every browser, checkpoints, late joiners. Presence, chat with agents, voting, roles and their
arrangements of places, watching, passing a city around (WWSFF PLAYING-TOGETHER.md). Ask dialogs.

## Stage 5: opening up the rules

Snap! blocks over the API, programmable sprites and robots, riding vehicles (bulldozer,
helicopter, plane, monster, tornado), the Apple ][ card (AppleSoft and Forth drive a city), the
rules inspector and sandbox rules, the cellular automata, the timeline with branches, the
newspaper, comparing branches.

**GOAL in this stage:** the simulator in Korz, with children adding their own slots and guards
beside the original rules (IDEAS.md, under Alan Kay; WWSFF `ROADMAP.md` §17 for the engine).

## Stage 6: the HyperLook line

As in `HYPERLOOK.md`: the modern engine behind HyperLook SimCity on the SPARCstation, both
interfaces on one city; then the stack editor; then HyperLook on Noticias in the browser; then
JSON.

Stages 5 and 6 can go in parallel with 3 and 4; stage 6 depends only on stage 1's command list
and the CityModel.

## First steps, when Don says go

1. Make `packages/ui` with `CityModel` and port `MicropolisReactive`'s tests to it; keep the web
   app working on the shim.
2. Bind tool down, drag and up and saving to bytes in `emscripten.cpp`; rebuild the engine.
3. `EditorView` on WebGPU from `tile-renderer`, two views of one city on a test page.
4. The skin layer with one component skinned two ways, to prove the conventions.
5. The WWSFF side: catalog entry, frame, adapter with the editor and palette, snapshots.

## Open questions

- The package's name: `@hyperties/ui` is a working name.
- Whether WWSFF's machine adapters stay JavaScript with JSDoc (as `apps/ties` is) while
  `@hyperties/ui` is TypeScript: the adapter is thin, so it can.
- Where Snap! lives: in a frame, as Sketchpad does, with its own license kept.
- The window modes (tabs, tiling, overlapping): built in the room for everyone, with Micropolis
  as the first machine that needs them. Agree the order with the room's own roadmap.
- The engine's license is GPL-3; the TypeScript and Svelte written here are MIT (`LICENSE-MIT`).
  The cabinet's adapter in WWSFF follows WWSFF's license.
