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
  view (pan and zoom), the tool, the speed, paused or not, the whole interface as a saved game
  keeps it (`ui`: panels, tool palette, tile set, overlay) and the recent messages, chalk
  strokes, notes pinned to tiles,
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

## The game [built], and how it holds snapshots [to come]

A game is the player's own: one city as it goes, with everything about how it is being played
(skill: `skills/micropolis-game`). Download Game and Save in browser write it; Open file and a
double click on a saved game read it back.

```
MICROPOLIS-GAME.yml           inherits: [skills/micropolis-game], type: micropolis-game, id, name,
                              city facts, music, ui (view, tool, speed, tile set, overlay, panels,
                              tool palette), messages, and lists of what the folders hold
city.cty                      the city now, the standard file any SimCity plays
city.mop                      the same with each tile's tile set
snapshots/<tick>/             each a Machine Room snapshot, laid out as above: SNAPSHOT.yml,
                              programs/micropolis/city.mop, programs/micropolis/city.yml
recordings/<from>-<to>.json   RECORDING.json tapes: the commands from one snapshot to the next
journal/                      the journal, when it outgrows the YAML
```

How the three fit:

- **A cartridge is where you start; a game is where you are.** A cartridge is read-only (a
  scenario, a lesson, a seed). Starting from one makes a game, whose YAML records
  `from_cartridge: <id>`. A game can be turned back into a cartridge whose start is any of its
  snapshots, to hand someone a puzzle from the middle of your city.
- **A snapshot in a game is a Machine Room snapshot as it is**, in its own folder, so the room's
  snapshot shelf reads a game's snapshots without converting them, and a snapshot taken in the
  room can be dropped into a game. The game's `snapshots:` list gives each its tick and title.
- **Snapshots and recordings alternate:** snapshot, the commands until the next, snapshot. Any
  moment can be reached by restoring the snapshot before it and replaying the tape, exactly once
  the engine saves its random state (see "Not yet the same run" above). Branching is a snapshot
  with two tapes after it.
- **The snapshot's sidecar and the game's `ui` should be the same shape.** Both keep the view, the
  tool, the speed and paused; the game adds the panels, the tile set, the overlay and the tool
  palette. The snapshot sidecar takes the game's `ui` block as it is, so a snapshot restored on its
  own brings the interface back too.

## One city, two hosts [next]

There is one city, with its panels and their state, and two ways to show it:

- **The play page** (`/`, `/play/micropolis`): the map, the tool palette and the tiled column of
  panels, simple and streamlined.
- **The Machine Room**: the same panel bodies (they know nothing of their host) in the room's
  frames, which can be moved, sized, stacked and managed as windows, beside other machines, with
  the room's shelves, recording, rewinding and shared activities. This is the expert mode: edit
  mode, machine room mode.

Moving the city across:

1. The play page takes a game (as Download Game does, the city running on).
2. The room's Micropolis cabinet opens it through the port (`micropolisPort.ts`): it restores the
   city and the interface, and each open panel in the game's `ui.panels` becomes a frame, at the
   same size, in the same order.
3. The room's shelves see the game's snapshots and recordings, and can add to them.

And back: **focusing** on the Micropolis cabinet in the room gives the streamlined interface
again, the play page's layout inside the cabinet, with the room's frames out of the way, as if
the city were on its own page. The panel stack JSON is the shared description both hosts read:
the tiled column lays it out down the side; the room lays it out as frames.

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
| `restart(seed)` | pause, seed the engine's random numbers, load the starting city again at tick 0 |
| `step(n)` | run n ticks at once, as the clock would, then draw |

Commands from outside find the simulator and the view as a click does: the bus gives every
dispatch the host's default context (`CommandBus.setDefaultContext`).

## Pictures made again [built for the link preview]

`apps/micropolis/tools/make-social-preview.mjs` (`npm run social-preview`, after a build) makes
`static/social-preview.jpg` the same every time: the page runs on a paused fake clock
(Playwright's `page.clock`), so timers, animation frames and `performance.now` move only when
the script moves them; `Math.random` is seeded; `restart` and `step` run the engine from a known
start; the panels come from a stored stack. Two runs give byte-identical images, and `--check`
prints a checksum of the city at each stage. The renderer and shaders need no seeds of their
own: they follow the faked clock. This is the recipe a Micropolis cartridge's `shot:` would
use, and `shots:` several of them in a row (WWSFF packages/cabinet/CARTRIDGES.md).

## Framed and mounted [built]

The Machine Room's Micropolis entry frames micropolisweb.com and reaches the port by message:
`{ micropolis: 'call', id, method, args }` from hyperties.org or localhost, answered with
`{ micropolis: 'reply', id, ok, result | error }`; the port says `{ micropolis: 'ready' }` to its
parent when it is installed (`micropolisPort.ts` `listenForFramers`, `mayFrame`). Methods: take,
put, ticks, restart, step, dispatch.

Mounted [built]: an embed build of the same app (`src/embed.ts`, `vite.embed.config.ts`),
deployed with the site at `/embed/micropolis.js`, which the Machine Room imports from
micropolisweb.com at run time: `mount(box)` resolves with the port itself, sharing the page's
memory with the engine (its heap, maps and sprites, its functions). The game's files (the
engine's wasm and data, sounds, the manual's links) come from the site the module was loaded
from (`site.ts` `siteUrl`); images are asked for with CORS so the host page can read their
pixels; and the game takes only the keys pressed over it or inside it (`takesKey`), so the host
keeps its own. Settings live in the host's storage under the same `micropolis-` keys. WWSFF packages/cabinet/CARTRIDGES.md §7b compares
the two.

## Disasters from Snap! [commands built, tiles next]

Every disaster and every egg is a command on the bus, and the Machine Room's Micropolis serves
them at `titan://micropolis/command/ID` (WWSFF VIRTUAL-NETWORK.md, "One namespace"), so a Snap!
script can already run and configure the made ones: `disaster.monster`, `egg.all-disasters`,
`egg.quake-energy` and `egg.quake-duration` then `egg.mega-quake`, `egg.zap` with its flow,
offset and edges. To write new disasters it needs the map: `GET /tile?x=&y=` and
`POST /tile` (a tile number and its bits), `GET /map` for the whole map at once, and the
engine's own pieces as commands (start a fire at a tile, rubble a tile, a quake's shake of a
given energy and length). Then a disaster is a Snap! script: a fire that spreads along roads, a
flood that follows the land's height, a monster that walks a path the student draws.

## The cabinet in the room [next]

Two steps, the first like Sketchpad's:

1. **Framed.** The Micropolis app, built, runs in a frame on a Machine Room page
   (`MicropolisMachine.svelte`, a `micropolis` entry in `machines.js`, a catalog entry in
   `packages/cabinet/web/catalog.yml`), reached through the port: the room's snapshots panel calls
   `take` and `put`, its tape records the commands, its pies and toolbar dispatch them. Open:
   where the built app is served from (beside the site, as `static/sketchpad/` is, or from
   micropolisweb.com, across origins through `postMessage`).
2. **Components.** The game's views move into `@hyperties/ui` and the page uses them directly,
   with no frame, and with the room's places, windows and toolbar (`PLAN.md`, stage 1).

## Known limits

- **One city per engine module.** A second `Micropolis` made in the same loaded engine crashes
  ("memory access out of bounds") when its callback is set. Several cities on one page each need
  their own copy of the engine module.
