# Screen Angel

> A high level scriptable accessibility tool that is to native user interface components what
> jQuery is to the DOM — for selecting and querying components, matching visual patterns,
> handling events, abstracting platform dependencies, and building higher level widgets on top.

Named **aQuery** in an email to Peter Korn around 2013, and proposed publicly on Hacker News
eighteen times between 2015 and 2025, gaining something each time. Never built until it was
renamed **Screen Angel** in September 2026; reading, selectors, the overlay, the protocol, the CLI
and the MCP server exist now.

**The payoff, in Don's words:** *fix and script and extend and customize existing apps that have
shitty user interfaces, from outside, without modifying the apps.*

## The name

Scraper, reader, angel. A screen **scraper** takes. A screen **reader** reads to you. A screen
**angel** acts for you — and unlike most theological borrowings, this one describes the
implementation literally rather than figuratively. An angel is invisible, above you, and
intervenes on your behalf. That is a transparent, always-topmost, click-through overlay.

The old name pointed at a library from 2006 to explain an idea that never depended on it. jQuery
was the metaphor and the recruiting story, not the dependency, and the metaphor had aged into a
prerequisite.

**Everything in [`sources/`](sources/) still says aQuery, unaltered** — those are Don's own 2013
emails, the Slate issue, and the Hacker News record. The design renames; the evidence keeps its
provenance.

## Not one angel

"Screen angel" is a generic term, the way Microsoft used "wizard," but it names the opposite
kind of helper. A wizard appears, performs magic you can't see into or undo, disappears and
never comes back; MFC's AppWizard wrote your program's skeleton once and left you to live with
it. A screen angel stays. It watches over you the whole time, its work is visible and
reversible, and it serves what you need, not what the application or its company needs.

So there is no single Screen Angel. There is an ecosystem of specialized angels, each one for
something particular:

- a kind of machine (the Apple ][ angel, the PDP-7's, the SPARCstation's)
- an input device or an output device
- an operating system or a window system
- an application, or a task that crosses several
- an interface a user made

That reaches all the way up to what HyperCard started and HyperLook carried further. HyperLook
asks that tools be made and edited in the same world as the people and applications they help.
Angels follow that rule. You can build an interface or inherit one, and then make an angel for
it as easily as you made the interface or the application itself, which we mean to make easy.

The Machine Room, where web pages host emulators, already has angels per machine
([EVENT-STREAMS.md](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/EVENT-STREAMS.md)).
This app runs the same ecosystem on the desktop: a higher-level window manager over full
screens, built on Electron with a full-screen transparent overlay and extensions for screen
snapshots and video capture. Simon Schneegans's
[Kando](https://github.com/kando-menu/kando) works the same way for pie menus: an Electron app
that draws its menus in a transparent overlay above every other window. Screen angels do that
for more than menus. Because Kando is Electron too, angels could be plugged into it; we're
making our own small, focused host, but the angels' code is the same wherever it runs: in the
browser, on the desktop, on mobile and on a server. That rolls the angelic layer out of the
browser onto the desktop, but it all comes back to the browser. It's one programmable
substrate, and it prefers:

- TypeScript modules, and protocols between them
- direct access to memory, an emulated machine's or a live process's
- modules that decode, encode, import, export and operate on live data structures
- views that make those structures visible

An angel serves programs as well as people. Besides the visual, task-focused interface it
gives a user, an angel can export what it knows as a TypeScript module anyone can import,
with a command-line wrapper, so scripts and agents can use the same abilities without the
interface:

- screen scraping and pattern recognition
- input transformation
- its state machines, and expect-style scripts that wait for what a screen shows and answer
- software testing and benchmarking
- scripts that set a machine up for a snapshot, and scripts that restore one

The person clicking and the agent calling the module get the same angel.

### Making angels by demonstration

The ideal way to make an angel is to show it what to do. Programming by demonstration is an
old idea: David Canfield Smith's Pygmalion (1975), Daniel Halbert's SmallStar on the Xerox Star
(1984), Allen Cypher's Eager in HyperCard (1991), and Richard Potter's Triggers at the HCIL,
which automated Macintosh applications by recognizing what was on the screen, collected in
Cypher's *Watch What I Do* (1993). Its hard part was always generalization: turning one
recorded run into a program that does the right thing next time, when the names, positions
and screens differ. Language models can now do much of that inference. The parts it needs,
some built and some designed:

- **The recording.** The stream recorder captures what the person did, as events in each
  device's dialect stamped with machine time, alongside the screens' pictures and the ports'
  text. The recorder is built; programs whose steps use the same words as the recording, so
  any recording can be copied into a program and edited, are designed ([EVENT-STREAMS.md](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/EVENT-STREAMS.md)).
- **The inference.** A model reads the recording with what was on screen and on the ports
  before each action, and proposes the program: which typed text should become a parameter,
  which picture or console text each step was waiting for (the `wait` and `expect` steps),
  which repeated actions are a `repeat` or `until`, and which screens are states to `switch`
  on.
- **The check.** The proposal is a YAML program in the fixed vocabulary, not JavaScript, so
  the person can read it, the player can run it against a snapshot of the same machine, and
  any step that fails or differs from the demonstration is shown where it happened. Where
  the model can't tell what was meant, it asks.

A demonstration made on the page and the angel made from it live in the same world as the
machine and the person, which is what HyperLook asked of its tools.

### Driving and monitoring machines

This is a design goal. Parts of it run in the Machine Room today, in more than one form, and
the goal is one shared set of modules: angels that drive and watch emulated machines, many at
once, in one page, sharing code and reading the machines' memory. Existing software that was never meant to be scripted gets a high-level API by being
run on one of those machines and wrapped by an angel. The pieces, in `packages/cabinet/src`:

- **One contract per machine.** [`MachineAdapter`](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/src/stream/machine.ts) gives a machine's
  clock in its own ticks (`now`, `hz`, `wake`), its screens as pictures, named template
  pictures, text ports by name (`text`, `send`), paced key and pointer drivers, its devices
  as stream sinks, and `shot`, `save`, `say` and `log`. Anything written against it works on
  every machine that has an adapter. Today only the SPARCstation has one (`sunAdapter`, used
  from Node); the Apple ][ angel runs on its own engine, and the PDP-10 pages on their own
  program table.
- **Recognition.** [`picture.ts`](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/src/angel/picture.ts) finds and compares regions of a
  frame buffer (`findPicture`, `mismatch`, `rectHash`), so a step can wait until a picture
  appears or the screen stops changing.
- **Expect.** [`expect.ts`](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/src/stream/expect.ts) matches a port's output against exact
  text, globs or regular expressions, first pattern wins, with captures `${0}`..`${9}`
  available to later steps.
- **Programs.** [`program.ts`](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/src/stream/program.ts) plays YAML programs from a fixed
  vocabulary (`wait` for seconds, a picture, a stable screen or console text; `expect` with
  cases and `again`; `send`; device `event`s; `repeat`, expanded to a fixed count; calls to
  definitions; `mark`, `shot`, `check`, `save`). The player is generic over
  `MachineAdapter`. Branching on what's on screen (`switch`, `if`) and open-ended loops
  (`until`, with budgets) are designed in EVENT-STREAMS.md and not built.
- **Streams.** [`stream.ts`](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/src/stream/stream.ts) and [`dialects.ts`](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/src/stream/dialects.ts)
  carry input as `[t, device, kind, ...args]` in each device's own dialect, with a recorder,
  a player, transforms (`retime`, `shift`, `select`, `rename`, `merge`) and a patchbay that
  connects a source in one dialect to a device in another. Because a dialect belongs to the
  device, not the CPU, a light-pen stream recorded on the PDP-7's Type 340 is meant to play
  into the KA10's 340 unchanged once that display is built.
- **Memory.** Angels read emulated memory directly, without side effects: the Apple ][
  through a `peek` that touches no soft switch, the KA10 through its worker's `peek`
  message, which reads through ITS's page tables as the running job sees them, and job
  tables read out of core the way ITS's PEEK and TOPS-10's SYSTAT read them. Machines on the
  page's thread are read in place; machines in workers answer by message.
  (`SharedArrayBuffer` would make worker memory directly readable, at the cost of serving
  every page with cross-origin isolation headers.)
- **The same code in the page and in Node.** The modules are TypeScript that runs in
  both. Today the SPARCstation's recipes run from the command line: `sparc-snap.mjs
  rebuild garnet` boots SunOS, starts OpenWindows, launches Garnet, waits for its windows,
  takes the screenshot and saves the snapshot the website serves. The browser's SPARC page
  doesn't run recipes yet. The ITS snapshots are built by their own command, wait and
  expect steps in `ka10-its.mjs`.

What an angel exports, as a module and a command, is its adapter, its recognizers and its
program library for one machine, application or task.

The name below is about this app, the first host for that ecosystem outside the browser.

## The layers

Each rung is the **beachhead** of the one below it: not the easiest landing, the one that proves
the rest is reachable.

| | What it is | Why it goes first |
|---|---|---|
| **Screen Angel** | The layer. Selectors, event bindings, hybrid recognition, over any app on any platform. | — |
| **Soul Angel** | Screen Angel's first application — carrying souls out of games. | Games are the hardest target. They expose no accessibility tree at all, so the pixel path carries the whole load. Works here, works anywhere. |
| **The Sims 1** | Soul Angel's first application. | Twenty-six years old, live community, known formats, an owner who has stopped maintaining it, and characters people still care about. |

The scoping test is Don's: the Screen Angel "can help you with soulless apps like Microsoft Word
as well as soulful games like The Sims." Games have souls; Word does not. So *soul* cannot name
this layer, and *screen* can.

See [`modules/soul-angel/ARCHITECTURE.yml`](modules/soul-angel/ARCHITECTURE.yml) and
[`modules/soul-angel/GAME-BRIDGES.yml`](modules/soul-angel/GAME-BRIDGES.yml).

## The shape of it

Three ideas, and they have been stable since 2013.

**Selectors over the accessibility tree.** The platform APIs are as low level as the raw DOM.
Give them a selector language, implemented natively for speed, the way jQuery leans on
`querySelectorAll` and only falls back to Sizzle when it must.

**Bind to patterns, not to paths.** Blair MacIntyre's objection in the original thread was that
anything built by drilling down to specific objects breaks on the next app update. jQuery had
already solved that shape of problem with delegated events: handle near the root, match on the
way down, and one binding covers everything that will ever match — including interface elements
that don't exist yet.

**Pixels and accessibility together, not either/or.** Their failure modes don't overlap. Use the
accessibility tree where it exists and tells the truth; read pixels where it's absent or lying;
and use the cheap native query to decide which region of pixels is even worth looking at.

## What changed since he stopped writing about it

**The shell question is settled.** A transparent, always-topmost, click-through web view with
native APIs exposed to its JavaScript — Don's 2013 Slate hack did it, Simon Schneegans' Kando
does it now, and Soul Angel's Electron host does it. Three working implementations of the part
that used to be speculative.

**The recognizer arrived.** The first half of it came from Ben Shneiderman's Human-Computer
Interaction Lab at the University of Maryland. Richard Potter's Triggers was a programming by
demonstration system for the Macintosh that found the data and controls it acted on by
reading the screen's pixels, and used that to add behaviour applications lacked, such as a
floating tool palette for MacDraw II
(["Triggers: Guiding Automation with Pixels to Achieve Data Access"](http://acypher.com/wwid/Chapters/17Triggers.html),
in Allen Cypher's *Watch What I Do*, 1993; his
["Just-in-time Programming"](http://acypher.com/wwid/Chapters/27JITP.html) in the same book
names the obstacles to automating a task while you do it). Morgan Dixon and James Fogarty's
Prefab reverse-engineers a widget tree from raw pixels alone, and Don's standing complaint was that *"Prefab isn't built around a
scripting language like dragonfly, NeWS or AJAX."* His own 2026 note is the other half: Prefab
was pre-LLM pattern recognition, which is much more relevant *with* LLMs. The selector engine and
the event model were never the blockers. Understanding what a widget is *for* was, and that is
now tractable.

## The Clippy question, answered by I Beam

Anything that floats helpfully over your work invites the comparison, and the answer is already
written: **I Beam**, the blinking text cursor embodied — the anti-Clippy, and the patron saint and
user focus of cursor-mirror in MOOLLM.

The difference isn't politeness, it's **where the agent stands.** Clippy sat beside the document
and inferred your intent from outside, so it had to guess, so it interrupted at the wrong moment
— a watcher adjacent to the work has no way to know when the right moment is. I Beam never
guesses, because it occupies your position instead of inferring it. Its own one-line summary:
*"Clippy was an assistant pretending to be an object; I Beam is an object that turned out to be
able to help."*

What the Screen Angel takes from it:

- **Add no new surface.** Act through the application's own widgets, not next to them.
- **Occupy the position, don't infer it.** Bind to the widget the user is actually using.
- **Never arrive on a heuristic.** Click-through and invisible until summoned.
- **Advisory before assistive.** Ted Selker's COACH is the one measured positive result in the
  whole agent story, and its rule is a football coach on the sidelines: comment
  opportunistically, never interfere. Users learning Lisp with it completed five times as many
  exercises as controls with the same interface minus the proactivity.
- **Show the work.** Name the selector that matched and the action taken, so the user learns the
  layer by watching it operate.
- **Stay past the face.** No mascot, no eyes, no mood. McCloud's masking effect punishes detail:
  Clippy had eyebrows, which made it unmistakably somebody else, so you could only ever be
  watched by it. Everyone identifies with the blinking caret completely and nobody has ever found
  it cute.
- **The body is a cursor.** I Beam has no face, but it has a body: the virtual cursor. When a
  pie or an angel takes the pointer under pointer lock, the system pointer is hidden and a
  cursor the page draws comes to life in its place, moved by raw motion, able to warp, park and
  come back to where the press began. Like a Logo turtle, it has a position, a heading and a
  pen, so it can walk a path and draw it; and like the turtle, it is the thing you identify
  with, because it is where you are. The virtual cursor module is I Beam made concrete: it
  beams you into the world, onto the machine's screen or into the pie, and back out when it
  lets go. The design is
  [virtual-cursor-layer.md](https://github.com/SimHacker/MicropolisCore/blob/main/documentation/designs/virtual-cursor-layer.md); the pie's
  lock is built in [`@micropolis/pie`](https://github.com/SimHacker/MicropolisCore/blob/main/packages/pie/README.md), and the Machine Room's
  [input profiles](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/INPUT-PROFILES.md) feed one virtual cursor from the
  mouse, the keys, a touch pad and tilt.

And the circle closes inside this project's own sources. Clippy became the standing exhibit for
**Ben Shneiderman's** side of the 1997 agents debate — the proof that interface agents patronize,
interrupt, and seize control the user never offered. Shneiderman is *in* the
[2013 email thread](sources/2013-email-thread.md): he read the original proposal and forwarded it
to colleagues. So this layer has to satisfy the man who prosecuted the case, and it does, by
I Beam's move: direct manipulation and agency stop competing when the agent is the affordance you
were already using.

The pun is free, and "load bearing" too. Both are bent metal that holds things together — a 
paperclip holds a stack of paper, an I-beam holds up a building. Same job description, 
comically different load rating.

Lineage: `moollm/skills/cursor-mirror/characters/i-beam/` (`README.md`, `CHARACTER.yml`);
archetype at `moollm/skills/no-ai-overlord/archetypes/i-beam.yml`. The reasoning behind every
bullet above, sourced to the 1997 debate and to Selker, Nass, Lanier, Wright and Papert, is
`moollm/skills/cursor-mirror/characters/i-beam/CONSTITUTION.md` — worth reading before designing the
[`AGENT.yml`](AGENT.yml) Clippy gate, which is where these rules become code.

## The lineage this is the third instance of

`uwm` under X10, cracked open with its main loop rewritten in Mitch Bradley's Forth so pie menu
tracking could be scripted. NeWS, where the window manager was just part of the toolkit, running
in the server, subclassable, scripted in PostScript — AJAX before AJAX. Then a window manager
scripted in JavaScript. Same shape, three decades apart.

The difference is that the first two could run code *inside* the window system, and nobody will
ever ship one of those again. The Screen Angel has to work from outside and above. That constraint 
is the whole design.

## Driving it from an agent

The layer is reachable over a local socket, which means Cursor, Claude, a shell script, or
a Python REPL can *be* the Screen Angel rather than talk to something that has AI inside
it. One protocol, three front ends:

```bash
./cli/screen-angel info                 # backend, permissions, modules
./cli/screen-angel show 'button'        # find widgets and outline them on the real screen
./cli/screen-angel mcp                  # serve the same verbs as MCP tools
```

The skill in [`skills/screen-angel/`](skills/screen-angel/) documents all of it at four
resolutions — [`GLANCE.yml`](skills/screen-angel/GLANCE.yml) to decide if it is relevant,
[`CARD.yml`](skills/screen-angel/CARD.yml) for the interface,
[`SKILL.md`](skills/screen-angel/SKILL.md) for the full protocol and the selector language,
and [`README.md`](skills/screen-angel/README.md) for why each decision was made. It works
standalone, outside MOOLLM, with no install step.

## The JavaScript console is a supported way to use it

Not a debugging aid. For an app whose whole subject is other applications' interfaces,
typing a selector and watching boxes appear on the real screen is a shorter loop than any
UI could be, so the console is set up to make that one line long.

Open it four ways: **Developer → JavaScript Console** (`Cmd-Opt-I`), the menu bar item,
`F12` inside either window, or from a terminal — which works when the app is not frontmost
and when there is nobody at the keyboard at all:

```bash
./cli/screen-angel devtools                       # toggle it
./cli/screen-angel devtools --overlay             # the transparent layer
./cli/screen-angel eval "await \$show('button')"  # type into it from here
```

The overlay is worth naming separately. It is created unfocusable so it can never steal
keyboard from a game, which means no click and no menu accelerator ever reaches it — that
window is only openable by asking for it by name.

Waiting at the prompt:

| Call | What |
|------|------|
| `await $q('button')` | query the focused app, print a table, keep it as `$a.last` |
| `await $show('button[name*=Save]')` | query **and** outline the matches on the real screen |
| `await $hi($a.last)` / `await $clear()` | outline elements or rects; clear them |
| `await $look()` | screenshot the display, rendered inline in the console |
| `await $at(400, 300)` | the element under a screen point |
| `await $say('hello')` | one line on the overlay |
| `$help()` | all of it again |

Two DevTools features are worth turning on. **Settings → Console → Enable custom
formatters** makes an element print as `button "Save" 320,185 16x16` instead of a grey
`Object` — for a tree of hundreds of near-identical nodes that is the difference between
reading the log and clicking through it. And queries emit `performance.measure` marks, so
a tree walk shows up as a labelled bar in the **Performance** panel next to the paint it
caused.

Starting it never takes focus. The console window appears with `showInactive`, because
this app's subject is whatever else is frontmost: half the protocol is phrased in terms of
the focused window, so a console that activated itself would answer the first question
wrong, reporting on itself instead of on the thing you were looking at. `SCREEN_ANGEL_QUIET=1`
goes further and shows no window at all, which is what you want when a script or a test
run starts the app and nothing should move on screen.

Which means you need a way back in, and on macOS the obvious ones are not available. The
overlay asks to be visible on fullscreen spaces, and that request switches the whole
application to accessory activation policy — no Dock icon, no place in Cmd-Tab. It is an
either/or, not an oversight: restoring the Dock icon with `app.dock.show()` also stops the
overlay from covering another app's fullscreen space, which is the entire job. A menu bar
item is the intended way in, and a menu bar can be too full to show one, silently, with no
indication that anything was dropped.

So the reliable route is the socket:

```sh
screen-angel console            # bring it up, on whatever space you are on
screen-angel console --toggle   # or --hide
```

It appears on the current space, including someone else's fullscreen space, because a
window that opens somewhere you are not looking is not a way back in.

For an external debugger — Chrome's own `chrome://inspect`, or anything speaking CDP —
set `SCREEN_ANGEL_DEBUG_PORT=9222` before launching. Off by default, because it opens a
port any local process can attach to, and a debugger attached to *this* app can read the
accessibility tree of every window on the desktop.

## In this directory

| File | What |
|------|------|
| [`SCREEN-ANGEL.yml`](SCREEN-ANGEL.yml) | The design, deduped — each idea stated once with the post it came from, plus the backlog of what was never built |
| [`PROTOCOL.yml`](PROTOCOL.yml) | The control protocol: wire format, image transports, symbolic capture regions, and which parts are built versus specified |
| [`ANGEL-EVENT-BUS.yml`](ANGEL-EVENT-BUS.yml) | The Angel Event Bus: one name for the notification channel, why push belongs at the edges and never at the core, why a semantic statement is a tree node instead of a message, and why every event shares the ring buffer's clock |
| [`RECORDER.yml`](RECORDER.yml) | The always-on ring, clock-aligned chunks, the frames mode for real-time analytics, sinks, and live output to OBS |
| [`STUDIO.yml`](STUDIO.yml) | Pause, scrub back, select a moment in time and space, caption it, and send it somewhere |
| [`APP-CONTROL.yml`](APP-CONTROL.yml) | Driving an application's lifecycle — and the seamless cut that the save-file choreography exists to produce |
| [`MEDIA-STREAMS.yml`](MEDIA-STREAMS.yml) | Media Streams and MediaFlow, 1991–1997 — the icon grammar that turns out to be the modern vision task taxonomy, the auto-rumbler, streams and sessions, and why pull-based evaluation makes retiming free |
| [`AR-SDKS.yml`](AR-SDKS.yml) | A raid on augmented reality toolkits for ideas: named triggers, signal-to-parameter bindings, effect graphs, templates — and what does not apply when the world is a flat screen |
| [`EGGS.yml`](EGGS.yml) | The egg: an asynchronous task reified as an object in the world — its pie-menu tree IS its return type, HATCH commits, hatching empty cancels, and the character comes back exactly where she vanished; plus the two channels into a closed game and why one of them needs no save-quit-restart |
| [`LIVE-VIEWS.yml`](LIVE-VIEWS.yml) | Every window as a live texture we own: the measured off-screen capture, the proxy Space, the virtual-display parking lot, proxy/overlay/hop modes, input to windows that are not in front, peered Angels across machines, and the phone as a view-and-voice client |
| [`BROWSER.yml`](BROWSER.yml) | The most important bridge: our own Electron as a browser with in-process CDP and offscreen textures, the extension for the user's own browser, what CDP screencast is fast enough for, and every tab as a target |
| [`MOBILE-CAMERA.yml`](MOBILE-CAMERA.yml) | Screen Angel with a phone camera instead of a framebuffer: what a read-only reader unlocks that the desktop one cannot have, which of the five stages are shared code, why photographing a display is harder than the decoder, where the work goes between GPU shaders and wasm, and how much of the app runs on a phone |
| [`RECOGNIZER.yml`](RECOGNIZER.yml) | How codes get found and read: zxing-wasm for QR because it is somebody else's solved problem, and an egg reader that is easier than a QR reader by construction — one axis, fiducial caps, a known palette, and the zoom told to it rather than searched for |
| [`OPTICAL-CHANNEL.yml`](OPTICAL-CHANNEL.yml) | How a finished game with no API asks us for something and hears an answer back: colored eggs and QR codes on the way out, pie menus and dialog trees on the way in, and one compile that emits both halves |
| [`MODULES.yml`](MODULES.yml) | Screen Angel as a host: in-process modules with full access, the sandboxed tier for everything else, and why installation is the real grant |
| [`AGENT.yml`](AGENT.yml) | The loop that decides which mechanism to use: screen plus tree plus intent plus granted tools — and the Clippy gate that lets inference prepare and rank but never act |
| [`ANALYTICS.yml`](ANALYTICS.yml) | Sending video out to a video analytics system and layering the annotations back over the footage they came from — with the standard CV vocabulary, and the engine truth that makes game footage labelled footage |
| [`ACCESSIBLIFY.yml`](ACCESSIBLIFY.yml) | Deducing what an app failed to expose — OCR, widget recognition, the merged tree with provenance, and why web content is the one case we can fix for every other client |
| [`CAPABILITIES.yml`](CAPABILITIES.yml) | Permissions in three layers: what the OS enforces on us, what we enforce on modules and clients, and what can only be declared and audited — plus what still works with each grant missing |
| [`DISTRIBUTION.yml`](DISTRIBUTION.yml) | Free on Steam, what unlocks, and what never goes behind the paywall |
| [`STEAMWORKS.yml`](STEAMWORKS.yml) | Getting onto Steam: the free development track against App ID 480, the paid release track and its 30-day clock, and every credential named rather than stored |
| [`skills/screen-angel/`](skills/screen-angel/) | The skill: how an agent drives the layer, at four resolutions |
| [`cli/`](cli/) | The Python client — `client.py` is the implementation, the CLI and MCP server are wrappers |
| [`sources/2013-06-26-slate-issue-322.md`](sources/2013-06-26-slate-issue-322.md) | The earliest dated artifact — the issue describing the working prototype, two years before the first public post |
| [`sources/key-quotes.md`](sources/key-quotes.md) | 34 verbatim quotes, extracted rather than retyped |
| [`sources/2013-email-thread.md`](sources/2013-email-thread.md) | The rescued wiki page in full: Don → Peter Korn → Jonathan Payne → Ben Shneiderman → Blair MacIntyre → James Landay → Morgan Dixon |
| [`sources/hacker-news-progression.md`](sources/hacker-news-progression.md) | All eighteen posts in order, what each added, and what could not be verified |
| [`sources/prefab-bibliography.md`](sources/prefab-bibliography.md) | Dixon and Fogarty's papers, checked against Crossref, with the two citation errors that circulate |
| [`sources/2013-jquery-pie-menus.md`](sources/2013-jquery-pie-menus.md) | The rescued companion page — the pie menus that ran on the 2013 overlay |

The wiki those pages came from is gone; the text is recovered from the Wayback Machine. The
static `donhopkins.com/home/` tree the thread links into is still live and serving.

↑ [`../../README.md`](../../README.md)
