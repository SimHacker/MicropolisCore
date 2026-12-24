# Lockstep multiplayer: one stream of commands, an engine in every browser

**Status:** design, December 2026. Nothing is built yet.

Related documents:
[command-path-collaboration-modes.md](command-path-collaboration-modes.md),
[command-timeline-git-branches.md](command-timeline-git-branches.md),
[multiplayer-browser-lessons.md](multiplayer-browser-lessons.md), and the
[micropolis-command-bus skill](../../skills/micropolis-command-bus/SKILL.md), which defines the
commands. SimCityNet, the 1993 networked SimCity that shares a city a different way, is described in
[SIMCITYNET.md](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/SIMCITYNET.md)
and its emulated network in
[VIRTUAL-NETWORK.md](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/VIRTUAL-NETWORK.md),
both in the repo for [hyperties.org](https://hyperties.org), my site that runs old Sun
SPARCstations in emulation in the browser.

I first wrote this idea down in my notes for the One Laptop Per Child port
([OLPC-notes.txt](../notes/legacy/OLPC-notes.txt), under *Recoverability*). The X11 version
would "crash horribly if the network connection is lost". Instead, every player "runs their own
copy of the simulation in lock-step", the way The Sims Online did, "so anyone can join the game
by cloning its current state, subscribing to its edit event stream, and submitting all their
edits", with private branches of history so kids can undo without stepping on each other. This
document works that out for the WebAssembly engine.

## Two ways to share a city

**SimCityNet (1993).** One simulator, many X displays. SimCity runs on one machine and draws
every player's windows over X11. It still runs unchanged on the emulated SPARCstations at
hyperties.org. The host pays for every player's screen, so four players is about the limit.

**Lockstep.** Every browser runs its own copy of the Micropolis engine (the WebAssembly build of
[packages/micropolis-engine](../../packages/micropolis-engine/)). The network carries only what
people do: commands from the command bus, a few dozen bytes each. A server called the sequencer
puts them in one order and stamps each with the tick it takes effect on. Every engine applies the
same commands at the same ticks and ends up with the same city. The map, pictures and windows
never cross the wire.

That means the user interface lives entirely in each browser. Everyone has their own views,
overlays, windows, pie menus and layout, and can rearrange them freely, the way my 1990s
HyperLook version of SimCity let you edit its interface. Nobody else sees or cares. A watcher
also runs the engine and costs the server one more listener on a stream of tiny messages, so a
single city can have thousands of watchers.

## A slow game makes this easy

This is for slow, talky games: proposals, votes, budget fights, the city ticking along at months
per minute. A few ticks a second is plenty, and at that rate lockstep is simple:

- A command takes effect on the next tick or the one after. Nobody notices the delay, so there's
  no need for client-side prediction or rollback.
- Tools still feel instant. The command bus's preview draws a ghost of the road or zone on your
  own map while you drag. Everyone else sees it as a pending proposal until its tick comes.
- The city can pause while a vote is open, while nobody is playing, or while people are talking.
  Pausing is just another command.

That also makes room for more than four players: eight, sixteen, a whole class. The 1993 version
already had what a crowd needs (votes on expensive decisions, a shared budget, a chat line), and
every piece of it becomes a command in the stream: propose, vote, withdraw, approve.

## Making it deterministic

Every engine has to compute exactly the same city from the same start and the same commands.
Here is what the engine source needs:

- **Random numbers.** The engine has its own linear congruential generator, `simRandom` seeded by
  `seedRandom`, in [random.cpp](../../packages/micropolis-engine/src/random.cpp). Fires, traffic
  and the monster all use it. Seeded the same way, it gives the same numbers on every machine.
- **The seed comes from the clock.** `initWillStuff()` in
  [initialize.cpp](../../packages/micropolis-engine/src/initialize.cpp) runs whenever a city is
  loaded or generated, and calls `randomlySeedRandom()`, which seeds from `gettimeofday`. In a
  shared game the room supplies the seed: call `seedRandom(roomSeed)` right after, every time,
  or give `initWillStuff` a seed parameter.
- **Floating point.** The demand valves and the budget use `float`
  ([simulate.cpp](../../packages/micropolis-engine/src/simulate.cpp),
  [budget.cpp](../../packages/micropolis-engine/src/budget.cpp),
  [message.cpp](../../packages/micropolis-engine/src/message.cpp)). WebAssembly arithmetic is
  IEEE and gives the same results everywhere for the same module; only NaN bit patterns can
  differ. So all players run the same engine build, identified by its hash. Someone with a
  different build can watch but not play.
- **Time comes from the sequencer.** The engine advances only when the stream says a tick has
  come. That tick runs `simTick()`, which runs `simLoop()`: the simulation step `simFrame()` and
  the sprites' `moveObjects()`. It never advances on `requestAnimationFrame` or the wall clock.
  Two things need care:
  - `animateTiles()` rewrites animated tile numbers in the map itself. Either every engine runs
    it once per tick, or it moves into drawing and the map hash ignores animation. My 2009
    server for the Flash/OpenLaszlo client already solved a version of this: it mapped every
    frame of an animated tile to the first frame of its animation group, so blinking and
    spinning tiles sent no updates and the client animated them itself. See `AniTileGroupMap` in
    [micropolisturbogearsengine.py](https://github.com/SimHacker/micropolis/blob/master/MicropolisCore/src/pyMicropolis/micropolisEngine/micropolisturbogearsengine.py),
    built from `getNextAnimatedTile`. What to do with the end states of one-way animations, like
    the bulldozer's explosion, is still open. The lockstep hash and the map sent to watchers
    should use the same mapping.
  - `simulateRobots()` calls out to the page. Anything a robot does to the city has to be either
    deterministic or a command.

  Drawing between ticks (smooth sprite motion, tile animation) is up to each browser and changes
  nothing in the city.
- **Everything that changes the city is a command**: tools, budget, taxes, speed, options,
  disasters, the auto-budget's answer, loading a scenario. Callbacks from the engine to the page
  are output only.
- **Checked while it runs.** Every so many ticks each player sends a hash of the map, funds,
  history graphs and random generator state. A player whose hash differs reloads the latest
  checkpoint and replays the commands since. The mismatch gets logged with the command log, which
  is a determinism bug report you can replay.

## Ghosts, plans and blueprints

Build these in order:

1. **Ghosts.** Every tool draws a ghost: the road, zone or plant as it would be, shown on your
   map while you drag and on everyone else's as yours, before anything is applied. The X11
   SimCity already had one kind of ghost: a proposed building bouncing on the map while its vote
   was open. Bounce height showing the vote count is still to do; see
   [collaborative-microworld-lineage.md](collaborative-microworld-lineage.md).
2. **Rules for applying a ghost**, set per tool, role and room:
   - right away, on the next tick (a road within your allowance);
   - by vote (a stadium, or anything over some cost);
   - when the owner says yes (building in someone else's subdivision; see
     [micropolis-role-sheets.md](micropolis-role-sheets.md));
   - as soon as possible (when the money is there, or after the road it needs is built);
   - never: a sketch to talk over.
3. **Plans.** Many ghosts go up as one proposal. One person lays out a whole neighborhood (roads,
   zones, power lines, a park, a fire station) and submits it with its total cost and a forecast:
   the city run ahead with and without it, as in
   [predictive-cursor-and-god-zone-editor.md](predictive-cursor-and-god-zone-editor.md). One
   vote, then it's applied all at once on one tick and undone as a unit. Or it gets built piece
   by piece as money allows, the way Factorio's construction robots fill in ghosts.
4. **Blueprints.** A saved plan you can reuse: a command stream with an anchor point, like
   Factorio's blueprints. The format is in
   [command-timeline-git-branches.md](command-timeline-git-branches.md#relative-playback-macros-and-blueprints).
   Smart blueprints take parameters (width, density, zone mix, budget). Generative ones are
   programs, in Logo, Snap!, or an AI advisor, that lay out ghosts to fit the site: along the
   river, around the hills, connected to the existing roads.

**What a ghost looks like (later).** Draw it with the black-and-white tile set SimCity kept for
monochrome screens
([tilesbw.xpm](https://github.com/SimHacker/micropolis/blob/master/micropolis-activity/images/tilesbw.xpm)
in the GPL micropolis-activity release), blended over the color tile that's really there, so
both show. Black and white means not built yet. When it gets built, the ghost fades out as the
color tile fades in. That needs a tile renderer that blends layers, which the planned WebGPU
renderer will have ([unified-webgpu-renderer.md](unified-webgpu-renderer.md)).

All of this is commands in the stream. A ghost is a proposal, a plan is a group of them, a vote
and its result are commands, and applying happens on a sequencer tick, so every engine sees the
plan land at the same moment.

## The sequencer, checkpoints and late joiners

- **The sequencer** is a room on the hyperties.org server. It takes commands from players, stamps
  each with a tick, and sends one message per tick (`tick 1234: [commands]`), even when there are
  no commands. Its tick rate is the game speed. It doesn't have to run the engine, but a headless
  copy in Node (the same WebAssembly) can, to make checkpoints and to keep the city when nobody is
  connected.
- **A checkpoint** is the engine's whole state at a tick. A `.cty` save file isn't enough: it has
  no random generator state and no sprites, and loading one runs `initWillStuff()`, which
  reseeds. The engine needs a full state save, or a snapshot of the WebAssembly memory holding the
  `Micropolis` object, taken between ticks.
- **Joining late** means loading the latest checkpoint, replaying the commands since as fast as
  the browser can, then following the live stream. A watcher is in the city within seconds.
- **Reloading the page is rejoining.** A seat key in the tab's `sessionStorage` reclaims the same
  seat, and the page joins late like anyone else. Nobody waits for it and the city doesn't stall.

## Players, watchers and AI players

- **Players** send commands. The room's seat count says how many.
- **Watchers** run the engine but send no commands. They can chat and can be invited to a seat.
- **AI players and advisors** run their own engine, read the same city, and send commands like
  anyone else, through the command bus's rules (proposals for anything expensive).
- **Your own branch.** Anyone can take the checkpoint and stream, stop following, and keep
  playing alone as a private experiment, then bring it back as a proposal (see
  [command-timeline-git-branches.md](command-timeline-git-branches.md)). A whole game is a command
  log plus checkpoints, so it can be replayed and forked.

## Opening a new table

Anyone in a crowded room can branch the city into a new table, like a store opening another
checkout line. The new table starts from the checkpoint at this tick (or any earlier one) with a
new stream, seats for whoever opened it and the next people in line, and room for watchers.
Someone says "branch", an invite goes out in chat, the first clicks get seats and later ones get
a place in line. Watchers can hop between rooms to see the cities diverge, with both cities'
graphs on one chart starting from the tick they split.

The server records each table's parent, the tick it branched at, and the checkpoint's hash. That
lineage is the first step toward storing every city's history and branches in git, as described
in [command-timeline-git-branches.md](command-timeline-git-branches.md).

## Tournaments

A tournament is many tables branched from one checkpoint at once, competing on a goal. Everyone
starts with the same city at the same tick with the same seed, so the only difference is what the
players do.

- **The start** is any checkpoint: a table's current city, a scenario, a generated map and its
  seed, or the winner of the last round.
- **The goal** can be a scenario's own win condition, checked when its clock runs out
  (`doScenarioScore` in [message.cpp](../../packages/micropolis-engine/src/message.cpp)):

  | Scenario | Win condition |
  |---|---|
  | Dullsville, San Francisco, Hamburg | city reaches metropolis size |
  | Bern | traffic average under 80 |
  | Detroit | crime average under 60 |
  | Tokyo, Boston, Rio | city score over 500 |

  Or a rubric that weighs several of the evaluation numbers (population, funds, score, approval,
  traffic, crime, pollution, land value), read at the deadline or averaged over the run. Judges
  can also be people, or AI characters who each write a review in their own voice with the
  numbers alongside.
- **The rules** are set per table: a deadline in city years and one in real time, a budget, which
  tools are allowed, spending allowances ([micropolis-role-sheets.md](micropolis-role-sheets.md)),
  and disasters off, on, or scheduled identically for everyone.
- **Entrants** play alone, as a team at one table, or as an AI mayor with advisors, so people and
  AI characters can compete from the same start.
- **Watchers** see all the branches side by side, with one chart where each table is a line
  starting from the shared tick.
- **Results check themselves.** Each entry is a command log from the shared checkpoint. The server
  replays every log, confirms the hashes, and scores the replay, not whatever a browser reported.
  Anyone can then step through the winning city or branch their own from any month of it. In git,
  a tournament is one commit with a branch per entry.
- **Rounds.** The winning city, or the top few, can start the next round, so a series of rounds
  breeds cities the way an evolution game does.

A tournament between 1993 SimCityNet tables is looser. Each table loads the same save, and the
judge reads each city's numbers at the deadline through SimCityNet's Tcl control port. The 1993
code isn't lockstep, so those results can't be verified by replay.

## Lobbies and tables

The lobby is shared with the 1993 version: one link, a waiting room of any size with chat, and
any number of tables, each a city with seats. Each table is one of two kinds:

| Kind | How it runs | Seats | How people watch |
|---|---|---|---|
| SimCityNet 1993 | X11 on emulated SPARCstations | four | pictures of the players' screens |
| Micropolis | lockstep | as many as the host sets | by running the engine |

People waiting aren't stuck outside. They share the players' chat, see the whole city, and can
take roles that don't need a seat: advisor, coordinator, reporter, teacher (see
[micropolis-role-sheets.md](micropolis-role-sheets.md)). Seats are handed out by the table's rule:
a queue, a random draw, the host's or teacher's pick, or taking turns.

**In a school**, everything (the page, the engine, the sequencer, the room server) runs on the
school's own server and network, with no accounts and nothing on the outside internet. A class is
a room: some or all of the students at seats, the rest advising and arguing, the city paused while
they vote. The setup is described in
[In a school: its own server](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/SIMCITYNET.md#in-a-school-its-own-server-don-12-december-2026).

## Order of work

1. Fix the seed, and write a test: two engines, one start, one command log, matching hashes over
   thousands of ticks. Then the same across Chrome, Firefox and Safari.
2. Full state save and load between ticks.
3. The sequencer: ticks, commands, checkpoints.
4. Two tabs in one city. Then watchers. Then proposals and votes as commands.
5. The lobby with tables, shared with SimCityNet 1993.
