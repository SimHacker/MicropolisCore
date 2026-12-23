# Micropolis in the Machine Room

A user interface for Micropolis built as a Machine Room cabinet: a machine you can play, watch
and look inside, sharing the room's windows, tabs, outlines, pie menus, renderers, events,
recording and scripting with every other machine there. Started 23 December 2026.

The Machine Room (WillWrightShowForFood, `packages/cabinet` and `apps/ties`, at
[hyperties.org/machine/](https://hyperties.org/machine/)) was built partly to prove its
interfaces on emulators before using them for SimCity. Don: "I just had to eat my own dog food by
making some emulators and interfaces to them to make sure it was up to snuff." The room and
Micropolis are meant to be together; this project puts them together.

## The files here

| File | What |
|---|---|
| [README.md](README.md) | This: the goal, the route, the principles |
| [CURRENT-STATE.md](CURRENT-STATE.md) | What MicropolisCore has today: engine binding, app, reactive façade, command bus, packages, the design notes this carries out |
| [LEGACY-UI-SPEC.md](LEGACY-UI-SPEC.md) | The earlier interfaces as the spec: the Tcl/Tk multiplayer version, OLPC Micropolis and its port inventory, the PyGTK version, HyperLook SimCity |
| [UI-INVENTORY.yml](UI-INVENTORY.yml) | Every part of the interface we will make, as YAML: its Machine Room structure, component, what it reads and does, skin, where earlier versions had it, stage; the conventions (runes, commands, skins), optional panels in priority order, voting and roles |
| [NAVIGATION.md](NAVIGATION.md) | The standard set of focus, item, outline-editing, view, paging, scrolling, history, pie and map commands, bindable to any device; Frontier's outliner as the model; HyperTIES's verbs on it |
| [EVENTS.md](EVENTS.md) | Commands and events: one command list (`@hyperties/commands`), one recorder (the Machine Room's stream, in simulator ticks), picking per layer by choice; the decisions and the order of work |
| [HYPERLOOK.md](HYPERLOOK.md) | The HyperLook line: the modern engine behind HyperLook SimCity, its editor, HyperLook on Noticias, then JSON |
| [CABINET.md](CABINET.md) | The cabinet: the snapshot layout (city.mop, the YAML sidecar, ticks), the cartridge format, the port a framing page uses, the next steps |
| [MACHINE-ROOM.md](MACHINE-ROOM.md) | What the cabinet plugs into in WWSFF and what it gets for free; Sketchpad as the template |
| [PANELS.md](PANELS.md) | One model per window, shown as a dialog, an outliner node, a window or another browser tab; the budget first; several map views |
| [I18N.md](I18N.md) | Translation: `@hyperties/i18n`, starting from the OpenLaszlo version's string tables |
| [MUSIC.md](MUSIC.md) | The city plays: the bus dance moved into `@hyperties/music`, driven by population, funds, R/C/I, speed and drawing |
| [PLAN.md](PLAN.md) | The order of work, in stages, each one usable |
| [IDEAS.md](IDEAS.md) | Opening up the rules: Kay, Gingold, Victor, Snap!, The Sims, and what each means for a window or a pie here |

## The goal, in Don's words and in order

1. **Leave micropolisweb.com working.** It is the published demo; it keeps building and
   deploying from `apps/micropolis` as it does. The cabinet borrows from it and does not break it.
2. **A Micropolis cabinet in the Machine Room**, the way the Sketchpad cabinet wraps Alex Warth's
   TypeScript Sketchpad module: the WASM engine as the machine, the room's shell around it, then a
   complete interface: every window and dialog the Tcl/Tk, OLPC and PyGTK versions had, rebuilt
   with the room's parts and pie menus "that don't suck", and better than every one before.
3. **Scripting it from inside other machines.** "Imagine controlling and programming SimCity from
   AppleSoft or Forth in the Apple ][ emulator." The city's API reachable from any machine in the
   room, through a device each machine already understands (a card, a port, a serial line).
4. **HyperLook SimCity on the modern engine.** Replace the compiled C `sim` executable that
   HyperLook SimCity talks to with the WASM engine behind an adaptor that speaks `sim`'s side of
   the protocol over a NeWS `psh` socket, so the 1992 HyperLook interface runs unchanged on the
   emulated SPARCstation under OpenWindows, driving Micropolis.
5. **Recreate HyperLook's editor**, so that interface can be edited again, in the emulated
   SPARCstation running OpenWindows. HyperLook's sources are gathered in Don's HyperLook
   repository, private for now and to be opened: the Turing Institute is gone, and the people
   who made HyperLook want the code shared and the work known.
6. **Port HyperLook to run directly in the TypeScript NeWS emulator**, not in emulated OpenWindows:
   an editable Micropolis interface in the browser with no emulation under it.
7. **Replace the NeWS wire protocol with JSON**, once the interface no longer needs a real NeWS
   server at the other end.

Steps 2 and 3 are the cabinet. Steps 4 to 7 are the HyperLook line. They meet: the cabinet's API
is the one the HyperLook adaptor serves, and the cabinet's windows and HyperLook's stacks are two
interfaces to the same model, side by side on one page.

## Principles

- **One model, many interfaces.** The engine is wrapped once (`CityModel`, a class, many per
  page). The Svelte windows, the pies, the HyperLook adaptor, the JSON link, the Apple's card,
  Snap! blocks, MCP and the CLI are all clients of it. The engine's 35 callbacks are the one list
  of things the engine says first.
- **Every capability a TypeScript module first, then a command, then MCP and the page over the
  same thing** (the Machine Room's rule). A window never does anything a script cannot.
- **Open up the rules** (Kay). The simulation's model should be visible and touchable: what a
  zone looks at, why it grew, where the traffic went. See IDEAS.md.
- **Watching is the secret sauce** (the Machine Room's three levels: Play, Watch, Inside). For a
  city, Watch is overlays and histories over time; Inside is the simulator's own state, rules and
  cellular automata, shown as Gingold's diagrams and Victor's traces.
- **Pie menus everywhere a choice is made in the world**: tools, queries, disasters, overlays,
  windows. The palette is a map of the pies (`../simcity-tool-palette-design.md`).
- **Cozy, shareable, recorded.** Snapshots, record and replay, passing a city around, watching
  someone play, all from the room.
- **Plain prose** in anything people read.

## Where the code goes

| What | Where |
|---|---|
| The engine, its binding, the gaps filled | MicropolisCore `packages/micropolis-engine` |
| `CityModel` (the reactive model, many per page) and the windows as Svelte components | MicropolisCore, a new package (working name `@hyperties/ui`), so both micropolisweb.com and the cabinet use them |
| What SimCity is apart from any engine, the shared API, the JSON wire | MicropolisCore `@micropolis/city` (exists) |
| The cabinet: the machine adaptor, its catalog entry, its devices | WWSFF `packages/cabinet` |
| The HyperLook protocol adaptor | WWSFF (it carries PostScript), per `../one-simcity-api.md` |
| HyperLook's sources, decoded runtime and SimCity stacks | [SimHacker/hyperlook](https://github.com/SimHacker/hyperlook), private for now, to be opened |

**The reusable packages are `@hyperties/*`** (pie, stream, commands, render-core, ui): MIT, kept
in MicropolisCore until a public HyperTIES repository of their own. `render-core` holds the WebGPU
plumbing VitaMoo and the map share (device, holodeck, picking, buffer pools, instrumentation,
CPU/GPU buffers, textures); `ui` the afterimage, the spin controller and the key-pan ramp. Next
candidates, when they are wanted elsewhere: the markdown content system and navigation tree
(`apps/micropolis/src/lib/server/markdownContent.js`, `navigationTree.ts`), the header and footer,
the cursor layer and pointer grab toggle (`src/lib/input/`).

The repos are checked out side by side under `~/GroundUp/git`; WWSFF already builds
`@micropolis/city` from a sibling MicropolisCore (`scripts/lib/micropoliscore.sh`).
