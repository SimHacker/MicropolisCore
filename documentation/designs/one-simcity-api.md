# One API for Every SimCity

There are several SimCitys I can run: the Micropolis C++ engine compiled to WebAssembly, the old
SimCity for X11 written in Tcl/Tk, HyperLook SimCity on Sun's NeWS window system, and city files
sitting on disk. Each keeps its own native API. Each also gets an adaptor to one shared,
higher-level API: load and save a city file, read the city's state and map, change settings, use
tools and disasters, and list the game's tools, disasters, levels, overlays and messages.

Anything written against the shared API works with all of them: Snap! blocks, an MCP server, the
command line tool, or an AI helper that watches the game and plays along.

Status markers: [built], [building], [proposed], [open].

Two pieces live in the separate [WillWrightShowForFood](https://github.com/SimHacker/WillWrightShowForFood)
repo (WWSFF for short), which runs [hyperties.org](https://hyperties.org/machine/): a web page with
an emulated Sun SPARCstation running SunOS, NeWS and X11. SimCity for X11 and HyperLook SimCity run
inside that emulator.

## The SimCitys

| SimCity | Where it runs | Native API, kept | Adaptor to the shared API |
|---|---|---|---|
| Micropolis, the C++ engine as WASM | this repo, in the browser and Node | Embind bindings in [emscripten.cpp](../../packages/micropolis-engine/src/emscripten.cpp) and callbacks in [js_callback.h](../../packages/micropolis-engine/src/js_callback.h); peek and poke through [MicropolisReactive.svelte.ts](../../apps/micropolis/src/lib/MicropolisReactive.svelte.ts); the command bus in [packages/commands](../../packages/commands) | in-process [proposed] |
| SimCity for X11, Tcl/Tk | the SPARCstation emulator in WWSFF | Tcl commands, reached through [simcitynet.tcl](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/sparcstation/news-workstation/simcitynet.tcl) on the workstation's second serial port (ttyb) | [@wwsff/simcitynet](https://github.com/SimHacker/WillWrightShowForFood/tree/main/packages/simcitynet) [built] |
| HyperLook SimCity, NeWS | the SPARCstation emulator in WWSFF | PostScript: HyperLook stacks send `ClientSend` messages to a separate engine process, `sim` | replace `sim` with WASM Micropolis and a protocol adaptor [proposed] |
| A city file on disk | anywhere | bytes | `FileCity` in [@micropolis/city](../../packages/city) [built] |

HyperLook is a HyperCard-like environment for NeWS by Arthur van Hoff, with Douglas Scoular and
me; a "stack" is one of its documents. More in [HYPERLOOK.md](micropolis-machine-room/HYPERLOOK.md).

## Layers

1. [@micropolis/city](../../packages/city): pure TypeScript, with no Node or browser APIs and no
   engine. [built] Every city in [content/micropolis/cities](../../content/micropolis/cities)
   reads and writes back byte for byte.
   - [constants.ts](../../packages/city/src/constants.ts): world size, history lengths, save
     file layout, tile bits and tile numbers, taken from the engine's headers such as
     [micropolis.h](../../packages/micropolis-engine/src/micropolis.h).
   - [city-file.ts](../../packages/city/src/city-file.ts): `.cty` files (27,120 bytes) and
     `.mop` files (with the overlay map, 51,120 bytes), read and written as bytes. The format is
     the same on every platform: 16-bit big-endian words.
   - [analysis.ts](../../packages/city/src/analysis.ts): what each tile is, counts by region,
     zone counts, census, and maps as text (ASCII, mono, emoji) for people and language models,
     and as pixels.
   - Metadata: tools, disasters, game levels, map overlays and SimCity's string tables.
   - [simcity.ts](../../packages/city/src/simcity.ts): the shared API (`SimCity`, `CityState`,
     `CityEvaluation`, `Setting`, `Capability`) and `FileCity`, which implements it over a city
     file for tools that work on saves.
   - [remote.ts](../../packages/city/src/remote.ts): `RemoteCity` and `serveCity`, the two ends
     of the shared API over a connection.
   - [chat.ts](../../packages/city/src/chat.ts): `ChatAgent`, for agents on the Talk lines of
     any SimCity that has chat.
2. Native adaptors, one per SimCity. Each implements `SimCity` over its native API and leaves
   that API usable beside it.
   - [@wwsff/simcitynet](https://github.com/SimHacker/WillWrightShowForFood/tree/main/packages/simcitynet)
     [built]: the serial protocol (`SimCityTcl`) and SimCity's Tcl commands (`SimCityCity`).
     It contains no emulator. The port is just `{ write, read }`, supplied by the SPARCstation
     web page, by [sparc-link.mjs](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/scripts/sparc-link.mjs)
     in Node, or by a real serial port. The half that runs inside the workstation,
     [simcitynet.tcl](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/sparcstation/news-workstation/simcitynet.tcl),
     lives with the workstation's files in WWSFF's
     [@wwsff/cabinet](https://github.com/SimHacker/WillWrightShowForFood/tree/main/packages/cabinet)
     package, which holds the emulated machines.
   - The WASM adaptor [proposed]: `SimCity` over
     [MicropolisSimulator.ts](../../apps/micropolis/src/lib/MicropolisSimulator.ts) and its
     callbacks.
   - The HyperLook adaptor [proposed], described below.
3. Front ends over the shared API: AI helpers that watch the screen or the terminal, Snap!
   blocks, plugins that read and write game saves, MCP tools, and the CLI.

## The shared API [built]

```ts
interface SimCity {
	readonly implementation: string;         // "micropolis-wasm", "simcity-x11", "hyperlook", "file"
	readonly can: ReadonlySet<Capability>;   // what this one supports
	state(): Promise<CityState>;             // name, date, funds, tax, speed, options, level,
	                                         // funding, demand, evaluation
	tiles(x?, y?, w?, h?): Promise<Uint16Array>;   // a row at a time
	set(setting: Setting, value): Promise<void>;
	save(): Promise<Uint8Array>;             // a .cty file
	load(bytes: Uint8Array, name?): Promise<void>;
	tool?(tool, x, y): Promise<…>;
	disaster?(kind): Promise<void>;
	generate?(seed?): Promise<void>;
	say?(text, from?): Promise<void>;        // a message to the players
	events?(fn): () => void;                 // messages and changes as they happen
}
```

The city file is the common format. Any SimCity's city moves to any other by calling `save` on one
and `load` on the other, and a city on disk can be read and edited without running a simulator.

## Events

`events(fn)` calls `fn(kind, text)`. Every SimCity that has events uses the same kinds:

- `message`: the game's own messages ("Fire reported!", "Population has reached 2,000.").
- `chat`: each line on the players' Talk lines, as `NAME: TEXT`, whether from a player, an agent
  or a helper. SimCity for X11 sends it as `e chat TEXT` from `DoSendMessage` in
  [simcitynet.tcl](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/sparcstation/news-workstation/simcitynet.tcl).

## The shared API over a connection [built]

WWSFF's machine link already serves the shared API as JSON, one message per line
([link.ts](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/src/link/link.ts)).
A request is `{id, op, machine?, ...}`. A stream sends partial replies `{id, more}`. The last reply
is `{id, ok: true, ...}` or `{id, error}`. The ops:

| Op | Arguments | Reply |
|---|---|---|
| `hello` | `token?` | `role`, `machines` |
| `city` | | `city`: `CityState` |
| `city.tiles` | `x y w h` | `x y w h`, `rows`: each a row of 4-hex-digit tiles |
| `city.tile` | `x y` | `tile` |
| `city.tile.set` | `x y value` | `tile` |
| `city.set` | `what value` | `now` |
| `city.say` | `text from?` | |
| `city.save` | | `size`, `base64`: the `.cty` file |
| `city.load` | `base64 name?` | `name` |
| `city.events` | | `more: {kind, text}` until `close {of: id}` |

There are three roles. A viewer can read (`city`, `city.tiles`, `city.tile`, `city.events`). A
player can also set, say and save. Only the owner can load a city or write a tile directly, since
writing a tile skips the game's rules.

`RemoteCity` implements `SimCity` over anything that carries those messages. So the CLI, an MCP
server or an agent can reach any SimCity a link serves (the SPARCstation's link socket now, a
WASM Micropolis in Node later) without depending on what serves it. A stream that ends in an
error reports it as an event of kind `error`. `serveCity` is the other end: it serves one SimCity,
as its owner, for anything that wants to serve a city without WWSFF's link. `jsonLines` frames
the messages on a byte stream.

## Agents in the chat [built]

Agents can join the players on the Talk lines. `ChatAgent` works over any SimCity that has `say`
and `chat` events:

- Speaking: `agent.say(text)` puts `NAME: TEXT` on every Talk line, one chat line per line of
  text, so everyone sees who said it.
- Hearing everything: `agent.hear(fn)` gets every chat line except its own, split into who said
  it and what (`parseChat`).
- Hearing its name: `agent.heard(fn)` gets lines addressed to it, in any case: `NAME rest`,
  `NAME: rest`, `NAME, rest` or `@NAME rest`. What the rest means is up to the agent.
- Commands, for agents that want structure: `agent.command({name, help, params, run})`.
  Parameters use shell syntax (quotes, `--param value`, `--flag`), get checked and converted
  (string, number, integer, boolean, choices), and the last one can take the rest of the words. A
  command marked `natural` gets the rest of the line as written, for plain language.
  `agent.otherwise(fn)` takes whatever matches no command. `NAME help` and `NAME help COMMAND`
  are answered automatically from the definitions. Whatever `run` returns is said back.

The CLI's `micropolis chat` command
([apps/micropolis/cli/chat/index.ts](../../apps/micropolis/cli/chat/index.ts)) does the same from
a shell, for agents that run commands:

- `say --name NAME TEXT`: a line on the Talk lines as `NAME`.
- `listen [--name NAME] [--all] [--json]`: chat lines as they arrive, either every line or only
  those addressed to `NAME`.
- `serve --name NAME --commands FILE`: commands defined in YAML (help, parameters, natural
  language), answering `help` itself. Each call comes out on stdout as a JSON line for the agent
  to act on. A command with `run:` runs that shell command instead, with its parameters in the
  environment as `ARG_NAME`, and its output is said back.

All of them take `--sim`: `link:SOCKET` for a link (plus `--machine NAME` when the link serves more
than one machine), or `file:PATH` for a city file, which has no chat.

## The CLI

The CLI lives in [apps/micropolis/cli](../../apps/micropolis/cli). [built] It works on city files:
`micropolis city` has `dump`, `export`, `info`, `analyze`, `edit` and `patch-scenario`, and
`micropolis visualize` draws a city as `ascii`, `emoji`, `mono` or a `map`
([register.ts](../../apps/micropolis/cli/city/register.ts),
[visualize.ts](../../apps/micropolis/cli/city/visualize.ts)). The file handling is Node file I/O
on top of [@micropolis/city](../../packages/city). Zone counts include populated zones, and the
text maps draw vertical roads, traffic, parks, full stadiums and animated tiles.

[proposed] The same commands against a running SimCity: `--sim file:PATH`, `--sim wasm`,
`--sim simcitynet:SOCKET` (WWSFF's link socket to the SPARCstation), `--sim hyperlook:…`. Adaptors
register by name, so the CLI can load WWSFF's adaptor without this repo depending on WWSFF.

## HyperLook SimCity on WASM Micropolis [proposed]

HyperLook SimCity is a NeWS interface (HyperLook stacks, classes and scripts) driving a separate
engine process, `sim`. The stacks send it messages with `ClientSend`. It sends messages back to the
stacks and draws the city into canvases backed by a shared file (`SharedModel.class`). The
messages the stacks send:

```text
InitGame GameStarted GenerateNewCity GenerateCityImage LoadCity SaveCity SaveCityAs SetCityName
SetGameLevel SetSpeed SetDelay SetNice SetHeatFlow SetOptions UpdateBudget UpdateEvaluation
ResumeSim ReallyQuit KeyDown KeyUp CheckLicense InstallKey
MakeFire MakeFlood MakeTornado MakeEarthquake MakeMonster MakeMeltdown MakeAirCrash
```

The plan is to replace `sim` with WASM Micropolis plus an adaptor that speaks `sim`'s side of that
protocol, so the HyperLook interface runs unchanged on the emulated SPARCstation with Micropolis
as its engine.

- [open] The wire format: how HyperLook's client library carries `ClientSend` messages, and the
  client's messages to the stacks, over the NeWS connection. To be read from HyperLook's client
  library.
- [open] The messages `sim` sends to the stacks, listed from the stacks' handlers.
- [open] The shared canvases. `sim` drew into a memory-mapped file that the NeWS server also
  mapped. An engine running outside the emulated machine cannot share a file with it, so the
  adaptor will send either the city's pixels (`readcanvas` of a raster) or tile numbers for the
  guest to draw from its own tile images.
- [open] The connection: the NeWS socket over the emulated network card once it carries traffic,
  or a channel on the serial port.
- `CheckLicense` and `InstallKey` answer as a licensed copy.

## One city through every SimCity [proposed]

Will Wright talked about moving data from one game to another in his 1996 talk at Stanford, which I
attended, and showed it working: his Dollhouse prototype, which became The Sims, loaded a SimCity
2000 city and zoomed down to a single lot ([more about that demo](soul-city.md#will-wrights-1996-dollhouse-demo)).
This is that idea with one city file:

1. Load it in HyperLook SimCity on the emulated SPARCstation, play, save.
2. Load that save in SimCity for X11 on the same machine (`city.load`), play, save (`city.save`).
3. Load it in WASM Micropolis in the browser, play, save.
4. Load it in the original Macintosh SimCity in a 68k Mac emulator, play, save, then take it back
   to HyperLook.

At each step [@micropolis/city](../../packages/city) reads the file and shows what changed (date,
funds, population, census, a map diff), so you see the city itself survive each move, and not
just a file that loads.

- [open] A 68k Mac emulator in WWSFF, and a way to move files in and out of it on an HFS disk
  image. The city goes in the data fork. Whether the original Mac SimCity's data fork has exactly
  this layout needs checking against a city it saved.
- [open] Which SimCity versions read and write `.mop` and which only `.cty`. The demonstration
  uses `.cty`.

Further out [proposed]: Streets of SimCity and SimCopter read SimCity 2000 cities (`.sc2`), not
classic ones. SimCity 2000 imports classic cities, so the path goes `.cty` to SimCity 2000 to
`.sc2` to Streets of SimCity and SimCopter. A `.cty` to `.sc2` converter in
[@micropolis/city](../../packages/city) would skip SimCity 2000. [open] Confirm SimCity 2000's
import, and the sections of the `.sc2` format.

## Where the code lives

| What | Repository | Package or directory |
|---|---|---|
| Constants, city file, analysis, metadata, shared API, `FileCity`, `RemoteCity`, `ChatAgent` | MicropolisCore | [@micropolis/city](../../packages/city) |
| WASM engine and its adaptor | MicropolisCore | [@micropolis/engine-wasm](../../packages/micropolis-engine); the adaptor [proposed] |
| CLI | MicropolisCore | [apps/micropolis/cli](../../apps/micropolis/cli) |
| SimCityNet's client half (Tcl over the serial port) | WillWrightShowForFood | [@wwsff/simcitynet](https://github.com/SimHacker/WillWrightShowForFood/tree/main/packages/simcitynet) |
| SimCityNet's guest half, [simcitynet.tcl](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/sparcstation/news-workstation/simcitynet.tcl) | WillWrightShowForFood | [@wwsff/cabinet](https://github.com/SimHacker/WillWrightShowForFood/tree/main/packages/cabinet), in [sparcstation/news-workstation](https://github.com/SimHacker/WillWrightShowForFood/tree/main/packages/cabinet/sparcstation/news-workstation) |
| The SPARCstation, its web page, the link socket | WillWrightShowForFood | [@wwsff/cabinet](https://github.com/SimHacker/WillWrightShowForFood/tree/main/packages/cabinet), [apps/ties](https://github.com/SimHacker/WillWrightShowForFood/tree/main/apps/ties) |
| HyperLook protocol adaptor | WillWrightShowForFood | [proposed] |

Tcl and PostScript stay out of MicropolisCore. What SimCity is, apart from any one
implementation, goes in it. WWSFF depends on [@micropolis/city](../../packages/city), and
MicropolisCore is checked out beside WWSFF wherever WWSFF is built or deployed.
