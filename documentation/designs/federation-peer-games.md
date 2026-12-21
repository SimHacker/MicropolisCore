# Federation peer games: bridge candidates for character import/export

## Which games are good fits for the Bifrost, and which we should propose bridges to

Status: Active design (forward-looking catalogue; nothing committed)  
Monorepo: MicropolisCore  
Read first: [characters-as-hydrogen.md](characters-as-hydrogen.md), the character substrate and the Federation framing  
Companion documents: [moollm-microworld-os.md](moollm-microworld-os.md) (Bifrost protocol) · [soul-city.md](soul-city.md) · [family-album-as-storymaker.md](family-album-as-storymaker.md) · [the-imagine-loop.md](the-imagine-loop.md) · [sims-content-registry.md](sims-content-registry.md) · [tomodachi-life-and-soul-city.md](tomodachi-life-and-soul-city.md) · [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md) · [GONZO-UI-MANIFEST.md](GONZO-UI-MANIFEST.md) (skinnable bridge chrome, one skin pack per game) · [Sunny Street outreach (moollm)](https://github.com/SimHacker/moollm/blob/main/designs/email/sunny-street-outreach.md)

The Bifrost is the protocol MOOLLM uses to move a character between two games or worlds. The Federation is the set of games whose characters can be moved this way. A soul-file is a character's portable record, a `CHARACTER.yml` plus the files beside it. A peer game is one that belongs to it, or could. This page lists candidate peers and says how well each one fits and how hard the technical work would be.

> Trademark notice. All game titles below are trademarks of their respective owners. They are used here only to describe technical interoperability through documented save-file formats and community modding ecosystems. No affiliation with or endorsement by any listed studio is implied. The Federation is an open-source interoperability proposal, not a partnership or license arrangement.

> Scope. This page lists candidate peer games and grades their fit for bridging characters with the Bifrost protocol. Bridges are user-side companion tools that operate on documented file formats, the same approach the Sims modding community has used for 25 years. We never link to, embed, or redistribute proprietary engine code or assets. See [soul-city.md → Scope and intent](soul-city.md#scope-and-intent) for the canonical statement.

---

## What we mean by "federation peer game"

A federation peer game is any game where:

1. Characters are first-class. The game has named, persistent characters with traits, relationships, skills or backstories, and players think of them as individuals, not as anonymous units.
2. Save files are accessible. Either the format is documented, or an established community tool reads and writes it (SMAPI for Stardew, ck3-tiger for Crusader Kings, PKHeX for Pokémon, SimPE and Transmogrifier descendants for the Sims, and so on).
3. Modding is welcomed or at least tolerated. The studio doesn't litigate against save-file tools and doesn't break tooling with each patch.
4. Players want their characters elsewhere. The player community already asks for backups, transfers, cross-playthrough imports, and "what if my character moved to..." stories.

When all four hold, a character bridge is technically possible and the community is likely to welcome it. The Bifrost protocol ([moollm-microworld-os.md → The Bifrost](moollm-microworld-os.md#the-bifrost-the-bridge-as-a-structured-ontological-transition)) is designed for this case: a structured transition between two substrates that each hold an independent incarnation of the same identity.

Bridge UI skins. Each game's operator UI uses a Gonzo skin pack that matches that game: a Sims-style one first for the Sims bridge, then Micropolis, Tiny Life, Stardew and others, each with its own pack. The interaction kernel is the same; the look differs, so it stays obvious which game a character is in during a session that moves souls between the hub and several games. See [GONZO-UI-MANIFEST.md → Bridge skins](GONZO-UI-MANIFEST.md#bridge-skins-soul-city-hub-and-spoke).

Below, each game is graded on design fit, technical fit and combined priority. Nothing is committed; this is a strategic catalogue.

---

## Grading

| Symbol | Meaning |
|---|---|
| 🟢🟢🟢 | Top priority: close design fit, mature community tooling, large player base, and the game's own culture would welcome this bridge |
| 🟢🟢 | Strong fit: an excellent addition, but needing more engineering or with one significant caveat |
| 🟢 | Real fit: niche or with a meaningful caveat, but worth proposing once Phase 1 ships |
| 🟡 | Interesting but complicated: a good match in spirit, harder technically |
| 🔴 | Anti-target: looks like a fit but is not; listed so we don't spend effort on it |

---

## Featured peer: Sunny Street (in development) {#sunny-street}

Sunny Street is in active development by Sungman Cho. Public description (LinkedIn, May 2026): a living town game for kids with AI characters, unexpected problems (wildfire recovery, crops failing, coordinating villagers), and a goal to build “thinking muscles” by learning to think, create, and solve with AI, not receive instant answers. First closed beta (50 families). We have not played the build; this entry is a conditional peer slot, not a spec of their product.

It is listed here because its teaching approach is close to the problems that [Soul City](soul-city.md), [MOOLLM](moollm-microworld-os.md) and the [Imagine Loop](the-imagine-loop.md) explore on the open-source side. That matters if Sunny Street later wants documented, player-owned character data. Outreach letter (grounded in the public post, not private assumptions): [sunny-street-outreach.md (moollm)](https://github.com/SimHacker/moollm/blob/main/designs/email/sunny-street-outreach.md).

| Aspect | Notes |
|---|---|
| Grade | 🟢🟢. Design fit (teaching approach, town, coordination) looks strong from public materials. Technical fit is pending: there is no save-format bridge until the format is documented and round-trip tested |
| Design fit | AI that doesn't give instant answers; problem-solving through curiosity, planning, creativity, collaboration; a town with AI villagers. It may match the social detail of the Sims lineage and [legible social dynamics](https://github.com/SimHacker/moollm/blob/main/designs/legible-social-dynamics.md) if causes in the game are systemic and not only chat |
| Technical fit | TBD on save format. Our usual approach applies: user-side companion tools working on save files the player owns, as with Sims `.iff`, Stardew XML, CK3 script. When Sunny Street publishes or documents its town/character save shape, we follow the [onboarding playbook](#how-the-bifrost-handles-a-new-peer-game-onboarding-playbook): map → adapter → `extensions.sunny_street:` → round-trip |
| What the bridge ships | Bidirectional character interop through the canonical soul-file (`CHARACTER.yml`), not by embedding either engine inside the other |

### Why a bridge might matter someday (speculative, not beta scope)

This applies only if Sungman Cho wants character portability and publishes a lawful save format. What the Federation moves is identity, not a screenshot: one soul-file with many incarnations ([characters-as-hydrogen.md](characters-as-hydrogen.md)), e.g. a Sims `.iff` row, a MOOLLM citizen directory, and possibly a Sunny Street townsfolk slot.

Hypothetical Sims → Sunny Street: Bifrost read → soul-file → write into a Sunny Street save the player owns; Sunny Street's engine still runs Sunny Street's rules. Nothing from the Sims is embedded and no EA assets are redistributed.

Hypothetical Sunny Street → Sims / Dream: a villager a child invested in during play → soul-file → Pleasantview or Dream, if structured export exists.

Hypothetical hub: Sunny Street ↔ soul-file ↔ Stardew / RimWorld / …, same pattern as other peers; [Family Album](family-album-as-storymaker.md) for player-to-player story merges.

City scale (an optional second primitive). If Sunny Street later exposes a region or map boundary compatible with neighboring-town protocols, the same [city-protocol interop](federation-peer-games.md#cities-skylines--cities-skylines-ii-colossal-order--paradox-2015--2023) used for Cities: Skylines can sit a Micropolis city next to a Sunny Street district, commuters and stats across the edge, characters still bound to lots via [zone-binding](soul-city.md#how-sims-save-files-actually-bind-to-micropolis-tiles). Character bridges and city bridges stay separate primitives; both can be true.

### Bifrost mapping highlights (draft)

| Sunny Street (conceptual) | Soul-file / MOOLLM |
|---|---|
| Townsfolk identity, display name | `CHARACTER.yml` `name:` · `display_name:` |
| Kid-visible traits / temperament | `mind_mirror.character_traits` |
| Friendship / rivalry / family ties | `relationships/<name>.yml` |
| Events the town showed vs implied | `memories/events/` · `recent_events:` |
| Narrow-AI recognition notes (inspectable) | `memories/` · skills, not hidden prompt state |
| Engine-specific fields | `extensions.sunny_street:` preserved on round-trip |

### Collaboration posture

Near term: compare notes on pedagogy and architecture (thinking with AI versus being handed answers), see outreach letter. No ask for the May 2026 closed beta.

Long term (optional): if Sunny Street wants interoperability, we offer an open Bifrost target: document the save shape, we ship a companion adapter in `packages/bifrost/adapters/`, the player owns both saves, both projects stay independent. This is not a Micropolis mod and not a partnership claim.

Trademark: *Sunny Street* is used nominatively to describe interoperability with a named in-development project; no affiliation or endorsement is implied.

---

## Tier 1: top-priority bridges (🟢🟢🟢)

These games have both a close design fit and wide-open technical access. If we ship five external bridges in the Federation's first year, they should probably be these.

### Crusader Kings III (Paradox, 2020)

| Aspect | Notes |
|---|---|
| Design fit | 10/10. CK3 is a multi-generational dynastic narrative engine. Characters carry dozens of traits, hundreds of relationships, ambitions and decade-long rivalries. A CK3 player does what the [Imagine Loop](the-imagine-loop.md) does between sessions: "what if my heir married into the Byzantine succession?" |
| Technical fit | 10/10. CK3 saves are plain-text Paradox script: declarative, parseable with off-the-shelf tooling, and structurally similar to YAML. Hundreds of mods extend traits and dynasties through the same script. The community has [ck3-tiger](https://github.com/amtep/tiger) (the mod-file validator, now part of the multi-game `amtep/tiger` project covering CK3, Vic3 and Imperator) and [PDX Tools](https://pdx.tools/) for save-file upload and analysis. |
| What the bridge ships | A CK3 → MOOLLM soul-file importer: each CK3 character becomes a `CHARACTER.yml`, traits map to `mind_mirror` blocks, lineage to the family graph, and courts to relationship clusters. A MOOLLM → CK3 exporter: define a custom character as a soul-file and add it to a CK3 chronicle as a courtier, sister or claimant. |
| Bifrost mapping highlights | CK3 traits (`brave`, `craven`, `genius`, `imbecile`, `ambitious`, `content`, …) → `mind_mirror.character_traits.*` block; CK3 lifestyles → MOOLLM skills; CK3 cultures and faiths → an ambient `cultural_context` skill; CK3 schemes → MOOLLM `intentions:` |
| Caveats | Paradox is a commercial publisher. The bridge operates only on the user's own save files, as with the Sims. Trademark: nominative use only. |
| Why this first | CK3's player base is much larger than the Sims-modding-tools player base, and these players already think in dynasties. A Cassandra Goth who becomes a courtier in 13th-century Constantinople is the best demo for the Federation, and neither game needs to know anything about the other. |

### RimWorld (Ludeon Studios, 2018)

| Aspect | Notes |
|---|---|
| Design fit | 10/10. RimWorld's "Storyteller" mechanic (Cassandra Classic, Phoebe Chillax, Randy Random) is the LLM-as-narrator pattern Will Wright was reaching for in 1996, built inside a tightly bounded rules system. Colonists have personalities, backstories (one per pawn, with childhood and adulthood chapters), traits, skills, relationships and mental breakdowns. Every colony is a Family Album in progress. |
| Technical fit | 10/10. Save files are XML and fully accessible, and the modding community is large and well organized (Harmony, HugsLib; mod managers are [RimPy](https://github.com/rimpy-custom/RimPy), the longstanding tool, no longer actively maintained, and [RimSort](https://github.com/RimSort/RimSort), the actively maintained community successor). Pawn data structures stay stable across versions in ways the modders document. |
| What the bridge ships | A RimWorld → MOOLLM pawn-to-soul-file importer (one pawn is one character; backstory chapters → MOOLLM `memories/childhood/` and `memories/adulthood/`, traits → `mind_mirror`, relationships → `relationships/`), and a MOOLLM → RimWorld exporter (add a soul-file to a colony as a new colonist, with a backstory generated from the soul-file's mind-mirror and YAML Jazz). |
| Bifrost mapping highlights | RimWorld backstory chapters → MOOLLM `memories/childhood-<name>.yml` and `memories/adulthood-<name>.yml`; RimWorld traits → `mind_mirror.character_traits`; skill passions → `interests:`; mood breakdowns → `recent_events:` with `emotional_intensity:` |
| Caveats | RimWorld is made by a single developer who has guarded game balance against mod content, so bridges should avoid creating overpowered pawns. Stay file-format-only; do not patch the engine. |
| Why this first | The Storyteller design means the Bifrost arrives at a game that already works the way our substrate does. A colonist who survives a raid, shelters at the Goth household for six in-game weeks, and returns home with the kitchen-fire memory in her backstory is the Federation's value in one example. |

### Stardew Valley (ConcernedApe, 2016)

| Aspect | Notes |
|---|---|
| Design fit | 10/10. Stardew Valley is the indie-era successor to Maxis-style "nurturing environment" design. Your farmer, your spouse, your kids, the named villagers, relationships measured in heart points, and the seasonal events all map onto the Federation's character substrate. The cozy life-sim audience overlaps heavily with the Sims-Exchange-era story-album culture. |
| Technical fit | 10/10. Save files are XML and have been documented by community tools for years. [SMAPI](https://smapi.io/) provides a mature plug-in ecosystem, thousands of mods exist, and ConcernedApe is known for supporting modders. |
| What the bridge ships | A Stardew → MOOLLM importer: your farmer, spouse and children become canonical soul-files in your Dream space; relationships with the 30+ villagers become entries in `relationships/`; recipes, skills and achievements become traits and memories. A Stardew exporter: a soul-file becomes a custom farmer template with name, appearance descriptors and starting relationships. |
| Bifrost mapping highlights | Stardew friendship points → `relationships/<name>.yml` with a numeric `friendship:`; bachelor and bachelorette relationships → a `romantic:` flag plus heart count; farm layout → MOOLLM `lots/farm-<name>.yml`; seasonal events attended → `memories/events/` |
| Caveats | Stardew's NPCs are pre-defined characters with backstories ConcernedApe wrote; we do not redistribute their backstories or assets. The bridge operates only on the player's farmer, family and relationship-state data. |
| Why this first | Reach. Stardew Valley is one of the most-played and most-streamed indie games of the decade, with millions of saves, and its audience overlaps a great deal with Sims storytelling. A Stardew → Sims bridge (your farmer retires to Pleasantview after the kids grow up) makes an easy demo. |

### Dwarf Fortress (Bay 12 Games, 2006 / Steam 2022)

| Aspect | Notes |
|---|---|
| Design fit | 10/10. Dwarf Fortress's [Legends mode](https://dwarffortresswiki.org/index.php/Legends_mode) is a procedurally generated multi-millennium Family Album. Every dwarf, every elf and every notable kobold has a documented life with personality traits (hundreds of facets), preferences, fears, dreams, loves, betrayals, murders and masterworks. Tarn Adams has been building the most ambitious character system of any game, alone, since 2002. |
| Technical fit | 7/10. Save files are a complex custom binary, but the [DFHack](https://github.com/DFHack/dfhack) project is a mature, well-maintained reverse-engineered API layer; [Legends Browser 2](https://github.com/robertjanetzko/LegendsBrowser2) and [LegendsViewer-Next](https://github.com/Kromtec/LegendsViewer-Next) parse the exported XML world history; and the [Steam release](https://store.steampowered.com/app/975370/Dwarf_Fortress/) added a sanctioned graphics API. The barrier is moderate, and the existing community tooling is excellent. |
| What the bridge ships | A DF Legends-mode → MOOLLM importer: pick a historical figure from a generated world and get a soul-file with the full personality facets, life events, kill list, masterwork list and preferences mapped to mind-mirror. MOOLLM → DF is harder, since DF doesn't easily accept characters as drop-ins, and the import direction is much more valuable. |
| Bifrost mapping highlights | DF personality facets (about 50, each on a numeric scale: `friendliness`, `lust_for_glory`, `disdain_for_law`, …) → `mind_mirror.facets.*`; DF preferences (favorite color, gem, food, animal, etc.) → `preferences/`; DF historical events → `memories/historical/` with event-type tags. |
| Caveats | DF's character model is intricate. We map what we can and store the rest as an opaque `dfhack_extension:` block. Tarn Adams has supported community efforts, and the bridge stays in user-companion-tool territory. |
| Why this first | DF is the strongest example of procedurally narrated lives. A bridge that brings a 9000-year-old DF historical figure into the Goth household as a long-lost ancestor, with the kill list intact, would be a striking feature, and it is within reach because DFHack already does most of the reading. |

### Shattered Pixel Dungeon (Evan Debenham / "00-Evan", 2014, fork of Watabou's Pixel Dungeon)

Full design: [shattered-pixel-dungeon-bridge.md](shattered-pixel-dungeon-bridge.md). This is the contrast peer: a brutal roguelike beside the cozy games, and the best technical fit on the board because it is open source (GPLv3).

| Aspect | Notes |
|---|---|
| Design fit | 8/10. It is a run-based roguelike, but the Hero (class, subclass, endgame ability, talents, inventory, level) is a personal character the player invests in, and permadeath makes every run a story. It is the opposite of cozy: send a Sim down to die in the dungeon, and bring a scarred survivor up into a Sims house. It credits its own upstream (Watabou's Pixel Dungeon; Evan shares 30% of revenue upstream), which matches our seed-sharing ethic. |
| Technical fit | 10/10, the highest possible. We don't reverse-engineer a binary or rely on a third-party tool; the data model is the public source (GPLv3). Saves are gzipped JSON (`game.dat`, `depth%d.dat`) written through the `Bundle`/`Bundlable` system, with a `__className` polymorphism key and a built-in `aliases` migration table. `gunzip` gives JSON. |
| What the bridge ships | SPD Hero → soul-file (the 6 classes, Warrior, Mage, Rogue, Huntress, Duelist and Cleric, plus subclass, ability, stats and belongings); Sim → Hero export (descend the dungeon). The bridge is non-destructive and regenerable: permadeath applies in the game, and the canonical soul-file loses nothing. |
| Bifrost mapping highlights | `heroClass`/`subClass` → archetype + `mind_mirror`; `belongings` (weapons, armor, artifacts, wands) → objects; talents and armor abilities → skills and behaviors; badges and journal/catalog → `memories/`; dungeon depth and branch → `lots/`. Unknown fields (and `__className`) are passed through verbatim, following SPD's own `aliases` discipline. |
| Caveats | GPLv3: our derived tooling is licensed accordingly, and we interoperate with the public source without vendoring it. The repo does not accept PRs (it is published to learn from, not to take contributions), which suits the fork model. Permadeath is handled by non-destructive bridging. |
| Why interesting | Open source gives high fidelity, low cost and clean legality. The author, Evan Debenham, would be a good Repo Show guest and is a verified example of solo-developer funding (a free GPL game, cosmetic-only donations, 30% to Watabou). |

### Little Computer People (Activision, 1985)

David Crane (Pitfall!) and Rich Gold's "House-on-a-Disk": a little person and his dog live in a house on your screen. He is named and persistent, has a personality, and responds to you over time. It is the direct ancestor of The Sims, and Will Wright cited it directly. Bridging its persistent character data connects the lineage back to its source.

> In the characters-as-hydrogen model, LCP is the quark era: the [primordial constituents that later condense into the first hydrogen atom](characters-as-hydrogen.md#before-hydrogen-the-primordial-quarks-little-computer-people-1985), the Sims-style character. The raw parts of a character are all present (persistence, individuality, a responsive personality), but it is not yet the fully formed atom it would become. Bringing the proto-person forward means watching the first hydrogen form from the quarks, on a 1985 disk image, live.

The house has room for exactly one. There is one three-story house in cutaway, one man, one dog, one player, and no visitors. Every disk held a different man: Activision duplicated LCP in-house, and the duplicator stamped an incrementing serial number on each disk. The serial number seeded the name, shirt colour, personality and preferences, so the character belonged to the physical floppy and not to the program. David Crane: *"Each disk was effectively unique."*

A further dimension was designed and then dropped. Producer Sam Nelson on the sequel: *"a Little Computer People apartment complex. In that kind of a scenario, it would be more interesting to watch the interaction between the people, study the relationships that form, and so on. And you would be able to do things in several houses at once."* It was never released because *"Activision wasn't in the practice of sequelling what we had done already. So we just played around with it in the office for a little while and then dropped it on the floor"* ([Lemon64 interview archive](https://www.lemon64.com/doc/little-computer-people/353)). A bridge delivers that sequel: people who each live on their own disk, with their interactions arranged from outside the game, forty years later.

| Aspect | Notes |
|---|---|
| Design fit | 10/10. This is the first character of this kind: a virtual person living in a dollhouse with persistent state, 15 years before The Sims and 4 before SimCity. Importing the first computer person into the modern characters-as-hydrogen substrate is the most meaningful bridge in the Federation, and it is the origin of the whole lineage ([platform-lineage-index.md](platform-lineage-index.md), [collaborative-microworld-lineage.md](collaborative-microworld-lineage.md)). |
| Where the state lives | 256 bytes at a known place on the disk, on the C64 version, which is the one Crane programmed himself and the only one he documented. From his email to the Software Preservation Society: *"A 256 byte block of data on the disk held the LCPs 'brain' to keep personality status as the LCP aged and developed. If you have a disk that has been executed you will see that that block has been rewritten by the user's disk drive. If it is a virgin diskette that block will be in its initial state (probably all zeros)"* ([archived](https://web.archive.org/web/20250103095311/http://www.softpres.org/article:game:little_computer_people)). It is the smallest save file in the Federation, the serial number is its seed, and a played disk can be told from a shrink-wrapped one by inspection. The Apple ][ layout is unconfirmed and needs its own investigation. It is probably the same design, but not necessarily at the same offset. |
| Technical fit | 5/10. The game is old, but the task is tractable. The original platforms were C64, Apple II, Amiga, Atari ST, Amstrad and Spectrum (1985). The person's state persists to the disk, so the bridge reads and writes the on-disk character data from a disk image while the title runs in a web emulator. House preference: target the Apple ][ version (`apple2js` or AppleWin, compiled to wasm). It uses the same reusable retro stack as the Apple ][ Wizardry target: TypeScript disk-image and filesystem libraries parse and edit the save, and an emulator runs in the browser. The C64 path (VICE/x64 compiled to wasm) stays available as a fallback. The format has to be reverse-engineered from community knowledge and the disk dump. |
| What the bridge ships | An LCP person → characters-as-hydrogen soul-file (name, personality, needs, the dog), so the first computer person can visit a Sims house or Soul City. Import direction first, most likely. |
| Caveats | Activision-era IP (nominative use; operate on disk images the user owns, as with all retro targets). The character model has lower fidelity than later games, but it is the seed the later ones grew from. |
| Why it matters | It is the origin of the lineage, and it can be demonstrated: on a Repo Show, boot the 1985 disk in an emulator, read the little person's data live, and bring him forward into the substrate that descends from him. |

---

### Creatures (CyberLife / Mindscape, 1996) {#creatures}

Steve Grand's norns have genomes, neural-net brains and biochemistry, and the game has an export file. Creatures shipped character transmigration in 1996, and its players built a marketplace around it, which makes it the closest prior art the Bifrost has. Everything in [SOUL-BRIDGES.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md) has a 1996 counterpart here, including the failure modes.

> What it did before us, and what it lacked. `File > Export` writes a creature to a `.exp` file and removes it from your world. Import restores it identically, and *"usually the game then tries to delete the file, simulating a move rather than copy"*. That corresponds to `drain` and `squirt` with conservation enforced by the game, and players found the hole within a year (make the file read-only and a move becomes a copy). Import is blocked when the population is over eight, greyed out in the menu, and recently deceased creatures still count against the cap. That is a capacity limit on the destination side, which is why a bridge asks "can you take her?" before "will you?". Breeders kept backups against import shock, so the named failure mode of transmigration has been in the wild for thirty years. Creatures 1 could not export a pregnant norn until the 1.0.2 patch, so dependent state at the border was settled by a patch. Sources: [Export](https://creatures.wiki/Export), [Import](https://www.creatures.wiki/Import), and CyberLife's own [adoption agency](http://www.creaturesvillage.com/creatures1/com_centre/cc_adoption.htm) (2000). It had no second game to send creatures to: every `.exp` file went from one copy of Creatures to another. The bridge existed, but the federation did not.

| Aspect | Notes |
|---|---|
| Design fit | 10/10. A creature has a genome, a brain, a life and a portable file, and the player culture of adoption, breeding and gene-pool trading ran for years. Jenn Frank wrote *Playing God: On Death, Motherhood and Creatures* after finding a childhood stash of exported norns on old floppies: souls kept on a shelf, which is this project's premise, reached by accident. |
| Where the state lives | A `.exp` file the player already owns and already knows how to trade. It holds the genome plus brain and body state, one creature per file, designed for exactly this. There is no monolithic neighbourhood save to reverse-engineer and no byte offset to hunt for: the game's authors made the unit of exchange a single creature. |
| Technical fit | 8/10. After LCP it is the best pre-2000 target, and it is easier. [openc2e](https://github.com/openc2e/openc2e) is an open-source reimplementation of the engine, the community documented the formats and the CAOS scripting language, and the titles are sold on GOG. The bridge reads `.exp`, maps genome and drives onto the soul shape, and writes back. |
| What the bridge ships | Norn → soul, and soul → norn. The drives and the biochemistry map onto motives more directly than in most modern games, and the genome is a personality substrate with no equivalent elsewhere in the Federation. The export direction is useful: a Sim who visits as a norn comes back with a genome she did not have. |
| Caveats | Nominative use, operate on files the user owns, no game data vendored. Honour the destination cap rather than routing around it. The eight-creature ceiling is a design decision of the game, not a bug to defeat. |
| Why it matters | It disproves the claim that cross-game character portability is unproven. Players did it in 1996 with floppies and web forms. What it lacked was somewhere else to send the creatures, and that is the one thing this project adds. See [The Sims 0](https://github.com/SimHacker/moollm/blob/main/designs/sims/sims-0-the-missing-game.md#creatures-shipped-the-soul-bridge-in-1996). |

---

## Tier 2: strong fits (🟢🟢)

These are strong additions to the Federation. Ship them after Tier 1 is mature, or in parallel if engineering time allows.

### Mount & Blade II: Bannerlord (TaleWorlds, 2022)

| Aspect | Notes |
|---|---|
| Design fit | 8/10. It is a dynastic medieval sandbox where the player builds a clan over generations. Lords have relationships and ambitions, and companions are detailed individuals. Branching what-ifs such as "what if my third son had stayed with the Khuzaits" fit it well. |
| Technical fit | 8/10. Saves are accessible (binary, with community tooling), and the [ButterLib](https://github.com/BUTR/Bannerlord.ButterLib) and [Harmony](https://github.com/BUTR/Bannerlord.Harmony) mod ecosystems are mature. |
| Bridge highlights | Companion characters → soul-files; clan lineage → MOOLLM family graph; kingdom relations → relationship clusters |
| Caveats | TaleWorlds patches frequently, and the mod ecosystem has to keep up with each update. Stay on the save-file side and don't depend on injected code. |

### Bethesda games: Skyrim (2011), Fallout 4 (2015) and Starfield (2023)

| Aspect | Notes |
|---|---|
| Design fit | 7/10. These are less a household sim than a player character with NPC followers and settlement-mates. But Lydia, Serana, Cait, Curie and Sarah Morgan are characters with serious player attachment, and Bethesda's settlement and homestead mechanics resemble a dollhouse. |
| Technical fit | 9/10. It has the most mature modding community in mainstream gaming. [Nexus Mods](https://www.nexusmods.com/) hosts hundreds of thousands of mods, and Creation Kit, xEdit, SSEEdit and FO4Edit are documented and stable. |
| Bridge highlights | Follower and companion characters → soul-files (Serana with her dialogue history becomes a MOOLLM citizen the LLM can talk to about the Dawnguard arc); player character → soul-file with build, level and faction memberships → mind-mirror; settlement layouts → MOOLLM lots |
| Caveats | Bethesda games are huge. We don't try to capture the whole world, only named characters and the player's domestic spaces. The Twitch streaming culture around Bethesda playthroughs is large and would benefit from the [streamer-friendly features](designing-inward-miyamoto-principles.md#8a-the-twitch-corollary-make-streamers-radically-powerful). |
| Why interesting | A vast player base: Skyrim is still played daily after 15 years, and Twitch streaming culture is built around it. Bridges would let characters travel between games. |

### Two Point Hospital / Two Point Campus / Two Point Museum (Two Point Studios, 2018–)

| Aspect | Notes |
|---|---|
| Design fit | 7/10. These descend from Theme Hospital and Bullfrog, and they are character-rich management sims with named patients, students and staff. Two Point Studios was founded by Bullfrog veterans (Mark Webley and Gary Carr, formerly of Lionhead and Bullfrog), who worked on one of the games this design lineage descends from. |
| Technical fit | 7/10. SEGA publishes them, saves are accessible, and modding is welcomed but not as mature as for Stardew or CK3. |
| Bridge highlights | Hospital staff and students → soul-files; patient narratives → albums; building layouts → lots |
| Why interesting | A Goth Sim who falls ill and recovers at Two Point Hospital, with the doctor's perspective written into the album, is the kind of odd and enjoyable moment that makes a Federation useful to players. |

### Pets and animal companions: dog and cat bridges (including Sims pets)

Pets are first-class characters in [characters-as-hydrogen](characters-as-hydrogen.md) (H). Sims dogs and cats (The Sims: Unleashed, 2002; the Sims 2, 3 and 4 pet packs) can bridge out, and animals can bridge in.

| Target | Notes |
|---|---|
| Petz: Dogz and Catz (PF Magic 1995→; later Mindscape / Ubisoft) | The closest match in lineage: early Sims-like virtual creatures with real behavior. Petz designer Andrew Stern later made *Façade*. The community has active tooling for `.pet` files (PetzA, the "hexing" scene). It is a close relative of the Sims and the top pet-bridge candidate. |
| Stardew Valley / RimWorld | Already Tier 1 peers, and both carry animals (Stardew dog, cat, horse and farm animals; RimWorld tameable animals bonded to colonists). A Sims cat retiring to a Stardew farm uses the existing bridge. |
| Nintendogs (+ Cats) (Nintendo DS/3DS) | The best-known dog and cat game, but its saves are Nintendo-locked and proprietary (the same caveat as Animal Crossing and Pokémon: user-exported only, with a high barrier). A long-term hope, not a near-term target. |
| Creatures (Norns; Cyberlife/Steve Grand 1996) | Moved out of this table: see [Tier 1: Creatures](#creatures). It shipped creature export and import between players in 1996, which makes it prior art for the whole Bifrost and not a pet bridge. |
| The Sims' own pet packs | The native home for Sims dogs and cats. The bridge's job is to move them out (to Petz or Stardew) and to bring other animals in. |

### Cities: Skylines / Cities: Skylines II (Colossal Order / Paradox, 2015 / 2023)

| Aspect | Notes |
|---|---|
| Design fit | 6/10 alone, and 9/10 as a Micropolis City peer. It is not character-driven, but its cims are aggregated population units, like our Micropolis zone aggregates. The natural pairing is city to city, not city to characters. |
| Technical fit | 8/10. The Steam Workshop is mature and saves are accessible. More importantly, Skylines already has a multi-city region model in which neighboring cities exchange commuters, freight, electricity, water and sewage, and outside-connection traffic. Micropolis source is available under GPL3, so we can implement that protocol on our side. |
| Bridge highlights: the right primitive is neighboring-city interop, not file conversion | Don't translate Skylines saves to Micropolis `.cty` files: the scales and eras differ and the rendered streets don't map. Instead, let a Micropolis city sit next to a Skylines city in the same region, exchanging the same boundary signals Skylines uses between its own neighbors: commuters across each outside connection, freight, electricity import and export, water and sewage flow, and transit lines crossing the edge. Since the Micropolis engine source is ours, we add an outside-connection adapter that translates Micropolis internal state (zone densities, traffic, power surplus, residential demand) into Skylines's region-neighbor message shape, plus the inverse for inbound signals. Each game keeps rendering its own streets, and only the boundary is bridged. Households whose Sims are bound to specific blocks on either side still get the [Family Album graph](family-album-as-storymaker.md) treatment through the [zone-binding scanner](soul-city.md#how-sims-save-files-actually-bind-to-micropolis-tiles). |
| Generalizes to | SimCity 4 had regions with neighboring cities, with the same protocol shape, so it is recoverable. Any future city sim that supports neighboring-city interop can use Micropolis as a neighbor through the same adapter pattern. Micropolis becomes a protocol-bridging hub: it talks to The Sims through documented IFF formats and to Skylines through the region-neighbor protocol, and it can talk to more city sims by adding adapters without changing the core engine. |
| Why interesting | Skylines is the dominant city sim. A Micropolis city beside a Skylines metro on the same region map, with cims commuting across the boundary in both directions, makes a stronger demo than format conversion would. |

---

## Tier 3: massive popular reach, harder fits (🟢)

These games are very popular, so bridges would reach large audiences, but the technical fit is harder: platform restrictions, less focus on characters, and less established modding tooling.

### Animal Crossing: New Horizons (Nintendo, 2020)

See also [tomodachi-life-and-soul-city.md](tomodachi-life-and-soul-city.md).

| Aspect | Notes |
|---|---|
| Design fit | 9/10. It is a direct cousin of *Tomodachi Life*: the player and villagers are named characters and the island is a dollhouse. It was the Switch's main life-sim hit of 2020–22, and millions still play. |
| Technical fit | 5/10. Nintendo Switch saves are encrypted. The community has [NHSE](https://github.com/kwsch/NHSE) for unlocked (Atmosphere-modified) consoles, which is a substantial barrier for most players. |
| Bridge highlights | Where feasible, an NHSE → MOOLLM importer for player and villager data. The bridge would operate on the user's exported save with the user's chosen on-Switch tooling. |
| Caveats | Nintendo's stance on modding is much more restrictive than that of Paradox, Ludeon, ConcernedApe or Bethesda. We propose this bridge only as user-side companion tooling on user-exported saves, never as anything that requires interfering with the Switch. See the [tomodachi-life-and-soul-city.md](tomodachi-life-and-soul-city.md) discussion of the same approach. |
| Why interesting (with care) | Even a one-way export from ACNH to MOOLLM (your villagers become Dream-space citizens with their personalities preserved) would reach a very large audience. |

### Minecraft (Mojang / Microsoft, 2011)

| Aspect | Notes |
|---|---|
| Design fit | 6/10. Minecraft is world-first, not character-first, but skins are a deep part of players' identity, and Mojang has cultivated that (cape rewards, Mob Vote winners, and so on). |
| Technical fit | 9/10. The NBT format is fully documented, and there are thousands of mods and the Minecraft Forge and Fabric ecosystems. |
| Bridge highlights | Skin → appearance-atom; player profile → soul-file shell (sparse compared with other games); custom NPC mods (such as [Custom NPCs](https://www.minecraftnpcs.com/)) → MOOLLM citizens |
| Why interesting | The audience is enormous, and even a "your Minecraft skin becomes a Sim appearance" feature would draw interest for little engineering. |

### Pokémon (Game Freak / Nintendo, 1996–)

| Aspect | Notes |
|---|---|
| Design fit | 8/10. The Pokémon are characters in the substrate sense: IVs, EVs, natures, abilities, moveset, original-trainer info and history. "Caught at level 13 in Viridian Forest, nicknamed Sparky, traded to me by my grandfather" is the kind of biographical data a MOOLLM citizen carries. |
| Technical fit | 8/10. [PKHeX](https://github.com/kwsch/PKHeX) is the standard community tool, fully documented and decades old. |
| Bridge highlights | Pokémon → MOOLLM citizens with `species:`, `ot:`, `caught_event:`; moveset → skills; nature → trait modifier. A crossover: your favorite Pokémon as a Sims neighborhood pet, with the Adventure Compiler building a custom IFF object with suitable sprites (a modding wish players have had for a long time). |
| Caveats | The same Nintendo platform restrictions as ACNH. The bridge works only on user-exported save files through PKHeX. |

### Roblox (Roblox Corp, 2006)

| Aspect | Notes |
|---|---|
| Design fit | 5/10. Roblox is a platform of games rather than a single game, but its avatars, inventory and friend graph form a character substrate, and its audience overlaps heavily with the Sims-Exchange-era kids who are now adults. |
| Technical fit | 4/10. Roblox is a managed platform with strong server-side data and no documented save-file export. The bridge would have to use the public Roblox API for what it exposes (avatar appearance, badges, inventory) and stop there. |
| Why interesting | Reach. A one-way import (Roblox avatar → Sim appearance) would reach a large audience of children and teenagers. |

### VRChat (VRChat Inc, 2014)

| Aspect | Notes |
|---|---|
| Design fit | 8/10. VRChat is identity-first. Players keep the same avatars for years and friends know each other by avatar, so the [character-as-hydrogen](characters-as-hydrogen.md) idea is already familiar to the VRChat community. |
| Technical fit | 6/10. VRChat avatars are Unity .vrm or .unitypackage files, and the Avatars 3.0 SDK is documented but depends on the proprietary platform. Bridges work through the user's local Unity project. |
| Bridge highlights | VRC avatar → appearance-atom (the Sulfur element from the [periodic table](characters-as-hydrogen.md#the-micropolis-periodic-table-informal)); user profile → soul-file shell. Your VRC self becomes the avatar of your MOOLLM citizen across the Federation. |
| Why interesting | Its community cares about identity more than any other in gaming right now, so if the Federation speaks their language, they are likely to speak ours. |

---

## Tier 4: close design fit but niche (🟢)

These games have small player bases compared with Tiers 1–3, but the fit is close enough that they belong on the long-term roadmap.

### Afterlife (LucasArts, 1996)

Full design: [afterlife-soul-bridge.md](afterlife-soul-bridge.md). It is the one peer on this list that crosses on the population gate instead of the character gate, and it is the only shipped game whose native population unit already is a soul.

| Aspect | Notes |
|---|---|
| Design fit | 10/10. It is SimCity plus Dante: you are the demiurge zoning Heaven and Hell for the dead of a fictional planet. Zones are sins and virtues, currency is pennies from heaven, and karma trains carry souls off to be reincarnated, so the export path is already in the game's fiction. It shipped in 1996, the same year Wright asked for data that moves between games. |
| Technical fit | 3/10, hostile. The saves are undocumented DOS-era binaries, there is no community tooling and no modding culture to learn from, so reverse engineering starts from zero. The realistic first milestone is `measure` alone: parse a save well enough to report a soul count, and stop. |
| Fails criterion 1 | Its souls are not named individuals. They are anonymous units in an aggregate. That makes it the reference case for the hydraulics gate (`measure` / `drain` / `squirt`, souls conserved) and not for character bridging. See [SOUL-BRIDGES.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md). |
| What the bridge ships | Drain N souls from a hell or heaven save, and squirt them into a quiet Micropolis city, evolving existing zones only and never creating them. Resurrection is re-zoning. A squirted crowd lands in zones that already [bind to Sims neighborhoods](soul-city.md#how-sims-save-files-actually-bind-to-micropolis-tiles), so one anonymous soul can acquire a household, a name, and eventually a [role sheet](micropolis-role-sheets.md). |
| Reverse direction | "Hell is full" produces zombie waves at *They Are Billions* scale, and then the horde is dezombified and rehoused. The same three verbs apply with the sign flipped. |
| Caveats | The game is abandonware in practice but not in law. Nominative use only; operate on files the user already owns; never redistribute assets or binaries. |
| Why it matters | It shows the transition no other peer sets up cleanly: a statistical population becoming a named citizen, and back. It also answers "why would anyone want this?": its saves are full of souls nobody can visit anymore. |

### Caves of Qud (Freehold Games, ongoing since 2010)

| Aspect | Notes |
|---|---|
| Design fit | 10/10. *Qud* generates characters with procedural backstories, and named NPCs with families and clans, and has multi-millennium lore that the player intersects. The [equivalent of Legends mode](https://wiki.cavesofqud.com/wiki/Sultan_history) is built in. |
| Technical fit | 8/10. The modding community is mature, and saves are close to JSON. |
| Bridge highlights | Qud historical figures → soul-files with full procedural history; Qud relics → custom IFF objects with attached lore |
| Why eventually | It is the roguelike closest to the substrate in design. |

### Cataclysm: Dark Days Ahead (volunteer, open-source, GPL)

| Aspect | Notes |
|---|---|
| Design fit | 8/10. Survivor characters with traits, professions and mutations, and NPCs with relationships and missions. |
| Technical fit | 10/10. It is open source with JSON saves and a GPL license, which suits the Federation. |
| Why interesting | Open source, character-rich and with an active community, it is an ideal peer. Bridges can be contributed upstream and not maintained as patches. |

### Project Zomboid (The Indie Stone, ongoing)

| Aspect | Notes |
|---|---|
| Design fit | 6/10. It is a survivor sim, more about the character's day than the household's century, but it has persistent characters with traits and moodles. |
| Technical fit | 8/10. Saves are accessible, and there are thousands of Steam Workshop mods. |
| Why interesting | Zombie survival is a large genre of its own, and Project Zomboid players want their survivor stories preserved and shared. |

### NetHack / DCSS / classic roguelikes

| Aspect | Notes |
|---|---|
| Design fit | 7/10. The death of the character is the story, and the post-game character dump is a family-album page in text. |
| Technical fit | 10/10. They are open source, and the character dumps are fully documented. |
| Bridge highlights | A character dump → soul-file with full skill, level and death-event history; the dump itself becomes an album page. |
| Why interesting | The text-game lineage is part of MOOLLM's intellectual ancestry ([LambdaMOO](characters-as-hydrogen.md#references)), so bridging to it is appropriate. |

---

## Tier 5: tabletop and VTT bridges (🟢🟢)

Tabletop RPG tools fit the character substrate closely: the tabletop community invented the character sheet as a portable record of a character, decades before computer games adopted it. Bridging them is valuable, technically straightforward and likely to be welcomed.

### Foundry VTT (Foundry Gaming, 2020) + Roll20 (Roll20, 2012)

| Aspect | Notes |
|---|---|
| Design fit | 10/10. Foundry and Roll20 are the dominant virtual-tabletop platforms. Characters are JSON-shaped sheets with traits, skills, inventory, relationships and biographical text. This is the format MOOLLM was already imitating with `CHARACTER.yml`. |
| Technical fit | 9/10. Foundry accepts plug-ins and has documented APIs, Roll20 has an export-character-sheet feature, and both have mature community ecosystems. |
| Bridge highlights | D&D 5e, Pathfinder, Cyberpunk RED, Call of Cthulhu and other character sheets → MOOLLM citizens; campaign session logs → MOOLLM memories with date and event tags; party relationship graph → relationship cluster. |
| What "in the spirit of Soul City" looks like here | A D&D party of six retires from adventuring to settle in Pleasantview, where the bard opens a music venue, the rogue runs a tavern and the cleric becomes a town councilor. All of it is imagined forward in the Imagine Loop, generated into a Sims neighborhood, and played in the EA Sims 1. Each character's adventuring backstory is a chapter in their Family Album. |
| Why this matters | Tabletop RPG culture has produced more characters that players love deeply, per dollar of media spend, than any other corner of gaming. Bridging them into the Sims-style life-sim domain would be new and likely to draw players and streamers. |

### D&D Beyond (Wizards of the Coast / Hasbro, since 2017) + Pathbuilder (community)

| Aspect | Notes |
|---|---|
| Design fit | 9/10. D&D Beyond's character sheets are first-class characters with sourcebook-validated traits, backstories, alignment and history. Pathbuilder is the equivalent for Pathfinder 2e. |
| Technical fit | 7/10. D&D Beyond's API has been only intermittently available, the [Beyond20](https://github.com/kakaroto/Beyond20) browser extension reads and writes it, and the community has lived with WotC's licensing position for years. Pathbuilder exports cleanly as JSON. |
| Bridge highlights | A DDB sheet export → MOOLLM citizen; Pathbuilder JSON → MOOLLM citizen; bring a tabletop campaign character into a Family Album |
| Caveats | WotC has been hostile to the D&D community in ways that have made this area contentious, so bridges should stay user-side only and never depend on undocumented endpoints. Pathfinder's Open Game License has historically been friendlier to tooling. |

### Talespire (Bouncyrock Entertainment, 2022)

| Aspect | Notes |
|---|---|
| Design fit | 7/10. It is a 3D tabletop with characters as miniatures, and bridges can convert minis to Federation appearance-atoms. |
| Technical fit | 7/10. The modding ecosystem (TaleSpire Slabs and the Asset Editor) is maturing. |

---

## Tier 6: new and experimental (🟡)

These are recently released or in-development games that are themselves trying to be Sims successors. They are close to our area and may already do some of what we do, and the technical story for bridging is unclear until they ship and stabilize.

### Sunny Street (Sungman Cho, in development)

See [Featured peer: Sunny Street](#sunny-street).

| Aspect | Notes |
|---|---|
| Status | Active outreach; the full bridge spec is in the [featured section](#sunny-street) above |
| Why here too | Tier 6 lists Sims-adjacent experiments. Sunny Street is the child-facing, legible-sim peer we want beside Paralives and InZOI in the catalogue |

### InZOI (Krafton, 2025/2026)

| Aspect | Notes |
|---|---|
| Design fit | 9/10. A photorealistic Sims successor from Krafton (PUBG), a life sim with deep character creation, positioned against The Sims 4 and 5. |
| Technical fit | Unknown. Save-file accessibility, modding policy and AI tooling (Krafton has invested heavily in on-device LLMs for in-game NPCs) are all still developing. |
| Approach | Watch and propose. If Krafton ships save-file documentation or sanctions modding, propose the bridge then. Don't compete; integrate. |

### Paralives (Alex Massé and team, in development since 2019)

| Aspect | Notes |
|---|---|
| Design fit | 10/10. A community-crowdfunded indie Sims successor with a strong intent to support modding and open design discussion. |
| Technical fit | To be decided on release. The team has said it wants to be friendly to modders. |
| Approach | When Paralives ships (current target: late 2026 or 2027), it is one of the studios most aligned with what we do. Reach out early and offer the Bifrost as an open-source target with no strings attached. |

### Life by You (Paradox, cancelled June 2024)

| Aspect | Notes |
|---|---|
| Status | Cancelled. Listed only because parts of its design (modular character data, fork-friendly Paradox script saves) were close to what the Federation envisions. If any of the Life by You team ports its architecture into a new project, that project may become a peer. |

### Tomodachi Life: Living the Dream (Nintendo, April 2026)

| Aspect | Notes |
|---|---|
| See | [tomodachi-life-and-soul-city.md](tomodachi-life-and-soul-city.md) for the full discussion. Nintendo's platform restrictions in *Living the Dream* opt out of cross-platform character sharing, so a bridge would have to rely entirely on user-side console exporting tools, as with our [ACNH](#animal-crossing-new-horizons-nintendo-2020) approach. |

---

## Tier 7: direct Maxis, Stupid Fun Club and Don Hopkins lineage extensions

This is a separate section because these games are part of the same family. Bridges here stay within the lineage that produced this design suite.

### Spore (Maxis / EA, 2008), Will Wright's last Maxis game

| Aspect | Notes |
|---|---|
| Design fit | 9/10. Spore's Creature Creator and the [Sporepedia](https://en.wikipedia.org/wiki/Sporepedia) sharing system were the most ambitious attempt of their era at creature DNA as shareable content. That is the Federation's substrate, built early. |
| Technical fit, data | 7/10. Spore creature files (`.PNG` files with embedded data) are well documented by the modding community, and the Sporepedia is partially archived. [SporeModder FX](https://github.com/Spore-Community/SporeModder-FX) (the current data-modding tool) and the [Spore ModAPI Launcher Kit](https://launcherkit.sporecommunity.com/) (a mod installer and loader) are mature. Reading and writing creature data is tractable today. |
| Technical fit, pipeline | 3/10 (a real research project, not a weekend bridge). The larger prize is not the save format but the procedural pipeline: a clean-room, web-native re-creation of the creature renderer, animator, editor and builder (procedural creature DNA turned into a rigged, posed, textured, walking creature, with procedural animation that rigs arbitrary user-built morphologies without hand-authored skeletons). That means reverse-engineering an animation system, and it is the most ambitious single target in this catalogue. |
| Bridge highlights | Phase 1: Spore creatures → MOOLLM citizens with biological-trait extensions; Sporepedia recovery → an analogue of the Tornado for Spore content. Phase 2 and later: the re-created creature editor, procedural rig and animation, and renderer, built step by step. |
| How to build it | Driven by interviews, not guessed by an AI. This is the clearest case of the project's anti-slop position: don't have a model invent Spore's procedural-animation pipeline. Interview Will Wright and the people who built it (creature-creator designers, procedural-animation engineers, Sporepedia and content-sharing people) about how and why it works, then implement from real design knowledge. The natural home is a multi-episode show arc on Spore, user-created content, direct-manipulation editing and content sharing. |
| Why eventually | It was Will Wright's last Maxis project, so a Federation bridge would complete the Maxis lineage. Operate on user-owned creature files and a clean-room reimplementation from interviews and public docs, and never vendor EA's engine or assets. |

### SimCity 4 (Maxis / EA, 2003)

| Aspect | Notes |
|---|---|
| Design fit | 8/10. It is a Micropolis City peer, with the same approach as Cities: Skylines and with the Maxis lineage on top. |
| Technical fit | 9/10. The [SimCity 4 modding community](https://community.simtropolis.com/) has been active for two decades, and saves are well understood. |
| Bridge highlights | SC4 ↔ Micropolis City translation in both directions; bridge the demographic data, and run the Family Album graph on the residential parcels. |

### SimTower / Yoot Tower (Yoot Saito / OPeNBooK Co. Ltd. / Maxis, 1994 / 1998), see also [characters-as-hydrogen.md → Micropolis Tower](characters-as-hydrogen.md#micropolis-tower-speculative)

| Aspect | Notes |
|---|---|
| Design fit | 10/10. It is the vertical-density life-sim lineage, and the speculative Micropolis Tower would inherit directly from it. |
| Technical fit | 4/10. It relies on older Mac and Windows tooling. Community archives exist, but the format is less documented than those of the modern peers. |
| Approach | Treat as inspiration and not as an active bridge target until Micropolis Tower itself is on the roadmap. |

### SimEarth / SimAnt / SimLife (Maxis, 1990 / 1991 / 1992)

| Aspect | Notes |
|---|---|
| Design fit | 7/10. The characters are organisms and species, not people, but the substrate could model them. |
| Technical fit | Unknown, but probably approachable, with community archives and binary formats. |
| Approach | Long-term roadmap, as an ecology peer of the Federation. |

### Bar Karma / StoryMaker / Urban Safari (Stupid Fun Club / Don Hopkins / Will Wright, 2010–11)

| Aspect | Notes |
|---|---|
| See | [family-album-as-storymaker.md](family-album-as-storymaker.md). The StoryMaker design is already being revived inside the Federation (Family Album as a branching graph). This is less a bridge than the Federation absorbing the lineage. |
| Docs | [storymaker/architectural-overview.md](storymaker/architectural-overview.md) · [bar-karma/overview.md](bar-karma/overview.md) · [urban-safari/overview.md](urban-safari/overview.md) · [storymaker/shneiderman-2011-correspondence.md](storymaker/shneiderman-2011-correspondence.md) (2011 geo + GA Tech + StoryKit) |

### HiveMind (Will Wright, 2012, never shipped) and Bar Karma's broadcast-narrative concept

| Aspect | Notes |
|---|---|
| Design fit | 10/10. Will's never-shipped HiveMind venture was an early attempt at the community-voted narrative that we are now building inside the Federation. The Federation can finish what HiveMind couldn't in 2012. |

---

## Anti-targets (look like a fit but aren't; please read first)

These entries are here so that future planning effort doesn't go to the wrong places.

### The Sims 4 (EA / Maxis remnant, 2014)

We could build a Sims 4 bridge, since the [Sims 4 Studio](https://sims4studio.com/) community has reverse-engineered a lot of it. We don't, for these reasons:

1. It would compete directly with EA's commercial product. The Sims 1 Legacy Collection bridge is a companion to a 25-year-old game, while The Sims 4 is EA's current revenue stream.
2. The Sims 4 save format is more closely guarded. The community is active, but the format is less freely documented than that of Sims 1.
3. The Sims 4 community already has a well-developed companion ecosystem (Studio, MC Command Center and others), and we would only add noise.

The Federation's approach to EA's current ownership ([discussed elsewhere](designing-inward-miyamoto-principles.md#the-same-separation-applies-to-will-wright-vs-electronic-arts)) supports the rule of companion tools only. We do not compete; we accompany.

### EA / BioWare games: Mass Effect / Dragon Age

These are owned by EA and have proprietary saves. BioWare's attitude to modding has been intermittently hostile, and the characters' rich data is locked in formats with no community tooling on the scale of CK3 or RimWorld. The recent EA ownership change makes this less appealing still. Wait, and perhaps never.

### Fortnite / Apex / Valorant / live-service shooters

They have no persistent character substrate in the Federation's sense, their cosmetic items are locked to the platform, and the games are driven by an engagement economy in ways that conflict with Federation values.

### Mobile gacha games (Genshin Impact, Honkai: Star Rail, and similar)

They are server-authoritative, with no save-file export, and a gacha content economy is incompatible with character portability. Even if a bridge were technically possible, the studios would consider it hostile to their monetization model.

### Walled-garden console exclusives (Xbox Game Pass-only titles, PlayStation exclusives without a PC port)

Even with good character data, a bridge would require jailbreaking the platform, which is outside the Federation's scope of user-side companion tools. We support the PC version of any game when one exists.

### Tomodachi Life as the default Switch experience (a caveat, not an anti-target)

See [tomodachi-life-and-soul-city.md](tomodachi-life-and-soul-city.md). The Switch sharing restrictions in *Living the Dream* (2026) mean a bridge is useful only to users who have on-Switch save extraction tooling. We are willing to ship the bridge for that group, but not to circumvent Switch DRM ourselves.

---

## How the Bifrost handles a new peer game (onboarding playbook)

When adding a new game to the Federation, the engineering sequence is:

```mermaid
flowchart TB
    A[🔍 Document save format] --> B[🗺️ Map character data to soul-file schema]
    B --> C[🔧 Write Bifrost adapter, read + write]
    C --> D[🧩 Game-specific extension blocks]
    D --> E[🔄 Round-trip test on real character]
    E --> F[✅ Add to Federation roster]
    F --> G[📡 Optional federation discovery service]

    style A fill:#fbb,stroke:#900,stroke-width:2px,color:#000
    style B fill:#bfb,stroke:#080,stroke-width:2px,color:#000
    style C fill:#bbf,stroke:#008,stroke-width:2px,color:#000
    style D fill:#ffb,stroke:#880,stroke-width:2px,color:#000
    style E fill:#fdb,stroke:#a50,stroke-width:2px,color:#000
    style F fill:#dbf,stroke:#609,stroke-width:2px,color:#000
    style G fill:#bff,stroke:#066,stroke-width:2px,color:#000
```

| Step | What it does |
|---|---|
| 1. Document the save format | Use the game's existing community tooling where possible (PKHeX, ck3-tiger, DFHack, SMAPI, Sims-IO, etc.); contribute documentation upstream if anything is missing |
| 2. Map character data to soul-file schema | Each game's character has some of the universal soul-file fields (`name`, `traits`, `relationships`, `memories`); map what exists |
| 3. Write Bifrost adapter | Two-way functions: `game_save → soul_file` (read), `soul_file → game_save` (write); use the existing community tooling |
| 4. Game-specific extension blocks | Fields the game uses that don't fit the universal schema go in a typed extension block (`extensions.ck3:`, `extensions.rimworld:`, `extensions.stardew:`, etc); preserved on round-trips |
| 5. Round-trip test on a real character | Take a real character from the game; export → soul-file → re-import → verify byte-equivalence on the round-trippable fields, and structural-equivalence on the extension blocks |
| 6. Add to Federation roster | Document in this doc; add a `bifrost-adapter-<game>.ts` to `packages/bifrost/adapters/`; ship in the next Phase release |
| 7. Optional: federation discovery | The (optional) federated discovery server learns to display Cassandra-from-Stardew alongside Cassandra-from-Sims as alternate incarnations of the same identity |

A new bridge is typically 1–4 weeks of engineering once the upstream community tooling exists. The work is mostly mapping and not parsing, because the community has already done the parsing.

---

## Strategic notes

These are cross-cutting notes on how the Federation grows.

### Two interop primitives, not one

The bridges in this catalogue take two architectural shapes. Bifrost-style character interop moves a soul-file between substrates (CK3, RimWorld, Stardew, Foundry VTT and so on), and it is the right primitive when the unit of value is the character. City-protocol interop places two cities side by side and exchanges the same boundary signals the game already uses for its own multi-city regions (commuters, freight, electricity, water, outside-connection traffic), and it is the right primitive when the unit of value is the city. The Cities: Skylines pairing above is the main city-protocol case. It is not file conversion between formats; it is adapter code that lets Micropolis act as a neighboring city over Skylines's own multi-city region protocol. The same approach would recover SimCity 4 regional play and would extend to any future city sim that supports neighboring-city interop. The two primitives should not be confused.

### Diversify early between peers that fit well but differ technically

The first three peers we ship after Sims 1 should not be three more Sims-like life sims. It is better to ship Crusader Kings III (text-driven dynasty), Stardew Valley (a cozy farm) and Foundry VTT (tabletop) first: different kinds of life substrate, showing that the Bifrost generalizes. Then add the life sims closest to the Sims, and the Skylines neighboring-city adapter as the first city-protocol bridge.

### Each bridge gives a community a reason to look, not just a feature

A working CK3 bridge gives every CK3 streamer a reason to look at us. A working Stardew bridge does the same for every cozy-game content creator, and a working VTT bridge turns every long-running tabletop campaign into a character archive that can join the Federation. These effects add up.

### Bridges are gifts to the peer community, not extractions

We do not commercialize bridges, require accounts, or gate features behind subscription fees. The bridge belongs to the player who owns both games. That is part of why the Federation can grow: nobody loses anything by interoperating with us, and many people gain.

### Trademark notice per bridge

Every bridge gets its own short trademark notice ("$GAME is a trademark of $STUDIO; we use the name nominatively for interoperability; no affiliation"), the same as for the Sims, which is established practice. Bridges are never named "$GAME for Micropolis" or anything else that confuses who made what.

### When in doubt, decline

If a studio publicly objects to a bridge, we withdraw the bridge. The Federation is a cooperative association of willing peers, even if willingness is only implied by silence. If that changes, we leave the door open and walk away.

---

## What this does not try to be

- It is not a license agreement with any listed studio. We do not represent them, speak for them, or claim a partnership. We are an open-source companion-tools project.
- It is not a guarantee that any of these bridges will ship. This is a strategic catalogue, not a roadmap.
- It is not exhaustive. Many games we haven't listed could fit. PRs are welcome.
- It is not a basis for commercialization. Bridges are user-side companion tools, free, open-source and non-monetized.

It is a graded catalogue of candidate peer games, with technical notes, design-fit notes and an onboarding playbook, to inform future Federation roadmap decisions.

---

## References

### In MicropolisCore

| Resource | Where |
|---|---|
| Character substrate (top-level framing) | [characters-as-hydrogen.md](characters-as-hydrogen.md) |
| The Bifrost protocol | [moollm-microworld-os.md → The Bifrost](moollm-microworld-os.md#the-bifrost-the-bridge-as-a-structured-ontological-transition) |
| Soul City (the Sims 1 ↔ Dream bridge that came first) | [soul-city.md](soul-city.md) |
| Family Album as branching/merging graph (the intra-game federation) | [family-album-as-storymaker.md](family-album-as-storymaker.md) |
| Tomodachi Life cultural / strategic comparison | [tomodachi-life-and-soul-city.md](tomodachi-life-and-soul-city.md) |
| Sunny Street (featured peer, outreach) | [sunny-street-outreach.md (moollm)](https://github.com/SimHacker/moollm/blob/main/designs/email/sunny-street-outreach.md) · [Featured peer §](#sunny-street) |
| Designer-vs-platform separation (Will Wright vs current EA) | [designing-inward-miyamoto-principles.md](designing-inward-miyamoto-principles.md#the-same-separation-applies-to-will-wright-vs-electronic-arts) |

### External: peer-game community tooling

| Game | Community tool | Where |
|---|---|---|
| Crusader Kings III | ck3-tiger (mod validator) | [amtep/tiger](https://github.com/amtep/tiger) |
| Crusader Kings III | PDX Tools (save analyzer; supports CK3 + others) | [pdx.tools](https://pdx.tools/) |
| RimWorld | RimPy (legacy, unmaintained since 2022) | [rimpy-custom/RimPy](https://github.com/rimpy-custom/RimPy) |
| RimWorld | RimSort (active community-maintained successor) | [RimSort/RimSort](https://github.com/RimSort/RimSort) |
| Stardew Valley | SMAPI | [smapi.io](https://smapi.io/) |
| Dwarf Fortress | DFHack | [DFHack/dfhack](https://github.com/DFHack/dfhack) |
| Dwarf Fortress | Legends Browser 2 | [robertjanetzko/LegendsBrowser2](https://github.com/robertjanetzko/LegendsBrowser2) |
| Dwarf Fortress | LegendsViewer-Next (Steam-era alternative) | [Kromtec/LegendsViewer-Next](https://github.com/Kromtec/LegendsViewer-Next) |
| Pokémon | PKHeX | [kwsch/PKHeX](https://github.com/kwsch/PKHeX) |
| Animal Crossing: NH | NHSE | [kwsch/NHSE](https://github.com/kwsch/NHSE) |
| Bannerlord | Bannerlord.ButterLib | [BUTR/Bannerlord.ButterLib](https://github.com/BUTR/Bannerlord.ButterLib) |
| Bethesda games | xEdit / SSEEdit / FO4Edit (one repo, multiple modes) | [TES5Edit/TES5Edit](https://github.com/TES5Edit/TES5Edit) |
| Foundry VTT | Foundry VTT (own modding API) | [foundryvtt.com](https://foundryvtt.com/) |
| Spore | SporeModder FX (modding tool) | [Spore-Community/SporeModder-FX](https://github.com/Spore-Community/SporeModder-FX) |
| Spore | Spore ModAPI Launcher Kit (mod loader) | [launcherkit.sporecommunity.com](https://launcherkit.sporecommunity.com/) |
| SimCity 4 | Simtropolis | [community.simtropolis.com](https://community.simtropolis.com/) |
| Cataclysm: DDA | CleverRaven (GPL, in-source) | [CleverRaven/Cataclysm-DDA](https://github.com/CleverRaven/Cataclysm-DDA) |

### External: referenced game studios / publishers

(Names used nominatively for technical-interoperability descriptions only.) Paradox Interactive · Ludeon Studios · ConcernedApe · Bay 12 Games · TaleWorlds Entertainment · Bethesda Game Studios · Two Point Studios · Colossal Order · Nintendo · Mojang / Microsoft · Game Freak · Roblox Corporation · VRChat Inc · Freehold Games · The Indie Stone · Wizards of the Coast / Hasbro · Bouncyrock Entertainment · Krafton · Alex Massé and the Paralives team · Maxis · Electronic Arts · Stupid Fun Club · OPeNBooK Co. Ltd.

### External: EA ownership context

| Reference | Where |
|---|---|
| EA agrees to be acquired by PIF / Silver Lake / Affinity Partners (29 Sept 2025) | [EA press release](https://ir.ea.com/press-releases/press-release-details/2025/EA-Announces-Agreement-to-be-Acquired-by-PIF-Silver-Lake-and-Affinity-Partners-for-55-Billion/default.aspx) |
| Proposed leveraged buyout of Electronic Arts | [Wikipedia](https://en.wikipedia.org/wiki/Proposed_leveraged_buyout_of_Electronic_Arts) |
| Bay Area gamers protest EA acquisition (May 2026) | [KQED](https://www.kqed.org/news/12083135/bay-area-gamers-rally-against-electronic-arts-55-billion-acquisition) |
| Jared Kushner's role / CFIUS-bypass concerns | [CEPR analysis](https://cepr.net/publications/jared-kushners-great-ea-swindle/) |
