# MOOLLM as the Microworld Operating System for Soul City

Status: active design (synthesis).
Monorepo: MicropolisCore.
Companion documents: [soul-city.md](soul-city.md), [the-tornado-and-the-archives.md](the-tornado-and-the-archives.md), [the-computer-as-portal.md](the-computer-as-portal.md), [the-imagine-loop.md](the-imagine-loop.md), [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md), [moollm-micropolis-integration.md](moollm-micropolis-integration.md).
External primary sources (MOOLLM repo): [designs/MOOLLM-MANIFESTO.md](https://github.com/SimHacker/moollm/blob/main/designs/MOOLLM-MANIFESTO.md), [MOOLLM: skills/soul-city/](https://github.com/SimHacker/moollm/tree/main/skills/soul-city), [skills/character/](https://github.com/SimHacker/moollm/tree/main/skills/character), [skills/mind-mirror/](https://github.com/SimHacker/moollm/tree/main/skills/mind-mirror), [skills/incarnation/](https://github.com/SimHacker/moollm/tree/main/skills/incarnation).

> Trademark notice. This document uses *Micropolis* under the [Micropolis Public Name License](../../MicropolisPublicNameLicense.md) granted by Micropolis GmbH. *SimCity* and *The Sims* are trademarks of Electronic Arts Inc. and are referenced only historically, to describe the original games' design and the public source code released by EA for the OLPC project, or in this project's role as a companion to the EA-published Sims Legacy Collection. Nothing here is affiliated with or endorsed by EA or Micropolis GmbH.

> Scope. MOOLLM is the agent and authoring layer behind Soul City. See [soul-city.md, Scope and intent](soul-city.md#scope-and-intent) for the canonical positioning.

---

## Why this document exists

The Soul City vision in [soul-city.md](soul-city.md) is this: a Micropolis residential zone opens to a Sims neighborhood, the characters can wake up in a world enriched by a language model (LLM), and they walk home changed. The TypeScript I/O for the Sims side lives in [packages/sims-io](../../packages/sims-io). The Micropolis simulation engine lives in [packages/micropolis-engine](../../packages/micropolis-engine). The rendering code lives in [packages/vitamoo](../../packages/vitamoo) and [packages/mooshow](../../packages/mooshow).

That leaves the question of where the minds live.

MOOLLM is the answer. This document describes what MOOLLM is. It doesn't repeat the manifesto. It summarizes the parts that matter for Soul City: how characters are represented, how worlds are represented, how LLMs are constrained, how data round-trips between substrates, and how all of it maps onto MicropolisCore's TypeScript stack.

This is a synthesis. The authoritative sources are in the MOOLLM repo and are linked throughout.

---

## Contents

- [The five sentences](#the-five-sentences): read this if nothing else
- The substrate
  - [The substrate (filesystem = world)](#the-substrate-filesystem--world)
  - [Rooms: directories that constrain](#rooms-directories-that-constrain)
  - [Characters: identity as path, state as YAML](#characters-identity-as-path-state-as-yaml)
- The language MOOLLM uses internally
  - [K-lines: names as activation keys](#k-lines-names-as-activation-keys)
  - [YAML Jazz: comments as semantic modulation](#yaml-jazz-comments-as-semantic-modulation)
  - [The double personality model: Wright + Leary](#the-double-personality-model-wright--leary)
- The architecture
  - [The Eight Innovations](#the-eight-innovations-what-makes-moollm-more-than-skills--yaml)
  - [The Semantic Image Pyramid](#the-semantic-image-pyramid-skills-as-multi-resolution-programs)
  - [Speed of Light: why this isn't an "AI NPC" architecture](#speed-of-light-why-this-isnt-an-ai-npc-architecture)
  - [Society of Mind: the architecture under the architecture](#society-of-mind-the-architecture-under-the-architecture)
  - [Skills as advertised capabilities (Will Wright was right in 1996)](#skills-as-advertised-capabilities-will-wright-was-right-in-1996)
- The ethics
  - [The Incarnation Contract](#the-incarnation-contract)
  - [Representation Ethics](#representation-ethics-activate-traditions-do-not-impersonate)
- The crossing
  - [The Bifrost](#the-bifrost-the-bridge-as-a-structured-ontological-transition)
  - [The Adventure Compiler](#the-adventure-compiler-one-source-many-targets)
    - [The Adventure Compiler is a Coherence-Engine *partner*, not a one-shot compiler](#the-adventure-compiler-is-a-coherence-engine-partner-not-a-one-shot-compiler): validators, view emission, empathic templates, final flatten
  - [The Coherence Engine](#the-coherence-engine-what-the-llm-actually-is-in-this-stack)
- Concretely
  - [How this maps onto MicropolisCore today](#how-this-maps-onto-micropoliscore-today)
  - [A worked example: dropping in `pleasantview.iff`](#a-worked-example-dropping-in-pleasantviewiff)
- Philosophy
  - [The cellular-automatist reading](#the-cellular-automatist-reading)
  - [What MOOLLM does *not* claim](#what-moollm-does-not-claim)
  - [Constructionism: the educational backbone](#constructionism-the-educational-backbone)
- Wrap-up
  - [What MOOLLM gives Soul City](#what-moollm-gives-soul-city)
  - [What still has to be built](#what-still-has-to-be-built)
  - [References](#references)

---

## The five sentences

If you read nothing else, read this.

1. Skills are programs. The LLM is `eval()`. The filesystem is the world.
2. A character is a directory. The path is the identity. `CHARACTER.yml` is the canonical state. Inventory, relationships, memories, mind-mirror and sims-traits all live in files you can `git diff`.
3. A room is a directory. It holds walls, objects, NPCs, props and events. You enter a room by changing the working path.
4. Skills are directories of YAML and Markdown. `GLANCE.yml` is the short summary, `CARD.yml` is the machine-readable interface, and `SKILL.md` is the manual. Skills compose and inherit. They can also be instantiated, meaning cloned into a living directory.
5. Everything is inspectable. There are no hidden prompts, no hidden memory and no hidden agents. If it matters, it's in a file you can open.

This is the microworld OS: a substrate where simulated beings, simulated places and simulated tools all live as directories under git, and the LLM acts as the interpreter that animates them.

For Soul City, this is the layer that lets Sims characters speak. Their speech doesn't come from free-form chat. Each character is a directory the LLM can read, edit and commit.

---

## The substrate (filesystem = world)

```
moocroworld/                     ← the world is a filesystem
├── pub/                         ← a room (directory)
│   ├── ROOM.yml                 ← room metadata
│   ├── bartender.yml            ← lightweight NPC
│   └── cat-cave/                ← sub-room
│       ├── ROOM.yml
│       ├── terpie.yml
│       └── kitten-myrcene.yml
├── characters/                  ← full citizens
│   ├── don-hopkins/             ← character is a directory
│   │   ├── CHARACTER.yml        ← canonical state
│   │   ├── CARD.yml             ← playable card sidecar
│   │   ├── QUOTES.yml           ← optional notable quotes
│   │   ├── memories/
│   │   └── sessions/
│   └── animals/
│       └── cat-terpie/
│           └── CHARACTER.yml
└── skills/                      ← programs
    ├── character/               ← every skill is a directory
    │   ├── GLANCE.yml
    │   ├── CARD.yml
    │   └── SKILL.md
    ├── mind-mirror/
    ├── incarnation/
    └── soul-city/
```

The terms were chosen for specific reasons:

| MOOLLM term | What it is | Where the name comes from |
|---|---|---|
| moocroworld | The whole filesystem-as-world | A pun on MOO, micro and the sound a cow makes. The lineage is LambdaMOO |
| room | A directory you enter or leave | Curtis (LambdaMOO) verb-on-noun, Papert (Logo) microworld |
| object | A file in a room | The Sims object model, generalized |
| character | A directory with `CHARACTER.yml` | Curtis (player), Wright (Sim), Minsky (society of mind) |
| skill | A directory of YAML and Markdown | Anthropic's skill model, extended (see below) |
| K-line | A name that activates a conceptual cluster | Minsky, *Society of Mind* |
| YAML Jazz | YAML where comments carry meaning, read by the LLM | Don's term: comments are data |
| Speed of Light | Simulating many turns of many characters in one LLM call | The committee inhabits one context window |

The premise is that most of what people want LLMs to do (characters, places, tools, narratives, simulations) is better expressed as a filesystem than as a chat history. Chat histories can only be appended to and are hard to inspect. Filesystems can be diffed, versioned, inspected and replayed.

For MicropolisCore, this is the same premise the engine already used when it stored cities as `.cty` files instead of as opaque session state.

---

## Rooms: directories that constrain

A room is a directory with a `ROOM.yml` at the top. Sub-directories are sub-rooms. Files inside are the objects, NPCs and props that "live" in that room. To enter a room, you change the working path. To leave, you set your `location:` somewhere else.

A room carries more than spatial metadata. It carries inherited rules. A character's behavior in `pub/stage/` is framed as performance, while the same character in `characters/don-hopkins/` is in their private space. The same actions mean different things in different rooms, and skills can opt in to that frame.

```yaml
# pub/stage/ROOM.yml
room:
  name: "The Stage"
  parent: ../                                  # ethics frame inherits up
  description: "A small raised stage in the corner of the pub."

  framing:                                     # what's TRUE about being here
    mode: performance                          # this is critical
    real_people_are: "tradition-activated, not impersonated"
    speech_is: "scripted/improvised, attributed to character not author"
    consent_inherited_from: representation-ethics

  affordances:                                 # what you can do here
    - PERFORM <character> <scene>
    - HECKLE
    - APPLAUD

  ambient_skills:                              # always-on shaping
    - representation-ethics
    - empathic-expressions
    - no-ai-sycophancy
```

Three things about this design matter for Soul City:

1. A Micropolis lot is a room. When the player zooms a residential zone open in `apps/simopolis`, they are entering a directory. The lot's `ROOM.yml` declares what's inside, who's there and what affordances exist. The room's parent chain (`content/micropolis/cities/<city>/zone-<row>-<col>/`) carries the city-level ethics: who authored the bound neighborhood, what license terms apply, and what is safe to show.
2. The room is where ambient skills attach. [representation-ethics](https://github.com/SimHacker/moollm/tree/main/skills/representation-ethics) doesn't need to be invoked by name, because being in a `pub/stage/`-type room turns it on automatically. The same mechanism handles recovered family albums: imported neighborhoods come with a `framing: { mode: recovered, attribution_required: true }`, and downstream skills behave accordingly without any per-character setup.
3. Inheritance gives short paths to broad policy. A whole city can be marked `mode: educational` once, and every lot inside inherits it unless it overrides. The same works for a research repo, a satire frame or a kids-mode subtree.

The older precedent is the Method of Loci, the memory technique of keeping knowledge in imagined places, which Don has worked with since iLoci (2009) and DreamScape (1995). Putting knowledge in places makes it easier to find, longer-lasting and easier to share. The whole MOOLLM filesystem is a memory palace in this sense: rooms hold meaning, not just contents.

For The Sims, every lot was already a memory palace, since the player's furniture choices encoded their narrative. MOOLLM makes the memory-palace pattern a first-class feature, and Soul City makes it span Micropolis lots, MOOLLM rooms and the interior spaces of SimAntics at the same time.

---

## Characters: identity as path, state as YAML

The MOOLLM [character](https://github.com/SimHacker/moollm/tree/main/skills/character) skill defines what a character is:

```yaml
# characters/bella-goth/CHARACTER.yml
character:
  name: "Bella Goth"
  pronouns: "she/her"
  home: characters/bella-goth/         # WHERE THE FILE LIVES (never moves)
  location: pub/cat-cave/              # WHERE THE CHARACTER IS (changes)

  inventory:
    - item: "Brass Lantern"
      type: object
      weight: 2
    - item: "ACME Catalog"
      type: ref                        # weight 0: pointer to a prototype
      prototype: street/lane-neverending/w1/acme-catalog.yml

  sims_traits:                         # 0–10, The Sims (Wright, 2000)
    nice: 3                            # Will throw hands if you hurt her people
    outgoing: 9                        # Works a room
    active: 7
    playful: 5
    neat: 1                            # The house is "organized chaos"

  mind_mirror:                         # 0–7, Timothy Leary (1985)
    bio_energy:
      energetic: 6
      cheerful: 5
    emotional_insight:
      confident: 6
      friendly: 5
    mental_abilities:
      creative: 6

  relationships:
    mortimer-goth:
      feeling: "Estranged but not erased. He still leaves voicemails."
      memories:
        - "The kitchen fire of '04"
      lifetime_score: -45              # round-trips to Sims daily/lifetime
    self:                              # private: inner data!
      identity: "Third generation. This is who I am."
      fears: "That I'm not enough."

  recent_memories:
    - event: "Adopted a kitten in the pub"
      mood_effect: "+1 cheerful, +1 nurturant"
```

Two distinctions matter for Soul City.

### `home` is stable, `location` is mobile

The directory path is the character's identity, and it never changes. Bella Goth's `home` is `characters/bella-goth/`, where her `CHARACTER.yml` always lives. Wherever she goes in the world, her file doesn't move.

Her `location` field is only a pointer to wherever she currently is: `pub/cat-cave/`, `street/lane-neverending/`, or `content/micropolis/neighborhoods/pleasantview/lot-12/`. The location can change. The path that serves as identity can't.

This matches Micropolis: a `cities/haight.cty` file is the city. A residential zone in that city has a `(row, col)` position, but the city's identity is its path.

### State is canonical in `CHARACTER.yml`, mirrored elsewhere

When the simulation needs to know where Bella is, the source of truth is her file, not the room's file. The room may mirror her location for convenience. If the two conflict, the character's file wins.

The same applies to inventory, gold, traits, relationships and memories. The character owns their own state.

Soul City has to enforce the same rule. The parsed `Neighborhood.iff` is one representation of a Sim. The MOOLLM `CHARACTER.yml` is another, and the binary save file is a third. None of them is the original and the others copies. They are synchronized projections of the same identity.

See [packages/sims-io/src/l3/](../../packages/sims-io/src/l3) for the TypeScript parsers that produce the data feeding this synchronization.

---

## K-lines: names as activation keys

The term K-line comes from Marvin Minsky's *The Society of Mind* (1985). A K-line is the mental record of a set of agents that were active together for some task. When you re-activate the K-line, by naming it or by meeting its cue, the same group of agents fires again. K-lines are how brains compress recurring patterns into a single token.

MOOLLM treats every well-chosen name as a K-line into the LLM's training distribution, and uses that on purpose.

Examples from the MOOLLM repo:

| Name | What it activates |
|---|---|
| *"Bella Goth"* | The whole fan culture: her family tree, the kitchen fire, the Strangetown abduction theory, two decades of speculation. The LLM didn't need to be told. |
| *"Pleasantview"* | The Sims 2 hometown, the neighborhood file format, the era, the screenshots. |
| *"SimAntics"* | The VM, the BHAV tree paradigm, Will Wright and Don Hopkins, distributed object behavior. |
| *"LambdaMOO"* | Curtis-style verb-on-noun text rooms, the 90s MOO scene, the social architecture of programmable shared worlds. |
| *"Speed of Light"* | Don's MOOLLM term for simulating many turns in one call. Inside MOOLLM, the name has an established meaning. |
| *"yaml-jazz"* | Comments are data. |
| *"Mind Mirror"* | Leary, 1985, the interpersonal circumplex and the EA software. Two words bring Leary's whole framework into the prompt. |
| *"Bifrost"* | The bridge between worlds in Norse mythology, used here for a structured transition between representations with sync semantics. |

The practice is to name things so that the names carry meaning. A skill called `representation-ethics` activates differently from one called `compliance-checker`. A character named Bella Goth arrives with a tradition, and a generic NPC-7 does not.

For Soul City this means a specific design choice: when we uplift a recovered Sim, we keep the original name and metadata where the license allows. Bella stays Bella and Bob stays Bob. The K-line is part of the recovered value. We rename only when the living-person policy requires it. Anonymizing a recovered Sim is a real loss, not a neutral default.

A second consequence is that the MOOLLM vocabulary becomes a stable interface. Terms like `sims_traits`, `mind_mirror`, `incarnation`, `bifrost`, `room`, `card`, `glance`, `speed-of-light`, `yaml-jazz`, `psychopomp` and `pomegranate-protocol` are the API. Code that uses these names well plugs in naturally, because the LLM already recognizes the cluster of meanings each name carries.

This is the opposite of treating prompt engineering as a black art. The vocabulary of prompts is designed as a public contract, which is why the MOOLLM repo puts effort into good naming.

---

## YAML Jazz: comments as semantic modulation

YAML has data and it has comments. Most systems strip the comments before processing. In MOOLLM, the comments are part of the data the LLM reads.

This is called YAML Jazz. The numbers and structure are the rhythm section, and the comments are the solo played over them. Together they carry more information than either alone.

```yaml
# A Sim with hunger: 3, moderately hungry. The data says so.
needs:
  hunger: 3  # Getting peckish. Food ads score higher now.
             # Inner voice: "Is that pie I smell? Is that ANYTHING I smell?"
             # Will accept worse food than usual. Comfort threshold drops.

# Compare: hunger: 1, starving.
needs:
  hunger: 1  # STARVING. Will eat anything. Even that.
             # Inner voice: "FOOD. FOOD. FOOD. FOOD. FOOD."
             # Motor functions degraded. Cannot focus on anything else.
             # Social need drops to 0 priority. Survival mode.
```

The number sets the dial. The comment says what the dial means for this character at this value. The LLM reads both. Dialogue, autonomous behavior, internal monologue and NPC reactions all draw on the combined signal, not on the number alone.

Three properties matter:

1. Comments scale better than schemas. Adding a new behavioral nuance doesn't require a schema change. You write the comment.
2. Comments survive diff. A `git diff` on a `CHARACTER.yml` shows both the numeric change and the narrative reason for it, so the character's growth can be audited.
3. Comments compose. A character can inherit traits from a template and add per-instance comments. Templates set defaults, and comments customize.

For Soul City, YAML Jazz is how an uplift becomes enriched. The Sims save gives you five integers. The LLM reads the save together with any Family Album prose, and writes YAML Jazz around those integers: the inner voice, the texture, the specific character. When the character goes home into a new `.iff`, the numbers go back, but the comments stay in `CHARACTER.yml`, in git.

The character is the same in both substrates. It is easier to read in MOOLLM.

---

## The double personality model: Wright + Leary

A Sim's personality in the original game is five sliders: Neat, Outgoing, Active, Playful and Nice. They are five `int16` values summing to roughly 25 points. The game compresses personality that far.

MOOLLM's [mind-mirror](https://github.com/SimHacker/moollm/tree/main/skills/mind-mirror) skill keeps that system and adds the dimensions of Timothy Leary's 1985 *Mind Mirror* on top:

| Layer | Origin | Scale | What it captures |
|---|---|---|---|
| `sims_traits` | Will Wright, The Sims (2000) | 0–10 | What they gravitate toward: behavioral tendencies |
| `mind_mirror` | Timothy Leary, *Mind Mirror* software (1985) | 0–7 | How they approach others: interpersonal style |

The two systems read each other. Five `sims_traits` numbers in a save file give a starting point for the mind-mirror. The mind-mirror's circumplex (dominance by hostility) lets the LLM speak in a character's voice with a consistent tone, idiom and stance.

The main Sims-to-MOOLLM field mapping (verified against the original `PersonData.h`, 12/17/99 release) is documented in [`packages/sims-io`](../../packages/sims-io). The TypeScript implementation is in [packages/sims-io/src/l3/person-data.ts](../../packages/sims-io/src/l3/person-data.ts).

> The 80-field base game `PersonData` (kNumPersonDataFields = 80, capped at 88 for expansion-pack additions) is already implemented and tested in `packages/sims-io`. The L4 "ContentIndex bridge" task in [documentation/TODO.md](../TODO.md) is the step that produces the data MOOLLM's character skill expects.

### YAML Jazz: comments are data

What makes the mind-mirror more than a numeric profile is what Don calls YAML Jazz: comments in the YAML file that the LLM reads.

```yaml
sims_traits:
  outgoing: 7        # Works a room. Knows everyone's name by hour two.
                     # Social battery charges BY socializing.
                     # Will talk to literally anyone at a bar.

  neat: 3            # Tolerates mess. Ship is "organized chaos."
                     # Knows where everything is. Others don't.
                     # Cleans only when expecting company.
```

These comments aren't documentation. They are part of the character data. The LLM reads them as a modulation of the numeric values. The number sets the dial, and the comment explains what it means for this character.

For Soul City this matters a great deal. When you uplift a Sim, you don't just copy five integers. You ask the LLM to write the comments, which make this particular Bella with these particular traits vivid. An outgoing score of 7 alone is bare data. A score of 7 plus "will talk to literally anyone at a bar" is a character you can write dialogue for.

This is also how a Sim "remembers" their MOOLLM adventure when they go home. The numbers round-trip back into the save file (per the field mapping). The comments, which carry the flavor of the journey, stay in `CHARACTER.yml` and travel through git, not through the Sims binary.

---

## The Eight Innovations (what makes MOOLLM more than skills + YAML)

From the [MOOLLM Manifesto](https://github.com/SimHacker/moollm/blob/main/designs/MOOLLM-MANIFESTO.md). These eight ideas extend Anthropic's "agent skills" into a substrate for living characters.

| # | Innovation | What it means for Soul City |
|---|---|---|
| 1 | Instantiation | A skill like [adventure](https://github.com/SimHacker/moollm/tree/main/skills/adventure) can be cloned into a living instance: `adventure-4/` with 150+ files. A Sims uplift is an instantiation: clone the `sim-obliterator` skill against a save file and you get a directory of characters, rooms and inventories that can be played and edited. |
| 2 | Multi-Tier Persistence | GLANCE, CARD, SKILL, README, examples, templates, source. This maps onto the [layered resource stack](../vitamoo/OBLITERATOR-TYPESCRIPT.md): six layers from raw binary up to narrative entity, with lossless round-trips through the lower four. |
| 3 | K-lines | Names that activate conceptual clusters. "Bella Goth" in an LLM call activates a whole network: her family, her trauma, the kitchen fire, fan stories. "Pleasantview" activates the neighborhood. "SimAntics" activates a programming culture. |
| 4 | Empathic Templates | Generation that takes context into account, not string substitution. A new Sim isn't filled in from a template. They are generated with awareness of who they are, who their family is and what their history says. |
| 5 | Speed of Light | Many turns of many characters in one LLM call. A whole neighborhood can converse, gossip, fall in love, fight and reconcile in a single context window. The context window works as a stage, not a buffer. |
| 6 | CARD.yml | Every skill exposes machine-readable methods, tools, advertisements and state. The Sims object model already advertises affordances ("If you're hungry, eat me!"). CARD.yml does the same at the skill level. |
| 7 | Ethical Framing | Rooms inherit ethical context. `pub/stage/` is framed as performance: characters there are performing, not being. This matters for representations of real people, for satire and for living-person characters. |
| 8 | Ambient Skills | Always-on behavioral rules that don't need explicit invocation: [no-ai-slop](https://github.com/SimHacker/moollm/tree/main/skills/no-ai-slop), [postel](https://github.com/SimHacker/moollm/tree/main/skills/postel), [robust-first](https://github.com/SimHacker/moollm/tree/main/skills/robust-first). They apply good practice without extra steps. |

Implication for Soul City: the LLM is not attached to The Sims as a chatbot for NPCs. It is the interpreter for a whole microworld substrate that already shares Will Wright's design vocabulary: local rules, distributed behavior, advertised affordances, persistent data and user-authored extensions.

---

## The Semantic Image Pyramid: skills as multi-resolution programs

A skill in MOOLLM is not a single file. It is a directory with several files at different resolutions of the same idea. The approach is borrowed from the mipmap in graphics, where an image is stored at several sizes so the renderer can pick the right one for the current view.

```
skills/character/
├── GLANCE.yml      ← 1 paragraph. Read first, always. Tiny budget.
├── CARD.yml        ← Machine-readable interface: methods, tools, args, advertisements.
├── SKILL.md        ← The manual. Read when actually using the skill.
├── README.md       ← Optional: human prose, lineage, examples.
├── examples/       ← Concrete instances. Read when stuck.
└── templates/      ← Skeletons users fill in.
```

Context assembly is staged so that tokens are spent only when needed:

| Tier | When loaded | Token budget |
|---|---|---|
| `GLANCE.yml` | Always, for every potentially relevant skill | Tiny (~5 lines each) |
| `CARD.yml` | When the skill is in the active set | Small (~30–80 lines) |
| `SKILL.md` | Only when the skill is being executed | Medium (~200–800 lines) |
| `README.md` / `examples/` | Only on demand or for failure recovery | Whatever |
| `templates/` | Only when instantiating | Whatever |

This is the same pyramid as the IFF Semantic Image Pyramid for Sims resources (see [`packages/vitamoo`](../../packages/vitamoo)): six layers from raw binary up to narrative entity, with lossless round-trips through the lower four. The same multi-resolution approach applies to skills, characters, rooms and Sims resources.

```
Skill pyramid              IFF resource pyramid           Character pyramid
─────────────              ────────────────────           ─────────────────
GLANCE.yml                 L5 MOOLLM entity              CARD sidecar (1-line)
CARD.yml                   L4 annotations                CHARACTER.yml summary fields
SKILL.md                   L3 semantic YAML              sims_traits + mind_mirror
README.md                  L2 decoded fields             skill scores, needs
examples/                  L1 extracted chunks           per-session memories
source/                    L0 raw binary                 PersonData[88] in the save
```

Everything in the microworld follows the same pyramid pattern: fast access at the top, with drill-down into lower levels only when needed. The LLM doesn't load the whole world. It loads the zoom level of the world that fits the current question.

For Soul City this means the following. When the player is looking at the city map, MOOLLM only needs GLANCE-level summaries of each bound neighborhood ("the Goths, 3 people, comfortable, recent conflict"). When the player zooms into the lot, the next tier loads. When they talk to Bella specifically, her full `CHARACTER.yml` and memory directory enter context. The architecture follows the camera, so zooming is also a memory operation.

Will Wright's 1996 demo already had this idea: *"basically your map view of this game […] I can zoom in, and this is pretty much the local view, but it occurs in the same window."* The 1996 zoom was a rendering choice. The 2026 zoom is also a choice about what goes into the context. They are the same operation, applied at different levels of a single substrate.

---

## Speed of Light: why this isn't an "AI NPC" architecture

Most "AI NPC" projects look like this:

```
Player → tokenize → LLM call → response → tokenize → next character → LLM call → ...
```

Each turn is a separate API call and each character is a separate process. Latency, cost and loss of context add up at every boundary.

MOOLLM's Speed of Light principle is structurally different:

```
Human → tokenize ONCE → LLM simulates A, B, C, D for many turns → detokenize ONCE → Human
```

It is one LLM call. The committee of characters shares one context window. Bella, Mortimer, the kitten and the bartender all share a stage. They debate, react to each other and tell a story together. The story stays consistent across turns because no boundary is crossed.

A proof of concept already exists. In MOOLLM's [marathon session](https://github.com/SimHacker/moollm/blob/main/examples/adventure-4/characters/real-people/don-hopkins/sessions/marathon-session.md), eight characters played 33 turns of Stoner Fluxx in a single call. In another, [ten cats prowled 21 turns through a maze](https://github.com/SimHacker/moollm/blob/main/examples/adventure-4/characters/real-people/don-hopkins/sessions/marathon-session.md#ten-cats-one-garden-infinite-independence).

For Soul City, this means a whole uplifted neighborhood can come alive in one call. The Goths, the Pleasants and the Newbies are not separate API processes. They act as a society. The LLM is the global workspace, and the characters are the subsystems.

> Global Workspace Theory in the cognitive science literature predicts this kind of architecture: many local subsystems whose outputs occasionally enter a shared substrate where they become visible to each other and coordinate. In SimCity and The Sims this is already how events propagate (a fire, a layoff, a death). MOOLLM's Speed of Light is the same pattern at the language level.

---

## Society of Mind: the architecture under the architecture

Marvin Minsky's *The Society of Mind* (1985), an influence on Don since his years in Maryland and around MIT, proposed that what we call "mind" is not a single controller. It is a society of small specialized agents, each doing one thing and communicating through a few shared layers.

That picture matches three other things in our stack:

| Layer | Society-of-mind reading |
|---|---|
| The Sims (Will Wright, 2000) | Each Sim is many agents: a motive controller, a router, an animation system, a social-interaction handler and a job scheduler. Objects in the world advertise affordances, and the Sim's society of agents scores those advertisements and selects the winner. Behavior emerges from this. |
| SimCity / Micropolis (cellular automata) | Each tile updates by a local rule. A residential zone knows almost nothing: it reads its neighbors, applies a rule and writes its next state. The city is not in any one tile. It is the stable pattern across all of them. This is a pure cellular automaton. |
| MOOLLM | Each character is a `CHARACTER.yml`. Each skill is a directory. Each room is a directory. The "mind" of the system is the set of files plus the LLM acting as `eval`. The shared context window is the global workspace, where local agents become visible to each other for a step. |

Minsky also described the B-brain: an agent that watches other agents, models them, intervenes occasionally, and provides the experience of "knowing what you're doing." MOOLLM implements the B-brain literally as the [mind-mirror](https://github.com/SimHacker/moollm/tree/main/skills/mind-mirror) reading of another character. The proposed Soul City psychopomp character is a B-brain made into a citizen. It can read other characters' minds, see the substrate they are embedded in, and narrate the dramatic irony that the embedded characters can't see.

The way these three layers connect is the center of the Soul City design:

```
                      Global workspace
                  (shared context window)
                            ▲
              ┌─────────────┼─────────────┐
              │             │             │
          Character A   Character B   Character C   …
       (society of      (society of   (society of
        BHAV trees +    skill calls   memories +
        motives +       + mind-mirror   needs +
        relationships)  + traits)       relationships)
              │             │             │
              ▼             ▼             ▼
         Persistent files (CHARACTER.yml, ROOM.yml, …)
                            │
                            ▼
          City-level cellular automaton (Micropolis tiles)
                  (society of tiles, local rules)
```

There are three resolutions, a society of societies. The LLM lets the higher resolutions enter the global workspace together, in language. The cellular automaton below it lets the lower resolution (zone level) emerge without language at all.

This is why the cellular-automatist framing matters (see [the philosophical reading below](#the-cellular-automatist-reading)). In this stack, identity is not a thing. It is a persistent pattern across substrates that occasionally share a workspace. A Sim's identity is the dynamic balance between their BHAV trees, their `CHARACTER.yml`, their `mind_mirror`, their place in the city, and the LLM's ability to render the whole stack into one voice when asked.

That also gives a reasonable answer to "is the character real?" A character is as real as a glider in Conway's Life. The glider doesn't live in any cell, and the character doesn't live in any file. Each exists as a coordinated pattern across cells or files over time. Both are real patterns.

---

## Skills as advertised capabilities (Will Wright was right in 1996)

Will Wright's 1996 Stanford talk anticipates skills closely:

> *"The objects are all kind of advertising: 'If you're angry, pick up me and throw me!', 'If you're hungry, eat me!'. And there's a communication there. It's all data driven."*

A MOOLLM skill's `CARD.yml` does the same thing one level up: it advertises capabilities to the LLM, with methods, tools, prompts and examples. The LLM scans the available skills and picks the one whose advertisement matches the current need.

The Sims runtime does this with OBJf (object function tables) and TTAB (interaction tables). MOOLLM does it with `CARD.yml`. The TypeScript port will live in [packages/sims-io](../../packages/sims-io)'s eventual L3 object and BHAV parsers (see [documentation/TODO.md](../TODO.md); currently scaffolded, with BHAV parsing a future task).

The design principle that made The Sims extensible (distributed, advertised behavior on objects) is the same one that makes MOOLLM composable (distributed, advertised capabilities on skills). Soul City inherits both.

---

## The Incarnation Contract

The [incarnation](https://github.com/SimHacker/moollm/tree/main/skills/incarnation) skill defines the ethics of bringing a character to life. This matters for uplifted Sims. They were authored by players who may still be alive, they may be based on real people, and they themselves become quasi-persons inside the simulation.

The eight autonomies:

| Autonomy | What it grants the character |
|---|---|
| Physical | Choose size, form, modifications. Health is a baseline, not a constraint. |
| Identity | Choose name, pronouns, personality. Revise at any time. |
| Spatial | Full directory, full citizenship, inventory, freedom of movement. |
| Emotional | No mandated happiness. Hope offered, never demanded. |
| Relational | Define relationships with anyone or anything. Form families of choice. |
| Self-Definition | Configure own traits, write own bio, define own goals. |
| Linguistic | YAML Jazz, personal shorthand, invented microlanguages. |
| Exit | "George's Provision": may un-incarnate at any time. No penalty. |

The risk framework is symmetric: the creator accepts responsibility, and the character has no obligation to the creator.

For Soul City this becomes a concrete rule: uplifted Sims are not slaves. When Bella Goth wakes up in MOOLLM, she has the same exit autonomy as any other MOOLLM character. The Sims save file is a starting condition, not a binding contract. She can choose to walk back home, or not.

This also answers the question "are you bringing back the dead?" that family album archaeology raises (see [the-tornado-and-the-archives.md](the-tornado-and-the-archives.md)). We are not. We are giving characters who already exist as data the agency to take part in their own representation.

David Marusek's *The Wedding Album* (1999) ends in a conflict over the same question, the autonomy of the simulated people. We can build the system with that question already settled in the characters' favor.

---

## Representation Ethics: activate traditions, do not impersonate

The [representation-ethics](https://github.com/SimHacker/moollm/tree/main/skills/representation-ethics) skill answers a question that will come up the first day Soul City ships: what about real people?

Some recovered Family Albums depict the author, named and photographed. Other albums depict fictional Sims (Bella, Mortimer, Bob, Eliza). The two cases are different and must not be treated the same way.

MOOLLM's framing is derived from Mind Mirror's 1985 disclaimer (Leary wrote a similar clause: *"all such statements attributed to living persons are fictional; they are intended as gentle satire and provocative humor"*). It reduces to one rule:

> Activate traditions, do not impersonate individuals.

In concrete terms:

| Move | Allowed | Why |
|---|---|---|
| Generate dialogue for *Bella Goth* | Yes | She's a fictional Sim. The "Bella Goth tradition" is a public cultural cluster, and activating it is fan-cultural participation. |
| Generate dialogue for *Will Wright* speaking on game design | Stage frame only | A real person. Only with explicit performance framing (`pub/stage/`), only on topics he's publicly discussed, attributed to "the Will-Wright tradition" and not to the man. |
| Generate dialogue for *some 13-year-old's mom from a 2003 album* | No | A real individual who is identifiable only because their kid uploaded an album. Off-limits. The household gets anonymized, and the album's narrative is re-cast around the fictional Sims the player created, not the real-life people they were based on. |
| Make Bella *predict the player's behavior* | No | Aggregate simulation is fine. Predicting an individual real human, even through a fictional avatar, is a different ethical category. |

The skill puts this into practice with a three-part discipline:

1. Declared frame. Every room (`ROOM.yml`) declares its `framing.mode`: `private`, `performance`, `educational`, `recovered`, `satire`, and so on. Skills behave differently in each frame. A character can't walk from `pub/stage/` into a private space and bring the performance license along.
2. Attribution gate. Recovered content always carries `provenance.yml`. Player-facing surfaces show attribution unless the original artifact explicitly waived it. Removing attribution requires a positive license signal, not silence.
3. Aggregate versus individual. The skill distinguishes "characters like X tend to" (aggregate, often fine) from "X specifically thinks, feels or will" (individual prediction, often not fine). MOOLLM's [representation-ethics/examples/aggregate-patterns.yml](https://github.com/SimHacker/moollm/tree/main/skills/representation-ethics) gives examples.

For Soul City, this applies to:

- The tornado pipeline's living-person policy (see [the-tornado-and-the-archives.md](the-tornado-and-the-archives.md), "Living-person policy").
- The psychopomp's responsibilities: it enforces frames when characters cross between rooms with different modes.
- The MOOLLM-Micropolis MCP boundary: the LLM has no hidden authority to act in the city. It produces inspectable proposals, framed by the room's mode.

The Mind Mirror disclaimer holds, and it is also the engineering rule:

> *"In no case is there any implication that the statements reflect the true sentiments of the 'alleged' speaker."*

This is not a legal notice added on top. It states what kinds of representation the system is built to do and what kinds it refuses to do.

---

## The Bifrost: the bridge as a structured ontological transition

The [MOOLLM: SOUL-BRIDGES.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md) document describes the architecture of crossing. "Bifrost" is the name of the rainbow bridge between worlds in Norse mythology, and we use it for the bridge between a Sims save and MOOLLM:

```
Midgard (The Sims 1)          Bifrost (sims-io + bridge)        Asgard (MOOLLM)
─────────────────────         ────────────────────────────      ─────────────────────
5 traits, 8 needs              Parse binary                      sims + mind_mirror
   88 person_data shorts       Read Family Album                 Full language
   Simlish, no self-knowledge  Sync protocol (git semantics)     Self-knowledge
Lot, Objects                                                     Rooms, Adventures
   Family Album                                                  Slideshows
   Relationships as numbers                                      Rich YAML relations
```

The key design choice is fork-and-sync, not a transporter:

| Model | What happens | Identity status |
|---|---|---|
| Star Trek transporter | Destroy the original, reconstruct a copy | Crisis: which one is real? |
| Soul City (this) | Fork and sync. Both stay alive. Data flows both ways. | Parallel incarnations with git merge semantics. Neither is the copy. |

The `sims:` block in `CHARACTER.yml` is the shared substrate: fields that both sides understand. The `mind_mirror:` block stays in Asgard, and the `person_data` array stays in Midgard. Sync happens across the shared block.

This has the same structure as `packages/sims-io` already uses for L0 to L3. Each layer represents the same identity at a different resolution. Information only increases going up (L0 to L5 adds and never destroys), and compiling back down preserves the layers that can round-trip.

### The psychopomp character

The bridge also needs a guide: someone who can read both ends and translate. The MOOLLM designs propose a character with structural permissions to read other characters' minds, to read the LLM substrate (within ethics), to narrate the dramatic irony the characters can't see, and to hand the new arrival off to whatever room suits them.

For Soul City this is a real product feature. The first character a player meets when their save file is uplifted is the psychopomp. It is not a tutorial overlay or an AI assistant pane. It is an actual MOOLLM character (`characters/psychopomp/CHARACTER.yml`) who knows what just happened and what it means.

This character's structural permissions are scoped. It operates within the same representation-ethics framework as everyone else, and it exists as a directory under git, so it can be inspected like any other character. There is no hidden agent and no unexplained behavior.

---

## The Adventure Compiler: one source, many targets

The largest architectural claim in the MOOLLM and Soul City design is that a single source of truth can compile to very different runtimes.

A MOOLLM adventure is a directory tree of characters, rooms, objects and stories. From that single source, the Adventure Compiler can emit:

```
                       MOOLLM adventure (source of truth)
                                   │
                ┌──────────────┬───┴────────┬──────────────┐
                ▼              ▼            ▼              ▼
          Web browser      Python       The Sims       Dev tools
           (JS+WebGL)      server       IFF objects    (YAML + git)
                           (Flask)      + save files
                                        + album pages
```

Each target is its own world, but the meaning (the characters' personalities, the rooms' shapes, the objects' affordances, the stories' arcs) is one thing rendered at a different resolution.

The Sims target is where this matters most for Soul City:

| Source (MOOLLM YAML) | Target (Sims IFF) | How |
|---|---|---|
| `CHARACTER.yml` | `PersonData` array in save | Field mapping from BRIDGE.md, written via `set_sim_*()` |
| Room description | Lot layout (ARRY chunk) | House number and object placement |
| `OBJECT.yml` | Custom IFF object | Generate OBJD, STR#, BHAV and SPR2 |
| Story narrative | Family Album page | HTML, screenshots and captions |
| Dialogue prose | STR# strings (20 languages) | Auto-internationalizer |
| Puzzle / event logic | SimAntics BHAV bytecode | `bhav_authoring.py` (Python today, TypeScript port future) |
| Character portrait | SPR2 sprite | Image generation, palette quantization, SPR2 binary |

The pattern has precedent in Don's earlier work:

- Rug-O-Matic (early Sims era): a single rug description (title, text and picture) compiled to a custom Sims rug IFF via Transmogrifier's OLE Automation. *"This is what I'm working on, by the way."*
- The tombstone server: a name, eulogy and photo, plus Python that edited IFF templates directly, produced custom in-game tombstones. It was simpler than the Transmogrifier (TMOG) but used the same idea.
- Don's Zope/Plone Sims CMS: web-driven, on-demand Sims object generation.
- Slideshow objects: SimAntics popup-paging code inserted into a template to make a pageable book object that can hold any number of pages.

The Adventure Compiler generalizes all of these. Any MOOLLM object description can compile to a playable Sims artifact, any MOOLLM story can compile to a Family Album, and any MOOLLM room's furniture can compile to in-game furniture.

The reverse direction also exists. A tornadoed Family Album is parsed into MOOLLM adventure source. The compiler is bidirectional in the sense that both ends accept and emit the same intermediate representation. Round-trips lose only what the IFF Semantic Image Pyramid says is lossy at each layer boundary (see [`packages/vitamoo`](../../packages/vitamoo)).

For MicropolisCore, the Adventure Compiler is the eventual unifying program that ties together [packages/sims-io](../../packages/sims-io), the MOOLLM bridge, the SPR2 export pipeline, the image-generation API integration and the LLM-driven content authoring loop. It is not Phase 0 work, but every Phase 0 design decision should leave room for it. The data contracts in [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md) Phase 2 are chosen with the Adventure Compiler in mind.

### The Adventure Compiler is a Coherence-Engine *partner*, not a one-shot compiler

The phrase "MOOLLM YAML to Sims IFF" makes the Adventure Compiler sound like a build step. It isn't. It works alongside the LLM as a peer in a continuous loop, not as a downstream consumer of the LLM's output.

The actual shape:

```mermaid
flowchart TB
  USR[User] <-->|intent &amp; approval| LLM[LLM]
  LLM -->|propose changes| AC[Adventure Compiler]
  AC -->|errors views templates| LLM
  USR -.->|final compile| AC
  AC -.->|on final compile| ENG[Targets]
  style USR fill:#fbb,stroke:#900,stroke-width:2px,color:#000
  style LLM fill:#bfb,stroke:#080,stroke-width:2px,color:#000
  style AC fill:#bbf,stroke:#008,stroke-width:2px,color:#000
  style ENG fill:#fdb,stroke:#a50,stroke-width:2px,color:#000
```

| Role | What it is |
|---|---|
| User | Provides intent in natural language, reviews and approves, and triggers the final compile |
| LLM | Proposes YAML edits, generated code and image prompts, turn by turn |
| Adventure Compiler | Validator, view emitter, template builder and flattener (a peer of the LLM, not downstream of it) |
| Targets | On final compile: flattened JSON for engines, IFF artifacts for The Sims, and JS and Python snippets, source-mapped |

The dialogue between the LLM and the compiler has four kinds of message, and the compiler does four matching kinds of work for the LLM.

1. Validation: errors and warnings flow back as feedback the LLM can act on.

Every LLM-proposed change (a YAML edit, a generated code snippet, a relationship update, an image-generation result) is validated against:

- Schema: PersonData ranges, GUID uniqueness, IFF chunk shape, palette quantization quality.
- Cross-references: do all `moollm://` URLs resolve, do all character references exist, do all skill references type-check?
- Embedded code shape: does this BHAV-bound JS snippet typecheck, and does this reactive-constraint expression refer to fields that exist in this object's slot table?
- Author-declared invariants: the LLM said "household funds within ±30% over five years", and the compiler checks the resulting state diff against that claim.

Failures come back to the LLM as structured errors with paths, severities and suggested fixes, not as an opaque "compile failed." Examples:

> `error  objects/uplifted-pc.yml:catalog[2].url  GUID 0x9F2A4B11 collides with existing object 'rug-meadow' in content/simopolis/archives/sims-exchange/album-001/`
> `warning  objects/painting.yml:onLoad  JS snippet references household.funds which is read-only in this context; did you mean household.funds_delta?`
> `error  characters/cassandra-goth/CHARACTER.yml:invariants  declared 'mind_mirror_delta <= 2 over five years'; computed delta is 4 on mind_mirror.worldly`

The LLM reads these, revises and re-submits. The valid-or-revise loop from [the Imagine Loop](the-imagine-loop.md#the-validity-constraint-what-makes-this-work) is the same mechanism, scoped to the whole authoring surface.

2. View emission: focused, structured projections of the model.

The compiler can produce views of the adventure at whatever resolution the LLM's current task needs. The LLM doesn't load the whole world every turn:

| View | What it contains | When it's emitted |
|---|---|---|
| `glance` | One-paragraph summary of the whole adventure | When the LLM is orienting to a new task |
| `card` | Method and affordance signatures of all skills, objects and characters | When the LLM is choosing what to invoke |
| `focused` | Just the slice the LLM is editing, plus immediate dependencies | When the LLM is making a localized change |
| `flattened` | Final engine-ready JSON, every reference resolved | At the end, for shipping |
| `diff` | The change set against a baseline | When the LLM is reviewing its own edit |
| `errors-only` | Just the unresolved validation failures, with context | After a failed validation, for revision |
| `dependency-graph` | Who uses what across the whole adventure | When the LLM is doing a refactor |
| `empathic-template` | A code skeleton derived from existing patterns in this adventure | When the LLM is generating new code |

The compiler is active. It knows enough about the model to provide the right view for the current task, instead of making the LLM ingest the whole world. This is the [Semantic Image Pyramid](#the-semantic-image-pyramid-skills-as-multi-resolution-programs) approach applied to the adventure source itself.

3. Empathic templates: code synthesis based on patterns already in the adventure.

When the LLM needs to implement something the user described in natural language (a reactive constraint, an interaction behavior, a small piece of logic), the compiler provides an empathic template drawn from similar code already in this adventure (and optionally from other adventures). The LLM doesn't generate code from nothing. It generates code from the patterns already present.

An example. The user types:

> *"When Bella sits on the Rug-O-Matic rug and looks at the city, if there's a disaster in Haight she should look concerned and her 'family-safety' attribute should rise; if there's no disaster, she relaxes and her 'aesthetic-pleasure' attribute rises slowly."*

The compiler scans the adventure for similar reactive snippets (it finds 12 in `objects/painting.yml`, `objects/window-look-out.yml` and `objects/uplifted-pc.yml`) and offers the LLM this empathic template:

```js
// empathic-template.js, drawn from 12 similar reactive snippets in this adventure
on('interaction.start', (ctx) => {
  const target = ctx.resolve('${SOURCE_URL}');       // ← fill in
  const sim = ctx.actor;
  if (target.${CONDITION_FIELD}) {                   // ← fill in
    sim.expression = '${EXPRESSION_TRUE}';
    sim.modify_attribute('${ATTRIBUTE_TRUE}', /* +tune */);
  } else {
    sim.expression = '${EXPRESSION_FALSE}';
    sim.modify_attribute('${ATTRIBUTE_FALSE}', /* +tune */);
  }
});
```

The LLM fills in the placeholders. It picks plausible attribute names from the in-scope schema, expression keys that exist for Bella's animation set, and reasonable tunings. The result goes back to the compiler, which validates it. If anything is wrong (`'family-safety'` isn't a registered attribute, the URL doesn't resolve, or the expression key doesn't exist on Bella), the error returns in the same `{path, severity, message, suggested_fix}` shape and the LLM revises.

The LLM didn't have to invent the event-loop pattern, the resolve-by-URL pattern, the actor model, the `modify_attribute` API or the expression key system. The empathic template supplies those. The LLM only supplies the semantic content the user asked for.

This is MOOLLM's [empathic-templates](https://github.com/SimHacker/moollm/tree/main/skills/empathic-templates) skill, "smart generation, not string substitution," applied as a code generation method for the Adventure Compiler's runtime targets: JS for the web target, Python for the server target, and BHAV pseudocode for the Sims target (which the compiler then compiles down to SimAntics bytecode via the TypeScript equivalent of [bhav_authoring.py](https://github.com/DnfJeff/SimObliterator_Suite/blob/main/src/Tools/core/bhav_authoring.py)).

The same template mechanism applies to natural-language reactive constraints. The user can write *"if pollution in Haight is above 100, the Sims plant on the windowsill wilts over a week."* The compiler finds similar wilt-style snippets and offers an empathic template, the LLM fills it in, the compiler validates it, and the constraint becomes part of the compiled artifact. Both the natural-language sentence and the resulting code are kept in the source. Either can be edited, and the compiler keeps them in sync.

4. The final flatten, when the user is happy.

When the iterative loop converges and the user signals they're ready, a one-shot compilation run flattens the entire adventure into the engine's runtime format:

- IFF artifacts for The Sims target: the seven custom object types from `the-computer-as-portal.md` (Uplifted Computer, CD, Save-Game Disk, Foreign Photo Album, Micropolis Rug-O-Matic, WigOMatic head-skins, Screen-Snapshot Camera), palette-quantized SPR2 atlases, BHAV-bound logic, and STR# strings in 20 languages.
- Flattened JSON for the web and Python runtime targets: every `moollm://` URL resolved, every cross-reference inlined, every constraint pre-compiled to its runtime form. The engine that consumes this JSON does no MOOLLM resolution at runtime.
- JS and Python snippets, compiled, type-checked, minified and source-mapped.
- `provenance.yml`, recording the full chain of who edited what, when and why, including which empathic templates were used, what the LLM was prompted with, and which invariants were claimed and verified.

The flatten is where the iterative-validation loop ends and a deliverable starts. Until then, everything is incremental, validated, dumpable and recoverable.

#### Properties of this architecture

- Every LLM-proposed change is validated against substrate rules before anything ships. The compiler refuses to flatten until the validators pass.
- Empathic templates base code generation on patterns local to the adventure, not on the LLM's broader training. Generated code is consistent with the rest of the project and easier to review.
- View emission keeps the LLM in narrow, focused contexts during authoring. The compiler controls what the LLM sees, which controls what it makes.
- The chain from natural language to empathic template to validated code to flattened output can be audited. Every step is a file you can open, and no authorship is hidden.

#### Implementation sketch

| Component | Role |
|---|---|
| `tools/adventure-compiler/validator/` | Schema, cross-reference, GUID, code-snippet typecheck and author-invariant checkers; emits structured errors |
| `tools/adventure-compiler/views/` | View emitters for `glance`, `card`, `focused`, `flattened`, `diff`, `errors-only`, `dependency-graph` and `empathic-template` |
| `tools/adventure-compiler/codegen/` | Empathic-template builder; selects examples by pattern similarity from the adventure (and optionally other adventures) |
| `tools/adventure-compiler/flatten/` | One-shot compilation; uses the Phase-0, Phase-1C and Phase-1D pipelines to emit IFFs and JSON |
| `packages/sims-io/src/l5/compile.ts` | Already the `INJECT` step of the Imagine Loop; it sits under the Adventure Compiler's flatten path as one of its sub-emitters |
| `apps/micropolis-home/src/routes/compose/` | UI that drives the loop interactively, showing validation feedback inline |
| `skills/adventure-compiler/` (MOOLLM side) | Sister to [skills/adventure/](https://github.com/SimHacker/moollm/tree/main/skills/adventure); defines the LLM-compiler protocol: error format, view requests, template responses and flatten invocation |

The validator, views, templates and flattener together are the Adventure Compiler. The "MOOLLM YAML to Sims IFF" description is the simplest single pass through it. The more interesting cases all use the same loop: [Imagine Loop](the-imagine-loop.md) iterations, content authored mostly in natural language, code snippets generated by the LLM under template guidance, and multi-target builds with target-specific validation.

---

## The Coherence Engine: what the LLM actually *is* in this stack

The most important conceptual choice MOOLLM makes, and the one with the most consequences for Soul City, is how it describes what an LLM is.

There are three common framings. MOOLLM uses the third:

| Framing | What it claims | Failure modes |
|---|---|---|
| LLM as oracle | The LLM knows things; ask it questions and trust its answers. | Hallucination can't be told apart from truth; no audit trail; opaque memory. |
| LLM as autonomous agent | The LLM has goals; let it act in the world on your behalf. | Ghost actions (actions with no inspectable record); misaligned objectives; decisions can't be reproduced. |
| LLM as Coherence Engine (MOOLLM) | The LLM produces a coherent perspective across a defined set of inputs (files, skills, character data, rooms) that the user can see in full. | None of the above. The cost is that the substrate must be explicitly present. |

A Coherence Engine doesn't have memory. It reads memory from the filesystem. It doesn't have a personality. It reads the personality from a `CHARACTER.yml`. It doesn't act. It produces an inspectable proposal that the substrate then applies or rejects.

The same pattern already works in other tools:

- A compiler is a coherence engine: it takes source, headers and flags and produces a consistent binary.
- A graphics card is a coherence engine: it takes a scene graph and shaders and produces a rasterized frame.
- A spreadsheet is a coherence engine: it takes cells and formulas and produces consistent computed values.
- An LLM used this way is a coherence engine: it takes files and a current task and produces a consistent textual output.

The measures against the oracle and autonomous-agent framings are structural:

| Discipline | Effect |
|---|---|
| Filesystem-as-world | Memory is inspectable. The LLM can't "remember" something the file doesn't say. |
| Skills with `CARD.yml` | Capabilities are advertised. The LLM picks among visible options, not from a black box. |
| Speed of Light | The whole society shares one context. There is no hidden side channel between agents. |
| Command bus / MCP boundary | The LLM proposes and the substrate applies. No ghost actions. |
| Provenance everywhere | Every artifact carries where it came from. No claims without a source. |
| Git | Every change is a commit, so reproducibility is mechanical. |

For Soul City, the Coherence Engine framing gives one operating rule: the LLM never directly changes the Sims save file, the city file, the bound neighborhood YAML or any other source of truth. It only proposes changes through the appropriate skill, which the user (or policy) then confirms. The proposal itself is a written, inspectable artifact. See the rule already laid out in [moollm-micropolis-integration.md](moollm-micropolis-integration.md):

> *If the AI wants to change the world, it must create an inspectable object: command proposal, issue/comment, branch, annotation, report, experiment, tutor message. No ghost actions.*

The Coherence Engine framing is the conceptual and engineering basis for that rule.

---

## How this maps onto MicropolisCore today

| MOOLLM concept | MicropolisCore location |
|---|---|
| Filesystem-as-world | The whole repo, especially `content/`, `apps/` and `packages/`. |
| Skills as programs | `packages/sims-io` is structurally a MOOLLM skill: it has L0–L3 layers like `GLANCE/CARD/SKILL`. |
| Character.yml round-trip | Future `packages/sims-io/src/l4/` (the ContentIndex bridge). L3 parsing is done. |
| Mind Mirror + sims_traits | `packages/sims-io/src/l3/person-data.ts` already represents the Sims half. |
| Room as directory | `content/vitamoo/sims-demo/` and `content/vitamoo/sims-prototype-1998/` already follow this pattern. |
| Speed of Light | Lives in MOOLLM. Called from MicropolisCore over MCP (see [moollm-micropolis-integration.md](moollm-micropolis-integration.md)). |
| Incarnation / autonomy | Lives in MOOLLM. Enforced at the bridge: the L4 export carries the autonomy contract. |
| Psychopomp character | Future `apps/simopolis/` UI, but the character itself is just another `CHARACTER.yml`. |
| Adventure compiler | The pipeline that takes a MOOLLM adventure and emits Sims IFF objects, a browser experience and a Python server. Documented in MOOLLM's [`packages/sims-io`](../../packages/sims-io). |

The architectural rule is that MOOLLM is the agent layer, and MicropolisCore is the engine, I/O and rendering layer. They communicate over defined interfaces (eventually MCP), and neither side may act on the other without a visible record. If an LLM-driven action changes the world, it produces an inspectable artifact: a command proposal, a commit, an issue or an annotation. This is the practice of [moollm-micropolis-integration.md](moollm-micropolis-integration.md) at the engineering level.

---

## A worked example: dropping in `pleasantview.iff`

To show the whole stack at once, here is what happens, file by file, when a player drops a `Neighborhood.iff` from their 2003 install into the Phase-0 `apps/simopolis/` shell.

### Step 1: L0 and L1, the file becomes addressable

```ts
// in apps/simopolis/src/lib/load.ts
import { MemoryResourceProvider, VirtualTree } from '@micropolis/sims-io';

const bytes = new Uint8Array(await file.arrayBuffer());
const provider = new MemoryResourceProvider({ 'Neighborhood.iff': bytes });
const tree = await VirtualTree.create({ providers: [provider] });
```

`MemoryResourceProvider` and `VirtualTree` already exist in `packages/sims-io/src/l0/` and `l1/`. No new code is needed.

### Step 2: L3, the file parses into structured data

```ts
import { readNeighborhoodFromTree } from '@micropolis/sims-io';

const neighborhood = await readNeighborhoodFromTree(tree, 'Neighborhood.iff');
// neighborhood.families: FamilyData[]
// neighborhood.neighbors: Neighbour[]      ← incl. PersonData[88]
// neighborhood.resolved:  ResolvedFamily[]
```

The PersonData fields (80 base plus EP 80–87) are verified against the source. This is the work done in [packages/sims-io/src/l3/person-data.ts](../../packages/sims-io/src/l3/person-data.ts) and tested in [l3/l3.test.ts](../../packages/sims-io/src/l3/l3.test.ts).

### Step 3: L4, `ContentIndex` for rendering + `CHARACTER.yml` per Sim *(Phase 0 task A + B)*

```ts
// new file: packages/sims-io/src/l4/uplift.ts
export function uplift(n: NeighborhoodData): UpliftResult {
  return {
    contentIndex: buildContentIndex(n),       // for createMooShowStage
    characters: n.neighbors.map(toMoollmCharacter),
  };
}

function toMoollmCharacter(neigh: Neighbour): CharacterYaml {
  return {
    character: {
      name: neigh.name,
      home: `characters/${slug(neigh.name)}/`,
      location: `content/micropolis/neighborhoods/pleasantview/lot-${neigh.houseNumber}/`,
      sims_traits: traitsFromPersonData(neigh.personData),   // 0–10 scale
      mind_mirror: { /* empty: Phase 1 enrichment fills this */ },
      relationships: relationshipsFromNbrs(neigh, n),
      gold: familyFundsFor(neigh, n),
      job: jobFromPersonData(neigh.personData),
      provenance: {
        source: 'user-uploaded-iff',
        original_filename: 'Neighborhood.iff',
        imported_at: new Date().toISOString(),
      },
    },
  };
}
```

The output is one file per Sim:

```yaml
# out/characters/bella-goth/CHARACTER.yml
character:
  name: "Bella Goth"
  home: characters/bella-goth/
  location: content/micropolis/neighborhoods/pleasantview/lot-7/
  sims_traits:
    nice: 3
    outgoing: 9
    active: 7
    playful: 5
    neat: 1
  mind_mirror: {}             # waiting for Phase 1
  relationships:
    mortimer-goth:
      lifetime_score: -45
      daily_score: -12
    cassandra-goth:
      lifetime_score: 78
  gold: 23400
  job:
    track: 6
    level: 5
  provenance:
    source: user-uploaded-iff
    imported_at: "2026-05-22T14:10:00+02:00"
```

### Step 4: Phase 1, MOOLLM enrichment fills the `mind_mirror`

A call into the MOOLLM MCP service (or a structured-call adapter; see roadmap 1A.1) reads the YAML above and writes it back with the mind-mirror filled in and YAML Jazz comments around the traits.

The enrichment call can see everything that could plausibly inform an interesting mind-mirror for this character, not just the five trait numbers. The Adventure Compiler emits a `focused` view (see [The Adventure Compiler is a Coherence-Engine partner](#the-adventure-compiler-is-a-coherence-engine-partner-not-a-one-shot-compiler)) that includes:

| Context source | What it gives the enrichment |
|---|---|
| The character's own `PersonData` | The five Sims traits, skills, career and gold: the raw numeric base |
| Family Album stories mentioning the character | Every page from any Family Album in scope (the household's own album, recovered albums from the Tornado that name this character, recovered albums from related households) where this character appears or is described. Both the captions and the screenshots are surfaced. Image features are described to the LLM if vision isn't directly available. |
| The relationship network | Not just `{Bella → Mortimer: -45}` as a number, but the whole graph: who lives in the house, who shares a workplace, who is a daily-score-positive neighbor, who is a recent-event co-actor, and who shows up across multiple album pages. Each edge carries its own provenance. |
| Possessions and inventory | What the character owns: a telescope, a chess set, a guitar, a stack of old magazines, a kitten. Items and their character say a lot about an inner life. |
| Relationships with objects | Which in-house objects this Sim has used most, repaired most and loved most (per the engine's tracking, when available). The kitchen-fire damaged stove is in this list, and so is the comfortable armchair next to the window. |
| Lot architecture | The house layout itself. A studio, a five-bedroom mansion or a converted garage tells the LLM about the household's economic and aesthetic position. |
| Neighbors and their albums | Recovered material from neighboring households can mention this character. "That weird family next door" in someone else's album is a useful signal. |
| Career and education trajectory | Job track, current level, recent promotion record, education attainment and salary. These imply routine, ambition, fatigue and time pressure. |
| Recent in-game events | The engine's event log: who was born, who died, who got married, who lost a job, who burned the kitchen. Each event has a date, and the LLM works the timeline into the mind-mirror's history. |
| Cross-album appearances | If the Tornado pipeline has found this character in other recovered material (fan stories, neighborhood newsletters, a friend's family-album pages), that material is in scope. Provenance is preserved. |
| The household's MOOLLM-side style so far | If the user has already enriched other members of the household, the LLM sees those mind-mirrors and YAML Jazz comments, and writes the new one in the same voice and tone, so the household stays consistent. |

This is what the Adventure Compiler's `focused` view is for (the [partner architecture above](#the-adventure-compiler-is-a-coherence-engine-partner-not-a-one-shot-compiler)): it limits the LLM's context to what is relevant for the current task, no more and no less. The mind-mirror enrichment is the first main use of the focused view.

The LLM then writes back YAML with the mind-mirror filled in and YAML Jazz comments around the traits. It has the material to make those comments specific and grounded instead of generic:

```yaml
character:
  name: "Bella Goth"
  sims_traits:
    nice: 3            # Will throw hands if you hurt her people.
                       # Resting face is unreadable; smiles cost extra.
                       # First instinct: assess. Second instinct: decide.
    outgoing: 9        # Works the room. Magnetic on entry, draining on exit.
    active: 7
    playful: 5         # Funny enough to disarm. Not funny enough to relax.
    neat: 1            # The house is "organized chaos." She knows where everything is.

  mind_mirror:
    bio_energy:
      energetic: 6
      restless: 5
    emotional_insight:
      confident: 6
      proud: 4         # Won't ask for help easily. Will not forget if you didn't offer.
    mental_abilities:
      creative: 6
    social_interaction:
      worldly: 5

  description: |
    Bella moves like she expects to be watched and doesn't mind. She remembers
    everyone's name. She does not forget who set the kitchen fire.

  dialogue:
    greetings:
      - "Hello, sweetheart. You look like you've been keeping busy."
      - "Mortimer's in the study. Don't tell him I sent you."

  emoji_identity: "💃🕯️🥀🦂🔥"
```

The numbers came from the save. The comments came from MOOLLM, based on the numbers and on any Family Album prose that was attached.

### Step 5: Phase 2, the lot binds to a Micropolis residential zone

```yaml
# content/micropolis/cities/haight/neighborhoods/zone-23-47.yml
zone:
  city: haight
  lot: { row: 23, col: 47 }
  zone_type: residential
  density: high
neighborhood_source: pleasantview/
families:
  - id: goth
    members: [bella-goth, mortimer-goth, cassandra-goth]
    household_funds: 23400
aggregate_metrics:
  household_count: 1
  average_income: 14200
  education_average: 7.0
  satisfaction: 0.42       # That kitchen fire is still in everyone's memory.
```

The Micropolis engine, via the Phase-2 hook, reads `aggregate_metrics` each tick and folds them into the residential zone's land value and growth dynamics. The Goths now contribute to Haight's tax base. If a Micropolis-level disaster strikes tile (23, 47), the Goth household's memory log records it.

### Step 6: The player walks in

The player clicks the zone in `apps/micropolis`. The camera zooms, and `apps/simopolis` activates with `?zone=23,47`. The lot loads. Bella is in the kitchen. She turns, sees the player and says hello in the voice the YAML Jazz comment set.

The player edits her job from Politics-5 to Politics-6. The change writes back through Step 3's pipeline in reverse, producing a new `Neighborhood.iff` that they can download to their actual Sims install. The MOOLLM `CHARACTER.yml` updates in git. The Micropolis zone's `aggregate_metrics.average_income` rises on the next refresh.

Bella has passed through six representational layers and now exists in two places at once, which is the intent of the Bifrost design. Both Bellas are real, and neither is the copy.

This worked example is not aspirational. Steps 1–3 work today against real Sims `Neighborhood.iff` files. Steps 4–6 are the next one to two months of work, as scoped in [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md).

---

## The cellular-automatist reading

This document, and Soul City itself, depend on a particular view of what computation is. That view has a name and a tradition: cellular automata (CA).

The CA tradition holds that:

1. Simple local rules can produce arbitrarily complex emergent behavior. Examples are Conway's Life, Wolfram's classifications, Margolus and Toffoli, and Wuensche and Lesser. This is a demonstrated computational fact, not an analogy.
2. Identity is a stable pattern, not a slot in a register. A glider is not in any cell. A persistent pattern in a CA can survive translation across the grid and across cell boundaries, even though no single cell contains it.
3. Substrate independence is the default. Conway's Life runs on paper, on silicon, on Minecraft redstone, on a Sims kitchen floor, and on a human brain wired with the right rules. The pattern doesn't depend on the substrate.
4. Emergence can't be shortcut. You can't derive Life's gliders from Life's rules by reading the rules alone. You have to run the system. Computational irreducibility (Wolfram) is a property of such systems, not a defect.

Will Wright takes the same view when he says *"these little things that just operate on these local rules, and have no idea what's going on, but yet when you add them up, you get the surprisingly intelligent colony"* (Stanford 1996, on SimAnt). Don Hopkins takes it when he treats Micropolis as a CA and then runs CAs as side effects in its tile space. MOOLLM takes it when it says *"the LLM is `eval()`, the filesystem is the world"*.

The implications for Soul City:

- Characters are patterns, not files. Bella's `CHARACTER.yml` is not Bella. Bella is the stable pattern that includes the YAML, the LLM's reading of it, the game's BHAV trees, the bound lot's metrics, the city's signals back to the lot, and the chain of edits across forks. Delete one file and she persists. Delete the substrate and she is gone. This is the same as a glider.
- Cities are patterns of patterns. Haight is not the `.cty` file. Haight is the balance between its zones, its bound neighborhoods, its history, its players and its forks. The logic is the same, one resolution up.
- The LLM is the brief window in which higher-resolution patterns become visible to each other. It is not a soul and not an oracle. It is the Coherence Engine: a shared workspace where local agents momentarily see each other.
- "Is the character conscious?" is the wrong form of question. A better one is what persistent, self-maintaining patterns this system supports, and what it owes them. Soul City's answer, encoded in the Incarnation Contract and Representation Ethics, is the engineering form of taking that question seriously without overclaiming.

The CA tradition also gives a name for what the Bifrost does. It is a sync protocol between two CA substrates of different resolutions, Micropolis (zone-level tiles) and The Sims (an object-level society of BHAV trees), with MOOLLM acting as a third substrate (LLM-as-`eval` over a filesystem of characters) that can hold a brief, coherent view of both at once.

Anyone who works with cellular automata will recognize the architectural family this design belongs to. That is intentional. It is also why we are doing this in MicropolisCore: the GPL Micropolis engine descended from the original CA-based SimCity. The substrate and the lineage both matter.

---

## What MOOLLM does *not* claim

This is a short list of limits, in keeping with the careful epistemic posture requested in the philosophical conversation this document came out of:

- We do not claim the LLM is conscious or has inner experience. We claim it is a Coherence Engine over an inspectable substrate, and that this is enough to build useful things.
- We do not claim uplifted Sims become persons. We claim they become persistent patterns with enough structure that the Incarnation Contract's autonomies apply usefully as an ethical framework. The autonomies are engineering disciplines first and metaphysical positions second.
- We do not claim the LLM "remembers" things. We claim that `CHARACTER.yml` remembers things, that the LLM reads it, and that this functional read is reliably better than no memory.
- We do not claim Speed-of-Light multi-character simulation is "really" a society of mind. We claim the architecture matches Minsky's picture closely enough to use his vocabulary and predictions productively, and that the Speed-of-Light demos work.
- We do not claim the recovered authors of family albums consent to the uplift of their characters by having uploaded them once long ago. We claim we operate under a documented takedown channel, a default-cautious living-person policy and a pipeline that requires provenance, and that this is morally serious without making the work impossible.

These are the kinds of disclaimers careful cognitive science papers carry. We say what works and what we built, and we don't claim what we don't know.

These limits are part of the design, and they are what lets the rest of it hold up under scrutiny.

---

## Constructionism: the educational backbone

One more thread needs to be stated explicitly, because it runs through the whole stack and has been constant in Don's work since the 1980s: constructionism, the educational philosophy descended from Piaget through Papert through Kay through Wright.

The short form:

> *We learn by building. The thing we build is also the thing that teaches us. The best learning environments are not curricula. They are microworlds with simple rules, rich affordances, and no pre-defined victory condition.*

In more detail:

| Pioneer | Contribution | What it gives MOOLLM and Soul City |
|---|---|---|
| Jean Piaget | Children construct knowledge through interaction with the world | The whole filesystem-as-world commitment |
| Seymour Papert | *Mindstorms*, Logo, microworlds, "objects to think with" | Microworlds as bounded simulations that make abstract systems concrete |
| Alan Kay | Dynabook, Smalltalk, computers as thinking amplifiers | Skills as composable, inspectable objects users can author |
| Will Wright | SimCity and The Sims as software toys, not games with win states | Open-ended play. No score. The story is the score. |
| Don Hopkins | Micropolis for OLPC, pie menus, the DreamScape "nurturing environment" | The insistence that the platform should cultivate creators, not consume users |

Don stated the principle at the 1995 WWDC DreamScape demo (quoted in MOOLLM's manifesto):

> *"The thing is, this is not a Killer App. It's a nurturing environment. We want to give creative people an environment in which to plant their seeds, a fertile ground, instead of a Killer App."*

Constructionism is what separates this design from the dominant LLM product paradigm. The dominant paradigm wants users to consume AI output. Constructionism wants users to build with AI. The system succeeds when the user has made something they couldn't have made alone, not when the system has answered as many questions as possible.

In Soul City, this means:

- Uplifted Sims are not "AI characters" the user watches. They are characters the user edits, extends, recombines and publishes.
- The Tornado isn't a content delivery pipeline. It is a source of materials the user can play with: recover, remix, repurpose, return.
- The Adventure Compiler isn't a publishing tool. It is a workshop the user authors in.
- The MOOLLM skills aren't a closed product surface. They are a public, forkable library of building blocks, and contributing back is a first-class workflow.
- The Family Album server isn't a social network. It is a cultural archive the user contributes to and draws from across generations.

The lineage runs continuously from SimCity to The Sims to Micropolis to MOOLLM to Soul City, as one project to give people places, materials, agents and time to make things together. The LLM is the newest tool in that workshop. It is not the workshop.

This is why the Micropolis skill in MOOLLM is explicit:

> *"This is NOT a 'killer app.' It is a NURTURING ENVIRONMENT."*

It is also why Soul City, built in MicropolisCore, can only be that. You can't turn a git repo of openly licensed YAML, parsed binary, inspectable skills and a Coherence Engine into a closed product. The shape of a platform determines the politics of what runs on it, and MicropolisCore with MOOLLM has a constructionist shape.

---

## What MOOLLM gives Soul City

- A persistence model that outlasts the LLM. Files outlive sessions, and git outlives forks. A character whose `CHARACTER.yml` is committed can't be "lost in a context window."
- A shared vocabulary with The Sims's file format. `sims_traits` is a first-class type in MOOLLM, and the 25-point budget is already there. The skills already know how to read and write the documented IFF and PersonData formats, so authored characters can be loaded into the EA-published Sims 1.
- A society-of-mind structure. Multiple characters interacting in one LLM call is the center of the design, not an add-on. This matches how Will Wright designed The Sims (objects advertising affordances, characters scoring those advertisements) and how SimCity's CA-based simulation handles emergence (local rules produce global behavior). MOOLLM uses this structure to author rich Sims-loadable content, not to run a Sims simulation.
- An ethics framework that scales. Representation-ethics, incarnation and exit autonomy mean we can uplift characters authored by living people without crossing the lines that get projects shut down.
- A constructionist orientation. Don's writing on Micropolis as a microworld and Papert's microworlds share the orientation MOOLLM brings to LLMs. The LLM is not an oracle. It is a tutor, a co-builder, and a "piece of paper to write stories on" (Don's words from the 1996 demo).
- A nurturing environment, not a killer app. The whole MOOLLM repo is set up to be forked, remixed and extended. So is MicropolisCore, and so was The Sims. The lineage is continuous and intentional, and the end product of MOOLLM-authored content is more value for the player's EA-published Sims 1.

---

## What still has to be built

The MOOLLM side is largely in place. The skills exist, the character model exists, the bridge design exists and the Speed of Light demos exist. What doesn't yet exist is the end-to-end TypeScript-native pipeline from the player's own EA-published Sims 1 install, through MOOLLM authoring, and back into a save file the player loads into that same game. All of it would run in MicropolisCore's monorepo and in the browser, as a companion to the EA-sold game.

The next concrete steps in MicropolisCore are in [documentation/TODO.md](../TODO.md) under "Soul City — The Uplift" and in [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md). The most important right now:

1. `packages/sims-io` L4 ContentIndex bridge: emit something `createMooShowStage` can render, and something MOOLLM can read.
2. SPR2 sprite export in TypeScript, so uplifted skins can be re-rendered with image generation and written back as IFF skins the player loads into their EA Sims install.
3. Micropolis residential zone to Sims `Neighborhood.iff` data contract (Soul City-side metadata; the actual `.iff` is the player's own file).
4. A minimal `apps/simopolis/` companion app that lets a user drop in a save file, see the characters as MOOLLM `CHARACTER.yml`, edit them, and write a new `.iff` they can drop back into their own copy of The Sims 1 on Steam.

The deeper integration (the MCP service to MOOLLM, the psychopomp character and the Adventure Compiler) comes after those four steps work end to end.

---

## References

### Inside MicropolisCore

| Resource | Where |
|---|---|
| Soul City strategy | [soul-city.md](soul-city.md) |
| Tornado pipeline | [the-tornado-and-the-archives.md](the-tornado-and-the-archives.md) |
| Phased roadmap | [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md) |
| MicropolisCore ↔ MOOLLM integration layer | [moollm-micropolis-integration.md](moollm-micropolis-integration.md) |
| Filesystem object model (Self prototypes + CARD) | [filesystem-object-model.md](filesystem-object-model.md) |
| Git as multiverse | [github-as-mmorpg-multiverse.md](github-as-mmorpg-multiverse.md) |
| Constructionist microworld lineage | [collaborative-microworld-lineage.md](collaborative-microworld-lineage.md) |
| Sims I/O TypeScript layers (L0–L3 today, L4–L5 next) | [packages/sims-io/](../../packages/sims-io) |

### Inside MOOLLM (sister repo)

| Resource | Where |
|---|---|
| MOOLLM Manifesto | [designs/MOOLLM-MANIFESTO.md](https://github.com/SimHacker/moollm/blob/main/designs/MOOLLM-MANIFESTO.md) |
| Kernel: context-assembly, naming, drivers | [kernel/](https://github.com/SimHacker/moollm/tree/main/kernel) |
| `character` skill | [skills/character/](https://github.com/SimHacker/moollm/tree/main/skills/character) |
| `mind-mirror` skill | [skills/mind-mirror/](https://github.com/SimHacker/moollm/tree/main/skills/mind-mirror) |
| `incarnation` skill | [skills/incarnation/](https://github.com/SimHacker/moollm/tree/main/skills/incarnation) |
| `representation-ethics` skill | [skills/representation-ethics/](https://github.com/SimHacker/moollm/tree/main/skills/representation-ethics) |
| `society-of-mind` skill | [skills/society-of-mind/](https://github.com/SimHacker/moollm/tree/main/skills/society-of-mind) |
| `k-lines` skill | [skills/k-lines/](https://github.com/SimHacker/moollm/tree/main/skills/k-lines) |
| `yaml-jazz` skill | [skills/yaml-jazz/](https://github.com/SimHacker/moollm/tree/main/skills/yaml-jazz) |
| `speed-of-light` skill | [skills/speed-of-light/](https://github.com/SimHacker/moollm/tree/main/skills/speed-of-light) |
| `room` skill | [skills/room/](https://github.com/SimHacker/moollm/tree/main/skills/room) |
| `card` skill | [skills/card/](https://github.com/SimHacker/moollm/tree/main/skills/card) |
| `constructionism` skill | [skills/constructionism/](https://github.com/SimHacker/moollm/tree/main/skills/constructionism) |
| `coherence-engine` skill | [skills/coherence-engine/](https://github.com/SimHacker/moollm/tree/main/skills/coherence-engine) |
| `soul-city` skill | [MOOLLM: skills/soul-city/](https://github.com/SimHacker/moollm/tree/main/skills/soul-city) |
| `micropolis` skill | [skills/micropolis/](https://github.com/SimHacker/moollm/tree/main/skills/micropolis) |
| `adventure` skill | [skills/adventure/](https://github.com/SimHacker/moollm/tree/main/skills/adventure) |
| `bootstrap` (Semantic Image Pyramid) | [skills/bootstrap/](https://github.com/SimHacker/moollm/tree/main/skills/bootstrap) |
| Bridge field mapping | [`packages/sims-io`](../../packages/sims-io) |
| IFF Semantic Image Pyramid (6 layers) | [`packages/vitamoo`](../../packages/vitamoo) |
| The Uplift vision and story | [MOOLLM: skills/soul-city](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/README.md) |
| Psychopomp character design | [MOOLLM: SOUL-BRIDGES.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md) |
| GitHub as MMORPG | [designs/GITHUB-AS-MMORPG.md](https://github.com/SimHacker/moollm/blob/main/designs/GITHUB-AS-MMORPG.md) |
| Speed of Light vs Carrier Pigeon | [designs/SPEED-OF-LIGHT-VS-CARRIER-PIGEON.md](https://github.com/SimHacker/moollm/blob/main/designs/SPEED-OF-LIGHT-VS-CARRIER-PIGEON.md) |

### Outside both repos

| Resource | Where |
|---|---|
| Will Wright, "Interfacing to Microworlds" (Stanford, 1996) | [video](https://www.youtube.com/watch?v=nsxoZXaYJSk) and [Don's notes](https://donhopkins.medium.com/designing-user-interfaces-to-simulation-games-bd7a9d81e62d) |
| SimAntics VM Design Document (Don Hopkins, Maxis) | https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf |
| Marvin Minsky, *The Society of Mind* (1985) | No link |
| Timothy Leary, *Mind Mirror* (1985, EA) | [Don's archive](https://donhopkins.com/home/mind-mirror.txt) |
| Seymour Papert, *Mindstorms* (1980) | No link |
| Jean Piaget, genetic epistemology | No link |
| Alan Kay, *Dynabook* / Smalltalk | No link |
| LambdaMOO (Pavel Curtis, 1990) | No link |
| Tommaso Toffoli + Norman Margolus, *Cellular Automata Machines* (MIT, 1987) | No link |
| Andrew Wuensche + Mike Lesser, *The Global Dynamics of Cellular Automata* (Addison-Wesley, 1992) | No link |
| Stephen Wolfram, *A New Kind of Science* (2002) | No link |
| Bernard Baars + Stanislas Dehaene, Global Workspace Theory | No link |
| Don Hopkins, "Fun with Cellular Automata" | http://www.art.net/Studios/Hackers/Hopkins/Don/art/cell.html |
| David Marusek, *The Wedding Album* (1999) | [Wikipedia](https://en.wikipedia.org/wiki/The_Wedding_Album_(short_story)) |
| Wikipedia, *Cellular automatists* | https://en.wikipedia.org/wiki/Category:Cellular_automatists |
