# The Computer-as-Portal: Worlds Embedded in Worlds

## How the Sim's PC runs Micropolis, family albums become portable, and save files travel inside save files

Status: Active design  
Monorepo: MicropolisCore  
Companion documents: [soul-city.md](soul-city.md) · [moollm-microworld-os.md](moollm-microworld-os.md) · [the-tornado-and-the-archives.md](the-tornado-and-the-archives.md) · [the-imagine-loop.md](the-imagine-loop.md) · [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md)

> Trademark notice. This project uses Micropolis under the [Micropolis Public Name License](../../MicropolisPublicNameLicense.md) from Micropolis GmbH. SimCity and The Sims are Electronic Arts Inc. trademarks; references are historical or in this project's role as a companion to the EA-published Sims Legacy Collection. No affiliation with or endorsement by EA or Micropolis GmbH is implied.

> Scope. Custom Sims 1 content (IFF objects) produced by Soul City tools and loaded by the user into their own Sims 1 install via documented Maxis mechanisms (BHAVs, STR#, SPR2). See [soul-city.md → Scope and intent](soul-city.md#scope-and-intent) for the canonical positioning.

Terms used below: IFF is the file format of Sims 1 objects and save files. Inside an IFF, a BHAV is a SimAntics behavior routine (SimAntics is the Sims 1 scripting language and virtual machine), STR# is a string table, and SPR2 is a sprite. MOOLLM is the LLM-based microworld system Soul City is built on ([moollm-microworld-os.md](moollm-microworld-os.md)).

---

## The scenario

A Sim sits down at their PC. The screen lights up and the modem dials. The sprite on the screen cycles through a city map, a budget panel, a road being dragged, smoke from a fire, and a monster eating downtown.

The Sim is playing Micropolis, on their Sims-1-era PC, inside the player's EA-published copy of The Sims 1.

The Sim gets up, eats dinner and comes back. Now the same PC shows a different game: the screen cycles through Sims-style screenshots of another Sims save file. It is a family the player downloaded, recovered from a 2003 family album archived on `archive.org`: the Goth household, with Mortimer at the bookshelf, Bella at the stove and Cassandra in the yard. Each Sim in the player's current game can sit down at their own PC and "play" the recovered Goths' lives.

The Sim gets up again and opens the in-game Family Album. There is a new photo: their Sim, at their PC, playing Micropolis. The image was generated when they sat down, and it is now part of the household's saved album.

None of this requires us to write a Sims simulator. It requires us to ship a custom IFF Computer object, and optionally custom CD-ROM objects, custom photo-album books and custom "save game" disks, produced by our content tools and placed in the player's `~/Documents/EA Games/The Sims/Downloads/` directory. The EA-published Sims 1 runs them the same way it has run every custom object the community has made for twenty-five years.

In the game's fiction, the computer in The Sims is already a way into other simulations. This document works out what we can build on that.

---

## The historical chain

The idea is old. This design continues it.


| Year | Event | Relevance |
| --- | --- | --- |
| 1996, Stanford | Will Wright demos Dollhouse. *"I just loaded a SimCity file into here."* Talks about persistent data moving between games as the hobby model. | The two-resolution world (a city and the households inside it). Data portability. The intent was part of The Sims before The Sims existed. |
| 1996, Stanford | Wright also says: *"I could be in here in a 3D point of view, shooting the person on the toilet if I wanted to. Maybe it's a different game player in a different game, but still running off the same server."* | Different games sharing the same data and server. Worlds embedded in worlds via shared data. |
| 2000 | The Sims ships with a Computer object. Real interactions: "Play Game," "Find a Job," "Chat." | The computer as a way into other worlds exists in the EA-shipped game. The runtime is already there. |
| 2000–2003 | Maxis-supported [Transmogrifier](https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf) (Don Hopkins, Maxis) ships. Players author custom objects, including custom appliances with custom interactions. Rug-O-Matic, custom tombstones, custom paintings and custom slideshow objects all ship as community content. | Custom IFF content extending the Sims runtime was Maxis policy, not gray-area modding. |
| 2001 era | A small SimCity runs inside The Sims, in SimAntics: Steve Alvey's [SliceCity](https://web.archive.org/web/20040317155006/http://www.simslice.com/Slicecity.htm#slicecityanchor1) (SimSlice), in the back yard. Don has a working SimCity in a Sims computer object. See [soul-city.md → "The Sims as an ecosystem of tools and content"](soul-city.md#the-sims-as-an-ecosystem-of-tools-and-content). | It has been done before, on the original Sims runtime, by the person who wrote the original Sims VM design doc. |
| 2026 | We do it again at production quality: MOOLLM-aware, driven by screen snapshots, recursive, across multiple save files, with a content authoring pipeline anyone can use. | This document. |


The 1996 demo, the 2001 SliceCity running inside The Sims, and the present design are one project spread over thirty years. Each step is a content artifact for an EA-shipped game, and none of them reimplements the game.

---

## What gets built

Seven custom IFF object types (plus the Character Customization Studio's sub-shops), each a small target of the Adventure Compiler (the Soul City tool that turns a YAML description into an IFF object). All of them are player-installable content in the EA-published Sims 1 install. The Sims object system supports many more surfaces (windows, paintings, boardgames) with the same `moollm://` URL pattern; the seven below are the first set.

### 1. The Uplifted Computer (custom Computer object)

The original Computer object has fixed interactions ("Play Game" plays a fixed animation). The Uplifted Computer is a custom IFF Computer that keeps the Maxis default behavior and adds a catalog of installable apps, read from a list of MOOLLM URLs stored in the object's STR# strings and BHAV constants.

The custom object's structure (all documented Maxis chunk types, no engine modifications):

```
uplifted-computer.iff
├── OBJD        Object definition: name, price, category
├── OBJf        Object function table: which BHAV handles which event
├── STR#  100   "Name": "Uplifted PC"
├── STR#  101   Catalog name + flavor text
├── STR#  200   "Installed Apps" — one string per installed MOOLLM URL,
│               e.g. "moollm://apps/micropolis/  (Micropolis 2.0)"
│                    "moollm://content/cities/haight.cty  (Haight, my city)"
│                    "moollm://content/neighborhoods/pleasantview-fragment/  (The Goths)"
├── STR#  201–209  Per-app description, version, "publisher" (in-fiction)
├── STR#  300+  20-language translations for everything above
├── BHAV  Init     Default screen, idle animation
├── BHAV  UseComputer  Sit, pose, run app-cycle loop
├── BHAV  RunApp_Micropolis
│                 Cycle through screen-snapshot sprites; popup ad
│                 for "the city is growing!" / "fire downtown!"
├── BHAV  RunApp_NeighborhoodPlayback
│                 Cycle through screenshots from another save file;
│                 popup with caption line from that household's album
├── BHAV  TakeScreenshot
│                 Used by ad-hoc interactions to generate a Family
│                 Album page of the Sim using the computer
├── SPR2  500–540 Screen-snapshot sprites:
│                   - Micropolis city map view
│                   - Micropolis fire / tornado / monster events
│                   - Recovered Sims neighborhood scenes
│                   - Custom screenshots for player-authored apps
├── PALT        Standard Sims palette
└── SLOT, TTAB, FWAV, …  Other standard chunks
```

The catalog is data. Adding a new app means appending a STR# line, an SPR2 sprite and, optionally, a BHAV with per-app behavior. The [Adventure Compiler](soul-city-uplift-roadmap.md) produces the whole IFF from a YAML description.

```yaml
# uplifted-computer.yml — Adventure Compiler source
object:
  name: "Uplifted PC"
  base: computer-default                       # inherit standard Sims PC behaviors
  catalog:
    apps:
      - id: micropolis
        url: moollm://apps/micropolis/
        title: "Micropolis 2.0"
        version: "2026"
        publisher: "(GPL release, Micropolis GmbH)"
        sprites: [city-map, fire, tornado, downtown]
        slogan: "Build your city, fight your disasters."

      - id: my-city-haight
        url: moollm://content/cities/haight.cty
        title: "Haight"
        version: "Save: 2026-05-23"
        publisher: "(your city)"
        sprites: [haight-overview, haight-detail-1, haight-detail-2]

      - id: goth-neighborhood-2003
        url: moollm://content/neighborhoods/goth-fragment-2003/
        title: "The Goths (recovered 2003)"
        version: "Archived: 2003-08-14"
        publisher: "(family album, archive.org)"
        sprites: [bella-kitchen, mortimer-bookshelf, cassandra-yard, family-photo]
        provenance: provenance.yml
```

The Adventure Compiler reads this YAML, produces the screenshot sprites (image generation, then palette quantization to SPR2), builds the BHAV table, and writes the IFF to `out/uplifted-computer.iff`. The player puts the file in `Downloads/`. The next time they start Sims 1, the Uplifted Computer is in Buy Mode under Electronics.

### 2. The Custom CD-ROM (custom CD object, like Sims expansion-pack inserts)

A small inventory-sized object that a Sim can pick up. Each CD is one app, that is one MOOLLM URL, packaged as a draggable IFF.

```
goth-album-cd.iff
├── OBJD
├── STR#  100   "The Goths (2003)"
├── STR#  101   "A family album from a long time ago. Insert into a PC to play."
├── STR#  200   "moollm://content/neighborhoods/goth-fragment-2003/"
├── BHAV  Install
│                 When dropped on an Uplifted Computer, this BHAV
│                 reads the URL from STR#200 and registers it into
│                 the Computer's app catalog (via a shared user-data
│                 chunk on the Computer object — same pattern as
│                 the "memory" chunks in the photo album feature).
├── SPR2  …      CD cover art (image-gen from album content)
```

CDs serve two purposes:

- An inventory of installable software. A player's Sim can collect CDs like any other object. A shelf of CDs is a shelf of MOOLLM URLs pointing at content.
- A unit of sharing. A player who uplifts their old city to Soul City can publish a CD object. Another player downloads the CD into their game and "installs" it on their Sim's PC.

### 3. The Save-Game Disk (a CD-shaped save file embedded in a save file)

A specialization of the CD object. A CD-ROM points at software; a Save-Game Disk points at a save file: a Sims neighborhood, a Micropolis city, or a household export. The mechanism is the same: the disk is a small inventory object whose STR# holds a MOOLLM URL.

This makes save files recursive:

> A Sims save file can contain a Save-Game Disk object that references another Sims save file.

Inside the player's game, a Sim can hand a save-game disk to another Sim, drop it on a PC and "load" it, which means the Computer's screen now shows scenes from the save file the disk refers to. The disk represents somebody else's save file inside the game's fiction and can be carried around. Handing it over is an interaction, installing it is a BHAV, and displaying it is a screen snapshot.

> A Micropolis city file can be a Save-Game Disk too, sitting on a Sim's desk, ready to be picked up and inserted into a PC.

The disk is how one save file is embedded in another.

### 4. The Photo Album with Foreign Pages

The Sims 1 already has the Family Album: each household has a photo album the player edits in-game. Maxis designed it to take screenshots and let the player caption them.

Soul City ships a custom Photo Album IFF object, a book with pages that can be turned, modeled on the slideshow objects Don already shipped, that can hold pages from another save file.

```yaml
# foreign-album.yml — Adventure Compiler source
object:
  name: "The Goth Album (1999–2003)"
  type: pageable-book
  pages:
    - image: bella-and-mortimer-wedding.png        # ← real recovered album image
      caption_en: "Their wedding day. Bella wore black."
      caption_fr: "Leur jour de mariage. Bella portait du noir."
      caption_ja: "結婚式の日。ベラは黒を着ていた。"
      # … 17 more languages …
    - image: kitchen-fire-aftermath.png
      caption_en: "The kitchen, the next morning."
      # …
  provenance: archive-org-2003-08-14-snapshot
```

The compiler emits a multi-page IFF book object with SimAntics popup-paging code (the slideshow-object pattern). The player puts it in their game. Their Sim walks up to it, clicks "Read," and pages through another household's photo album, recovered from `archive.org` and automatically translated into all 20 languages The Sims supports.

This is the Sims-save-file-in-Sims-save-file embedding: the current household's bookshelf holds the Goths' album.

The same recovered or generated album content can also appear on other in-game surfaces: TV "channels" cycling the album pages, a multi-photo rug whose top is a grid of album pictures, a wall collage of paintings, a stage backdrop from *The Sims Superstar* that the Sim performs in front of, and so on. See the [`moollm://` URL surface table at the end of §5](#5-the-micropolis-rug-o-matic-rug) for the full set. One Family Album source bundle can produce many classes of object.

### 5. The Micropolis Rug-O-Matic Rug

A custom rug IFF whose top texture is a rendered Micropolis city. The rug carries the city's `moollm://` URL in its STR# data, so it records which city it shows. The rug animates: at slow in-game intervals, its top sprite cycles between a few pre-rendered views of the city (day, night, traffic rush, a disaster). When a Sim uses the "Look at the city" interaction, a SimAntics popup shows a closer view.

This follows Maxis's original Rug-O-Matic (early Sims era, custom rugs via TMOG OLE Automation: title, text and picture). It uses the same pattern and has the same legal standing as Maxis's own supported content tool, and adds image generation or WebGPU rendering for the picture, a MOOLLM URL pointing back to the city, and an animation cycle so the rug changes over time.

```yaml
# micropolis-rugomatic-rug.yml — Adventure Compiler source
object:
  name: "Haight City Rug"
  type: rug
  size: 2x2                                # Sims rug sizes; 2x2, 2x3, 3x4 supported
  source_url: moollm://content/cities/haight.cty
  pattern:
    method: hybrid                         # WebGPU procedural render + image-gen stylization
    palette_constraint: sims-1-rug-palette
    base_view: city-map                    # the canonical render
  animation:
    enabled: true
    frames:
      - { view: city-day,           dwell_minutes: 60 }
      - { view: city-night,         dwell_minutes: 30 }
      - { view: city-traffic-rush,  dwell_minutes: 10 }
      - { view: city-disaster,      dwell_minutes: 5, conditional: "has_recent_disaster" }
    transition: crossfade
  interaction:
    name: "Look at the city"
    bhav: cycle-detail-snapshots           # popup paging through 5–10 closer views
    duration_sims_minutes: 10
  provenance:
    source_save: haight.cty
    rendered_at: 2026-05-23T17:00:00+02:00
    renderer: tile-renderer-webgpu
```

The mechanism is the same as the Uplifted Computer's screen: SPR2 sprites made from real Micropolis renders, and BHAVs cycling them on the rug's top texture. The surface is the floor instead of a screen; the pipeline is the same.

#### "Play SimCity in the carpet"

This rug is a smaller relative of [SliceCity](https://web.archive.org/web/20040317155006/http://www.simslice.com/Slicecity.htm#slicecityanchor1), Steve Alvey's SimSlice object from the Maxis-era Sims community, which put a small, live SimCity, running in SimAntics, inside a Sims object. SliceCity ran an actual simulation in the object via BHAVs. The Micropolis Rug-O-Matic is simpler in mechanism (it cycles pre-rendered snapshots and runs no simulation in the game) but shows more: a real Micropolis city, with all of Micropolis's cellular-automaton-driven complexity, rendered from Micropolis City and loaded onto the rug as a sequence of views.

In Don's words, *"the floor starts playing, and you can play simcity in the carpet"*:

- The Sim walks across the rug. The rug switches between day and night views of Haight.
- The Sim sits on the rug. A popup shows a closer view: a fire in downtown Haight is visible in the rug's pattern.
- The player, watching, opens Micropolis City in their browser and fights the fire, saves the city, re-renders the rug, and puts the new IFF in their Sims install.
- The next time the Sim walks on the rug, the fire is out.

The rug becomes a view, updated by hand, of a city the player is also running in Micropolis City. The Sims engine cycles the rug's sprites, the player keeps the Micropolis city up to date, and the two stay in step through the player's own actions.

The Uplifted Computer shows the city on a screen-sized surface; the rug shows it on a floor-sized surface. A Sim can use both on the same lot at the same time. Will Wright's 1996 demo loaded a SimCity file as terrain under the dollhouse. The Rug-O-Matic puts that terrain inside the dollhouse, on the floor.

The same rendering pipeline supports other surfaces with the same pattern:


| Surface | Object class | Use |
| --- | --- | --- |
| PC screen | Uplifted Computer | The detailed app surface |
| TV screen | Custom TV object | TV "channels" cycling Family Album pages or city views as casual ambient viewing |
| Rug | Micropolis Rug-O-Matic Rug | The ambient living-room surface (single view) |
| Multi-photo rug | Multi-cell Rug-O-Matic variant | A rug whose top is a grid of photo cells, a photo album on the floor |
| Wall painting | Painting (existing object, custom canvas) | A static or cycling view as decor |
| Wall photo arrangement | Multi-painting / collage object | A whole wall composed of many album pages |
| Window-look-out | Custom Window object | The city "outside" the Sim's window |
| Stained-glass window | Decorative variant | Stylized city view as art |
| Boardgame surface | Custom Boardgame object | Two Sims "play" Micropolis together |
| Superstar stage backdrop | Stage backdrop (from *The Sims Superstar* lineage) | A *Sims Superstar*-style stage set whose backdrop is a Family Album page or city view; Sim performs in front of it. (Requires the player to own *Superstar*.) |

One recovered 2003 album can become the Uplifted Computer's catalog, a Foreign Photo Album book, a multi-photo rug, a TV channel and a Superstar stage backdrop, all from the same source bundle. The Adventure Compiler reads one YAML; the compiler target chooses what kind of IFF to emit.

> The Adventure Compiler does more than convert YAML to IFF. It works step by step with the LLM, using a four-message protocol (validation errors, view emission, empathic templates for code generation, final flatten). The object types in this document are emitted by target plugins of the compiler's `flatten` step. The interactive authoring loop, in which a user describes a Rug-O-Matic rug or a WigOMatic wig in natural language and ends up with a working IFF, runs through the same validators and templates. Full architecture: [moollm-microworld-os.md → The Adventure Compiler is a Coherence-Engine partner](moollm-microworld-os.md#the-adventure-compiler-is-a-coherence-engine-partner-not-a-one-shot-compiler).

### 6. WigFabrik / WigOMatic and the Character Customization Studio

These are the most playful tools in Soul City, and deliberately camp. The main shop is the
WigFabrik (Dutch for "wig factory", named in the mixed Dutch-English style of the
Amsterdam-flavored Soul City streets), also called Wig-M-Porium and WigOMatic (a sibling of
RugOMatic in the tool lineage). It is one store with three names: a silly storefront name, a
name that continues the catalog, and a name that credits the engine.

#### ECG: the blending method behind the wig shop

Under the joke is the main demonstration of our reimplementation of Tom Ngo's Embedded
Constraint Graphics (ECG) from Interval Research. The patent,
[US5933150](https://patents.google.com/patent/US5933150), was filed in 1996 and expired around
2016, so the method is free to rebuild. ECG places example poses (and, here, example wigs) at
the vertices of a simplicial complex; you drag features on the drawing and the system solves
for barycentric blend weights instead of making you adjust sliders by hand. That is the right
math for a wig factory:

| Layer | What ECG interpolates | How AI helps |
|-------|----------------------|--------------|
| Mesh targets | Multiple authored head / hair-cap / silhouette meshes at simplex vertices | Optional: generate new target meshes (or delta targets) from prompts; weights stay ECG-solved |
| Texture maps | Multitarget SPR2 / UV atlases blended with the same weights | Image-gen fills target textures + hair patterns; palette-quantize to Sims-1 |
| Weights | Drag bangs / volume / part / curl → solve blend vector (Moore–Penrose of Jacobian, ECG-style) | LLM can suggest weight presets; never replaces the direct-manipulation solve |
| Hair patterns | Strand / part / fringe exemplars as texture (and optional mesh) targets | Gen stylized patterns consistent with Sims masking; resist photoreal drift |

Generating a texture atlas in one step from a prompt remains the fast path, as simple as
RugOMatic. The ECG path takes more work: author or generate a handful of mesh and texture
targets, then shape the result in weight space by dragging the wig. We hope to discuss it with
Tom: it is a public, playful, shippable demonstration of the Interval idea (faces built from
morph targets, as in Faceball, are the related application). The full history, including the
2013 Syntertainment multitarget-head pitch (which already disclosed Tom's prior art), is in
WillWrightShowForFood
[`characters/don-hopkins/tom-ngo-embedded-constraint-graphics-at-interval.md`](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/don-hopkins/tom-ngo-embedded-constraint-graphics-at-interval.md)
and the pair show [`repo-shows/tom-and-golan-ecg-mouther/`](https://github.com/SimHacker/WillWrightShowForFood/tree/main/repo-shows/tom-and-golan-ecg-mouther).
The reimplementation is [`packages/ecg/`](https://github.com/SimHacker/WillWrightShowForFood/tree/main/packages/ecg)
(design stage, no solver yet).

#### Player loop

WigFabrik should be one of the first character-editing rooms players use. Pick a Sim and see
their current head skin. Then either (a) type a wig description, such as *"1950s Hollywood,
platinum blonde, finger waves"*, *"post-apocalyptic mohawk, three colors"*, *"judicial powdered
curls"* or *"flame-orange dreadlocks with little brass bells"*, and image generation fills the
targets, or (b) drag between multitarget examples until the blend is right. The renderer
palette-quantizes the result to a Sims-1 head SPR2 atlas, and the output is a new head/skin IFF
for `Downloads/`. The next time the Legacy Collection loads, the Sim is wearing the wig.

It is meant to be funny. The Sims has always been openly camp: Rug-O-Matic, the deliberately
silly *Hot Date*, *Vacation* and *Superstar* expansions, and, outside The Sims, the
Bloaty-Head-Machine from Theme Hospital, which Don has cited as an ancestor of character
caricature tools. WigFabrik continues in that tone. It is also a serious content tool and the
ECG teaching demo.

The same pattern extends to a whole Character Customization Studio, each shop a small Adventure-Compiler target:


| Shop | What it makes | Underlying mechanism |
| --- | --- | --- |
| WigFabrik / WigOMatic | Hair / wigs / hats / headwear | ECG multitarget mesh+texture blend + image-gen targets; SPR2 head atlas; palette quantize |
| HeadShop | Faces / heads | Same ECG blend on face mesh + SPR2; expression / age targets; image-gen for exemplars |
| CostumeRack | Body skins / outfits / uniforms / cosplay | Body mesh + SPR2 body texture, occasion-specific generation (formal, work, weekend, era) |
| MakeupBar | Makeup / tattoos / scars / age effects | Composite layer on existing head/body SPR2 |
| AccessoryCounter | Glasses, jewelry, prosthetics, pets-as-accessories | Decal layer + custom-object IFFs |
| BodyMod / FelidaeAtelier | Ear/tail/fur mods for furry-style customization (camp included) | Same atlas pipeline, extended slot table |


The shops are MOOLLM-aware craft rooms inside Soul City (`pub/wigfabrik/` / `pub/wigomatic/`,
`WIGFABRIK.yml` / `WIGOMATIC.yml` shop cards, with ambient skills attached). They use the same
`packages/sims-io` SPR2 writer and the same `packages/mooshow` WebGPU re-renderer as the rug,
the album and the camera, plus a shared ECG blend runtime (barycentric weights over mesh and
texture targets) that HeadShop and Faceball also use.

#### The Imagine Loop's style-transfer use case

The [Imagine Loop](the-imagine-loop.md) uses the same machinery for its style-transfer use case at the household level. Imagine an alternate fashion era for the whole Goth household, such as *"the Goths in their 1950s phase"*, *"the Goths in their goth phase"* or *"the Goths in their cyberpunk-fashion phase"*, and the Customization Studio runs on every member. Each character gets a new head and body skin IFF, the album book on the shelf collects before-and-after pictures of the makeover, and the player drops the bundle into their game.

It is also a good path for content recovery (the [Tornado](the-tornado-and-the-archives.md)): recovered 2003-era custom hair and skin content can be re-rendered through WigOMatic to clean it up, regenerated at higher resolution where the original was low-res, and republished with the original author's attribution kept in `provenance.yml`.

The Maxis precedent is direct: the original HeadShop (a Maxis-era face and head customization tool that existed alongside Transmogrifier in The Sims content ecosystem) was the official content tool for character customization. WigOMatic and the Character Customization Studio follow it, and are browser-based, LLM-assisted, palette-correct, careful about attribution, and much sillier. All of them are built on the Transmoogrifier, our modernized successor to Maxis's TMOG (the Transmogrifier), the general IFF-object editor inside Soul City on which every craft shop in this document is built.

```yaml
# wigfabrik-platinum-finger-waves.yml — Adventure Compiler source
object:
  name: "1950s Hollywood Platinum Finger Waves"
  type: head-skin                          # specialization of SPR2 head atlas
  applies_to: female_adult                 # Sims 1 head slot
  source_character: bella-goth             # optional; null = generic
  shop: wigfabrik                          # aka wigomatic / wig-m-porium
  ecg:
    # Tom Ngo ECG reimplementation — patent US5933150 expired ~2016
    engine: multitarget-barycentric
    mesh_targets:                          # simplex vertices (geometry)
      - { id: finger-waves-A, mesh: ./targets/fw-a.skn }
      - { id: finger-waves-B, mesh: ./targets/fw-b.skn }
      - { id: volume-up, mesh: ./targets/volume-up.skn }
    texture_targets:                       # same weights, or linked simplex
      - { id: platinum, map: ./targets/platinum.png, method: imagegen }
      - { id: ash-blonde, map: ./targets/ash.png, method: imagegen }
    hair_patterns:
      - { id: waves, map: ./targets/wave-pattern.png, method: imagegen }
    # weights solved by drag UI; may also ship a baked preset:
    weights_preset: { finger-waves-A: 0.55, finger-waves-B: 0.25, volume-up: 0.20 }
  generation:
    method: imagegen                       # also used to *author* ECG targets
    prompt: "1950s Hollywood platinum blonde finger waves, sculpted, slight side-part, period accurate, painterly style consistent with Sims 1 head sprites at 96x96"
    palette_constraint: sims-1-head-palette
    seed: 42
  variants:
    - { mood: smiling, dwell: default }
    - { mood: serious, dwell: serious-expression }
  provenance:
    generated_at: 2026-05-23T17:00:00+02:00
    generator: openai-image-gen
    intent_ref: ./user-prompt.txt
    prior_art: "Tom Ngo ECG / US5933150 (expired) — credit in shop about"
```

We intend to ship WigFabrik and to invite Tom to talk about it.

### 7. The Screen-Snapshot Camera (back-channel)

A custom in-game Camera object that, when a Sim uses it, takes a Sims screenshot and also writes a metadata file the Soul City companion app reads on the next sync. The metadata identifies the household, the lot, the in-game day and the action being performed.

The companion app uses that metadata to:

- Generate a fuller Family Album page, with an LLM-written caption in the household's voice.
- Optionally publish the page to the Family Album server.
- Optionally send it back as a new screen snapshot into the Uplifted Computer's catalog, for example *"The Goths (your friend's family) — recent photos available"*.

This completes the cycle. A Sim takes a photo of a Sim using the PC. The photo goes out to Soul City, and comes back as a new sprite on a different Sim's PC.

---

## Three embeddings

The brief for this design specified three:

```
                                 ┌─────────────────────┐
                                 │   Sims 1 (EA game)  │
                                 │   = the runtime     │
                                 └──────────┬──────────┘
                                            │
       ┌────────────────────────────────────┴────────────────────────────────────┐
       │                                                                          │
       ▼                                                                          ▼

[1] Sims save embedded in Sims                            [2] Micropolis city embedded in Sims
─────────────────────────────────                         ─────────────────────────────────────
The "Goth Album" book on Bella's                          The "Micropolis" app installed on the
shelf is a custom IFF that contains                       Uplifted Computer; the Sim "plays"
pages from a recovered Goth save file.                    a real Micropolis city by cycling
The Goths exist as pages of a book                        through screen snapshots authored
inside the player's current household.                    from an actual .cty file.

The CD object the kid leaves on the                       The save-game disk for "Haight" the
floor is a MOOLLM URL pointing at                         player built last week sits on the
another household export. Insert it                       Sim's desk; insert it into the PC
into a PC: that save file plays.                          to display Haight on screen.


       ▲                                                                          ▲
       │                                                                          │
       └───────────────────────────┬──────────────────────────────────────────────┘
                                    │
                                    ▼
[3] Sims save embedded in Micropolis
─────────────────────────────────────────
A Micropolis residential zone in apps/simopolis (companion app) is
bound to a parsed Neighborhood.iff. The zone's land value, education,
satisfaction roll up from the bound household. Zoom into the zone:
walk the lot. The aggregate tile is the cover; the household is
the book inside. See the-tornado-and-the-archives.md.
```

Each embedding has the same structure: a small artifact in the outer world that points to the inner world by a URL or path, plus a rendering of the inner world in the outer world's own medium.


| Embedding | Outer world | Inner world | The pointer | The rendering |
| --- | --- | --- | --- | --- |
| Sims-in-Sims | EA Sims 1 household | Another Sims save file | CD / Save-Game Disk / Album book (IFF) | Screen snapshots (SPR2 in the Computer) or pages (SPR2 in the Book) |
| Micropolis-in-Sims | EA Sims 1 household | A Micropolis `.cty` | CD / Save-Game Disk / App on Uplifted Computer / Rug-O-Matic Rug / future window/painting/boardgame | Screen snapshots of the city map, day/night/disaster views, baked to SPR2 |
| Sims-in-Micropolis | Soul City / Micropolis City | A Sims neighborhood file | `zone-<row>-<col>.yml` binding (already designed) | Zoom-in transition to the lot view in Soul City |


The first two are content the player loads into their EA game. The third is internal to the companion app.

---

## The MOOLLM URL scheme

All three embeddings need a small, stable URL scheme. It lives in `packages/sims-io/src/l4/moollm-url.ts`, with a parallel skill on the MOOLLM side. Sketch:

```
moollm://apps/<skill-id>/                       # an installable MOOLLM app
moollm://apps/micropolis/
moollm://apps/family-album-reader/

moollm://content/cities/<city-id>(.cty)          # a Micropolis city
moollm://content/cities/haight.cty

moollm://content/neighborhoods/<id>/             # a Sims neighborhood bundle
moollm://content/neighborhoods/goth-fragment-2003/

moollm://content/albums/<id>/                    # a Family Album bundle
moollm://content/albums/goth-2003-08-14/

moollm://characters/<id>/                        # a MOOLLM character
moollm://characters/bella-goth/

moollm://provenance/<id>/                        # a provenance.yml addressable by id
```

Resolution is local-first:

- If the URL points to something under `content/` in this monorepo, resolve it directly.
- If the URL points to something published to the federated mirror, resolve it via the mirror's REST interface ([roadmap Phase 5](soul-city-uplift-roadmap.md#phase-5--federated-mirror--recurring-sweep-months-ongoing)).
- If the URL points to recovered archive content, resolve it via `content/simopolis/archives/<source>/<id>/`.
- If the URL is unresolved, the consumer (Adventure Compiler, companion app) marks it as unresolved and never makes up content in its place.

Every URL maps to a directory in the monorepo (or in a federated mirror) that contains at least:

- A `MANIFEST.yml` listing the URL's content (name, version, in-fiction "publisher", sprite list).
- A `provenance.yml` (if the content was recovered or shared).
- The content itself: `.cty`, `.iff`, image files, character YAML, and so on.

The URL scheme is how an IFF object inside the EA game refers to content that lives in Soul City. The game does not know what `moollm://` means; it reads the URL as a string from STR# 200 and shows it to the player. When the Adventure Compiler emits the IFF, it has already used the URL to put the right SPR2 sprites and BHAVs into the object. To us the URL is metadata; to the Sim it is flavor text.

---

## Screen snapshots: how the rendering works

The Sims renders the Computer's screen as a sprite: a small region of the object's SPR2 atlas that is swapped while the Sim uses the computer. This is documented Maxis behavior, the same mechanism used by the TV ("watching Action TV" cycles through TV sprites), the painting easel, the slideshow projector, and Don's small Micropolis inside The Sims.

The pipeline:

```
Source content                  →  Generate screen snapshot  →  Bake into IFF
──────────────────────────────────────────────────────────────────────────────
moollm://apps/micropolis/       →  Render Micropolis city    →  SPR2 sprite,
moollm://content/cities/        →    in tile-renderer or         palette-quantized,
  haight.cty                          mooshow at the              embedded in
                                      computer-screen              uplifted-computer.iff
                                      resolution
                                  →  Optional: variations
                                      (zoom, fire event,
                                       budget overlay)

moollm://content/                →  Open the neighborhood     →  SPR2 sprite per
  neighborhoods/                      in vitamoo/mooshow,         household member
  goth-fragment-2003/                 generate WebGPU             or per scene,
                                      framebuffer renders,        baked into the
                                      sample 3–8 key views        Computer's atlas

moollm://content/albums/         →  Use the recovered           →  SPR2 sprite per
  goth-2003-08-14/                    album's own JPG               album page, or
                                      screenshots                    composite into
                                                                     the Photo Album
                                                                     book object
```

The renderer at the screen-snapshot stage is the WebGPU stack that already exists in `packages/vitamoo` and `packages/mooshow`. We are not building a new renderer. We point the existing one at a virtual camera over a framebuffer the size of a Sims PC screen (typically 256×192 or similar) and capture snapshots.

For Micropolis content, the [tile-renderer](../../packages/tile-renderer) package already renders 120×100 tile grids; producing a snapshot the size of the Computer screen is a one-line viewport configuration.

For Sims content, the WebGPU stage behind `apps/vitamoospace` already produces character renders; we sample a few standard poses or animations and palette-quantize them to SPR2.

Integrating LLM image generation (the [skin regenesis](soul-city-uplift-roadmap.md) path) allows more: take a recovered low-resolution album screenshot, upscale it, re-render it in a style consistent with the Sims 1 palette, and write it back as an SPR2 sprite that matches the game. None of that is required for Phase 0 of this feature; raw screenshots already work.

---

## Why the Uplifted Computer suits Phase 1

In [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md), the Uplifted Computer fits this way:

- Phase 0 prerequisites (already scoped): `sims-io` L4, SPR2 export, save-file download, `apps/simopolis` shell.
- Phase 1A (LLM enrichment via MOOLLM): produces the descriptive STR# strings, in-fiction "publisher" text, and 20-language translations.
- Phase 1B (Family Album server): receives the foreign-album content that becomes Photo Album book objects.
- New Phase 1C, Uplifted Computer and CD/Disk/Album content tools: the Adventure Compiler target for the five IFF object types above. It can be produced from YAML, dropped into the player's game, and seen immediately.

The Uplifted Computer is the first player-facing content in the project. Everything before it is infrastructure the player does not see directly; the Uplifted Computer is the first thing they install and use.

It is also the most direct demonstration of the line from Maxis's Transmogrifier to today's tools: a custom IFF object loaded into the player's Sims 1 install, the way Maxis-supported custom content has worked since 2000.

### Implementation outline (concrete)


| Step | Where | Effort | Depends on |
| --- | --- | --- | --- |
| 1. Define `moollm://` URL scheme in TypeScript | `packages/sims-io/src/l4/moollm-url.ts` | 1 day | — |
| 2. URL resolver: local + monorepo + future federated | `packages/sims-io/src/l4/url-resolver.ts` | 2 days | (1) |
| 3. Screen-snapshot renderer: `tile-renderer` to PNG at fixed dimensions | `packages/tile-renderer/src/snapshot.ts` | 2 days | — |
| 4. Screen-snapshot renderer: VitaMoo/mooshow → PNG for character views | `packages/mooshow/src/snapshot.ts` | 3 days | — |
| 5. SPR2 writer (palette quantize + IFF SPR2 chunk authoring) | `packages/sims-io/src/spr2/writer.ts` | 3–4 days | Phase 0 SPR2 reader |
| 6. Adventure Compiler core: YAML → IFF object | `tools/adventure-compiler/` | 1 week | (1)–(5) |
| 7. Compiler target: Uplifted Computer | `tools/adventure-compiler/targets/computer.ts` | 3 days | (6) |
| 8. Compiler target: CD-ROM | `tools/adventure-compiler/targets/cd.ts` | 2 days | (7) |
| 9. Compiler target: Save-Game Disk | `tools/adventure-compiler/targets/savegame-disk.ts` | 1 day | (8) |
| 10. Compiler target: Foreign Photo Album (pageable book) | `tools/adventure-compiler/targets/album.ts` | 4 days (slideshow paging) | (6) |
| 11. Compiler target: Micropolis Rug-O-Matic Rug | `tools/adventure-compiler/targets/rug.ts` | 3 days (rug tilemap + cycling sprites) | (6), `tile-renderer` snapshot |
| 12. Compiler target: WigOMatic + Character Customization Studio (head/body skin atlases) | `tools/adventure-compiler/targets/customization.ts` + sub-shops `wigomatic.ts`, `headshop.ts`, `costume-rack.ts`, `makeup-bar.ts`, `accessory-counter.ts` | 1 week (head + 1 sub-shop first vertical: 3 days) | (5) SPR2 writer, `mooshow` head/body atlases |
| 13. Compiler target: Screen-Snapshot Camera | `tools/adventure-compiler/targets/camera.ts` | 3 days | (6), back-channel |
| 12. Auto-internationalizer pass on all STR# output | `tools/adventure-compiler/i18n.ts` | 2 days | LLM access |
| 14. Soul City UI for authoring + previewing all object types | `apps/micropolis-home/src/routes/compose/` (currently `apps/simopolis/`) | 1 week + 3 days per sub-shop UI (WigOMatic UI is the first vertical) | All of the above |


Roughly 3–4 weeks of work after Phase 0 ships, producing the first content artifact the player can see. That is Phase 1C as defined above.

The simplest first vertical slice is the Uplifted Computer with only the Micropolis app installed (steps 1, 2, 3, 5, 6, 7). It takes about 2 weeks, and the demonstration is easy to describe: *"a Sim playing Micropolis on a PC, inside the EA-published Sims 1, with no game engine modifications."*

---

## What this gives the player

In order of importance:

1. The PC in their game does something new. For twenty-five years "Play Game" has been the same animation; now it can be Micropolis, another household's life, the player's own city, or a recovered 2003 album.
2. Their Sims can share content with each other within the game's fiction. A Sim hands a CD to a friend, the friend installs it, and the exchange becomes part of the household's story.
3. Save files are no longer isolated. The game world can refer to a save file, and other save files can hold a copy of it as a book or a disk.
4. The Family Album has more than one source. Photos of the player's own Sim using the PC sit beside pages recovered from other people's albums, so the household's bookshelf holds work by many authors instead of one.
5. The Micropolis-Sims connection is visible in the EA game itself. The two-resolution world appears inside The Sims, not only in the companion app, which is what Will Wright's 1996 demo described.

---

## What it does not do

For EA's lawyers and anyone evaluating risk:

- It does not modify the EA game. Every custom object is a standard IFF the game already knows how to load. The mechanism is Maxis's, unchanged.
- It does not include any EA assets. No EA sprites, sounds, animations or BHAVs are copied. The Uplifted Computer inherits the default Computer's behaviors through OBJf (a documented Maxis mechanism); it does not embed them.
- It does not redistribute save files. The player's save files are their own. Recovered content carries provenance and a takedown channel.
- It does not claim to be Maxis or EA. The Uplifted Computer's in-fiction "publisher" field states the actual provenance (for example "(your city)", "(family album, archive.org)", "(GPL release, Micropolis GmbH)"), never EA or Maxis.
- It does not replace anything EA sells. The Sims is still the game. The Uplifted PC is a custom Sims object. The Sims 1 (Legacy Collection on Steam) must be installed for any of this to work.

It does not turn The Sims into a different game. It uses The Sims' existing object system as Maxis designed it to be used, as Rug-O-Matic, the tombstone server and the small Micropolis inside The Sims did twenty-five years ago.

---

## References


| Resource | Where |
| --- | --- |
| Soul City overall vision | [soul-city.md](soul-city.md) |
| MOOLLM microworld substrate | [moollm-microworld-os.md](moollm-microworld-os.md) |
| Tornado archive recovery | [the-tornado-and-the-archives.md](the-tornado-and-the-archives.md) |
| Phased roadmap | [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md) |
| Adventure Compiler architecture | [Adventure Compiler](soul-city-uplift-roadmap.md) |
| Slideshow object pattern (precedent for pageable books) | [slideshow objects](soul-city-uplift-roadmap.md) |
| SimAntics VM Design Document (Don Hopkins, Maxis) | [https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf](https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf) |
| Will Wright, "Interfacing to Microworlds" (Stanford, 1996) | [video](https://www.youtube.com/watch?v=nsxoZXaYJSk) · [Don's notes](https://donhopkins.medium.com/designing-user-interfaces-to-simulation-games-bd7a9d81e62d) |
| Transmogrifier (Maxis) | [VM Design Document](https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf) |
| IFF Semantic Image Pyramid | [`packages/vitamoo`](../../packages/vitamoo) |
| Sims I/O TypeScript (L0–L3 today, L4 next) | [packages/sims-io/](../../packages/sims-io) |

