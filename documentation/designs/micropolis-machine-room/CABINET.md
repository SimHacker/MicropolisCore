# The Micropolis cabinet: snapshots, cartridges, the port

How Micropolis sits in the Machine Room as a machine: what a snapshot of it is, what a cartridge
of it is, and how the room's page reaches the running game. Built 23 December 2026 where marked.

## The snapshot [built]

Laid out as every Machine Room snapshot is (WWSFF `packages/cabinet/SAVE-FILES.md`): files in a
zip, read and written by the room's snapshot shelf.

```
SNAPSHOT.yml                    format: snapshot, version: 1, id, requires: { program: micropolis },
                                cycles: the simulator's ticks
programs/micropolis/city.mop    the city, as the engine saves it
programs/micropolis/city.yml    the sidecar: everything that is not the city file
RECORDING.json                  the commands since the snapshot, when it is a recording
```

- **The city file stays a city file.** `city.mop` is the engine's own save (`Micropolis::saveFile`,
  bound to JavaScript with the engine's file system for this): the `.cty`'s 27,120 bytes and then
  each tile's tile set, 51,120 bytes in all, which every Micropolis reads and whose first part
  every SimCity reads. A saved city loaded back is the same city (date, funds, tax, map), though
  not the same bytes: road tiles are saved at the traffic frame they show, and the engine
  recomputes a few totals as it loads.
- **The sidecar** (`city.yml`) keeps what the city file has no room for: the city's name, the
  view (pan and zoom), the tool, the speed, paused or not, chalk strokes, notes pinned to tiles,
  the journal, and later the city's rules if changed, the players and their roles, the skin.
  Unknown fields are kept, so a newer version's sidecar survives an older one.
- **Time is simulator ticks**, `cycles` in `SNAPSHOT.yml`, the clock commands are recorded in
  (`EVENTS.md`). A recording is the room's `RECORDING.json`: the commands as
  `[tick, "command", "do", id, args, source, actor]`, replayed by dispatching them again.
- Code: `apps/micropolis/src/lib/snapshot.ts` (`takeSnapshot`, `restoreSnapshot`),
  `src/lib/wasm/cityBytes.ts` (a city to bytes and back). Tests: `snapshot.test.ts`,
  `cityBytes.test.ts`.

**Not yet the same run.** A snapshot restores the city; replaying a recording from it repeats the
commands. It does not yet repeat the simulation exactly, because the engine's random number state
and its place within a simulation cycle are not saved. Exact replay, and lockstep play, need both
added to the engine's save (`../lockstep-multiplayer.md`, "What makes it deterministic").

## A cartridge [format, none built]

A cartridge is a directory, as every Machine Room cartridge is (WWSFF
`packages/cabinet/CARTRIDGES.md`): what to plug in to start somewhere.

```
cartridges/micropolis-dullsville/
  cartridge.yml
  dullsville.cty
  dullsville.yml        a sidecar: the scenario's introduction, its goal, notes on the map
  README.md             the help article, shown beside the machine
```

```yaml
id: micropolis-dullsville
label: Dullsville, 1900
machine: { program: micropolis }
resources:
  - { path: dullsville.cty, kind: city }
  - { path: dullsville.yml, kind: sidecar }
start: { city: dullsville.cty, sidecar: dullsville.yml, speed: 3, tool: road }
goal: "Make Dullsville a city of 50,000 within 30 years"
help: README.md
```

The eight scenarios, the cities in `content/micropolis/cities`, a generated terrain with its
seed, and anyone's saved city are all cartridges of this kind; a lesson (Upmanu Lall's data
analysis, a teacher's assignment) is a cartridge whose sidecar carries its questions and its
spreadsheet exports. A snapshot can be made into a cartridge by moving its city and sidecar into
a directory and writing the `cartridge.yml`.

## The port [built]

A page that frames the game reaches it through `window.micropolisPort`, as the Machine Room's
Sketchpad cabinet reaches Alex Warth's program through its port
(`apps/micropolis/src/lib/micropolisPort.ts`):

| | |
|---|---|
| `take()` | a snapshot, `{ cycles, files }`, as the room's snapshots panel asks |
| `put(files)` | restore one; returns its sidecar |
| `commands` | the command bus: dispatch, list, subscribe, preview, propose |
| `log` | what the bus has carried out, in simulator ticks, as a stream |
| `ticks()` | the simulator's clock |

Commands from outside find the simulator and the view as a click does: the bus gives every
dispatch the host's default context (`CommandBus.setDefaultContext`).

## The cabinet in the room [next]

Two steps, the first like Sketchpad's:

1. **Framed.** The Micropolis app, built, runs in a frame on a Machine Room page
   (`MicropolisMachine.svelte`, a `micropolis` entry in `machines.js`, a catalog entry in
   `packages/cabinet/web/catalog.yml`), reached through the port: the room's snapshots panel calls
   `take` and `put`, its tape records the commands, its pies and toolbar dispatch them. Open:
   where the built app is served from (beside the site, as `static/sketchpad/` is, or from
   micropolisweb.com, across origins through `postMessage`).
2. **Components.** The game's views move into `@micropolis/ui` and the page uses them directly,
   with no frame, and with the room's places, windows and toolbar (`PLAN.md`, stage 1).

## Known limits

- **One city per engine module.** A second `Micropolis` made in the same loaded engine crashes
  ("memory access out of bounds") when its callback is set. Several cities on one page each need
  their own copy of the engine module.
