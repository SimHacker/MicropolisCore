# Soul City

Status: design, partly built. What exists today is listed under [What is built](#what-is-built).

Soul City is my plan for two things that grow out of Micropolis.

The first is a way to learn with Micropolis in a class. The class works in its own git
repository. The city's save files live in it. A branch is an alternate future for the city: one
group raises taxes, another builds a rail line, and both can be played forward and compared. A pull
request proposes a change to the shared city, and the class discusses it the way programmers
review code. AI tutors with different views (an economist, an environmentalist, a city planner)
comment on the proposals, argue with each other, and can play in the same city as the students. The
tutors are [MOOLLM](https://github.com/SimHacker/moollm) characters. MOOLLM is my system for
running AI characters from plain files in a git repository; the Micropolis tutors use its
[micropolis skill](https://github.com/SimHacker/moollm/tree/main/skills/micropolis). The repository
layout, permissions and bots are worked out in
[github-as-mmorpg-multiverse.md](github-as-mmorpg-multiverse.md).

The second is connecting Micropolis, The Sims and other games so that characters and cities can
move between them. A Micropolis residential zone can open up to show the Sims families who live
there. A Sim can leave a 25-year-old save file, talk and make friends as a MOOLLM character, and go
back home into the save file with new relationships and belongings. All of this is done by
companion tools that read and write the player's own save files. Soul City does not run The Sims.
The player plays the result in their own copy of the game.

The name comes from David Marusek's story
[*The Wedding Album*](https://en.wikipedia.org/wiki/The_Wedding_Album_(short_story)) (1999), in
which digital copies of people hope to end up in a place called "Simopolis". That name is only a
literary reference here, never a product name.

The character model (what persists about a character when it moves between games, and how each
game's version is kept in that game's own format) is written up in the MOOLLM repository, in the
[soul-city skill](https://github.com/SimHacker/moollm/tree/main/skills/soul-city). Start with its
[README](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/README.md) and
[The Uplift](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/THE-UPLIFT.md), a short
story about a Sim who wakes up in Soul City and goes home changed. This document covers the
Micropolis and Sims side.

> Trademark notice. *Micropolis* is used under the
> [Micropolis Public Name License](../../MicropolisPublicNameLicense.md) from
> [Micropolis GmbH](https://www.micropolis.com/). *SimCity*, *The Sims* and *Maxis* are trademarks
> of Electronic Arts Inc. They are used here only to describe the original games and their history,
> and to name the EA game that Soul City's tools work alongside. No affiliation with or endorsement
> by EA or Micropolis GmbH is implied. See the [Trademark summary](#trademark-summary).

---

## Scope and intent

There are two products:

- Micropolis City: the open-source city simulator in [apps/micropolis](../../apps/micropolis),
  built on the GPL source of SimCity that EA released for the One Laptop per Child project.
- Soul City: a planned companion app for the original *The Sims*, as re-released by EA on Steam in
  the Legacy Collection. It helps players find, make, edit and share Sims content.

Soul City does not reimplement The Sims. It has no motive engine, no SimAntics virtual machine (the
scripting engine that runs Sims objects) and no Maxis code. It does not contain or redistribute EA
assets. It reads and writes the Sims file formats that the modding community has documented for
two decades, and it produces save files and custom content that the player loads into their own
copy of The Sims, the same way custom content has worked since 2000.

What it does not do:

- It does not ship a Sims simulator. Characters are played in the player's copy of The Sims.
  Soul City is where they are edited, extended and found.
- It does not include EA assets: no textures, sprites, meshes, behavior code, lots, sounds or music
  from EA. The retail demo characters and 1998 prototype animations in
  [content/vitamoo](../../content/vitamoo) are used for research on the animation format.
- It does not redistribute EA save files. Recovered saves come from public community archives on
  [archive.org](https://archive.org) or from the player's own install. Players made them, not EA.
  Every recovered item records where it came from, and there is a takedown channel.
- It does not put *SimCity* or *The Sims* in any product name.
- It does not compete with The Sims. Everything it makes is only useful to someone who owns and
  plays the game.

### Why this is good for the Steam re-release of The Sims

The Legacy Collection is a re-release of a game from 2000. It stays alive if players keep making
and sharing things for it. Soul City is meant to help with that:

- It brings back community content from the last 25 years (family albums, custom skins, objects and
  lots preserved on archive.org) with credit to the people who made it, so old players can find
  their old families and new players have thousands of stories to start from.
- It gives players a modern, browser-based tool for making custom objects. Every result ends with
  "now load this into The Sims".
- It plans to translate recovered family albums so players in other languages can read them in the
  game.
- It credits the design history: the 1996 Stanford demo, the Maxis design documents and the Family
  Album are cited as Maxis and EA work.

Modding tools for *Skyrim*, *Civilization* and *Cities: Skylines* have been good for their
publishers in the same way.

---

## Two products, one umbrella

| Product | What it is | Where | Role |
| --- | --- | --- | --- |
| Micropolis City | The open-source city simulator. The city-scale view. | [apps/micropolis](../../apps/micropolis), engine in [packages/micropolis-engine](../../packages/micropolis-engine) | Runs cities. Will read summary numbers from Sims neighborhoods bound to its zones. |
| Soul City | Companion app for finding, editing and making Sims 1 content. The household-scale view. | Planned; no app directory yet | Hosts the content tools, the archive recovery pipeline and the Family Album server described below. Writes files the player loads into The Sims. |

A city is made of homes, so the two products show the same world at two levels of zoom.

---

## The Two-Resolution World

Micropolis and The Sims were always the same game at different scales.

In Micropolis, a residential zone is a 3×3 block of tiles that the engine treats as one unit with
a density and a population count. Thousands of people are reduced to a number. In The Sims, every
person has a name, a personality, a family, relationships, a job and memories. Every residential
zone is a place where the detail of The Sims could stand in for that number.

So the plan is:

- A Micropolis residential zone can open to show a Sims neighborhood (families, relationships,
  motives) parsed from the player's own neighborhood file.
- The neighborhood's totals feed back into the city as tax revenue, crime, land value and commute
  demand. Change a family's income in the companion app, write a new save, load it into The Sims,
  and the zone's land value in Micropolis reflects it on the next read.
- In the other direction, a custom Sims object (a computer, TV or slideshow made with Soul City's
  tools) shows a Micropolis city inside The Sims, drawn with the game's own sprites and popups.
  Rug-O-Matic did this kind of thing for custom rugs. The design is in
  [the-computer-as-portal.md](the-computer-as-portal.md).

Micropolis runs here because it is GPL. The Sims runs only in the player's copy of the game. Soul
City only reads its save files and writes new ones that the player chooses to install.

```
Micropolis (city scale)              The Sims (household scale)
Runs in apps/micropolis              Runs in the player's own copy of The Sims;
                                     never reimplemented here

Residential zone              <->    Neighborhood file: families, budgets, people
Lot on the city grid          <->    Lot and house file: objects, furniture
City event (fire, disaster)   <->    Sims event (fired, married); Soul City only
                                     reads saved results and writes new saves
```

### Will Wright's 1996 Dollhouse demo

On April 26, 1996, four years before The Sims shipped, Will Wright gave a talk called
"Interfacing to Microworlds" to Terry Winograd's user interface class at Stanford. He showed an
early prototype called *Dollhouse*, which became The Sims. The first thing he did was load a
SimCity save file, zoom from the city map down to a single lot on a real SimCity street, and walk a
character around a house he built during the demo.

> *"This is a game I call Dollhouse. And if this looks familiar, it's because I've just loaded a
> SimCity file into here. […] now at this point I can actually zoom down to the street level. […]
> It's very feasible for us to put a database in for every building in SimCity, so that I could
> actually walk anywhere in the city I've created, and into any building."*
>
> Will Wright, Stanford, 1996.
> [Video](https://www.youtube.com/watch?v=nsxoZXaYJSk) ·
> [transcript and notes](https://donhopkins.medium.com/designing-user-interfaces-to-simulation-games-bd7a9d81e62d) ·
> [my account of the talk](../../apps/micropolis/website/pages/about/will-wright/README.md)

He described three other ideas in that talk that shaped The Sims, and Soul City follows them:

1. The simulation is driven by data in the objects. *"The object itself contains the descriptions
   of how a person interacts with it, and why, what the animation sequence would be, and the
   scheduling."* That became SimAntics: behavior lives in objects, not in the engine.
2. Players keep and reuse what they make. *"I want the games to actually be able to have
   persistent data that can move from one game to another, or have a large data set that I can
   reuse in different ways."*
3. Players use the simulation to tell stories. I chimed in: *"They're using it as a medium to tell
   stories about. […] Where they're using it as a piece of paper, to write."* Will agreed: *"That's
   exactly right."* The Family Album, which shipped with The Sims in 2000, grew out of that.

### How Sims save files actually bind to Micropolis tiles

Every residential zone is a fixed 3×3 block of tiles. What fills the block depends on density, so
there are three ways to bind Sims saves to it. This is the data format planned for Phase 2 of the
[roadmap](soul-city-uplift-roadmap.md#phase-2-two-resolution-coupling-micropolis-zone--sims-neighborhood-46-weeks).

#### Residential zone geometry (always 3x3)

The city simulation counts the nine tiles as one zone for land value, crime and demand. The nine
cells hold either several small lots or one large building. A Sims household holds at most 8 Sims.

| Zone density | What fills the 3×3 | Sims binding |
|---|---|---|
| Low | Up to 9 single-tile houses | One household save per occupied cell |
| High | One building covering all nine tiles | Many household saves in that building, up to 8 per floor |
| Showcase (optional) | One Sims lot drawn across all nine tiles as custom map art | One lot, cut into nine tile images |

#### Low-density residential (nine single-tile lots)

Small houses appear one per tile as the zone develops. Each occupied cell is bound to its own
household save, with its own record of where it came from. Empty cells are lots for sale, which the
player can fill from their own saves or from recovered community households.

```
Low-density zone (3×3)        Bound households
┌───┬───┬───┐                 [0,0]  goth-family.iff
│ H │ . │ H │                 [0,2]  pleasant-family.iff
├───┼───┼───┤                 [1,1]  newbie-family.iff
│ . │ H │ . │                 [2,1]  recovered-cromwell-2002.iff
├───┼───┼───┤                 [2,2]  recovered-goth-2003.iff
│ . │ H │ H │                 empty cells are lots for sale
└───┴───┴───┘
```

#### High-density residential (one building in the 3×3)

One tower covers the whole zone. Each floor holds up to 8 households, each its own save, so a
12-floor tower can hold 96 households. The zone's totals (population, average education,
satisfaction, commute demand) are summed over every household in the building. A tower simulator
from another game could bind here the same way; see
[What this architecture enables](#what-this-architecture-enables-forward-looking-speculative).

#### One lot drawn across the 3×3

One Sims lot is rendered from the same angled overhead view The Sims uses, then cut into nine
Micropolis tile images that replace the default graphics for that zone. The city map then shows
the houses, gardens and pools players actually built.

[The Sims Online](https://en.wikipedia.org/wiki/The_Sims_Online) put a thumbnail of every player's
lot on its shared world map, and players used it for something nobody designed: they painted words
and pictures on their roofs, and the map became a public bulletin board. Soul City allows the same
thing with custom roof textures or text drawn onto the rendered lot.

#### The zone file

Each bound zone gets a small YAML file stored with the city, keyed by the zone's top-left tile. One
`binding` field names the pattern and lists the saves:

```yaml
# zone-23-47.yml: top-left tile of a 3×3 residential zone
zone:
  city: haight
  anchor: { row: 23, col: 47 }
  zone_type: residential
  density: low
binding:
  pattern: tile-houses          # or high-rise-tower, or rendered-lot
  tile_houses:
    - { cell: [0, 0], save: goths-2003.iff }
    - { cell: [0, 2], save: pleasants-current.iff }
    - { cell: [2, 2], save: recovered-cromwell-2002.iff }
roof_content:                   # optional text or images on roofs
  - { cell: [0, 0], text: "Welcome Home Cassandra!" }
aggregate_metrics:              # what the city simulation reads
  household_count: 3
  average_income: 18200
  education_average: 6.4
  satisfaction: 0.68
```

A `high-rise-tower` binding lists `floors`, `households_per_floor` and an `occupancy` list of
floor, slot and save. A `rendered-lot` binding names one save and how to slice its rendering into
tiles. Before a binding is accepted, every save it names must parse cleanly. The Micropolis map
renderer draws roof content and rendered lots at close zoom and falls back to the normal tiles
everywhere else.

---

## Characters who travel

The MOOLLM documents call this the Uplift: taking a character out of a Sims save file into MOOLLM,
where it can talk and remember, and later putting it back into a save file. The full story is in
[THE-UPLIFT.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/THE-UPLIFT.md). The
steps, as planned:

1. Drag in a Sims save file: from the player's install, an uploaded Family Album, or a recovered
   community household. [packages/sims-io](../../packages/sims-io) parses it into characters with
   their personalities, skills, relationships, jobs and families.
2. Each Sim becomes a MOOLLM character: a directory of files including a [CHARACTER.yml](https://github.com/SimHacker/moollm/blob/main/skills/character/CHARACTER.yml), with a
   personality profile inferred from the Sims traits and any Family Album text. The profile follows
   Timothy Leary's Mind Mirror; see
   [moollm-microworld-os.md](moollm-microworld-os.md#the-double-personality-model-wright--leary).
3. Talk to the character. It keeps a memory log in its files, so it remembers what was said.
4. Introduce it to other characters: neighbors from the same save, characters recovered from other
   players' neighborhoods, and MOOLLM's own characters. They can make friends, fall in love and
   adopt pets.
5. Shop for and make content: recovered skins, objects and lots, or new ones made with the content
   tools below.
6. Optionally move time forward with the Imagine Loop
   ([the-imagine-loop.md](the-imagine-loop.md)): tell it "five years pass, Cassandra goes to
   college", and a language model works out a consistent five years, edits the character files and
   writes a valid save plus an album of what happened.
7. Export. Everything compiles to standard Sims files: a new neighborhood file for the household,
   object files for purchases, and a photo album for the memories. The player drops them into The
   Sims' Downloads folder, starts the game, and finds the household there with its new partner, pet
   and furniture.

The character's MOOLLM files also link back to values in the save, such as the household's money,
so spending in Soul City is taken from the household. The format is in
[IMPORTS-AND-EXPORTS.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/IMPORTS-AND-EXPORTS.md).

### Content tools (planned)

- The Transmoogrifier: a browser-based editor for Sims object files, planned as a successor to
  [Transmogrifier](https://www.thesimstransmogrifier.com/), the custom object tool I wrote at
  Maxis. The extra "moo" marks it as a new tool.
- Shops built on it for specific kinds of content: wigs, heads, costumes and makeup
  ([WigFabrik and the character customization studio](the-computer-as-portal.md#6-wigfabrik--wigomatic-and-the-character-customization-studio)),
  rugs that show a Micropolis city
  ([Rug-O-Matic](the-computer-as-portal.md#5-the-micropolis-rug-o-matic-rug)), tombstones and
  photo albums.
- The Adventure Compiler: checks content made with these tools and builds it into Sims files the
  game can load. Its targets include a Sims computer that runs Micropolis, CDs, save-game disks,
  albums and rugs ([the-computer-as-portal.md](the-computer-as-portal.md)).
- The Tornado: a pipeline that recovers fan sites, the Sims Exchange and other community content
  from archive.org, with attribution and provenance
  ([the-tornado-and-the-archives.md](the-tornado-and-the-archives.md)). The list of archive sources
  is in [content/simopolis/archives/SOURCES.yml](../../content/simopolis/archives/SOURCES.yml).
- A Family Album server that accepts uploads from the game's built-in album upload feature
  ([roadmap, track B](soul-city-uplift-roadmap.md#track-b-family-album-server)).

---

## The Sims as an ecosystem of tools and content

### The grandmother who made furniture for The Sims

I knew a grandmother who used Transmogrifier to make custom Sims objects. She learned Photoshop,
and how to edit XML, so she could make furniture for her grandchildren, and then she played The Sims
with them. She liked it better than knitting them scarves.

A sweater gets outgrown. The objects she made can still be loaded into the game, and I hope her
granddaughter kept them, to play with her own children. Soul City's tools are for that family: the
granddaughter should be able to open her grandmother's objects in a browser, see how they were
made, change them and make new ones, with nothing to install except her own copy of The Sims.

The Sims gave a lot of kids, adults and grandparents a reason to learn Photoshop, Paint Shop Pro or
GIMP, because there was someone they wanted to make something for. AI tools, git and GitHub are
worth having that kind of reason to learn. Git is useful for much more than software: keeping a
family's objects and albums safe, and making things together.

She was not the only one. James Paul Gee tells the story of Tabby Lou, a homebound retired woman
whose granddaughter wanted a purple potty for her Sims houses. She learned to make one and kept
going, and by 2009 over 13 million people had downloaded her designs
([The Purple Potty Theory of Passion](https://joanganzcooneycenter.org/2009/10/01/the-purple-potty-theory-of-passion/), 2009).

### What made it possible

The Sims lasted because players could extend it:

- Objects carry their own behavior and advertise what they offer to the Sims nearby.
- Behaviors are SimAntics programs that can be combined and edited.
- Players can make and share objects, skins, animations and houses.
- Tools like Transmogrifier, IFFPencil2 and Rug-O-Matic were built on that object model.
- People even ran small SimCities inside The Sims: Steve Alvey's SliceCity, and my SimCity in a
  Sims computer object.

In May 2001 Will Wright described the Sims community as *"like an ecology"*, with tool makers,
content artists, big content sites, and news sites about the other sites, each depending on the
others ([source and his other figures](the-tornado-and-the-archives.md#contemporary-record-may-2001-will-wright-on-the-scale)).
Soul City is built to add to that: shared packages, open file formats, and TypeScript code any tool
can call, so content can move through the browser without a Windows-only tool.

---

## What this architecture enables (forward-looking, speculative)

Nothing in this section is committed.

Binding a Micropolis zone to a more detailed save file from another game, and rolling its totals up
into the city, works for any game whose saves can be read and summarized. The contract is small:
parse the save, report totals for the bound tiles, and optionally accept city-level numbers back.

| Kind of game | Binds to | Rolls up into the city |
|---|---|---|
| Household or life sim (The Sims) | Low-density residential, apartments | Population, education, satisfaction, income |
| Tower sim (*SimTower*, *Yoot Tower*) | High-density commercial and residential | Jobs, foot traffic, elevator load |
| Venue sim (theme parks, zoos, malls) | Special commercial zones | Visitors, revenue |
| Ecology sim (*SimEarth*, *SimAnt*) | Parks, water, farms | Biodiversity, pollution absorbed, food |
| Transportation sim | Roads, rail, ports, airports | Traffic capacity, network reach |

More detail on which games fit is in [federation-peer-games.md](federation-peer-games.md).

### Example: Micropolis Tower

A high-density zone could be bound to a tower simulator the way a residential zone is bound to a
Sims neighborhood. The best-known game of that kind is *Yoot Tower* (1998) by Yoot Saito, the
sequel to *The Tower*, which Maxis published as *SimTower*. Yoot Saito has said he is interested in
releasing the Yoot Tower source as open source
([email thread, 2024](jeff-braun-toho-godzilla-email-2024-02-17.md)), but that depends on several
parties and nothing is promised. If it happens under compatible terms, binding it to Micropolis
works like the Sims binding: read the tower's save, report jobs and traffic for the tile, and take
commute demand and transit capacity back from the city. If it doesn't, a tower simulator written
from scratch would connect the same way. [apps/yoot](../../apps/yoot) is a placeholder for that
work.

---

## What is built

| Piece | State |
| --- | --- |
| [packages/micropolis-engine](../../packages/micropolis-engine) | The Micropolis engine, C++ compiled to WebAssembly. Running at micropolisweb.com. |
| [apps/micropolis](../../apps/micropolis) | The Micropolis City web app. |
| [packages/sims-io](../../packages/sims-io) | TypeScript reader for Sims 1 files: file access (L0), FAR archives with a loose-file overlay (L1), IFF parsing re-exported from vitamoo (L2), and neighborhood, family and PersonData parsing (L3). It is a TypeScript rewrite of the parsing in Jeff Adkins's Python [SimObliterator Suite](https://github.com/DnfJeff/SimObliterator_Suite), so it runs in the browser. |
| [packages/vitamoo](../../packages/vitamoo), [packages/mooshow](../../packages/mooshow) | Sims character animation (VitaBoy) and a WebGPU renderer. |
| [apps/vitamoospace](../../apps/vitamoospace) | A browser demo of Sims characters. |
| [content/vitamoo/sims-prototype-1998](../../content/vitamoo/sims-prototype-1998) | 294 prototype character animations from 1998. |
| [content/vitamoo/sims-demo](../../content/vitamoo/sims-demo) | The retail character demo pack. |

Not built yet: converting parsed Sims into MOOLLM characters (L4), the Imagine Loop and Adventure
Compiler (L5), the Soul City companion app, the Family Album server, the Tornado, the
Transmoogrifier and the zone binding. The order and estimates are in
[soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md):

- Phase 0: one save file all the way through. Parse it, show its characters in the browser, write
  a `CHARACTER.yml` per Sim, export skins, edit, and write a valid save back.
- Phase 1: connect to MOOLLM for personalities and dialogue; Family Album server.
- Phase 2: bind Micropolis zones to Sims neighborhoods.
- Phase 3: first archive recovery pass, from Sims Exchange snapshots on archive.org.
- Later: more archive sources, translation, regular re-sweeps.

---

## Git-managed user Sims directory

Soul City treats the player's own Sims folder as a git repository. It provides a `.gitignore` that
leaves out EA's game files, so the player can run `git init` in their existing Sims folder. What git
then tracks is the player's own content: saves, downloaded custom content, family albums, and
anything Soul City writes into the Downloads folder. This is the same idea as the class repository
at the top of this document, applied to one player's game.

The `.gitignore` only ignores files that are clearly EA's. Everything else is tracked by default.
The exact list depends on platform and game version, and Soul City picks the right one for the
install it finds:

```gitignore
# EA game files: never tracked
TSBin/
GameData/Maps/
GameData/UIGraphics/
*.exe
*.dll
*.so
*.dylib
*.iso

# OS clutter
.DS_Store
Thumbs.db
desktop.ini

# Everything else (UserData/, Downloads/, albums, custom content) is yours and tracked.
```

What the player gets:

- Undo. Every tool run is a commit, and any save can be rolled back. That includes saves the game
  corrupted when it crashed, which was a common problem.
- Branches. Try the five-year time skip two different ways on two branches and compare.
- Sharing. Push a branch; a friend clones it and gets the same households and content.
- A history of every file. Each import, Imagine Loop run and tool output is a commit. Files written
  by a language model are committed with the prompt and model recorded, so they can be checked,
  redone or removed.

Two limits:

- Soul City never adds EA's files to git. If a player overrides the `.gitignore`, that is their
  choice, and Soul City does nothing to help.
- Pushing to a public remote is always the player's explicit decision. Soul City asks first and
  shows what will become public, because saves and albums can contain real names and photos.

---

## Trademark summary

| Name | Owner | How this project uses it |
| --- | --- | --- |
| Micropolis | Micropolis GmbH | Our umbrella name, under the [Micropolis Public Name License](../../MicropolisPublicNameLicense.md) |
| Micropolis City | Derived from *Micropolis* | Name of the city simulator app |
| Soul City | This project | Name of the companion app and the overall plan. Not an EA mark. |
| Simopolis | Literary place name in Marusek's *The Wedding Album* | Cited as fiction only |
| SimCity | Electronic Arts | Historical references only; not used in any product name |
| The Sims | Electronic Arts | Names the EA game Soul City works alongside; not used in any product name |
| Maxis | Electronic Arts | Historical references to the studio |
| Transmogrifier | Electronic Arts (Maxis-era tool) | Credits the original Maxis tool |
| Transmoogrifier | This project | Name of the planned browser-based object editor |
| The Sims Legacy Collection | Electronic Arts | The game Soul City's output is loaded into; never redistributed or reimplemented |

The city engine is Micropolis, based on the SimCity source code EA released under the GPL for the
One Laptop per Child project. See the [GPL notice](../../MicropolisGPLLicenseNotice.md).

---

## Related documents

- [github-as-mmorpg-multiverse.md](github-as-mmorpg-multiverse.md): the class repository in detail.
- [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md): phases and definitions of done.
- [the-computer-as-portal.md](the-computer-as-portal.md): custom Sims objects that show Micropolis
  and other save files inside the game.
- [the-imagine-loop.md](the-imagine-loop.md): moving a household forward in time with a language
  model and writing a valid save.
- [the-tornado-and-the-archives.md](the-tornado-and-the-archives.md): recovering community content
  from archive.org.
- [family-album-as-storymaker.md](family-album-as-storymaker.md): Family Albums that branch and merge.
- [micropolis-role-sheets.md](micropolis-role-sheets.md): roles characters can play in a Micropolis
  city (mayor, council member, reporter, reviewer).
- [sims-content-registry.md](sims-content-registry.md): resolving and repairing missing references
  in Sims content.
- [moollm-microworld-os.md](moollm-microworld-os.md) and
  [moollm-micropolis-integration.md](moollm-micropolis-integration.md): how MOOLLM and Micropolis
  fit together.
- [collaborative-microworld-lineage.md](collaborative-microworld-lineage.md): Micropolis as a
  learning tool, and its history.
- [SimAntics VM Design Document](https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf)
  (the Maxis design document for the virtual machine that runs Sims objects).
