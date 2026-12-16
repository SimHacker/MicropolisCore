# One SimCity API

Every SimCity we can run keeps its own native API, and all of them also support one higher-level
API: load and save a city file, read the city's state and map, change its settings, use tools and
disasters, and know the game's and the interface's metadata (tools, disasters, levels, overlays,
messages). A screen angel, a tty angel, Snap! blocks, a Soul Bridge, an MCP server or a CLI written
against that API works with any of them.

Status markers: **[built]**, **[building]**, **[proposed]**, **[open]**.

## The SimCitys

| SimCity | Where it runs | Native API, kept | Adaptor to the shared API |
|---|---|---|---|
| Micropolis, the C++ engine as WASM | MicropolisCore, browser and Node | Embind `Micropolis`, `JSCallback`; `MicropolisReactive` peek/poke; the command bus | in-process **[proposed]** |
| SimCity for X11, Tcl/Tk | the SPARCstation emulator in WWSFF | Tcl, through SimCityNet's `simcitynet.tcl` on ttyb | `@wwsff/simcitynet` **[building]** |
| HyperLook SimCity, NeWS | the SPARCstation emulator in WWSFF | PostScript: HyperLook stacks `ClientSend` messages to the `sim` process | `sim` replaced by WASM Micropolis and a protocol adaptor **[proposed]** |
| A city file at rest | anywhere | bytes | `FileCity` in `@micropolis/city` **[built]** |

## Layers

1. **`@micropolis/city`** (`packages/city`), pure TypeScript with no Node or browser APIs, no engine.
   **[built]** Every city in `content/micropolis/cities` reads and writes back byte for byte.
   - The constants: world size, histories, save file layout, tile bits and numbers (from
     `micropolis.h` and `sim.h`).
   - The city file: `.cty` (27,120 bytes) and `.mop` (with the overlay, 51,120 bytes), read and
     written as bytes. The format is the same on every platform: 16-bit words, big-endian.
   - Analysis: what each tile is, counts by region, zone counts, census, and maps as text (ASCII,
     mono, emoji) for readers and language models, and as pixels.
   - Metadata: tools, disasters, game levels, map overlays and SimCity's string tables.
   - The shared API: `SimCity`, `CityState`, `CityEvaluation`, `Setting`, `Capability`.
   - `FileCity`: the shared API over a city file, for tools that work on saves.
2. **Native adaptors**, one per SimCity, each implementing `SimCity` over its native API and
   leaving that API usable beside it.
   - `@wwsff/simcitynet` **[building]**: SimCityNet's ttyb protocol over any byte port
     (`SimCityTcl`), SimCity's Tcl commands (`SimCityCity`), and the guest half
     (`simcitynet.tcl`). No emulator in it: the port is `{ write, read }`, which the SPARCstation
     page, `sparc-link.mjs` in Node, or a real serial port provides.
   - The WASM adaptor **[proposed]**: `SimCity` over `MicropolisSimulator` and its callbacks.
   - The HyperLook adaptor **[proposed]**, below.
3. **Front ends** over the shared API: the screen and tty angels, Snap! blocks, Soul Angel's
   SimCity bridge, MCP tools, the CLI.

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

The city file is the lingua franca: any SimCity's city can move to any other by `save` on one and
`load` on the other, and a city at rest can be read and edited without running a simulator.

## The CLI

`micropolis city …` works on city files today (info, set, map, ascii, mono, emoji, export). Its
file code is Node file I/O over `@micropolis/city`. **[built]** Zone counts now count populated
zones, not only empty ones; the text maps draw vertical roads, traffic frames, parks, full stadiums
and animations that they left blank.

**[proposed]** The same commands against a running SimCity: `--sim file:PATH`, `--sim wasm`,
`--sim simcitynet:SOCKET` (WWSFF's link socket to the SPARCstation), `--sim hyperlook:…`. Adaptors
register by name, so the CLI loads WWSFF's adaptor without MicropolisCore depending on WWSFF.

## HyperLook SimCity on WASM Micropolis [proposed]

HyperLook SimCity is a NeWS interface (HyperLook stacks, classes and scripts) driving a separate
engine process, `sim`. The stacks send it messages with `ClientSend`, and it sends messages back to
the stacks and draws the city into shared file canvases (`SharedModel.class`). The messages the
stacks send:

```text
InitGame GameStarted GenerateNewCity GenerateCityImage LoadCity SaveCity SaveCityAs SetCityName
SetGameLevel SetSpeed SetDelay SetNice SetHeatFlow SetOptions UpdateBudget UpdateEvaluation
ResumeSim ReallyQuit KeyDown KeyUp CheckLicense InstallKey
MakeFire MakeFlood MakeTornado MakeEarthquake MakeMonster MakeMeltdown MakeAirCrash
```

The plan is to replace `sim` with WASM Micropolis and an adaptor that speaks `sim`'s side of that
protocol, so the HyperLook interface runs unchanged on the emulated SPARCstation with Micropolis
as its engine.

- **[open]** The wire format: how HyperLook's client library carries `ClientSend` messages and the
  client's messages to stacks over the NeWS connection. To be read from HyperLook's client
  library.
- **[open]** The messages `sim` sends to the stacks, enumerated from the stacks' handlers.
- **[open]** The shared canvases: `sim` drew into a memory-mapped file the NeWS server also mapped.
  An engine outside the guest cannot share a file with it, so the adaptor sends the city's pixels
  (`readcanvas` of a raster) or tile numbers for the guest to draw from its own tile images.
- **[open]** The connection: the NeWS socket over the emulated LANCE once it carries traffic, or a
  channel on ttyb.
- `CheckLicense` and `InstallKey` answer as a licensed copy.

## Portability, full circle [proposed]

Will's idea of a city as data that travels between games, demonstrated with one city file:

1. Load it in HyperLook SimCity on the emulated SPARCstation, play, save.
2. Load that save in SimCity for X11 on the same machine (SimCityNet, `city.load`), play, save
   (`city.save`).
3. Load it in WASM Micropolis in the browser, play, save.
4. Load it in the original Macintosh SimCity in a 68k Mac emulator, play, save; then back to
   HyperLook. Full circle.

At each step `@micropolis/city` reads the file and shows what changed (date, funds, population,
census, a map diff), so the demonstration shows the city surviving each move, not only the file
loading.

- **[open]** A 68k Mac emulator in WWSFF's cabinet, and moving a file in and out of it on an HFS
  disk image. The city goes in the data fork; whether the original Mac SimCity's data fork is
  exactly this layout is to be checked against a city file saved by it.
- **[open]** Which SimCity versions read and write `.mop` and which only `.cty`; the circle uses
  `.cty`.

**Branching out [proposed].** Streets of SimCity and SimCopter read SimCity 2000 cities (`.sc2`),
not classic ones. SimCity 2000 imports classic cities, so the branch goes `.cty`, then SimCity
2000, then `.sc2`, then Streets of SimCity and SimCopter. A `.cty` to `.sc2` converter in
`@micropolis/city` would make the step without SimCity 2000. **[open]** Confirm SimCity 2000's
import, and the `.sc2` format's sections.

## Where the code lives

| What | Repository | Package |
|---|---|---|
| Constants, city file, analysis, metadata, shared API, `FileCity` | MicropolisCore | `@micropolis/city` |
| WASM engine and its adaptor | MicropolisCore | `micropolis-engine`, the adaptor **[proposed]** |
| CLI | MicropolisCore | `apps/micropolis/cli` |
| SimCityNet (Tcl over ttyb), `simcitynet.tcl` | WillWrightShowForFood | `@wwsff/simcitynet` |
| The SPARCstation, its page, the link socket | WillWrightShowForFood | `@wwsff/cabinet`, `apps/ties` |
| HyperLook protocol adaptor | WillWrightShowForFood | **[proposed]** |

Tcl and PostScript stay out of MicropolisCore; what SimCity is, apart from any one
implementation, goes in it. WWSFF depends on `@micropolis/city`, and MicropolisCore sits beside
WWSFF wherever WWSFF is built or deployed.
