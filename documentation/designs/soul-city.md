# Soul City: Micropolis and The Sims Under One Umbrella

Status: active design  
Monorepo: MicropolisCore  

The model this document builds on is defined in the MOOLLM repository, in the
[`soul-city` skill](https://github.com/SimHacker/moollm/tree/main/skills/soul-city):
[SOUL-MODEL.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-MODEL.md) (souls, minds, organelles) ·
[SOUL-BRIDGES.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md) (the two gates a save file has, conservation, fork-and-sync) ·
[PORTABLE-NPCS.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/PORTABLE-NPCS.md) (advertisements, treaties, customs) ·
[CHARACTER-ENDOSYMBIOSIS.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/CHARACTER-ENDOSYMBIOSIS.md) (membranes and exchange rates) ·
souls [`skills/soul/`](https://github.com/SimHacker/moollm/tree/main/skills/soul).
That repository defines the model; this one implements it and links to it, and doesn't restate
it. This document describes the product built on the model: the Micropolis City engine plus
companion tools for The Sims. How the vocabulary maps between the two repositories:
[README → One vocabulary, two repos](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/README.md#one-vocabulary-two-repos).

In this document, a soul is the part of a character that persists across games: its history,
albums and the record of what happened to it, kept as files you can inspect and edit. An
organelle is one game's version of a character, kept in that game's own format.

Read first for the overall framing: [characters-as-hydrogen.md](characters-as-hydrogen.md). It
describes characters that exist at several levels of detail and in several game worlds at once,
which is the basis of the whole Micropolis Federation (a cooperative association of peer
projects, modelled on Star Trek's Federation, not a commercial franchise). Soul City, this
document, is one specific path within that model: the Dream ↔ Home pathway, between Micropolis
Dream (characters kept as YAML in MOOLLM, run by a language model) and the player's home in The
Sims.

Companion strategy documents in this folder:

- [moollm-microworld-os.md](moollm-microworld-os.md): MOOLLM as the operating system and microworld environment for uplifted characters
- [the-tornado-and-the-archives.md](the-tornado-and-the-archives.md): the pipeline that recovers two decades of Sims content into Soul City residential zones
- [the-computer-as-portal.md](the-computer-as-portal.md): the Sims Computer object, upgraded with custom IFF content for the EA game, which runs Micropolis, plays other save files, and embeds worlds in worlds
- [the-imagine-loop.md](the-imagine-loop.md): the language model as narrator rather than as simulator: Examine → Imagine → Edit → Inject, producing valid Sims save files the EA game plays normally
- [family-album-as-storymaker.md](family-album-as-storymaker.md): the Sims Family Album extended into a community graph that branches and merges, continuing the 35-year SimCity → DreamScape → The Sims → Bar Karma / StoryMaker / Urban Safari lineage
- [micropolis-role-sheets.md](micropolis-role-sheets.md): Micropolis does not (yet) model people, so characters plug into roles (mayor sheets, bulldozer driver, council, journalist, git reviewer…); experience and album snapshots travel with them; Sims job orchestration via Simplifier
- [federation-peer-games.md](federation-peer-games.md): a catalogue of bridge targets: which other games (CK3, RimWorld, Stardew, Dwarf Fortress, Bethesda titles, VTTs) are good fits for Bifrost character bridges, and which are not. Bifrost is this project's name for the machinery that carries a character between a shipped game and a richer representation in MOOLLM.
- [sims-content-registry.md](sims-content-registry.md): dependency resolution, validation, repair, GUID-collision handling, and LLM-assisted matching for missing references
- [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md): the phased build plan, with definitions of done

Related infrastructure designs: [moollm-micropolis-integration.md](moollm-micropolis-integration.md) · [github-as-mmorpg-multiverse.md](github-as-mmorpg-multiverse.md) · [collaborative-microworld-lineage.md](collaborative-microworld-lineage.md)  
Interaction, pie menus and holodeck: [interaction-design-articles-index.md](interaction-design-articles-index.md) · [piecraft/README.md](piecraft/README.md) · [unified-webgpu-renderer.md](unified-webgpu-renderer.md) · [virtual-pointer-and-pie-cursors.md](virtual-pointer-and-pie-cursors.md)  
Upstream protocol (MOOLLM repository): [skills/soul-city/](https://github.com/SimHacker/moollm/tree/main/skills/soul-city) covers the soul model, the two-gate crossing, souvenirs and albums, and the vocabulary. Field mappings and resource layers are implemented here, in [`packages/sims-io`](../../packages/sims-io) and [`packages/vitamoo`](../../packages/vitamoo).

> Trademark notice. *Micropolis* is used under the [Micropolis Public Name License](../../MicropolisPublicNameLicense.md) from [Micropolis GmbH](https://www.micropolis.com/). *SimCity*, *The Sims*, and *Maxis* are trademarks of Electronic Arts Inc. and are used here only as historical references: to describe the original games' design and lineage, and to identify the EA-published product that Soul City is a companion to. No affiliation with or endorsement by EA or Micropolis GmbH is implied. The full naming table is in the [On Naming](#on-naming) section below.

---

## Scope and intent

Two products:

- Micropolis City: an open-source city simulator, descended under the GPL from EA's OLPC release of SimCity (*Micropolis* trademark).
- Soul City: a companion for the Steam re-release of the original *The Sims* (Legacy Collection), for creating, discovering, publishing and sharing content; also the name of the federation hub.

Soul City does not reimplement The Sims. It has no motive engine, no SimAntics VM and no Maxis runtime code. It does not contain or redistribute EA assets. It produces `.iff` save files and custom IFF content that the user loads into their own copy of The Sims 1, the same way Maxis-approved custom content has worked since 2000.

### What Soul City builds

| Category | What we ship | What it is |
| --- | --- | --- |
| File-format I/O | [packages/sims-io](../../packages/sims-io): TypeScript IFF, FAR, FAMI, NBRS and PersonData parsers | Reads and writes the public file formats that the Sims modding community has documented and built tools for over two decades ([FreeSO Wiki](https://wiki.freeso.org/), SimObliterator, SimPE, MTS, etc.). No EA code. No EA proprietary algorithms. |
| Micropolis City app | The existing `apps/micropolis/` SvelteKit application running the GPL Micropolis engine | The city simulator. Runs cities. Reads bound-neighborhood metadata. Does not touch The Sims runtime. |
| Soul City (companion app) | The new companion app (`apps/micropolis-home/`, currently scaffolded as `apps/simopolis/`) for authoring and discovering Sims 1 content | A companion application for your own copy of The Sims that you bought from EA. Drag a save in, examine, imagine, edit and inject, drag a save out, and load it into your Sims install. It does not run The Sims. |
| Content creation tools (inside Soul City) | The Transmoogrifier: the browser-based TypeScript/WebGPU/LLM-assisted successor to Maxis's own [Transmogrifier](https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf) (TMOG), which Don Hopkins wrote at Maxis as the official Sims content tool. The Transmoogrifier is the general IFF object editor, and the craft shops are built on it: the Character Customization Studio ([WigFabrik / WigOMatic, HeadShop, CostumeRack, MakeupBar, AccessoryCounter](the-computer-as-portal.md#6-wigfabrik--wigomatic-and-the-character-customization-studio)), the [Micropolis Rug-O-Matic](the-computer-as-portal.md#5-the-micropolis-rug-o-matic-rug), the Tombstone Studio, the Slideshow Press, and the album and book compilers. The [Adventure Compiler](the-computer-as-portal.md) is the validate-and-flatten pipeline that takes Transmoogrifier output, and the [Imagine Loop](the-imagine-loop.md) is the timeline tool with the language model as narrator. | Tools that produce IFF objects, custom skins, custom lots and family albums that load into the EA-published Sims 1 on Steam. The same pattern as the original Maxis-approved TMOG, updated for the browser and for MOOLLM. |
| Content discovery tools (inside Soul City) | The "Tornado" pipeline ([the-tornado-and-the-archives.md](the-tornado-and-the-archives.md)): recover about 25 years of Sims community content (family albums, custom skins, custom objects, fan-made lots) preserved on [archive.org](https://archive.org), and curate it for present-day players | Finds existing community content (made and shared by Sims players, never by EA) and makes it findable, attributed and downloadable for current owners of the Steam re-release. |
| The city sim engine | `packages/micropolis-engine`: the open-source Micropolis engine, descended from the SimCity source code [released by EA under GPL for the OLPC project](https://donhopkins.medium.com/) | The publicly GPL'd Micropolis engine, embedded in Micropolis City. We have no city-simulation product that competes with anything EA currently sells. The city is the index into recovered Sims content; players who want to live in those lots play them in their EA-published Sims 1. |

### What Soul City explicitly does not do

- It does not ship a Sims simulator. No motive engine, no SimAntics VM, no Maxis runtime code. When characters need to be played, they are played in your EA-published copy of The Sims 1 (Legacy Collection on Steam). When characters need to be authored, edited, enriched, imagined forward in time, or discovered, that happens in Soul City as a companion tool. See [the-imagine-loop.md](the-imagine-loop.md) for the alternative to reimplementing the runtime: the language model as narrator, not as simulator.
- It does not include EA assets. No textures, sprites, meshes, BHAVs, lots, sounds, music, or other content owned by Electronic Arts is included in this repository. The retail demo and 1998 prototype assets in `content/vitamoo/` are limited research and animation-pipeline material, treated under the same rules the Sims modding community has used for two decades.
- It does not redistribute EA save files. Save files in the recovery pipeline come from public community archives ([archive.org](https://archive.org) snapshots of fan sites, the Sims Exchange, etc.) or from the user's own install. They are made by players, not by EA. Provenance is mandatory and a takedown channel is part of the design.
- It does not infringe trademarks. We use *Micropolis* (under the Micropolis GmbH name license) for our city simulator. We refer to *SimCity* and *The Sims* only historically and never apply those names to any product, modification, or distribution. See the trademark notice above and the trademark summary table below.
- It does not compete with The Sims. It depends on The Sims. Every character authored or recovered in Soul City is worth more to a player who owns and plays The Sims 1 on Steam.

### Why this is good for the Steam re-release of *The Sims*

EA's [Sims Legacy Collection](https://store.steampowered.com/) is a re-release of a 25-year-old game. Its long-term value depends on the player community keeping the game alive: making content, sharing stories, and finding reasons to come back.

Soul City adds to that value:

| Benefit | Effect |
| --- | --- |
| Recovers and presents 25 years of community content. | Old players find their old families. New players find thousands of player-made stories. Both groups have reasons to launch the EA-published game more often. |
| Provides modern content creation tools. | The original Maxis Transmogrifier hasn't been updated in decades. A modern, browser-based, LLM-assisted successor makes it much easier for current players to create custom skins, objects, lots and stories, all of which load into the EA game. |
| Translates community content into all 20 supported languages. | An automatic translation pass (see [the recovered-album translation pass](the-tornado-and-the-archives.md)) means stories written in English can be read by current Sims 1 players in Tokyo, Moscow, Tel Aviv and Buenos Aires, in their language, in the game. The Steam re-release's international audience grows at no cost to EA. |
| Sends players into the EA-owned product. | Every Family Album viewed, every recovered neighborhood explored, and every uplifted character ends with "now load this into your Sims 1 game." That game is sold by EA. |
| Builds an ethical community archive that respects attribution. | Provenance is mandatory, takedowns are honored, and material about living people is handled with care, unlike sites that copy and repost content without credit. This makes the remaining Sims community a better place for EA's customers. |
| Credits the design history publicly. | The 1996 Will Wright Stanford demo, the Maxis Transmogrifier design document, the SimAntics VM Design Document and the Family Album feature are all cited as Maxis and EA work. Soul City adds to the reputation of The Sims and takes nothing from it. |

Modding tools around *Skyrim*, *Civilization*, *Cities: Skylines* and the Sims community itself have been good for their publishers in the same way. Tools that help current owners get more out of their purchase are good business as well as good citizenship.

### Trademark and licensing summary

The full trademark summary table, and the exact scope of how this project uses *Micropolis*, *SimCity* and *The Sims*, is in the [On Naming](#on-naming) section below. Read it together with the [Micropolis Public Name License](../../MicropolisPublicNameLicense.md) and the [GPL Notice](../../MicropolisGPLLicenseNotice.md).

---

## Two products, one umbrella

Soul City is the name for the overall plan and the companion app. It ships beside Micropolis City under the *Micropolis* trademark we have licensed from Micropolis GmbH for the city engine. Neither product uses any EA-owned mark in its name:

| Product | What it is | Where in the monorepo | Role |
| --- | --- | --- | --- |
| Micropolis City | The open-source city simulation, descended under the GPL from EA's OLPC SimCity release. The large-scale view of Soul City. | `apps/micropolis/` (production name: Micropolis City) | Runs cities. Reads bound neighborhood metadata from Soul City. The Micropolis side of the two-resolution world. |
| Soul City | A tool for discovering, exploring, examining, editing and generating Sims 1 content. The small-scale view of Soul City. It is a companion to the EA-published Sims 1 (Legacy Collection on Steam) and does not run The Sims simulator. | Called `apps/simopolis/` in earlier docs; product brand: Soul City; directory scaffold `apps/simopolis/` → `apps/micropolis-home/` | Hosts the [Adventure Compiler](the-computer-as-portal.md), the [Family Album server](soul-city-uplift-roadmap.md#track-b-family-album-server), the [Archive Tornado](the-tornado-and-the-archives.md) and the [Imagine Loop](the-imagine-loop.md). Emits IFF content the player loads into their EA Sims 1. |

The names were chosen to match each other:

- A city is made of many homes, so the two products show the same world at two levels of zoom.
- Micropolis City uses Micropolis, which we have licensed, and never *SimCity* or *The Sims*, which we have not.
- Soul City is the name of the companion app and the federation hub. It comes from Marusek's *[The Wedding Album](https://en.wikipedia.org/wiki/The_Wedding_Album_(short_story))*, where digital people fight to live in a place they call "Simopolis"; we build that place under our own name. Micropolis City is the GPL city engine beside it.

The names were also chosen to keep clear of EA's trademarks. The shipping names are "Micropolis City" and "Soul City". Marusek's word "Simopolis" appears only as a literary citation, never as a shipping product name and never next to EA's trademarks.

Some earlier passages still say `apps/simopolis/` or "Micropolis Home." Those are older scaffold names. The production directory target is still `apps/micropolis-home/` until it is renamed, but the product brand is Soul City.

---

## One world at two scales

Micropolis (the GPL city simulation descended from the original SimCity) and The Sims were always the same game at different scales.

In Micropolis, each residential zone is a 3×3 block of map tiles: nine cells the engine treats as one unit for density, demand and total population (SimCity's shorthand for thousands of anonymous people). In The Sims, each person has a name, a personality, PersonData fields, a family, relationships, a job and memories. Every zone block is a place where the dollhouse detail of The Sims can replace that compression. Every Sims lot maps to one or more cells inside that block.

Soul City makes the compression optional.

In the Soul City companion application (running in the browser, beside your EA-published copy of The Sims 1 on Steam), a Micropolis residential zone can open to show a full Sims neighborhood (families, relationships, motives) parsed from public-format `Neighborhood.iff` files. The neighborhood's totals feed back into the Micropolis city simulation as tax revenue, crime rate, land value and commute demand. In the other direction, a Maxis-style custom Sims object (a "computer," "TV," or "slideshow" object created with Soul City's content tools and dropped into the player's own Sims install) can show the current state of a Micropolis city inside The Sims itself. Its traffic jams and budget crises are drawn through The Sims' own object system (sprites, BHAVs, popups), the way Rug-O-Matic drew custom rugs and Don's tombstone server drew custom tombstones.

So the two simulations are more than neighbors in a monorepo. They are the same world at two resolutions, and the player can zoom between them: the Micropolis side in the Soul City companion app, the Sims side in their EA-published Sims 1. The companion app does not run The Sims simulation; The Sims (Legacy Collection) does. The companion app makes the content that the EA game plays.

Soul City is the project name for this integration. Marusek's characters in ["The Wedding Album" (1999)](https://en.wikipedia.org/wiki/The_Wedding_Album_(short_story)) call that destination "Simopolis"; we take up the same goal and ship it under our own name.

### Will Wright's 1996 Dollhouse demo

On April 26, 1996, four years before The Sims shipped, Will Wright gave a talk at Stanford titled "Interfacing to Microworlds" (in Terry Winograd's user interface class). In it he demonstrated a very early prototype he called *Dollhouse*, which became The Sims.

The first thing he did in the demo was load a SimCity save file into Dollhouse, zoom down from the city map to street level, then into a single lot, and walk an avatar around inside a house he built during the demo. The lot was on a real SimCity street. The roads and terrain came from the .cty file.

> *"This is a game I call Dollhouse. And if this looks familiar, it's because I've just loaded a SimCity file into here. […] now at this point I can actually zoom down to the street level. […] It's very feasible for us to put a database in for every building in SimCity, so that I could actually walk anywhere in the city I've created, and into any building."*
>
> Will Wright, Stanford, 1996  
> [video](https://www.youtube.com/watch?v=nsxoZXaYJSk) · [transcript & notes](https://donhopkins.medium.com/designing-user-interfaces-to-simulation-games-bd7a9d81e62d)

In the same demo he described three other principles that became the basis of The Sims' architecture, and Soul City follows all of them:

1. Data-driven distributed simulation. *"The cool thing about this game is that almost the entire simulation is data driven at a local level. […] The object itself contains the descriptions of how a person interacts with it, and why, what the animation sequence would be, and the scheduling."* This became SimAntics: behaviors live in objects, not in the engine.
2. The hobby model rather than the movie model. *"I want the games to actually be able to have persistent data that can move from one game to another, or have a large data set that I can reuse in different ways."* Objects made by users, shared over the network, downloadable and combinable: a nurturing environment rather than a series of sequels.
3. Players use the simulation as a medium to tell stories. Don Hopkins interjects: *"They're using it as a medium to tell stories about. […] Where they're using it as a piece of paper, to write."* Will agrees: *"That's exactly right. […] the story becomes their logical reverse engineering of the simulation that they're playing inside of."* This describes the Family Album four years before the Family Album shipped in The Sims (2000).

So when MicropolisCore opens a residential zone to show a Sims neighborhood, when a Sims computer shows a running Micropolis city, and when a player's MOOLLM-enriched character goes back into a save file with a Family Album that covers both worlds, Soul City is building what the 1996 demo described.

---

## Why this work is in MicropolisCore

MicropolisCore already has:

- `packages/micropolis-engine`: the Micropolis city simulation engine (C++/WASM, GPL + EA additional terms)
- `packages/sims-io`: a TypeScript Sims 1 I/O stack: FAR archives, IFF containers, FAMI/NBRS neighborhood parsing, PersonData (L0–L3 complete)
- `packages/vitamoo` + `packages/mooshow`: VitaBoy character animation and a WebGPU renderer
- `content/vitamoo/sims-prototype-1998/`: 294 prototype CMX animations (June–December 1998)
- `content/vitamoo/sims-demo/`: the retail character demo pack

The Python codebase that has been doing save-file parsing (SimObliterator Suite) is being rewritten in TypeScript here, so it runs natively in the browser, with no Python interpreter, subprocess or venv. Most of the hard parsing work is done: `packages/sims-io` already parses neighborhoods. The next layers build on it.

Micropolis and The Sims share infrastructure that belongs in this repo:

| Shared layer | Used by |
| --- | --- |
| WebGPU renderer (`packages/vitamoo`, `mooshow`) | Sims character animation and future Micropolis tile rendering |
| Pie menus | Both games; Don Hopkins built them for both |
| IFF/FAR file format code (`packages/sims-io`) | Sims objects and saves, and future Micropolis resource files |
| Content variants system (`content/`) | City saves, Sims demo packs, prototype content |
| VitaMoo character pipeline | Sims characters and future Micropolis people at street level |

---

## The Two-Resolution World

The two resolutions correspond exactly to the split between Soul City (companion authoring plus the city sim) and the EA-published Sims 1 (the runtime that plays the content):

```
Micropolis (macro)                 The Sims (micro)
─────────────────────────────      ─────────────────────────────
Runs in: apps/micropolis           Runs in: the EA-published Sims 1
  (this monorepo, GPL Micropolis     (Sims Legacy Collection on Steam)
   descended from EA's OLPC          - NOT in this monorepo, never
   SimCity release)                   reimplemented here.

Residential zone tile              → Neighborhood.iff
  tax revenue, crime, density      → FamilyData: budget, house#  (file format
  thousands of anonymous people    → NeighborData: PersonData per Sim   only:
                                                                   parsed,
                                                                   not run)

Lot on the city grid               → Lot + House##.iff
  land value, access, services     → Objects, furniture, routing

City simulation tick               → Sims runtime tick
  (Micropolis CA, runs here)         (Maxis SimAntics, runs in EA game,
  needs-based autonomy               we DO NOT replicate it)
  budget crunch                      motive engine + BHAV trees: the
                                     player's EA game runs these

City event: fire, disaster         → Sims event: fired, married
  (Micropolis-side simulation)       (EA-side simulation; Soul City only
                                      observes via parsed save files
                                      and only writes back via documented
                                      save mutations the player applies)
```

The Computer object in The Sims already acts as a doorway to other "games" inside the fiction. Soul City ships a custom IFF content object (a "computer," "TV," or "slideshow") made with our content tools, which the player drops into their EA-published Sims 1 install. That custom object, running inside the EA game's own object system, shows the current state of a Micropolis city, drawn as Sims sprites and popups through Maxis's documented BHAV + STR# + SPR2 mechanism, the same way Rug-O-Matic drew custom rugs. The coupling between the two simulations is done entirely through content the player loads into their game, not by us running The Sims' simulation.

The full design is in [the-computer-as-portal.md](the-computer-as-portal.md): the Uplifted Computer object; the CD-ROM, Save-Game Disk and Photo Album custom IFFs; the MOOLLM URL scheme that lets the catalog of "installed software" point at Micropolis cities and recovered Sims neighborhoods; the screen-snapshot pipeline that bakes city renders into the Computer's SPR2 atlas; and the three embeddings (Sims in Sims, Micropolis in Sims, Sims in Micropolis).

The residential zone in Micropolis (which we do run, because Micropolis is GPL'd from EA's OLPC SimCity release) is already an aggregate. In Soul City, the player can open a zone to see the parsed `Neighborhood.iff` from their own Sims install, the families inside and the social graph, all shown as a visualization of files the player owns. The totals feed into the Micropolis simulation. Change a family's income in the companion app and write a new `.iff` that the player loads into their EA Sims 1, and the zone's land value in Micropolis reflects the change on the next read. The feedback loop works, and it works through content files the player chooses to install, not through any process that runs the Sims engine.

The result is one world shown at two resolutions, and the player's zoom level chooses between them.

### How Sims save files actually bind to Micropolis tiles

The simple model is "one residential zone = one Sims `Neighborhood.iff`." The actual model, which the Phase 2 data contract in [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md) is designed to support, has more cases, because every residential zone is a fixed 3×3 tile block and what fills that block depends on density.

#### Residential zone geometry (always 3x3)

On the Micropolis map, a residential zone is always nine tiles: a 3×3 square anchored at `(row, col)`. The city simulation counts the whole block as one zone for land value, crime and demand, and treats its residents as one large anonymous group.

Those nine cells hold either many small lots or one big building. The Sims 1 allows at most 8 Sims per household (called "the magic 8" below):

| Zone density | What fills the 3×3 | Typical Sims binding |
|---|---|---|
| Low | Up to 9 single-tile lots: small houses, one per cell | One household save per occupied cell (8 Sims max each) |
| High | One bigger building (a tower, slab or courtyard block) spanning the whole 3×3 | Many household saves inside that one building (8 per floor × N floors) |
| Rendered showcase (optional) | One Sims lot whose semi-isometric architecture is sliced across all 9 tiles as custom map art | One primary lot; nine tile overlays for the satellite view |

Empty cells in a low-density zone are lots for sale: slots waiting for a player's save or a household recovered by the Tornado.

The data contract has three binding patterns, one for each row above:

#### Low-density residential (nine single-tile lots)

A low-density residential zone is the full 3×3 block. Small houses appear one per tile as the zone develops. Each occupied cell is a tile-house with its own Sims household save, usually one family per cell. As the zone fills in, more cells get houses; each is a slot the player can fill from their own saves or from families recovered by the Tornado.

```
Low-density res zone (3×3 = 9 cells)     Bound households (1 per occupied cell)
┌───┬───┬───┐                              [0,0]:  goth-family.iff
│ 🏠 │ . │ 🏠 │                              [0,2]:  pleasant-family.iff
├───┼───┼───┤                              [1,1]:  newbie-family.iff
│ . │ 🏠 │ . │                              [2,1]:  empty (lot for sale)
├───┼───┼───┤                              [2,2]:  recovered-goth-2003.iff
│ . │ 🏠 │ 🏠 │                              … up to 9 single-tile lots
└───┴───┴───┘
```

Each tile-house has its own `provenance.yml`, its own license trail and its own attribution. The zone's empty cells are lots for sale that the player can fill from Soul City's recovered-content browser.

#### High-density residential (one building in the 3×3)

High-density zones use the same 3×3 block, but as one bigger building instead of nine separate houses. A single tower (or slab, or courtyard block) spans the whole zone. Many households live inside that one building: up to 8 per floor (one save each), times as many floors as the zone's development level allows.

```
High-rise in one 3×3 res zone (one building footprint)
┌─────────────────────────┐
│ Floor 12: 8 households  │  ← (8 × 12) = up to 96 distinct Sims households,
│ Floor 11: 8 households  │     each its own .iff slot,
│ Floor 10: 8 households  │     inside this single 3×3 zone
│ ...                     │
│ Floor  2: 8 households  │
│ Floor  1: shops/lobby   │  ← optional commercial first-floor slot
└─────────────────────────┘
   ↑ occupies all 9 map tiles as one structure
```

The tower's totals (population, education average, satisfaction, commute demand) are summed across every bound household in the building. The data contract still uses the zone's 3×3 anchor as the key, not nine independent lots.

This is also where a simulator from another genre could connect: see [Micropolis Tower (speculative)](#what-this-architecture-enables-forward-looking-speculative). A tower simulator's save file could bind here in the same way.

#### One lot rendered across the 3×3 (the "Sims-Online map" mode)

The third binding pattern: one Sims lot is rendered in semi-isometric perspective (the same projection The Sims and SimCity use), then sliced into nine custom 1×1 Micropolis tiles that replace the default graphics for that zone's 3×3 block.

The Micropolis city map then shows the player's actual Sims lots (the houses they built, the gardens they planted, the pools they dug, the odd-shaped roofs they decorated) instead of generic colored squares. The city map becomes a satellite view of the real neighborhood.

```
One Sims lot rendered in semi-iso, sliced into 3×3 = 9 custom tiles
that overlay the Micropolis residential zone:

   semi-iso lot render:                tile slice (3×3):
        ╱╲                          ┌────┬────┬────┐
       ╱  ╲  🌳                      │roof│roof│tree│
      ╱ 🏠 ╲                         ├────┼────┼────┤
     ╱──────╲ 🏊                     │door│lawn│pool│   ← live overlay onto
    🌳 lawn  🚗                       ├────┼────┼────┤      Micropolis zone (row 23, col 47..49)
                                     │side│path│gate│
                                     └────┴────┴────┘
```

The precedent is [The Sims Online](https://en.wikipedia.org/wiki/The_Sims_Online), whose world map put thumbnails of every player's lot onto the persistent shared map. Players found a use for it nobody had designed: they painted words and icons on their roofs, so the map view became a large shared bulletin board of protest signs, jokes, declarations of love and neighborhood themes.

Soul City does the same. Rooftop content made in Soul City for each lot (custom roof-texture IFFs, or text and icon overlays generated when the lot is rendered) is visible on the Micropolis map. Examples: a row of houses whose roofs spell a friend's name; a lot whose roof shows a painting of a meteorite from Cassandra Goth's album (the Goth family ships with The Sims, and the example zone file below uses it); a high-rise where each floor's exterior is themed for its household.

### Mixing the three patterns

Real cities mix the patterns. A 30×30-tile Micropolis residential district might hold:

- Six low-density 3×3 zones, each with up to nine single-tile lots (only some cells occupied).
- One high-density 3×3 zone (one tower building) with 64 households (8 floors × 8 apartments).
- One rendered-lot showcase 3×3, where the player sliced one dream house across all nine cells for the satellite view.

The Phase 2 data contract, `content/micropolis/cities/<city>/neighborhoods/zone-<row>-<col>.yml`, supports all three patterns through a single `binding:` field that names the pattern and lists the bound saves:

```yaml
# content/micropolis/cities/haight/neighborhoods/zone-23-47.yml
# Anchor (23,47) = top-left of a 3×3 res zone (tiles through row+2, col+2)
zone:
  city: haight
  anchor: { row: 23, col: 47 }
  size: { rows: 3, cols: 3 }
  zone_type: residential
  density: low
binding:
  pattern: tile-houses           # up to 9 single-tile lots inside the 3×3
  tile_houses:
    - { cell: [0, 0], save: goths-2003.iff }
    - { cell: [0, 2], save: pleasants-current.iff }
    - { cell: [1, 1], save: newbies-current.iff }
    - { cell: [2, 2], save: recovered-cromwell-2002.iff }
roof_content:                    # optional per-cell rooftop overlays (low-density 3×3)
  - { cell: [0, 0], text: "Welcome Home Cassandra!", style: 1950s-marquee }
  - { cell: [2, 2], image: meteorite.png, source: cassandra-album }
aggregate_metrics:
  household_count: 4
  average_income: 18200
  education_average: 6.4
  satisfaction: 0.68
```

```yaml
# content/micropolis/cities/haight/neighborhoods/zone-30-30.yml
zone:
  city: haight
  anchor: { row: 30, col: 30 }
  size: { rows: 3, cols: 3 }
  zone_type: residential
  density: high
binding:
  pattern: high-rise-tower       # one building in the 3×3
  floors: 8
  households_per_floor: 8        # the magic 8
  occupancy:
    - { floor: 8, slot: 1, save: goths-2003.iff }
    - { floor: 8, slot: 2, save: recovered-cromwell-2002.iff }
    # … etc. (sparse OK; empty slots are vacant apartments)
aggregate_metrics:
  household_count: 17
  average_income: 14100
  education_average: 7.1
  satisfaction: 0.71
```

```yaml
# content/micropolis/cities/haight/neighborhoods/zone-12-08.yml  (3×3 showcase)
zone:
  city: haight
  anchor: { row: 12, col: 8 }
  size: { rows: 3, cols: 3 }
  zone_type: residential
  density: medium
binding:
  pattern: rendered-lot
  save: cassandra-dream-house.iff
  render:
    method: semi-iso             # render the lot in Sims-style semi-iso
    slice: { rows: 3, cols: 3 }
    target: replace-default-tile-sprites
  rooftop_overlay:
    text: "Cassandra & Alexander Live Here"
    style: hand-painted
aggregate_metrics:
  household_count: 1
  average_income: 24000
  education_average: 9.0
  satisfaction: 0.94
```

The three `binding.pattern` values, `tile-houses`, `high-rise-tower` and `rendered-lot`, are the first standard set. The architecture allows more (mixed-use, a mansion occupying several tiles, etc.). The Adventure Compiler checks each binding against the actual Sims save data: if a save claims 64 floors of 8 households each, the compiler checks that all 512 PersonData arrays parse cleanly before the binding is flattened.

The map renderer in Micropolis City reads the `roof_content` and `render` blocks for each zone and draws the per-lot overlays onto the city map at the right zoom level. The default Micropolis tile sprites are the fallback; bound zones replace them.

This feature is modelled on The Sims Online's map. The technology is different (custom tiles in a GPL Micropolis client, instead of TSO's own server), but the result is the same: the city map shows what the community built on it.

---

## The Uplift: Characters Who Travel

The first visible capability is what the MOOLLM designs call the Uplift: a two-way bridge between Sims 1 save files and richer environments run by language models, where characters can speak, reflect on their past, and return home changed.

The full story, told step by step with the module that does each step, is in the MOOLLM repo:  
→ [The Uplift](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/THE-UPLIFT.md) (in [skills/soul-city](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/README.md))

For MicropolisCore, what matters is that this is now a TypeScript implementation. The Python parsing layer that existed before is here as `packages/sims-io`. The language model enrichment and the character bridge are in MOOLLM. The character animation and rendering are in `packages/vitamoo` and `mooshow`. The monorepo holds all of it.

### The short version

Drag a 25-year-old Sims save file in. Watch the character wake up in Soul City. Have a conversation with them. Introduce them to other characters and pets, who they can fall in love with and take home. Go shopping. Create and customize content. Place your soul mate, pets and purchases into your Sims home save file, and then play with it all in the real game on Steam.

Step by step:

1. Drag a 25-year-old Sims save file in. The save can come from the player's own install, a Family Album they upload, or a household recovered by the [archive Tornado](the-tornado-and-the-archives.md). [packages/sims-io](../../packages/sims-io) parses it into a list of characters with their personalities, skills, relationships, job history and family memories intact.
2. Watch the character wake up in Soul City. The character's Sims-side [sims_traits](https://github.com/SimHacker/moollm/tree/main/skills/character) cross the [Bifrost](moollm-microworld-os.md#the-bifrost-the-bridge-as-a-structured-ontological-transition) and become a MOOLLM `CHARACTER.yml`, with a [`mind_mirror`](moollm-microworld-os.md#the-double-personality-model-wright--leary) personality profile (after Timothy Leary's Mind Mirror) inferred from those traits and from any Family Album text. The character can now speak in full sentences.
3. Have a conversation with them. The character is a persistent MOOLLM character with a directory, a soul file, a memory log and state you can inspect, not a chatbot. They remember what was said.
4. Introduce them to other characters and pets: other recovered characters from the same neighborhood, recovered characters from anyone else's neighborhood that the Tornado brought back, and MOOLLM's own characters (the pub regulars, the cat-cave kittens). They all share the same [Speed-of-Light](moollm-microworld-os.md#speed-of-light-why-this-isnt-an-ai-npc-architecture) context: they meet each other in one shared workspace rather than through a series of separate API calls.
5. They can fall in love and take each other home. Relationships form in MOOLLM. When the player decides, the new partner, the kitten, the friend and every relationship are compiled back through the Adventure Compiler into Sims `.iff` data the player imports. The whole household travels together; each new arrival gets their own PersonData, their own `CHARACTER.yml` and their own provenance trail.
6. Go shopping. Browse archived community content: skins, custom objects, custom lots, fan-made families, and decades of player-uploaded Family Albums recovered from [archive.org](https://archive.org) into `content/simopolis/archives/`. Find a 2003 painting that suits the household. Pick a recovered rug. Pick a recovered sofa. All of it keeps its attribution and provenance.
7. Create and customize content. Inside Soul City, the browser-based successor to Maxis's [Transmogrifier](https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf) makes custom IFF objects with help from a language model and WebGPU. Visit [WigFabrik](the-computer-as-portal.md#6-wigfabrik--wigomatic-and-the-character-customization-studio) (also called WigOMatic) and put a 1950s platinum finger-wave wig on Bella. Put together a family photo book. Make a [Micropolis Rug-O-Matic rug](the-computer-as-portal.md#5-the-micropolis-rug-o-matic-rug) that shows your own Micropolis city on the living-room floor. Make an [Uplifted Computer](the-computer-as-portal.md#1-the-uplifted-computer-custom-computer-object) loaded with apps and a 2003 album to play on a Sim's PC.
8. Optionally, fast-forward the timeline. Use the [Imagine Loop](the-imagine-loop.md): "Five years pass. Cassandra goes to college. New child." The language model examines the household, imagines a consistent five years, edits the YAML, and produces a valid `.iff` plus an album book of the five years for the shelf.
9. Place your soul mate, pets and purchases into your Sims home save file. Everything compiles down to standard IFF files: a new `Neighborhood.iff` for the household, custom object IFFs for the purchases, and a custom Pageable Album Book for the memories. The player downloads the bundle and drops it into `~/Documents/EA Games/The Sims/Downloads/`.
10. Then play with it all in the real game on Steam. Launch the EA-published Sims 1 (Legacy Collection). The household is there, larger than before. The new partner is at the kitchen table. The kitten is on the couch. The Micropolis Rug-O-Matic rug is on the living-room floor, switching between day and night views of Haight. The Uplifted PC is in the study, with the 2003 album already in its catalog. The Maxis runtime plays all of it, because all of it is standard Sims custom content.

The bridge works in both directions, but play always happens in The Sims. Soul City is where content is created, edited, enriched, imagined forward and discovered; The Sims (Legacy Collection) is where it's played. Both versions of a character are real, and neither one is the copy. They are two representations of the same character, the way an `.iff` file on disk and a Sim walking around inside the game are. See [Scope and intent](#scope-and-intent).

---

## The Sims as an ecosystem of tools and content

### The grandmother who made furniture for The Sims

Don Hopkins knew a grandmother who used [Transmogrifier](https://www.thesimstransmogrifier.com/), his tool for making custom Sims objects. She learned Photoshop, and to edit XML, so she could make furniture for her grandchildren to play with, and then she played The Sims together with them. She liked it better than knitting them scarves.

A sweater is outgrown. The objects she made can still be loaded into the game, and Don hopes her granddaughter kept them all, to play with together with children of her own.

Soul City's web tools are for that family. The granddaughter should be able to open her grandmother's objects in a browser, see how they were made, change them, and make new ones for her own children and grandchildren, with nothing to install but her own copy of The Sims.

What the grandmother got out of it matters as much as the furniture. The Sims gave many kids, adults and elders a reason to learn Photoshop, Paint Shop Pro, GIMP or Windows Paint, because there was somebody they wanted to make something for. AI tools are the next ones worth having such a reason to learn. So are git and GitHub, which are good for much more than developing software: keeping a family's objects and albums safe, playing games, and making content and artwork together.

She was not the only one. James Paul Gee and Elisabeth Hayes tell the story of Tabby Lou, a homebound retired woman whose granddaughter wanted a purple potty for her Sims houses. She learned to make one, and kept going. By 2009, over 13 million people had downloaded her designs. (Gee, [The Purple Potty Theory of Passion](https://joanganzcooneycenter.org/2009/10/01/the-purple-potty-theory-of-passion/), 2009.)

### What made it possible

The Sims succeeded because of its object model and extensibility as well as the quality of its simulation:

- Objects expose affordances that behaviors read
- Behaviors are composable SimAntics trees
- Users can author, remix and share objects, skins, animations and houses
- Transmogrifier, IFFPencil2, Rug-O-Matic and the tombstone server are tools built on the object model
- Small SimCities have run in SimAntics inside The Sims: Steve Alvey's SliceCity, and Don's SimCity in a Sims computer object

This is what Don Hopkins means when he calls The Sims a nurturing ecosystem rather than a killer app. Will Wright described the same community in May 2001 as *"like an ecology"*, with tool makers, content artists, mainstream content sites, and news sites about the other sites, each filling a different niche and depending on the others. (See [the-tornado-and-the-archives.md → Contemporary record (May 2001)](the-tornado-and-the-archives.md#contemporary-record-may-2001-will-wright-on-the-scale) for the primary source and Will's other figures from that interview.) The difference is that players use up a killer app, while an ecosystem keeps growing because its users add to it.

MicropolisCore's monorepo is organized the same way: shared packages, renderers that can be combined, open content formats, and TypeScript APIs that any tool can call. The goal is an ecosystem where:

- Sims characters can visit Micropolis city lots
- Micropolis cities can contain Sims families
- Adventures written in MOOLLM compile to playable Sims objects
- Family albums are archived to the web and become the starting point for future uplifts
- User-created content moves through open IFF pipelines without needing a Windows-only tool

---

## The Cellular Automata Connection

This connection is the conceptual basis of the design.

Micropolis's simulation is a cellular automaton at the scale of a city. The Sims' motive engine is a society of mind (Marvin Minsky's term for a mind made of many small interacting agents) at the scale of a person. In both, local rules produce global behavior, and neither has a central controller. Both also have moments when one event reaches every subsystem at once (a fire, a layoff, a death), like the broadcasts in Bernard Baars' global workspace theory of consciousness.

The IFF Semantic Image Pyramid (documented in [`packages/vitamoo`](../../packages/vitamoo)) applies the same multi-resolution approach to game resources: raw binary at the bottom, a narrative entity at the top, and lossless round trips between all six layers. You edit at whichever level you can read. The lower layers are always there for recovery.

Characters are patterns that persist. A Sim is not stored in any one BHAV. A city's behavior is not in any one zone. An agent's self may not be in any one forward pass through a language model. Identity is a metastable pattern of coordination (stable for a time, but able to change) across layers and timescales.

The name Soul City reflects this. A polis (Greek for city) is not a single building or a single person. It is a social structure that arises from many individual lives and gives them meaning they could not have alone.

---

## What this architecture enables (forward-looking, speculative)

The two-resolution world generalizes. The same pattern (a Micropolis residential or commercial zone bound to a more detailed save file from another simulator, with its totals rolled up into the city) works for any simulator whose state can be read, parsed and summarized.

The Sims is one such simulator (low-density residential, and apartment buildings). Others would fit the same pattern if we ever extend in that direction:

| Genre of simulator | What it binds to in Micropolis | What rolls up into the city |
|---|---|---|
| Household / life simulator (The Sims is the standard example) | Low-density residential zones, apartments | Population, education, satisfaction, household income |
| Tower / vertical-density simulator (the *SimTower* / *Yoot Tower* genre) | High-density commercial and residential zones | Employment, foot traffic, load on vertical infrastructure, mixed-use density |
| Building / venue simulator (theme parks, zoos, malls) | Commercial special-use zones | Visitor counts, revenue, operating load |
| Ecology simulator (the *SimEarth* / *SimAnt* genre) | Park, water and agricultural zones | Biodiversity, pollution absorption, food production |
| Transportation simulator | Road, rail, port and airport tiles | Traffic capacity, network reach |

None of these are committed. They are listed because the architecture supports them: the contract between Micropolis City and any other simulator is small and well defined. Parse a save file, expose totals for the bound tile, and optionally accept city-level signals back. The Sims work we are doing first (file format parsing in [packages/sims-io](../../packages/sims-io), zone↔neighborhood binding in [Phase 2](soul-city-uplift-roadmap.md#phase-2-two-resolution-coupling-micropolis-zone--sims-neighborhood-46-weeks), and the data contract for totals) is general infrastructure. The next simulator, when it comes, connects the same way.

### Example: Micropolis Tower

One concrete example, given here only to illustrate what the architecture allows and not as a roadmap commitment, is Micropolis Tower: what high-density commercial and residential zones would become if they were bound to a tower simulator the way residential zones are bound to a Sims neighborhood file.

The standard example of the genre is *Yoot Tower* (1998, Yoot Saito), the sequel to *SimTower*, which was the name under which Maxis published Saito's original *The Tower*. Don Hopkins is talking with Yoot Saito about a possible open-source release of the original Yoot Tower source, which Yoot has said he is open to. No promise is made here about whether that will happen. It depends on legal coordination with several parties and is not in our control.

What we can commit to:

- If a real open-source release of a Yoot Tower-class simulator becomes available under terms compatible with this project, using it as the simulator behind Micropolis Tower's high-density zones is straightforward under the architecture above. The integration works like the Sims neighborhood integration: parse the tower save file, expose totals (employment density, vertical traffic, lobby capacity) for the bound commercial tile, and accept city-level signals back (commute demand from connected residential zones, transit capacity on adjacent road tiles).
- If no such release becomes available, the architecture still allows a tower simulator written from scratch and connected the same way. Multiplayer SimTower-style tower management games are a small enough genre that a clean-room implementation is plausible.
- Either way, a Micropolis high-density commercial tile could bind to a tower of offices, shops, restaurants and apartments, using the same data contract that today lets it bind to a Sims neighborhood. The architecture is not specific to The Sims. It applies to any simulator that can be linked to a city tile at a higher level of detail.

This example is included to show the design approach, not because it is on any committed roadmap. The work being done now (file-format parsers, MOOLLM URLs, data contracts for totals, the Imagine Loop, the Adventure Compiler) is general infrastructure. Anything that can be saved, parsed and summarized into totals can eventually connect to it. The Sims is the first.

Forward-looking notes in this section are marked as speculative and should not be quoted as commitments.

---

## Architecture (Current State)

```
MicropolisCore/
  packages/
    micropolis-engine/     ← Micropolis city sim C++ → WASM (GPL)
    sims-io/               ← TypeScript Sims I/O (L0–L3 done, L4–L5 next)
      l0/  ✅ NodeResourceProvider, MemoryResourceProvider
      l1/  ✅ VirtualTree (FAR archive + loose-file overlay)
      l2/  ✅ IFF container + chunk parsing (re-exported from vitamoo:
              parseFar, listIffChunks, generic chunk payload views)
      l3/  ✅ parseFami, parseNbrs, PersonData (80 base + 8 EP fields),
              scanForNeighborhoods, resolveFamilies
    vitamoo/               ← VitaBoy parsers, WebGPU renderer
    mooshow/               ← GPU stage, picking, hooks
    tile-renderer/         ← Canvas/WebGL/WebGPU tile backends

  apps/
    micropolis/            ← Micropolis city simulation SvelteKit app
    vitamoospace/          ← Sims character demo (WebGPU)

  content/
    micropolis/cities/     ← .cty save files
    vitamoo/sims-demo/     ← retail character pack
    vitamoo/sims-prototype-1998/  ← 294 prototype CMX animations
```

What is missing: the Soul City layers. All of these are content tools; none of them is a Sims simulator.

```
  packages/
    sims-io/
      l4/  ContentIndex bridge → vitamoo/mooshow + MOOLLM CHARACTER.yml
      l5/  Imagine Loop: examine, imagine-apply, validate, compile
           Adventure Compiler targets: computer, cd, album, savegame-disk, camera
           ← All of these produce IFF artifacts loadable into the
             EA-published Sims 1 (Legacy Collection on Steam).

  apps/
    micropolis-city/        ← (rename target for current apps/micropolis/)
                              The Micropolis City product: city simulation.
                              Already exists.

    micropolis-home/        ← (currently scaffolded as apps/simopolis/)
                              The Soul City product: companion
                              content-creation + discovery app. Browser-based.
                              Sits NEXT TO the EA-published Sims 1, does
                              not replace it.

    album-server/           ← Compatible Family Album endpoint for the
                              Steam Sims client's existing upload feature.
                              Receives albums; does not run the game.

  tools/
    tornado/                ← archive.org content-recovery CLI. Brings
                              back 25 years of player-authored content
                              so current Sims 1 owners can find it.
    transmoogrifier/        ← Browser-native, TypeScript IFF-object editor.
                              The modernized successor to Maxis's TMOG;
                              the engine the craft shops run on.
    adventure-compiler/     ← Validate-and-flatten pipeline that takes
                              Transmoogrifier output (and MOOLLM adventure
                              source) and emits engine-ready artifacts.
      targets/computer.ts             - Uplifted Computer
      targets/cd.ts                   - CD-ROM (MOOLLM-URL-bearing)
      targets/savegame-disk.ts        - Save-Game Disk
      targets/album.ts                - Foreign Photo Album (pageable)
      targets/rug.ts                  - Micropolis Rug-O-Matic Rug
      targets/wigomatic.ts            - WigFabrik / WigOMatic (first vertical; ECG blend + image-gen)
      targets/customization/          - HeadShop, CostumeRack, MakeupBar,
                                         AccessoryCounter (rest of the
                                         Character Customization Studio)
      targets/camera.ts               - Screen-Snapshot Camera

  documentation/designs/
    soul-city.md                       ← This document (umbrella vision)
    moollm-microworld-os.md            ← Agent layer
    the-tornado-and-the-archives.md    ← Recovery pipeline
    the-computer-as-portal.md          ← Custom-IFF content (Uplifted Computer)
    the-imagine-loop.md                ← LLM-as-narrator (Examine→Imagine→Edit→Inject)
    soul-city-uplift-roadmap.md        ← Build plan
```

What is and is not in this repo:

| In scope | Not in scope |
| --- | --- |
| Micropolis City (open-source city sim, publicly GPL'd from EA's SimCity OLPC release) | The Sims runtime, motive engine or SimAntics VM (EA proprietary) |
| Soul City (companion content-creation and discovery app for the EA-published Sims 1) | A reimplementation of The Sims |
| TypeScript parsers for the publicly documented IFF/FAR formats | EA assets: art, sounds, music, BHAVs, lots |
| Content creation tools that emit IFF files | A Sims game that runs IFF files |
| The Imagine Loop (a language model imagines outcomes and produces a valid `.iff` for the EA game to play) | A Sims runtime driven by a language model |
| Content discovery and recovery tools backed by `archive.org` provenance | Republishing EA-owned content from the Sims Legacy Collection |

---

## Git-managed user Sims directory

Soul City treats the user's own EA-published Sims directory as a git working copy. We provide a `.gitignore` that excludes EA's binary game files and lets the player run `git init` directly in their existing `~/Documents/EA Games/The Sims/` tree (or the equivalent location on their platform). What is under git after that is the user's own content: their saves, their downloaded custom content, their family albums, and anything Soul City produces and drops into `Downloads/`.

This is the same principle MOOLLM uses, where the filesystem is the world ([moollm-microworld-os.md](moollm-microworld-os.md)), applied to the player's actual install. It also fits [github-as-mmorpg-multiverse.md](github-as-mmorpg-multiverse.md): the user's local Sims directory becomes a git repository they can fork, branch, merge and share.

### The `.gitignore` file

The `.gitignore` ships with Soul City and is conservative: it only ignores files that are clearly EA's. Everything else is tracked by default, and the player can adjust it.

```gitignore
# Sims 1 (Legacy Collection on Steam): EA-shipped binaries, do not track
TSBin/
GameData/Maps/
GameData/UIGraphics/
GameData/Sounds/Sims1/EA*.mp3
*.exe
*.dll
*.so
*.dylib
*.iso

# OS noise
.DS_Store
Thumbs.db
desktop.ini

# Everything below is YOURS. Tracked. Your decision to ignore or not.
# UserData/                   ← your saves, the soul of the game
# Downloads/                  ← your custom content
# Family Albums/              ← your stories
# Custom*/                    ← anything custom you've added
```

The exact path list depends on the platform and the Legacy Collection version; Soul City ships the right `.gitignore` for the install it detects.

### What this gives the user

| Use | How it works |
|---|---|
| Undo | Every Imagine Loop iteration, every WigFabrik wig and every CD-ROM IFF dropped in is a commit. `git reset --hard` rolls back. Players can reload to undo bad outcomes (save-scumming) with a record of every step. |
| Branching | "What if I imagined the five-year skip differently?" → `git checkout -b alt-timeline-1`, imagine again, and compare both. Several parallel households at once. |
| Sharing | Push a branch to GitHub. A friend clones it and gets the same content in their EA install. No file-archive mailing lists or improvised Discord shares. |
| Provenance | `git log` on a save shows every Tornado import, every Imagine Loop run and every craft-shop output that touched it. With the Adventure Compiler's `provenance.yml`, the chain is complete. |
| Development | Working on a custom object across many iterations? `git log` is your iteration history, and `git diff` shows what you changed since lunch. |
| Content generation history | Every file generated by a language model is committed with the prompt, intent, model and invariants recorded, so it can be audited, reproduced or removed. |
| Recovery after a crash | If the game crashed and corrupted a save, `git checkout` the previous good version. Corrupted saves were a common Sims problem, and version history fixes it. |

### Limits on what goes into git

Two rules keep this within bounds:

- We never `git add` EA-shipped files. The `.gitignore` is the boundary. If a player overrides it manually, that's their choice; Soul City does not help redistribute EA binaries.
- Pushing to a public remote is a deliberate user action. Soul City asks the user to confirm before any push, and reminds them what is about to become public (saves, albums, custom content). All of it is the user's, but it may contain real names or recognizable images they don't want public.

This is also where the other provenance records connect: the [Adventure Compiler's provenance](moollm-microworld-os.md#the-adventure-compiler-is-a-coherence-engine-partner-not-a-one-shot-compiler), the [Imagine Loop's invariant claims](the-imagine-loop.md#the-validity-constraint-what-makes-this-work), the [Tornado's recovery provenance](the-tornado-and-the-archives.md#ethics) and the [Family Album server's upload provenance](soul-city-uplift-roadmap.md#track-b-family-album-server). All of them write commits with structured trailers, so `git log` is one audit record across everything.

---

## Immediate Next Steps

The full phased plan is in [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md). The order, in brief:

### Phase 0: End-to-end uplift of one save file (1–2 weeks)

`packages/sims-io/src/l4/`: take a parsed `NeighborhoodData` (L3 output) and emit a `ContentIndex` that `createMooShowStage` can load, and a MOOLLM-shaped `CHARACTER.yml` per Sim. Add SPR2→PNG skin export. Set up a minimal `apps/simopolis/` that lets the user drop a `.iff` in, edit characters, and write a new `.iff` back. This is the first end-to-end path: real Sims install → browser viewer → modified save file.

The `CHARACTER.yml` carries the Sims 1 bridge's default imports and exports: values read from
the save by path and kept in step with it, such as the household's `funds` as the character's
spendable simoleons, paired with an export so that spending in Soul City is taken from the
household. L3 is the parsed level those paths refer to. The defaults ship as files with no editor;
the editor that browses a save and pulls values into a character comes later. Model:
[MOOLLM IMPORTS-AND-EXPORTS.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/IMPORTS-AND-EXPORTS.md).

### Phase 1: LLM enrichment + Family Album server (3–4 weeks)

Connect the bridge to MOOLLM (via MCP or a structured-call adapter). Characters get Mind Mirror personality profiles, descriptions, dialogue, and YAML Jazz comments (MOOLLM's practice of writing comments in YAML files that carry meaning for the language model). A compatible Family Album upload endpoint receives uploads from the Steam Sims re-release and stores them with provenance.

### Phase 2: Two-resolution coupling (4–6 weeks)

Define the data contract for Micropolis residential zones ↔ Sims neighborhoods. The engine reads totals from bound neighborhoods. Bound Sims read city signals (unemployment, pollution, disasters). Zoom-in interface in the unified `apps/simopolis` shell.

### Phase 3: Single-source archive Tornado (4–6 weeks)

The first real recovery pass: pull from `archive.org`'s Sims Exchange snapshots into `content/simopolis/archives/`, parse, enrich, curate, and bind to lots. Provenance is mandatory. See [the-tornado-and-the-archives.md](the-tornado-and-the-archives.md).

### Phases 4–5: Multi-source Tornado, federated mirror, recurring sweep (months)

Skin and object recovery, automatic translation, albums published by players, and scheduled re-pulls.

---

## On Naming

The previous Python tool was called "SimObliterator", a name for a tool that takes save files apart to extract what is in them. The name no longer fits the direction: this project is about bringing characters to life, not obliterating them. The word also carries unwanted political associations in 2026 that the design doesn't need.

Soul City is named for the place, not the operation. It is where characters live when they are not frozen in save files. Marusek's fiction called it "Simopolis"; we build Soul City.

The technical packages keep functional names (`sims-io`, etc.). The vision document is `soul-city.md`. The companion-app scaffold stays at `apps/simopolis/` until it moves to `apps/micropolis-home/` (directory name only; the product brand is Soul City).

### Trademark summary

| Name | Owner | Status in this project |
| --- | --- | --- |
| Micropolis | Micropolis GmbH (registered) | ✅ Our umbrella trademark, used under the [Micropolis Public Name License](../../MicropolisPublicNameLicense.md) with attribution |
| Micropolis City | Derived from *Micropolis* (Micropolis GmbH) | ✅ Our product name for the city-simulation app (the existing `apps/micropolis/` SvelteKit application) |
| Soul City | Our companion app and federation hub name (inspired by Marusek 1999) | ✅ Companion app and hub for creating, publishing and sharing Sims content. Scaffold: `apps/simopolis/` → `apps/micropolis-home/`. Not an EA mark. |
| Simopolis (fiction) | Literary place name in Marusek's *The Wedding Album* (1999) | ✅ Cited only as fiction and inspiration. Not a product, app or trademark of this project. |
| SimCity | Electronic Arts Inc. (registered) | ✅ Used historically (the original game's name and lineage); not applied to modifications, distributions, or any product name in this project |
| The Sims | Electronic Arts Inc. (registered) | ✅ Referred to only to describe the EA-published game that Soul City is a companion to; not applied to modifications, distributions, or any product name in this project |
| Maxis | Electronic Arts Inc. | ✅ Referred to historically (the studio that created SimCity and The Sims) |
| Transmogrifier / TMOG | Electronic Arts Inc. (Maxis-era tool name) | ✅ Referred to only to credit the original Maxis content-creation tool that Don Hopkins wrote there, on which Soul City's content tools are modelled |
| Transmoogrifier | Our tool name (Soul City, MicropolisCore) | ✅ Our product name for the modernized, browser-based content-object editor inside Soul City, in the MOO lineage. The added "moo" marks it as a successor, not the original. Not to be confused with Maxis's Transmogrifier in any marketing context. |
| The Sims Legacy Collection | Electronic Arts Inc. (Steam re-release) | ✅ Referred to as the runtime that Soul City's output is loaded into. Not redistributed, not reimplemented. |

The city simulation engine in this repo is Micropolis, based on the SimCity source code released by EA under GPL for the OLPC project. The *Micropolis* trademark is used under license from Micropolis GmbH.

---

## References

| Resource | Where |
| --- | --- |
| Why souls live in files and git (reply to Orion Reed) | [MOOLLM: designs/DIGITAL-TOPOLOGY-REPLY.md](https://github.com/SimHacker/moollm/blob/main/designs/DIGITAL-TOPOLOGY-REPLY.md) |
| Full Uplift plan and story | [MOOLLM: skills/soul-city/THE-UPLIFT.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/THE-UPLIFT.md) |
| Technical field mappings (Sims ↔ MOOLLM) | [`packages/sims-io`](../../packages/sims-io) |
| IFF Semantic Image Pyramid (6 layers) | [`packages/vitamoo`](../../packages/vitamoo) |
| SimAntics psychopomp (a character who guides souls between worlds) / B-brain bridge character | [MOOLLM: SOUL-BRIDGES.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md) |
| Micropolis + MOOLLM layer model | [moollm-micropolis-integration.md](moollm-micropolis-integration.md) |
| Micropolis as constructionist microworld (SimCity lineage) | [collaborative-microworld-lineage.md](collaborative-microworld-lineage.md) |
| Git branch as city/universe | [github-as-mmorpg-multiverse.md](github-as-mmorpg-multiverse.md) |
| SimAntics VM Design Document (Don Hopkins, Maxis) | [https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf](https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf) |
| VitaBoy character animation (Don Hopkins) | [https://donhopkins.com/home/VitaBoyUnity.zip](https://donhopkins.com/home/VitaBoyUnity.zip) |
| "The Wedding Album", Marusek (1999) | [https://en.wikipedia.org/wiki/The_Wedding_Album_(short_story)](https://en.wikipedia.org/wiki/The_Wedding_Album_(short_story)) |
| SimObliterator Suite (Jeff Adkins) | [https://github.com/DnfJeff/SimObliterator_Suite](https://github.com/DnfJeff/SimObliterator_Suite) |
| Cellular automatists | [https://en.wikipedia.org/wiki/Category:Cellular_automatists](https://en.wikipedia.org/wiki/Category:Cellular_automatists) |
