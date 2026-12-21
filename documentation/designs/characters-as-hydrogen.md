# Characters as Hydrogen: the Micropolis multi-universal character substrate

Status: active design (top-level framing).
Monorepo: MicropolisCore.
Reframes: [`soul-city.md`](soul-city.md). Soul City is the integration of this substrate with Sims content; this document is the substrate itself.
Companion documents: [`moollm-microworld-os.md`](moollm-microworld-os.md) (the agent layer that animates characters), [`the-imagine-loop.md`](the-imagine-loop.md), [`the-computer-as-portal.md`](the-computer-as-portal.md), [`the-tornado-and-the-archives.md`](the-tornado-and-the-archives.md), [`family-album-as-storymaker.md`](family-album-as-storymaker.md), [`federation-peer-games.md`](federation-peer-games.md), [`sims-content-registry.md`](sims-content-registry.md).

> *"I want the games to actually be able to have persistent data that can move from one game to another, or have a large data set that I can reuse in different ways."*
> — Will Wright, Stanford ("Interfacing to Microworlds"), April 1996

---

## The principle

The title is a comparison. Hydrogen is the simplest and most common element, and it combines with almost every other element. In the same way, characters are the basic unit of content in the Micropolis universe: the most common kind, and the kind that connects to the most other kinds. Houses, cities, towers and dreams are larger structures built from characters together with the other kinds of content that exist alongside them.

This project is not a Sims companion or a Micropolis add-on. It is a set of worlds at several levels of detail, with characters that stay consistent and synchronized across all of them. The character is one kind of basic unit. It is the most numerous, the most expressive, and the one with the most connections to other kinds. It is not the only kind. Lots, objects, behaviors, appearances, memories, sounds, places and stories are other kinds. A household, a neighborhood, a city, a tower and a dream are each made by combining several kinds in a pattern. Characters alone aren't much, in the way hydrogen alone is just a gas. What matters is how the pieces connect.

### The Micropolis periodic table (informal)

The element comparison is a teaching device for listing the kinds of content the substrate handles. The design doesn't depend on it. The point is that characters are one kind among several, and that the useful structure comes from combinations.

| Element (symbol) | Content type | Where it lives | Documented in |
|---|---|---|---|
| H Hydrogen | Characters: Sims, MOOLLM citizens, soul-files | [`characters/<name>/`](moollm-microworld-os.md), PersonData in `.iff`, `CHARACTER.yml` | The rest of this document |
| C Carbon | Lots and spaces: the structure everything else attaches to | `lots/<name>.iff`, Micropolis zone tiles, MOOLLM rooms | [`soul-city.md`](soul-city.md), [`the-computer-as-portal.md`](the-computer-as-portal.md) |
| O Oxygen | Objects: custom IFF items, furniture, props, Uplifted Computers, Rug-O-Matics | `objects/<guid>.iff` | [`the-computer-as-portal.md`](the-computer-as-portal.md), [`sims-content-registry.md`](sims-content-registry.md) |
| N Nitrogen | Behaviors: SimAntics BHAVs, MOOLLM skills, ambient routines | BHAVs in `.iff`, `skills/<name>/` | [`moollm-microworld-os.md`](moollm-microworld-os.md) |
| S Sulfur | Appearances: skins, heads, wigs, accessories, costumes | SPR2, SKN, `skins/` | [the-computer-as-portal.md, WigFabrik and WigOMatic](the-computer-as-portal.md#6-wigfabrik--wigomatic-and-the-character-customization-studio) |
| P Phosphorus | Memories and events: they change over time and change moods | `memories/`, `recent_events:` in `CHARACTER.yml`, FAMI history | [`moollm-microworld-os.md`](moollm-microworld-os.md), [`the-imagine-loop.md`](the-imagine-loop.md) |
| Si Silicon | Stories, scenes, albums: composite, structurally important, can be photographed | `scenes/`, `albums/`, pageable album book IFFs | [`family-album-as-storymaker.md`](family-album-as-storymaker.md), [`the-computer-as-portal.md`](the-computer-as-portal.md) |
| He Helium | Sounds and music: they give a game its feel but are hard to connect to other content | `sounds/`, custom audio in `.iff` | Future design document; deferred |
| Au Gold | Provenance and permissions: rare, valuable, they certify authenticity | `provenance/`, `permission_to_repurpose:`, git-trailer commits | [family-album-as-storymaker.md, DNA semantics](family-album-as-storymaker.md#dna-semantics-moving-a-character-between-authors), [soul-city.md, Git-managed user Sims directory](soul-city.md#git-managed-user-sims-directory) |

### Molecules

Continuing the comparison, a household is a combination of characters (H), a lot (C), objects (O), behaviors (N), appearances (S) and memories (P), linked by relationships between the characters. A neighborhood combines many households with shared streets, lots, NPCs and a Family Album graph. A city combines many neighborhoods, and its aggregate properties (land value, education, satisfaction) come from what it contains. A dream (a Micropolis Dream, described below) combines soul-files (H), behaviors (N) and memories (P), held together by the story and by the language model's `eval()`.

The substrate's job is to keep these links valid. Every content type has documented connections: a character's `sims_traits` block corresponds to a PersonData slot, a custom object's GUID corresponds to a registry entry, and a memory corresponds to a scene. The [Sims Content Registry](sims-content-registry.md), the [Adventure Compiler](moollm-microworld-os.md#the-adventure-compiler-is-a-coherence-engine-partner-not-a-one-shot-compiler) and the [Imagine Loop's valid-or-revise discipline](the-imagine-loop.md#the-validity-constraint-what-makes-this-work) check these links so that no broken reference reaches the EA-published runtime.

### Why characters and not some other content type

There are two reasons.

1. Characters connect to everything else. A character has relationships (to other characters), a job (a behavior tied to a lot), a wardrobe (appearance), memories (events), a home (lot and objects) and a soul-file (the canonical record). No other content type connects in as many directions.
2. Characters are the most abundant kind of authored content. A Sims neighborhood has eight to forty named characters. A Sims Exchange album has dozens of captioned scenes featuring them. A player's library across years of play might hold hundreds of characters across many neighborhoods. By volume, characters dominate the content.

The comparison shouldn't be pushed too far. Without lots there is no structure to attach characters to, without objects they have little to do, and without provenance there is no basis for trust. The substrate covers all of these content types. This document concentrates on characters because the character is what most directly carries an identity across the boundaries between game runtimes. The other content types are covered in the companion documents above.

### Before hydrogen: the primordial quarks (Little Computer People, 1985)

If the Sims-style character is the first stable, freely connecting unit, it had earlier precursors. The main one is [Little Computer People](federation-peer-games.md#little-computer-people-activision-1985) (Activision, 1985; David Crane and Rich Gold's "House-on-a-Disk").

In the physical comparison, the precursors are quarks: the parts that later combine into hydrogen. A Little Computer Person is an early character: a named, persistent individual (with a dog) who has needs, moods and a personality that change over time and are saved to disk. It already has the raw ingredients of a character: persistence, individuality, and a personality that responds to you. It lacks what the Sims character later gained. There is no relationship graph linking many characters, no movement between lots and worlds, and no other kinds of content for it to connect to.

Will Wright [cited Little Computer People directly](federation-peer-games.md#little-computer-people-activision-1985) as an ancestor of The Sims. So the lineage runs in this order:

> Little Computer People (1985), then the Sims-style character, then households, neighborhoods, cities and dreams, then everything else described in this document.

This is why the [Little Computer People bridge](federation-peer-games.md#little-computer-people-activision-1985) is the most interesting in the whole Federation. It reads the persistent character data on a 1985 disk image and brings that early character forward into the substrate that descends from it, and it can do this live.

---

## Inverting the usual game-design framing

Most games start with a world and populate it with characters. The Micropolis Federation starts with characters and asks which worlds they will live in this week. A character whose soul is in `CHARACTER.yml`, `mind_mirror` and `sims_traits` can be incarnated (given a running form) in:

- The EA Sims 1 runtime, by compiling to a `Neighborhood.iff` slot
- A Micropolis residential zone, by aggregating across the household into tile metrics
- A high-density commercial tower (when [Micropolis Tower](#micropolis-tower-speculative) exists), by compiling to a tower-sim save slot
- A pure-narrative dream space, by remaining as YAML in [Micropolis Dream](#micropolis-dream) with the language model as `eval()`

These are not copies of the character. They are simultaneous incarnations of one identity, kept synchronized across substrates by documented file-format access and the Bifrost protocol (see [moollm-microworld-os.md, The Bifrost](moollm-microworld-os.md#the-bifrost-the-bridge-as-a-structured-ontological-transition)).

In 1996, four years before The Sims shipped, Will Wright described the goal as "persistent data that can move from one game to another." This document describes how that could be done in 2026.

---

## Multi-resolution

The same character exists at several levels of detail, all valid and all kept consistent by the sync protocol:

| Resolution | What the character looks like | Where it lives |
|---|---|---|
| City-zone aggregate | A statistical contribution to a residential tile's land value, education average and satisfaction | `content/micropolis/cities/<city>/neighborhoods/zone-<row>-<col>.yml` aggregate fields, rolled up by the [zone-binding scanner](soul-city.md#how-sims-save-files-actually-bind-to-micropolis-tiles) |
| Lot rendering | A semi-isometric character sprite on a sliced Micropolis tile (the Sims-Online-map mode) | The Phase 2 Track E rendered-lot output |
| Household member | A row in a parsed `Neighborhood.iff`'s FAMI and NBRS, with PersonData[88], relationships and family ties | `packages/sims-io` L3 output |
| Sim | A walking, sleeping, working, talking character in the EA-published Sims 1 runtime | The player's `.iff` save, played in The Sims 1 (Legacy Collection) |
| MOOLLM citizen | A directory under git with `CHARACTER.yml`, `mind_mirror`, YAML Jazz, memories, sessions and relationships | `characters/<name>/` in MOOLLM's microworld substrate |
| Soul-file | The fullest representation: who they are, what they remember, who they love, what they've been through | One YAML file at `characters/<name>/CHARACTER.yml` |

The sync protocol keeps these levels consistent with each other. You edit at whichever level you can read, and the substrate updates the rest.

This is the IFF Semantic Image Pyramid principle (see [`packages/vitamoo`](../../packages/vitamoo)) applied to identities instead of objects: a character has its own pyramid of representations.

---

## Multi-universal

The same character lives across several games at once, not only in several representations within one game.

We are designing the Micropolis Federation as a set of peer games that share a character substrate. We use "federation" in two senses: a cooperative association of independent members, and the technical sense of decentralized peering as in [ActivityPub](https://www.w3.org/TR/activitypub/) and git remotes. It is not a franchise. There is no central licensor and no royalty stream, and no closed platform. Each peer game (Soul City, Micropolis City, Micropolis Tower, Micropolis Dream, and the [federation peer games we'd like to bridge to](federation-peer-games.md)) is its own independent project. The Federation is the protocol that lets characters move between them. The initial roster:

### Soul City

The Sims-1 content creation and discovery companion. It is already designed in [`soul-city.md`](soul-city.md) and related documents. Characters that incarnate here compile to `Neighborhood.iff` data that the player loads into their EA Sims 1.

### Micropolis City

The city simulator: the existing `apps/micropolis/` SvelteKit application, descended from EA's GPL OLPC SimCity release. Characters that incarnate here are aggregated into residential zone metrics. The city is the index across all the bound households.

### Micropolis Tower *(speculative)*

A vertical-density life simulation integrated into Micropolis City's high-density commercial and residential zones, in the lineage of SimTower and Yoot Tower (Yoot Saito, 1998). Characters that incarnate here would compile to a tower-sim save slot: eight households per floor times N floors, with aggregate metrics rolling up. See [soul-city.md, What this architecture enables](soul-city.md#what-this-architecture-enables-forward-looking-speculative). This is not a commitment. It is an example of what the substrate allows.

### Micropolis Dream

The pure-narrative incarnation space. Characters live here as identities, with no need for a runtime game. There is no Sims engine, city engine or tower engine, only the language model as `eval()` and the YAML soul-files on disk.

In Micropolis Dream, characters:

- Read each other's `CHARACTER.yml` and their own
- Have conversations in [Speed-of-Light](moollm-microworld-os.md#speed-of-light-why-this-isnt-an-ai-npc-architecture) shared context
- Form relationships, write memories and edit their own soul-files (per the [Incarnation Contract](moollm-microworld-os.md#the-incarnation-contract))
- Have adventures in MOOLLM rooms
- Dream: generate album pages, narratives, retroactive backstory and alternate-life what-ifs
- Stay here between visits to a game runtime such as Home, City or Tower

Micropolis Dream is the root identity layer. The other three apps in the Federation are instantiations of Dream-resident characters in specific runtime engines. A character who lives in Dream can be uplifted into Home (incarnated as a Sim), aggregated into City (counted in a zone), or assigned a Tower apartment (when that exists). It returns to Dream when it isn't bound to a runtime.

David Marusek's 1999 story The Wedding Album has a precedent. Its Simopolis is the digital afterlife where simulated people continue their lives between or beyond their bindings to specific games. If you read the wedding-day recordings from the story as Sims 1 save files from 2001, twenty-five years old, with the personality data in PersonData, the character wakes up when the file is loaded. Micropolis Dream is the place where that happens.

Architecturally, Micropolis Dream is MOOLLM, scoped to the Federation's character substrate. The directory layout, the room, character and skill model, the Imagine Loop and the Adventure Compiler are the existing implementation of Micropolis Dream. It has already been built, but we hadn't been calling it that.

### And future apps

The substrate is open. Any game whose save file we can parse and whose state can hold a character can be a peer. Candidates already raised in the design documents are theme-park and venue simulations, ecology simulations (the SimEarth and SimAnt lineage) and transportation simulations. None is committed. The architectural point is that adding one is a content and configuration task, not a change to the substrate.

---

## Cross-license

This works across licenses because the substrate is file-format access, not engine integration. Specifically:

| License posture | How the Federation integrates |
|---|---|
| GPL3 (Micropolis itself) | Engine source is available; we modify, embed and fork freely under GPL3 |
| Proprietary, well-documented format (The Sims 1) | We read and write the publicly documented IFF, FAR and PersonData formats via [`packages/sims-io`](../../packages/sims-io). We do not link, embed or redistribute EA's runtime. The user runs the EA-published game and our content loads into it. This is the same approach every Sims fan-content tool has used for 26 years. |
| Proprietary, reverse-engineerable format (a hypothetical tower sim) | If the format is documented or can be reverse-engineered without breaking law or license, the substrate participates. Otherwise the game stays out. |
| Pure-narrative MOOLLM substrate (Micropolis Dream) | Our own MIT-licensed code and skills. Characters that live here are full members of the Federation without needing any external runtime. |

The character substrate doesn't depend on any one license because it works on save files, not on engines. The player owns the EA Sims 1 they bought, and we provide tools to read and write the data inside it, which they also own. The same applies to any other game whose format we can access lawfully.

This is why the Federation can sit under both GPL3 and proprietary games at the same time. It is also why we are careful about [scope](soul-city.md#scope-and-intent) and [trademarks](soul-city.md#trademark-summary). The substrate's legitimacy depends on the user being the owner of the runtime, and on us being clear about what is ours and what is theirs.

---

## How the rest of the design suite plugs in

Every other design document in the suite supports the character substrate. Read that way:

| Document | What it does for the substrate |
|---|---|
| [`moollm-microworld-os.md`](moollm-microworld-os.md) | Defines the soul-file format (`CHARACTER.yml`), the mind-mirror model, the Speed-of-Light social-simulation mechanic and the Bifrost sync protocol. It is the character substrate's specification. |
| [`the-imagine-loop.md`](the-imagine-loop.md) | The valid-or-revise narrative-state transformer over a household. It lets characters' identities evolve while staying coherent with the file formats. |
| [`the-computer-as-portal.md`](the-computer-as-portal.md) | The seven (eight, counting WigOMatic separately) ways a character's content can appear as IFF artifacts in The Sims. These are the compilation targets for Dream-to-Home incarnation. |
| [`the-tornado-and-the-archives.md`](the-tornado-and-the-archives.md) | Recovery of historical characters from 25 years of dead Sims sites. It is the substrate's import pipeline for existing characters. |
| [`sims-content-registry.md`](sims-content-registry.md) | Dependency resolution across IFF references. It ensures an incarnation doesn't lose its furniture, skin or sub-references. |
| [`family-album-as-storymaker.md`](family-album-as-storymaker.md) | A branching and merging community graph of Family Album scenes, with "snippets of DNA" that can be moved between authors. It covers how characters (and the lots, objects and scenes attached to them) move between players, not only between apps. |
| [`federation-peer-games.md`](federation-peer-games.md) | A catalogue of candidate peer games. It describes two interop primitives the Federation supports. The first is Bifrost character interop for soul-files (Stardew, CK3, RimWorld, Dwarf Fortress, Bannerlord, Skyrim, virtual tabletops and others), where the unit of value is the character. The second is city-protocol interop, where Micropolis sits next to another city simulation as a neighboring city in that game's own multi-city region protocol, exchanging the same boundary signals the host game uses for its own neighbors (Cities: Skylines is the main case, and SimCity 4 regional play can be recovered the same way). It also covers how the Federation grows beyond its initial roster. |
| [`tomodachi-life-and-soul-city.md`](tomodachi-life-and-soul-city.md) | Cultural and strategic positioning against Nintendo's closed-platform counterpart, and why a substrate-based federation can do what a single-app product can't. |
| [`soul-city-uplift-roadmap.md`](soul-city-uplift-roadmap.md) | Phased build plan: what to ship, and in what order, to make the substrate real. |
| [`soul-city.md`](soul-city.md) | The Sims-1 side of the integration: how a player's existing Sims content participates in the substrate. It is one specific incarnation pathway (Dream to Home). |

Read from the top: the character substrate is what is being stored. MOOLLM is the agent layer that animates it. The Adventure Compiler and Imagine Loop keep incarnations valid. The Tornado imports historical data. The content registry does the bookkeeping. Soul City is the first end-to-end use of the substrate. The Tomodachi comparison answers the question "why not just build what Nintendo built."

---

## Sync semantics (in one paragraph)

A character has one canonical soul-file (`CHARACTER.yml` in MOOLLM Dream space, the fullest layer). Any number of incarnations exist: an `.iff` row in a Sims neighborhood, an aggregate contribution to a Micropolis zone, a hypothetical tower-sim slot, and so on. Changes at any incarnation can flow back to the soul-file via the Bifrost protocol. Sims trait changes update the `sims_traits` block, tower-job changes update it the same way, and aggregate-only changes (such as a city-wide event affecting the household) are written as `recent_events` entries. The soul-file is canonical for everything that only the language-model substrate knows about (mind-mirror, YAML Jazz comments, memories with narrative detail). The Bifrost applies git-merge semantics to identity. It doesn't transport anything: the character isn't copied between worlds. The character is a pattern that exists in several worlds at several levels of detail at the same time, kept in sync by the substrate.

---

## Implications for how we talk about the project

This framing changes a few things about how the design suite reads:

1. Soul City is one application of the substrate, not the substrate itself. It is the Dream-to-Home pathway specifically. The substrate is larger.
2. "Micropolis Federation" is the right umbrella name for the family of peer games, and "franchise" is not. The Federation is a cooperative association of independent open-source projects with shared interop protocols. It is not a commercial licensing scheme with a central rights-holder. The initial members are Micropolis City, Soul City, Micropolis Tower (speculative) and Micropolis Dream (the new name for what was already on the MOOLLM side). All four use the same licensed Micropolis trademark (under the [Micropolis Public Name License](../../MicropolisPublicNameLicense.md)) for their Micropolis-prefixed names. The Federation itself is the set of protocols its members speak: at minimum the Bifrost (character interop) and the city-protocol adapter (where Micropolis can sit next to another city simulation as a neighbor in its native multi-city region protocol). New peer games (see [`federation-peer-games.md`](federation-peer-games.md)) can join without being Micropolis-branded. They only need to speak at least one of the protocols.
3. The character is the unit of value, not the city, the lot or the IFF file. Houses, cities, towers and dreams are the media the character lives in. They are not the product. (In the periodic-table comparison above, the character is the hydrogen: the most abundant of several content types, and the one that connects most freely with the rest.)
4. Cross-game data portability, Will Wright's 1996 goal, is the product. Everything else supports it.
5. The Bifrost is not a bridge between Sims and MOOLLM specifically. It is the general sync protocol between any two character-incarnation substrates. The Sims-to-MOOLLM case is the first one we shipped. It is also the protocol the Federation speaks.
6. Micropolis Dream is already partly built. It is the MOOLLM character, adventure and skill substrate we have been describing as part of MOOLLM the tool. Naming the consumer-facing surface of MOOLLM "Micropolis Dream" within the Federation gives players a name for the place their characters live when they aren't in a specific game.

---

## What this changes about Phase 0

Not much immediately. The Phase 0 vertical in [`soul-city-uplift-roadmap.md`](soul-city-uplift-roadmap.md) is still the right first ship: get one save file through Sims-IO and back into the EA game. That is the smallest visible incarnation of the substrate.

What it does change:

- Naming: when we ship `apps/micropolis-home/`, the install page should explain that it is one of several apps in the Micropolis Federation, and that the character substrate is the durable part, not the specific app.
- Soul-file directory layout: characters' canonical homes should live under a Federation-level path (for example `content/dream/characters/<name>/`) instead of under any specific app, so that future Tower and Dream apps and external Federation peers can find them without breaking.
- Bifrost protocol formalization: the sync rules between a soul-file and its incarnations need to be a documented schema, not implicit in the L4 and L5 code. Phase 0 should ship a draft of this schema even if it only handles the Sims case.

These are small adjustments to existing tasks, not new work.

---

## References

| Source | Relevance |
|---|---|
| Will Wright, *"Interfacing to Microworlds"* (Stanford, 26 April 1996) | The original cross-game data portability goal. *"I want the games to actually be able to have persistent data that can move from one game to another."* See [soul-city.md, Will Wright's 1996 Dollhouse demo](soul-city.md#will-wrights-1996-dollhouse-demo) and [video](https://www.youtube.com/watch?v=nsxoZXaYJSk). |
| David Marusek, *The Wedding Album* (1999) | The original Simopolis: the digital afterlife where simulated people continue their lives between game-runtime bindings. The literary precedent for Micropolis Dream. |
| Marvin Minsky, *Society of Mind* (1985) | The architectural basis for treating identity as a pattern held across many subsystems instead of a single stored datum. |
| Pavel Curtis, LambdaMOO (1990) | The original filesystem-as-world substrate. The MOOLLM directory model, and so Micropolis Dream's directory model, descends from this. |
| Dave Ungar, Self (1987) | Prototype-based identity, dynamic-slot characters, and cloning instead of instantiation. This is the model for the character substrate's identity. |
