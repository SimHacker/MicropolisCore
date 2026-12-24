# The WASM bridge and how it's tested

The Micropolis engine is C++ in [packages/micropolis-engine](../../packages/micropolis-engine/). Emscripten compiles it to WebAssembly, and the web app in [apps/micropolis](../../apps/micropolis/) (SvelteKit and Svelte 5) loads it and draws the city. This note describes how the two sides talk, how JavaScript reads the engine's memory safely, and what the tests cover. I explained the original reasoning on Hacker News in June 2024; that thread is collected in [micropolis-web-hn-2024.md](micropolis-web-hn-2024.md). Callback naming and the event API are covered separately in [callback-interface-roadmap.md](callback-interface-roadmap.md).

## Building the engine

The [makefile](../../packages/micropolis-engine/makefile) builds an ES6 module that runs in a browser, a worker or Node, with memory growth turned on and the starter cities preloaded into Emscripten's virtual file system. It copies three files into the app, and they are committed to git: [micropolisengine.js](../../apps/micropolis/src/lib/micropolisengine.js), [micropolisengine.wasm](../../apps/micropolis/src/lib/micropolisengine.wasm) and [micropolisengine.data](../../apps/micropolis/src/lib/micropolisengine.data). Emscripten also generates TypeScript declarations for the bindings, copied to [micropolisengine.d.ts](../../apps/micropolis/src/types/micropolisengine.d.ts). Because the build output is committed, you can run and test the app without installing Emscripten.

## How JavaScript calls C++

[emscripten.cpp](../../packages/micropolis-engine/src/emscripten.cpp) uses Embind, Emscripten's C++ binding library, to expose the `Micropolis` class, its fields and methods, and the enums (tools, tile bits, directions) to JavaScript. JavaScript creates a `Micropolis` object and calls methods like `init`, `loadCity`, `simTick` and `doTool` directly.

## How C++ calls JavaScript

The engine reports events through an abstract `Callback` class ([callback.h](../../packages/micropolis-engine/src/callback.h)). [js_callback.h](../../packages/micropolis-engine/src/js_callback.h) implements it as `JSCallback`, which forwards each call (`updateFunds`, `updateDate`, `sendMessage`, `didTool` and so on) to a method of the same name on a plain JavaScript object. The app passes that object in when it constructs the `JSCallback`. Embind captures the object at that moment, so replacing or spying on its methods afterwards has no effect on calls from C++. [callbacks.ts](../../apps/micropolis/src/lib/wasm/callbacks.ts) lists the method names and provides a do-nothing callback object for headless use.

## The bridge object

The UI and the command-line tools don't call Embind directly. They go through `micropolisReactive`, defined in [MicropolisReactive.svelte.ts](../../apps/micropolis/src/lib/MicropolisReactive.svelte.ts). It is the callback object the engine calls, and it keeps a reactive copy of city state (funds, date, demand, evaluation, messages) that Svelte components read. It also offers:

- `peek`: read tiles and engine scalars.
- `poke`: change the city (set tiles, funds, tax rate, speed, difficulty; pause and resume; run a tool; load, clear or generate a map; run the budget). Each `poke` call syncs the reactive copy from the engine afterwards.
- `memory`: typed views of the tile map and overlay arrays in WASM memory, with bounds and byte addresses.
- `wasmModule`: the raw Emscripten module, for anything not covered above.
- `getSnapshot()`: one plain object holding the current state, for tests and automation.

The file name ends in `.svelte.ts` so Svelte compiles its `$state` runes everywhere, including under the test runner. As a plain `.ts` file it fails in Node with "`$state` is not defined".

## Reading WASM memory safely

The 120 by 100 tile map lives in the engine's linear memory. `getMapAddress()` and `getMapSize()` give its location, and [views.ts](../../apps/micropolis/src/lib/wasm/views.ts) wraps it, and the overlay array next to it, in `Uint16Array` views without copying. Two things can go wrong:

1. Depending on the build and how far startup has got, the module may expose `wasmMemory`, `HEAPU16`, or neither, and some builds install getters that throw if read too early. `heapU16FromEmscriptenModule` in [heap.ts](../../apps/micropolis/src/lib/wasm/heap.ts) tries each inside `try`/`catch` and returns `null` if neither works. [MicropolisSimulator.ts](../../apps/micropolis/src/lib/MicropolisSimulator.ts) logs a warning and leaves its map views `null` in that case, rather than crashing.
2. Memory growth replaces the underlying `ArrayBuffer`, and every view over the old buffer goes dead. Loading a city can trigger growth. `MicropolisSimulator.syncMapViews()` rebuilds the views, and the code paths that load or generate cities call it afterwards.

## Loading the engine

[node.ts](../../apps/micropolis/src/lib/wasm/node.ts) loads the module and its data file in Node; [browser.ts](../../apps/micropolis/src/lib/wasm/browser.ts) does the same in the browser. The tests and the headless `micropolis sim` command ([cli](../../apps/micropolis/cli/)) share the Node loader, so they exercise the same startup path.

## Tests

Tests use Vitest, configured in [vitest.config.ts](../../apps/micropolis/vitest.config.ts) to run through the SvelteKit Vite plugin, so test code is compiled the same way as the app. They run in Node, one file at a time in separate processes, with two-minute timeouts because loading WASM is slow. Run them from [apps/micropolis](../../apps/micropolis/) with `pnpm run test`, or `pnpm run test:watch`. [DEVELOPMENT.md](../../DEVELOPMENT.md) and [micropolis-js-tests.md](../notes/micropolis-js-tests.md) have the full command reference.

Every engine test loads the real WASM build. None of them mock the engine. All in [apps/micropolis/src/lib](../../apps/micropolis/src/lib/):

- [micropolisWasm.loader.test.ts](../../apps/micropolis/src/lib/micropolisWasm.loader.test.ts): the build files exist, the world dimensions and map sizes are right, and a city loads.
- [MicropolisReactive.integration.test.ts](../../apps/micropolis/src/lib/MicropolisReactive.integration.test.ts), [MicropolisReactive.poke.test.ts](../../apps/micropolis/src/lib/MicropolisReactive.poke.test.ts) and [MicropolisReactive.sim.test.ts](../../apps/micropolis/src/lib/MicropolisReactive.sim.test.ts): the bridge. These cover each `poke` call, tile round trips, bounds checks, snapshot fields, and callbacks keeping the reactive copy in sync over 200 simulation ticks.
- [toolsWork.integration.test.ts](../../apps/micropolis/src/lib/toolsWork.integration.test.ts): every tool works when used on the map.
- [disasters.integration.test.ts](../../apps/micropolis/src/lib/disasters.integration.test.ts) and [haightMeltdown.integration.test.ts](../../apps/micropolis/src/lib/haightMeltdown.integration.test.ts): disasters. The meltdown test guards against a crash where new sprites were created in raw memory without running their constructors.
- [heap.test.ts](../../apps/micropolis/src/lib/wasm/heap.test.ts): the heap helper with a missing module and with throwing getters.
- [cityBytes.test.ts](../../apps/micropolis/src/lib/wasm/cityBytes.test.ts), [gameFile.test.ts](../../apps/micropolis/src/lib/gameFile.test.ts) and [snapshot.test.ts](../../apps/micropolis/src/lib/snapshot.test.ts): saving and loading cities and snapshots.
- [entry.smoke.test.ts](../../apps/micropolis/cli/entry.smoke.test.ts): the command-line entry point starts and prints its output.

Teardown order matters with Embind. The tests delete the `Micropolis` object before the `JSCallback` it holds, and wrap each `delete()` in `try`/`catch` so an error in a C++ destructor during shutdown doesn't fail the run.

## Continuous integration

[pr-checks.yml](../../.github/workflows/pr-checks.yml) runs on every push to main and every pull request. It checks the monorepo layout, builds the TypeScript packages, runs `svelte-check`, and runs the test suite against the committed WASM files. It doesn't need Emscripten. [emscripten_build.yml](../../.github/workflows/emscripten_build.yml) is started by hand: it rebuilds the WASM, runs the tests against the new build, and can deploy the site to micropolisweb.com.

## Open work

- No test records the full stream of callbacks a session produces. A recording callback object would make replay and debugging tests possible.
- Callbacks are separate named methods with their own arguments. [naming-conventions.md](naming-conventions.md) proposes a common event wrapper, `MicropolisEvent`, so the UI, recorders and agent tools share one format. It doesn't exist in code yet.
- Tests check the bridge's state but not the commands that produced it. [command-path-collaboration-modes.md](command-path-collaboration-modes.md) and the [command bus skill](../../skills/micropolis-command-bus/) describe routing every change through recorded commands. Once that exists, tests should assert on the recorded commands too, since deterministic replay depends on them.
- Agent tools read cities through `getSnapshot()` and `peek`/`poke` ([moollm-micropolis-integration.md](moollm-micropolis-integration.md)). The snapshot has no schema version, so the tests are the only check that its shape doesn't drift.
- Multiplayer ([lockstep-multiplayer.md](lockstep-multiplayer.md), [multiplayer-browser-lessons.md](multiplayer-browser-lessons.md)) needs the engine to produce identical results from identical inputs. No test yet runs the same commands on two engines and compares the maps.
