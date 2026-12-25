# Opening up the rules

What each influence Don named means for a window, a pie or a tool in the cabinet. The aim is a
SimCity whose model you can see, question and change, not only play against. Ideas are marked
**[first]** where they belong in the first stages of `PLAN.md`, **[later]** otherwise.

## Alan Kay: the model should not be hidden

Kay's criticism of SimCity was that it teaches its own hidden assumptions: a child learns to win
against a model they can't see or argue with, so they learn the model without knowing they have.
His answer was that the rules should be visible and changeable, so a player can ask "is that
true?" and try another rule. The SimCity Reverse Diagrams below are the visible half of that
answer, and Snap! is the changeable half.

In the cabinet:

- **Why, on every query.** The query tool today shows a zone's density, land value, crime,
  pollution, growth. It should also say why: which neighbouring tiles raised or lowered the land
  value, whether the zone has power, whether traffic from it found a destination, which valve
  (R, C, I demand) is limiting it. The engine computes all of these; the binding exposes few.
  **[first]** for the data, **[later]** for the explanation.
- **Rules as data where they are already data.** Tool costs, the budget's effects, disaster
  odds, the tax curve, the demand valves' parameters: show them in an inspector and let the player
  change them in a sandbox mode, with the change recorded in the city's history so a saved city
  says it was played under other rules. **[later]**
- **Arguing advisors.** The role sheets' advisors (`../micropolis-role-sheets.md`) can each
  point at a part of the model and say what they think it gets wrong. That is the criticism made
  into play. **[later]**

- **GOAL (Don, 23 December 2026): the simulator in Korz, with children adding slots and guards
  themselves.** Reverse engineer the Micropolis simulator into Korz, the Machine Room's
  context-oriented language (WWSFF `packages/cabinet/SEA-OF-SLOTS.md`, "Slots, guards, and
  contexts"), so every rule is a slot a person can see and change. A slot has a guard saying when
  it applies; the most specific match runs. So a child can add their own rule beside the original
  without deleting it: a `growResidential` guarded on "next to a park", a fire rule guarded on
  "this city, this player", a tax rule for their own scenario. The original stays, their rule
  wins where it is more specific, and either can be switched off to compare. This is Kay's request
  answered: the model is visible, and changing it is playing it. The engine side is WWSFF's
  Micropolis CPU (`ROADMAP.md` §17: the C++ engine as the oracle, a TypeScript engine, then Korz
  rungs, every simulation phase a slot); this goal is the other half, the slots opened to children,
  with blocks (Snap!) and pies to make them. **[later]**, and the reason for much of the rest.
  The engine runs a 16-phase cycle (`simulate.cpp`, `phaseCycle`): phases 1 to 8 each scan one
  band of the map, an eighth of its 120 columns (`mapScan`), and the rest do the citywide work
  (census and taxes, decay, power, pollution and crime, density, fire). The banding is an
  efficiency trick from the original, which the reimplementation keeps because it is part of how
  the simulation is defined, and children should never need to know about it: their guards are
  about what a rule means ("next to a park", "in my region", "in my scenario"), not about when in
  the cycle it runs. It is there to be seen by anyone who looks closely: the inside view and
  Gingold's diagrams light the band being scanned.

## Chaim Gingold: the SimCity Reverse Diagrams

Gingold's diagrams of SimCity's simulation (in *Building SimCity: How to Put the World in a
Machine*, MIT Press 2024, from his reverse engineering of the Micropolis source) draw the
simulator as what it is: maps at different resolutions (the tile map, the 2x2 and 4x4 and 8x8
maps), scans that read some maps and write others, and the order they run in during the 16
phases of a simulation cycle.

In the cabinet:

- **The Inside view is that diagram, live.** Each overlay map is a node showing its current
  contents as a small heat map; each scan is an edge from the maps it reads to the ones it writes,
  lit when it runs. Clicking a node opens it as an overlay on the city. The phase counter
  (`phaseCycle`, `simCycle`) drives the highlight. **[first]** as a static diagram with live
  maps; the edges lit by phase come once the engine reports phases.
- **Trace a tile through the diagram.** Pick a tile, and the diagram shows its value in every
  map and what each scan did to it this cycle. That is the "why" of the query tool, drawn.
  **[later]**
- Gingold's book and diagrams are his; link and credit them, and draw our own from the source,
  not copies of his figures.

## Bret Victor: show the program running

From "Learnable Programming", "Up and Down the Ladder of Abstraction" and "Inventing on
Principle": a person should see the effect of a change at once, see data over time instead of one
moment, and move between the concrete case and the general rule.

In the cabinet:

- **Scrub time.** Histories are kept already (120 years of R, C, I, crime, pollution, money).
  With the Machine Room's snapshots and recorded commands, the whole city can be scrubbed: drag a
  slider back, see the map as it was, branch from there. `../command-timeline-git-branches.md`
  and `../lockstep-multiplayer.md` give the data. **[later]**, after record and replay.
- **Ghosts before you commit.** A tool shows its footprint today. It should show its effect:
  the cost, the land value change, the power it connects, before the click. The pie library
  already shows previews while you point (`../pie-menus-in-the-world.md`). **[first]** for cost
  and connectivity.
- **Small multiples of futures.** Run the same city forward several times with one rule
  changed (tax 7 vs 9, or police funded at 50%), side by side, as Victor's ladder does with a
  parameter. Several `CityModel`s on one page make this cheap. **[later]**

## Jens Mönig and Brian Harvey: Snap!

Snap!'s blocks are first class: a script can make, hold and pass blocks; custom blocks are
written in blocks; sprites can be cloned and inherit; everything is inspectable while running.

In the cabinet:

- **Blocks for the city.** A Snap! library over the shared `SimCity` API
  (`../one-simcity-api.md`): reporters for funds, date, a tile, an overlay value; commands for
  tools, settings, disasters; hat blocks for the engine's events ("when a fire is reported",
  "when the budget is due"). Snap! runs in the page; the blocks call the cabinet's commands, so a
  script and a click are the same thing. **[later]**, after the command list.
- **The city's rules as custom blocks.** Where a rule is lifted out of C into TypeScript (a
  scan, a zone's growth test), it can be shown as a Snap! custom block and edited there. This is
  Kay's changeable model. **[later]**, it needs the engine's hooks.
- **Sprites are sprites.** The engine's sprites (train, helicopter, monster, tornado) and the
  OpenLaszlo client's robots (PacBot, Xenu) can be Snap! sprites the player programs.
- **Agents and buildings as plug-ins.** A Snap! script is how a plug-in agent or building gets
  rules beyond plain numbers, running in Snap!'s sandbox and acting only through the city's
  commands. The first is PacMan, who follows roads, turns toward the most traffic and eats it;
  the blocks it needs, and how plug-ins load from a URL with pinned versions, are in
  [plug-in-buildings-and-agents.md](../plug-in-buildings-and-agents.md). **[later]**, after the
  city blocks.

## Don's own: The Sims

What carried over from The Sims:

- **Objects advertise what they offer.** A Sim chooses by asking each object what it offers;
  pie menus on objects list what can be done with them. In the city: pie menus on a tile list
  what can be done there (query, bulldoze, upgrade, fund, look inside, follow the traffic) and
  what the tile "wants" (power, a road, less crime). **[first]** for the tile pie.
- **Edit the objects' behaviour while it runs** (SimAntics, Edith). Here that is the Snap!
  blocks above.
- **The user as storyteller.** The family album as a record of play
  (`../family-album-as-storymaker.md`): screenshots with captions, a newspaper of the city's year.
  **[later]**

## The machines in the room as interfaces

- **AppleSoft or Forth on the Apple ][ driving the city.** The Apple gets a card in a slot whose
  soft switches are a mailbox to the cabinet's command list: POKE a command, PEEK the reply, or
  `PR#n`/`IN#n` as a character device speaking the JSON-lines protocol of `../one-simcity-api.md`
  in plain text. A ten line BASIC program that builds a road across the map, or a Forth word
  `ROAD ( x0 y0 x1 y1 -- )`. **[later]**, after the command list and the Apple as a machine for `mx`.
- **The Apple's screen as a city view.** Lo-res or hi-res graphics showing the city's overview
  map, drawn by the Apple from data it reads from the card. A child sees the same city on an
  Apple ][ and on the big map.
- **HyperLook on the SPARCstation**, as in `README.md`. The NeWS adaptor is one more client of
  the same API.
- **PDP-10, Sketchpad**: anything that can send a line of text can play.

## Flying

The skywriting plane (in the app since June 2026: it writes the population milestones in smoke,
and in pilot mode you fly it with the arrows, make smoke with space and paint letters by typing)
is a first taste of moving through a city for its own sake. **[later]** Cities indexed on the
server in a grid, so flying off the edge of one carries you onto the next: a world of cities to
fly over.

## Accessibility

Everything chosen by pointing can be chosen by keyboard and read aloud: the pie library already
speaks its items. A city should be playable by a blind player through the query tool, the text
maps of `@micropolis/city` and spoken notices. **[first]** for not breaking it, **[later]** for a
mode designed for it.
