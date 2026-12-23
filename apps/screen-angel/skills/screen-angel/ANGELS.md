# Angels: kinds, machines, apps and tasks

Status: design. No code changes. This document is the plan for refactoring the Machine
Room's per-machine automation into shared angels.
Date: 2026-12-20
Related: [SKILL.md](SKILL.md) (the desktop accessibility layer) ·
[angels/](angels/README.md) (the collection) ·
[../../README.md](../../README.md#not-one-angel) (what a screen angel is) ·
[EVENT-STREAMS.md](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/EVENT-STREAMS.md) (streams and programs)

Throughout, CAB means `WillWrightShowForFood/packages/cabinet` and TIES means
`WillWrightShowForFood/apps/ties/src/lib`.

## What this adds to the skill

Until now this skill described one angel: the desktop layer that reads accessibility trees.
The Machine Room (the web pages in WillWrightShowForFood that run emulated machines) has
grown many more, each written for one machine: an angel engine for the
Apple ][, a program table for the PDP-10, recipes for the SPARCstation, demo scripts for the
PDP-7. They do the same jobs in different ways. This document names the jobs, gives each a
card, and says where each one lives in the code today, so the code can be brought together
into shared modules that are parameterized or subclassed for each machine, or, where
possible, shared outright and configured by data.

The design rests on three ideas:

1. Kinds are interfaces. A kind of angel (a terminal, a floppy drive, a text adventure,
   a video player) is defined once, by a card listing its methods, events and
   advertisements. It says what an angel does, not how. The model is a COM interface
   rather than a class.
2. Angels implement and combine kinds. The Little Computer People angel (for David
   Crane's 1985 Activision game, in which a small man lives in a house inside your computer) is a floppy
   drive, a prompt answerer, a speed control, a conversation and a character bridge at once,
   configured for one program. Like a C++ class implementing several COM interfaces, it
   combines kinds instead of sitting in one branch of a class tree.
3. Interfaces sit on top of APIs. Every angel exports TypeScript modules: types,
   enumerations, schemas and classes, with a command-line wrapper. A person's interface
   (buttons, pie menus, a chat field) and an agent's tools are both layers over the same
   exports. Both use the angel; neither one is the angel.

## The collection: `angels/`

The collection is called `angels/`. "Pantheon" and "host" were considered and set aside,
because directory names should describe their contents and someone new should be able to
guess what's in a directory from its name.

The collection is not one class tree. It is a few categories, and inside `apps/` the
directories are named big-endian, from the machine down to the application, so a sorted
listing groups everything that runs on one machine, then one system, then one window system.
Names can be long.

```
angels/
  README.md
  kinds/                      what an angel can be: interfaces, one card each
    machine/
    terminal/
    media-drive/
    speed/
    snapshot/
    looks/                    screen and text recognition
    prompts/                  answering a program's questions
    conversation/             a free-text field with suggestions
    text-adventure/
    character-bridge/
    video-player/
    recorder/
    voice/
    memory-viewer/
    demo-player/
  machines/                   one per emulated machine: implements kinds/machine
    apple2/
    pdp7/
    pdp10-ka10/
    sparcstation-2/
    c64/
  apps/                       big-endian: machine / system / window system / app
    apple2/booter/little-computer-people/
    apple2/booter/mind-mirror/
    apple2/infocom/zork-i/
    apple2/adventure-international/scott-adams/
    pdp10-ka10/its/zork/
    pdp10-ka10/its/adventure/
    pdp10-ka10/its/haunt/
    pdp10-ka10/its/macsyma/
    pdp10-ka10/tops10/mud/
    sparcstation-2/sunos/openwindows/garnet/
    web/youtube/
  tasks/                      work that crosses apps and machines
    build-snapshot/
    move-in/                  bring a character from Soul City into a game
```

`booter` is the Apple ][ community's word for a disk that boots straight into its program
with no operating system in between. Where a game runs inside an interpreter, the
interpreter takes the system's place (`apple2/infocom/zork-i`).

## Every angel has a card

Each directory holds a `CARD.yml`. A kind's card defines an interface; an angel's card says
which kinds it implements and how it's configured. Both carry Dublin Core metadata, so the
collection can be indexed, searched and listed by people and programs alike.

```yaml
dc:                                   # Dublin Core
  title: Little Computer People       # human-readable
  description: Moves a Little Computer Person in, and keeps you company while he lives there.
  subject: [apple2, game, simulation, activision, david-crane, characters]
  creator: Don Hopkins
  date: 2026-12-20
  type: angel                         # angel | kind
  identifier: apps/apple2/booter/little-computer-people
  relation: [kinds/media-drive, kinds/prompts, kinds/speed, kinds/conversation, kinds/character-bridge]
  source: WillWrightShowForFood/packages/cabinet/angels/little-computer-people/ANGEL.yml
  language: en
implements: [media-drive, prompts, speed, conversation, character-bridge, voice]
machine: machines/apple2
methods: { ... }                      # the kinds' methods, configured
advertisements: { ... }               # moollm advertisements: what it offers, when, how much
exports:                              # the TypeScript modules and the command
  module: "@wwsff/angels/apple2/little-computer-people"
  cli: "angel apple2/little-computer-people <verb>"
```

A kind's card has the same `dc` block with `type: kind`, then `methods` (name, arguments,
result), `events` (what it reports), `advertisements` (the moollm form: score, when it
applies, effect), and `implemented_by` (the angels that implement it today).

## The kinds

Each row is an interface. "Today" says where the job is done now; most are done more than
once.

| Kind | Methods (sketch) | Today |
|---|---|---|
| machine | `now`, `hz`, `wake`, `screens`, `ports`, `keys`, `pointer`, `devices`, `shot`, `save`, `say`, `log` | `MachineAdapter` in CAB/src/stream/machine.ts. Only the SPARCstation implements it (`sunAdapter`, from Node). The Apple ][ has a de facto facade, `AppleEngine` in TIES/apple.svelte.js. |
| terminal | `send(text)`, `expect(patterns)`, `lines()`, `baud`, `prompt` | CAB/src/stream/expect.ts (`ExpectBuffer`, `Expecter`); CAB/src/lines (`tty.ts`, `paper.ts`, `ports.ts`); TIES/TextConsole.svelte; the step runner in TIES/its-worker.js. |
| media-drive | `insert(drive, disk)`, `flip`, `eject`, `writeProtect`, `disks` | CAB/disks/apple2/APPS.yml actions (`insert`), `apple.insert`, `Play.start` in CAB/src/apple2/games.ts, the `insert` methods in korz-apple and microm8. |
| speed | `set(rate)`, `warp(n, frames)`, `zoom while typing` | Apple: `apple.speed(warp, frames)`; PDP-10: `RATES` and zoom in TIES/pdp10.svelte.js; PDP-7: `RATES` in TIES/CabinetApplet.svelte; SPARC: pacing in SparcMachine.svelte. Shared only by RateSlider.svelte. |
| snapshot | `save`, `restore`, `build(recipe)`, `publish` | Per machine: `saveCabinet`, `savePdp7`, `saveKa10`, `saveSun4c`, `apple.snapshot()`; shared store in CAB/src/save (`SnapshotLibrary`, `SnapshotShelf`); builds in sparc-snap.mjs and ka10-its.mjs. |
| looks | `sees(look)`, `findPicture`, `stable`, `text(regex)` | CAB/src/angel/picture.ts (`findPicture`, `mismatch`, `rectHash`); angel `looks` (PNG regions or text regexes) in CAB/src/angel/angel.ts; recipe `see` waits. |
| prompts | `ask(id)`, `answer(text)`, defaults, validation | Angel `ask` states (LCP's name and date); its-programs `asks` (regexes on the paper's tail); APPS.yml `actions.prompt`; TIES/MudArrival.svelte (name, sex, password), whose own comment says it mirrors LCP. |
| conversation | `say(text)`, `examples`, `groups`, `keep open` | The ScreenAngel ask field with `keep`, `examples` and `groups`; TextConsole. |
| text-adventure | `go(direction)`, `look`, `inventory`, `verbs`, `place`, `save`, `restore` | Two separate implementations: `GameSpec` with `COMPASS` in angel.ts and TIES/machines/AdventurePad.svelte (Apple), and `COMPASS`, `words` and `compass: true` in TIES/its-programs.js with inline markup in Pdp10Machine.svelte (PDP-10). |
| character-bridge | `exportPerson`, `importPerson`, `people` | CAB/src/apple2/lcp.ts and CAB/src/c64/lcp.ts, CAB/src/apple2/mind-mirror.ts, `BRIDGES` in CAB/src/apple2/games.ts, and Soul Angel's game bridges in ../../modules/soul-angel. |
| video-player | `play(source)`, `seek`, `pause`, `chapters`, `transcript` | TIES/YouTubeEmbed.svelte, TIES/WebPanel.svelte, `VIDEOS` in TIES/game-about.js. An emulator playing a recorded session is a video player too. |
| recorder | `record`, `play`, `retime`, `merge`, `patch` | `@hyperties/stream` (MicropolisCore `packages/stream`: `stream.ts` with `Recorder`, `StreamPlayer`, transforms; `dialects.ts` with `Patchbay`, no users yet), CAB/src/session.ts (PDP-7 sessions). |
| voice | `say(text)`, `voice`, `tone`, `spell(abbreviation)` | TIES/voice.svelte.js, TIES/tty-voice.svelte.js, TIES/cast.svelte.js, TIES/speech.js, CAB/src/spoken.ts; angel `sayDate` and `fillReply`; its-programs `says`. |
| memory-viewer | `peek(from, count)`, `disassemble`, `symbols`, `jobs` | TIES/AppleMemory.svelte (`peek` with no soft switches), TIES/Pdp10Memory.svelte and the worker's `peek` through ITS's page tables, CAB/src/ka10/its-jobs.ts, CAB/src/ka10/tops10-jobs.ts. |
| demo-player | `play(demo)`, `stop`, `step` | `DemoScript` generators in CAB/src/symelec-demo.ts (`houseDemo`, `lp370Demo`, `hiloDemo`, `landerDemo`); PROGRAMS in TIES/cabinet-programs.js. |

Two kinds stay in the existing skill: the desktop accessibility layer (selectors over
AXUIElement and UI Automation, [SKILL.md](SKILL.md)) is the `machine` kind for the real
desktop, and the page overlay is its `looks`.

## The machines

| Machine | Implements `machine` today? | What stands in for it |
|---|---|---|
| sparcstation-2 | Yes, `sunAdapter` (CAB/src/sparc/recipe.ts), from Node only | The browser page (TIES/sparc-worker.js) doesn't run recipes. |
| apple2 | No | `AppleEngine` (TIES/apple.svelte.js) over microM8 and Korz; the angel engine hard-codes `APPLE_HZ`. |
| pdp10-ka10 | No | TIES/pdp10.svelte.js (`type`, `typeSteps`, `setRate`, `setBaud`, `snapshot`, `restore`, `peek`) and the worker's step runner. |
| pdp7 | No | TIES/CabinetApplet.svelte and session recording. |
| c64 | No | Save bridges only (CAB/src/c64/lcp.ts). |

## Text adventures: what's shared and what isn't

Text adventures are the clearest case for one kind with many configurations. Across the
Apple ][ angel's games (Zork I–III, Scott Adams) and the ITS and TOPS-10 programs (Zork,
Adventure, Haunt, MUD):

- Shared by all: the compass, LOOK, inventory, save and restore, knowing when the game is
  waiting for a command, the about page and songs, and spoken abbreviations.
- Shared by most: the Apple angel's common verb lists (`&often`: INVENTORY, TAKE and DROP
  ALL, TAKE, DROP, EXAMINE, OPEN, CLOSE, READ, PUT, AGAIN, WAIT; `&the-game`: SCORE,
  DIAGNOSE, VERBOSE, BRIEF, SAVE, RESTORE) are the base list for any Infocom-style game.
- Per game: the prompt's regex, how directions are spelled (Scott Adams uses single
  letters; Zork III maps "in" to ENTER), the full verb list (extracted from the game itself:
  scripts/zork-words.mjs reads the Apple version's dictionary from memory, scripts/mud-words.mjs
  reads MUD's synonym lists), how saving works, any login or arrival, and capitals.
- Per interpreter: the screens around the game itself: the Apple angel's states for columns,
  MORE, and Scott Adams' menus and page flips.

So `kinds/text-adventure` defines the methods; a base configuration holds the Infocom-style
verbs; each game's card adds its prompt, spellings, verbs and save rules. The two compass
interfaces (AdventurePad.svelte and the PDP-10 page's inline buttons) become one view over
the kind.

## Little Computer People: the most complete angel

The Little Computer People angel is the most complete angel today, and the one to show first.
It runs on the Apple ][+ from a cracked copy of the original disks. What it does, all of it
working in the page:

- Disks. It knows the guestbook and house disks, including Rob's, Ivan's and Fritz's
  houses, and turns the disk over for you when the program asks (APPS.yml: Move In, Visit,
  Turn the Disk Over).
- Prompts. It recognizes the sign-in screens and gives you text fields for your name and
  the date, with today's date as the default and the date read back aloud.
- Speed. Moving in takes minutes of watching a man carry boxes. The angel runs those
  states at a hundred times speed, drawing one picture per game second, and presses Return
  every five seconds in case the program is waiting, then drops back to normal speed when he's
  home. The page's default Apple ][ CPU is the Korz compiler, which turns runs of 6502
  instructions into JavaScript functions; that's what makes a hundred times affordable.
- Talk. At home, a "Say something to him" field stays open, with suggested sentences and
  word groups taken from the program's own parser vocabulary, and buttons for the control
  keys that feed him, give him water, set the alarm, phone him, pat him, play a record and
  hand him a book.
- Music and speech for each state.
- Character bridge. His record can be exported from the house disk and imported into
  another (CAB/src/apple2/lcp.ts), which is how he can visit Soul City.

As cards, it implements `media-drive`, `prompts`, `speed`, `conversation`, `voice` and
`character-bridge`, on `machines/apple2`. Its configuration today is two files:
CAB/angels/little-computer-people/ANGEL.yml (states and looks) and its entry in
CAB/disks/apple2/APPS.yml (disks and actions). The worked card is in
[angels/apps/apple2/booter/little-computer-people/CARD.yml](angels/apps/apple2/booter/little-computer-people/CARD.yml).

## Where the same job is done more than once

A survey of the code found these duplications to merge:

- Wait for text, then type. `console` waits and `Expecter` in program.ts; the its-worker
  step runner; three separate loops in catalog-pictures.mjs plus an Apple one with `insert`;
  `runUntil` in ka10-its.mjs and ka10-tops10.mjs; `until` and `typeLine` in apple-bench.mjs
  and microm8-bench.mjs; `typeKeys` in sparc-prom.mjs.
- Step languages. Four: recipe YAML (program.ts), `shot.steps` in APPS.yml and
  its/catalog.yml, its-programs `start` and `quit`, and the PDP-7 `DemoScript` generators.
- Prompt recognition. Angel `looks` and `states`, its-programs `asks`, APPS.yml prompts,
  tty.ts prompts.
- Compass and vocabulary. Two `COMPASS` definitions, two compass views, two shapes of
  word groups (`CommandSpec` versus `words: [{title, lines}]`).
- Identity entry. LCP's name and date, MudArrival's name, sex and password.
- Speed. Four tables, one shared slider.
- Snapshot builds. sparc-snap.mjs with sparc-packs-upload.sh; ka10-its.mjs `--save` with
  its-snaps-upload.sh and its-packs-upload.sh; tops10-packs-upload.sh.
- Screenshots. catalog-pictures.mjs, the recipe `shot` op, angel-run's frame dumps,
  TIES/screen-copy.js, ScreenCopy.svelte, TIES/save-image.js.
- Game tables. CAB/src/apple2/games.ts and CAB/disks/apple2/APPS.yml describe Apple
  programs twice.

## The order of the refactoring

Each step leaves everything working.

1. One clock. Give the angel engine (CAB/src/angel/angel.ts) its machine's clock instead of
   `APPLE_HZ`, so the same engine can run on any machine.
2. Adapters for the other machines. Write `MachineAdapter` for the Apple ][ (from
   `AppleEngine`), the KA10 (from pdp10.svelte.js and the worker) and the PDP-7, in the page
   as well as in Node. Run the SPARC recipes in the browser page through the same player.
3. One step language. Make program.ts the only step language: translate `shot.steps`,
   its-programs `start` and `quit`, and the scripts' loops into programs, and add the
   control steps EVENT-STREAMS.md designs (`switch`, `if`, `until` with budgets).
4. One schema for app angels. Fold ANGEL.yml, APPS.yml, games.ts and its-programs.js
   into cards in `angels/apps/`, one directory per app, keeping their data. Generated
   vocabularies stay generated.
5. One view per kind. One compass and word-group view for text adventures; one prompt
   card for identity entry (LCP and MUD); one speed control.
6. Exports. Each angel publishes its TypeScript module and a command, so an agent can
   call `angel apple2/little-computer-people move-in --name DON` and a test can run it
   headless.
7. Making angels by demonstration, built on all of the above ([../../README.md](../../README.md#making-angels-by-demonstration)).
