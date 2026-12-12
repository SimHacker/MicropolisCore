# Lockstep multiplayer: one stream of commands, an engine in every browser

**Status:** Design (Don, 12 December 2026). Nothing built.
**Companions:** [command-path-collaboration-modes.md](command-path-collaboration-modes.md) ·
[command-timeline-git-branches.md](command-timeline-git-branches.md) ·
[multiplayer-browser-lessons.md](multiplayer-browser-lessons.md) ·
[`skills/micropolis-command-bus/`](../../skills/micropolis-command-bus/SKILL.md) ·
the 1993 X11 SimCityNet on emulated SPARCstations, its floor and tables, in
[SIMCITYNET.md in WillWrightShowForFood](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/SIMCITYNET.md), and its network in [VIRTUAL-NETWORK.md](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/VIRTUAL-NETWORK.md)

Don wrote this down first in the OLPC notes
([OLPC-notes.txt](../notes/legacy/OLPC-notes.txt), *Recoverability*): instead of X11, "which
will cause the application to crash horribly if the network connection is lost", every player
"runs their own copy of the simulation in lock-step", like The Sims Online, "so anyone can join
the game by cloning its current state, subscribing to its edit event stream, and submitting all
their edits", with private branches of history for collaborative undo. This document is that
design, for the WebAssembly engine.

## Two ways to share a city

**SimCityNet, 1993**: one simulator, many X displays. SimCity runs on one machine and draws every
player's windows over X11. It is the original, it runs unchanged on the emulated SPARCstations,
and it costs the host for every player, so four is comfortable.

**Lockstep**: an engine in every browser, one stream of commands. Each person's browser runs the
Micropolis engine (the WebAssembly build of `packages/micropolis-engine`). What the room carries
is only what people do: the command bus's commands, a few dozen bytes each. A sequencer puts
them in one order and gives each the tick it takes effect on; every engine applies the same
commands at the same ticks and arrives at the same city. Nothing else crosses the wire: not the
map, not pictures, not windows.

So the user interface is distributed with the simulation. Each person has their own views,
overlays, windows, pie menus and layout, HyperLook style, editable and their own; none of it
is anyone else's business. A watcher runs the engine too, and costs the room one more listener
to a stream of tiny messages. The number who can watch a city is the number the server can send
a few small messages a second to: thousands.

## Cozy pace

The games this is for are slow and talky: negotiation, proposals, votes, budgets argued over,
a city months per minute, not a twitch game. A few ticks a second is plenty, and that makes
lockstep easy:

- A command takes effect on the next tick or the one after; at a few ticks a second nobody can
  feel a beat of delay, and there is no prediction and no rollback.
- Tools still feel instant: the command bus's **preview** draws the ghost of the road or zone
  on the player's own map as they drag, and everyone else's map shows it as a proposal or a
  pending edit until its tick comes.
- The city can stop: while a vote is open, while nobody is playing, while the players are
  talking. Pausing is a command too.

More than four players is natural here: eight, sixteen, a class. The 1993 design's governance
(votes for expensive decisions, shared budget, the Talk line) is what makes many players work,
and every part of it is a command in the stream: propose, vote, withdraw, approve.

## What makes it deterministic

Every engine must compute the same city from the same start and the same commands. From the
engine's source:

- **Random numbers**: the engine has its own generator, a linear congruential one in
  `random.cpp` (`simRandom`, seeded by `seedRandom`), used for everything from fires to
  traffic to the monster. Seeded the same, it gives the same numbers on every machine.
- **But it seeds itself from the clock.** `initWillStuff()` (`initialize.cpp`), run when a city
  is loaded or made, calls `randomlySeedRandom()`, which seeds from `gettimeofday`. In a shared
  game the seed comes from the room: `seedRandom(roomSeed)` straight after, every time, or a
  version of `initWillStuff` that takes the seed.
- **Floating point**: the demand valves and the budget use `float` (`simulate.cpp`,
  `budget.cpp`, `message.cpp`). WebAssembly's arithmetic is IEEE and the same everywhere for the
  same module; only the bit patterns of NaNs may differ. So every peer runs the same build of
  the engine, named by its hash in the room, and a peer with another build watches but does
  not play.
- **Time comes from the sequencer.** The engine advances only when the stream says a tick has
  come (`simTick()`, which runs `simLoop`: the sprites' `moveObjects()` and `simFrame()`), never
  from `requestAnimationFrame` or the wall clock. Two things need care. `animateTiles()`
  rewrites animated tiles' numbers in the map itself, so it runs per tick in every engine or
  moves into drawing, and the map's hash leaves out the animation. That was done once already:
  the 2009 server for the Flash and OpenLaszlo client (C++ engine, SWIG, Python, TurboGears,
  AMF) compressed its map changes through a map of animation groups, every tile of a loop or
  sequence standing for the group's first, so blinking and turning tiles sent nothing and the
  client animated them itself (`AniTileGroupMap` in
  [micropolisturbogearsengine.py](https://github.com/SimHacker/micropolis/blob/master/MicropolisCore/src/pyMicropolis/micropolisEngine/micropolisturbogearsengine.py),
  built from `getNextAnimatedTile`, with the end states of one-way sequences such as the
  bulldozer's explosion as an open question). The lockstep hash and the map sent to watchers
  use the same map. And `simulateRobots`
  calls out to the page; whatever robots do to the city has to be deterministic or a command.
  Drawing between ticks (smooth sprite motion, the tiles' cycles) is per browser and changes
  nothing.
- **Everything that changes the city is a command**: tools, budget, taxes, speed, options,
  disasters, the auto-budget's answer, loading a scenario. Callbacks from the engine to the page
  are outputs only.
- **Checked as it runs.** Every so many ticks each peer sends a hash of the map, the funds, the
  histories and the generator's state. A peer that differs reloads the latest checkpoint and
  the commands since, and the disagreement is logged with the command log: a determinism bug,
  with the means to replay it.

## Ghosts, plans and blueprints (Don, 12 December 2026)

Build it in this order:

1. **Ghosts first.** Every tool draws a ghost: the road, zone or plant as it would be, on the
   player's map as they drag and on everyone else's as theirs, before anything is applied. SimCity
   for X11 already had one ghost, the pending plan bouncing on the map while its vote is open
   (bounce height for votes still needed, as in
   [collaborative-microworld-lineage.md](collaborative-microworld-lineage.md)).
2. **Rules for applying a ghost**, per tool, role and room: at once, on the next tick (a road
   within your allowance); by vote (a stadium, or anything over a cost); by its owner's yes (in
   someone else's subdivision, [micropolis-role-sheets.md](micropolis-role-sheets.md)); as soon
   as it can be (when the funds are there, after the road it needs); or never, drawing only, a
   sketch to talk over.
3. **Plans: many ghosts as one proposal.** One person lays out a whole neighborhood (its roads,
   zones, wires, a park, a fire station), and it goes up as one plan with its total cost and its
   forecast (the city run ahead with and without it, as in
   [predictive-cursor-and-god-zone-editor.md](predictive-cursor-and-god-zone-editor.md)). One
   vote, then applied all at once, on one tick, undone as one; or built a piece at a time as
   funds allow, in order, as Factorio's construction robots fill in its ghosts.
4. **Blueprints**: a plan saved to use again, a command stream with an anchor, as Factorio has
   them ([command-timeline-git-branches.md](command-timeline-git-branches.md#relative-playback-macros-and-blueprints)
   owns the format). Smart ones take parameters (width, density, zone mix, budget) and
   generative ones are programs (Logo, Snap!, a character advising the mayor) that lay out
   their ghosts to fit the place: along the river, around the hills, joined to the roads that
   are there.

**How a ghost looks (later).** Draw it in the black-and-white tiles, the set SimCity kept for
monochrome screens (`tilesbw.xpm` in the GPL micropolis-activity), blended over the color tile
really there, so both show through: black and white means not built yet. When a ghost is
built, it colorizes: the ghost fades out as the new color tile fades in, a plop you can see.
That takes a tile renderer that blends layers, which the WebGPU one will
([unified-webgpu-renderer.md](unified-webgpu-renderer.md)).

All of it is commands in the stream: a ghost is a proposal, a plan is a group of them, a vote
and its result are commands, and applying is the sequencer's tick, so every engine sees the
same plan go in at the same moment.

## The sequencer, checkpoints, late joiners

- **The sequencer** is the room on the hyperties server: it takes commands from the players,
  stamps each with a tick, and sends out one beat per tick (`tick 1234: [commands]`), even when
  empty. Its beat rate is the game's speed. It does not need to run the engine; a headless one
  in Node (the same WebAssembly) can, to make checkpoints and to have the city when nobody is
  there.
- **A checkpoint** is the engine's whole state at a tick. A `.cty` save is not enough: it has no
  generator state, no sprites, and loading one runs `initWillStuff()`. The engine needs a full
  state save, or the WebAssembly memory of the `Micropolis` object, taken between ticks.
- **Joining late**: the latest checkpoint, then the commands since, run as fast as the browser
  can, then the live stream. A watcher is in the city in seconds.
- **A reload is a rejoin.** The stream is the queue: the page comes back, its seat key (in the
  tab's `sessionStorage`) claims the same seat, and it joins late, in seconds. Nobody else waits
  for it, and the city does not stall.

## Players, watchers, residents

- **Players** can send commands; the room's seats say how many.
- **Watchers** run the engine and send none; they chat, and can be invited to a seat.
- **Residents**: language-model players and advisors read the same city from their own engine
  and send commands like anyone, through the bus's policy (proposals for anything costly).
- **Your own branch**: anyone can take the checkpoint and the stream, stop following, and play
  on alone: a private experiment that can come back as a proposal
  ([command-timeline-git-branches.md](command-timeline-git-branches.md)). A whole game is a
  command log and its checkpoints, so it replays and forks.

## A new table from here and now

Anyone in a crowded room can branch the city into a new table, like a store opening another
checkout line: the checkpoint at this tick (or any earlier one) and a new stream from it, with
seats for whoever opened it and the next in the queue, and watchers welcome. One person says
"branch" and an invite goes out on the chat; the first clicks get seats, later clicks a place in
line, and watchers hop between the rooms to see the timelines diverge, the two cities' graphs on
one chart from the tick they split. The room's server
keeps each table's parent, the tick it branched at and the checkpoint's hash; that lineage is
the first step toward the plan in
[command-timeline-git-branches.md](command-timeline-git-branches.md), every city's history and
branches in git.

## Tournaments (Don, 12 December 2026)

A tournament is many tables branched from one save point at once, competing on a goal, a
rubric or a scenario. Everyone starts with the same city at the same tick with the same seed,
so the only differences are what the players do.

- **The start** is any checkpoint: a table's city now, a scenario, a generated map and its
  seed, or the winner of the last round.
- **The goal** can be a scenario's own rule, judged when its clock runs out
  (`doScenarioScore` in `message.cpp`). Dullsville, San Francisco and Hamburg are won by
  becoming a metropolis, Bern by a traffic average under 80, Detroit by a crime average under
  60, and Tokyo, Boston and Rio by a city score over 500. A rubric weighs several of the
  evaluation's measures, read at the deadline or over the whole run: population, funds, score,
  approval, traffic, crime, pollution, land value. The judges can also be people or Soul City
  characters, each writing a review in its own voice, with the measures beside it.
- **The rules** are the table's: a deadline in city years and one in real time, a budget, tools
  allowed or banned, allowances ([micropolis-role-sheets.md](micropolis-role-sheets.md)),
  disasters on, off or scheduled the same for everyone.
- **Entrants** play alone, as a team at one table, or as a character mayor with advisors, so
  people and characters can play the same start.
- **Watchers** see every branch side by side from the split, with one chart where each table is
  a line from the shared tick.
- **The result checks itself.** Each entry is a command log from the shared checkpoint, so the
  server replays every log, confirms the hashes, and scores the replay, not what a browser
  claimed. Anyone can then replay the winning city a step at a time, or branch their own from
  any month of it. In git a tournament is one commit with a branch for each entry.
- **Rounds.** The winning city, or the best few, can be the next round's start, so a series of
  rounds breeds cities the way a game of evolution does.

A tournament between SimCityNet 1993 tables is looser: each table loads the same save, and the
judge reads each city's measures through the control port at the deadline. The 1993 code isn't
lockstep, so the result can't be checked by replay there.

## Lobbies and tables

The lobby is shared with the 1993 version: one link, a waiting room of any size with chat, and
any number of tables, each a city with seats. A table says which kind it is: **SimCityNet 1993**
(X11 on emulated SPARCstations, four seats, watched through pictures of the players' screens) or
**Micropolis** (lockstep, as many seats as the table's host sets, watched by running it).

The people waiting are in the game's room, not outside it: their chat is the players' chat,
they see the whole city, and they can hold roles without a seat (advisor, coordinator,
reporter, teacher; [micropolis-role-sheets.md](micropolis-role-sheets.md)). Seats go by the
table's rule: a queue, a draw, the host's or teacher's choice, or turns.

**In a school**, the whole of it (the page, the engine, the sequencer, the room server) runs on
the school's own server and network, with no accounts and nothing outside; browsers on one LAN
reach each other directly. A class is a room: a few or all of them at the seats, the rest
advising and arguing, the city paused while they vote. The design is in WillWrightShowForFood,
[In a school: its own server](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/SIMCITYNET.md#in-a-school-its-own-server-don-12-december-2026).

## The order of work

1. The seed fix, and a test: two engines, one start and one command log, hashes equal over
   thousands of ticks; then the same in Chrome, Firefox and Safari.
2. A full state save and load between ticks.
3. The sequencer in the room: beats, ticks, commands, checkpoints.
4. Two tabs in one city. Then watchers. Then proposals and votes as commands.
5. The lobby with tables, shared with SimCityNet 1993.
