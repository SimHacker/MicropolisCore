# MUSIC: the city plays

Micropolis gets the Machine Room's music engine. The engine is the bus dance from
WillWrightShowForFood: `packages/cabinet/src/dance.ts` scores the notes, and
`apps/ties/src/lib/dance-player.js` plays them. It moves to a shared package, `@hyperties/music`.
Micropolis is its first user outside the computer cabinets.

The city drives the music the way a machine's bus drives the dance:
- what changed in a beat becomes notes;
- the city's numbers become the key, tempo, tension and sung values;
- drawing with a tool plays percussion and chords.

Status: planned, not started.

## What the engine already does

`dance.ts` is pure and has no audio. Its `Dance` class takes these inputs each sixteenth:

- `beat(hits, load, watched, called)`:
  - `hits`: per voice, the keys hit this beat and how hard;
  - `load`: how busy the source is;
  - `watched`: named values;
  - `called`: named routines entered.
- `touch(t)`: a key, press, drag or release.
- `pen(p)`: a pointer position and what is under it.
- `kick(track, tone, weight)`: one event playing a loop track once, in the current chord.

It returns notes, quantized to a scale. A key always plays the same note, so a repeating pattern
is heard as a motif.

Musical features it already has:

- **Styles.** Straight, jazz, lydian, minor, dorian, Bohlen-Pierce, Carlos alpha and others. Each
  style has its own tuning, bar length and graph of chord changes.
- **Tension.** It pulls the harmony away from home and resolves it back.
- **Riffs.** Sunny, techno, industrial, walk: a bar that plays even while the source is idle.
- **Eno tape-loop tracks.**
- **The twist.** An 18-bit word, hashed into skew, echo, gate, octave and instrument changes.
- **Sung values.** A watched name ending `!lo-hi` is sung as a pitch.

`dance-player.js` plays the notes with Web Audio voices, one gain per voice, and ducks under
other audio.

## The package: `@hyperties/music`

It lives in MicropolisCore under `packages/music` until HyperTIES has its own repo. MIT: WWSFF is
MIT too, so nothing changes in licensing.

| From | To |
| --- | --- |
| `packages/cabinet/src/dance.ts` and its tests | `@hyperties/music`: the scoring core, still pure |
| `apps/ties/src/lib/dance-player.js` and `hidden-hush.js` | `@hyperties/music/player` |
| The clock and frame loop in `bus-dance.svelte.js` | `@hyperties/music/clock.svelte` |
| The machine-free controls of `DancePanel.svelte`: style, tempo, loops, mute, twist | `@hyperties/music/MusicPanel.svelte` |

The pieces that stay in WWSFF:
- the Apple ]['s routine table (`APPLE2_CALLS`);
- the PDP-10 and 340 specifics: light pen strokes, display words, `Regions`.

These become a WWSFF module that feeds the engine, as Micropolis's adapter will. WWSFF imports
`@hyperties/music` the same way it now imports `@hyperties/ui`.

The voice picker's move into `@hyperties/ui` is the pattern for this move. Each importer is
changed and the cabinet tests run in the same change.

## What Micropolis feeds it

All of this sits in one adapter in the app, `micropolisMusic.svelte.ts`. It reads the engine's
state and events and calls the engine. It never reaches into the engine's internals.

**Voices and hits, once a beat.** Each voice is a part of the city, and a hit's key is a stable
number, so the same place plays the same note:

| Voice | Hit when | Key | Weight |
| --- | --- | --- | --- |
| Residential | A residential zone grows or shrinks | Zone position | Size of the change |
| Commercial | The same, for commercial | Zone position | Size of the change |
| Industrial | The same, for industrial | Zone position | Size of the change |
| Traffic | A road's traffic density changes band | Road segment | Density |
| Power | Power reaches or leaves a zone | Plant | Zones changed |
| Services | Police, fire, roads funding effects change | Service | Effect |

**Watched values, sung or looped.**
- Population, sung across its range.
- Funds, which drop in pitch as money runs low.
- The R, C and I demand valves, three voices whose interval shows the balance.
- The tax rate.
- The city score.

**Load and tempo.**
- Simulation speed sets the tempo: paused holds the chord, slow is 72, fast is 132, and so on.
- The engine's work per tick sets `load`, which drives the drums.

**Style and tension.**
- The city's state picks the style:
  - prosperity and a rising score: major;
  - crime and pollution above their thresholds: minor or phrygian;
  - a disaster: the octatonic walk until it ends.
- Tension follows the worst problem in the evaluation, so the harmony leaves home as a problem
  grows and resolves as it is fixed.

**Events as kicks.**
- Notices, disasters, a new year, the budget, a milestone population: each is a track played once
  in the current chord.
- The sound effects in `micropolisSound.svelte.ts` stay as they are. Kicks add to them; they do
  not replace them.

**Drawing.**
- Every tile a tool changes is a drum hit:
  - roads and rails a closed hat;
  - zones a kick;
  - the bulldozer a snare;
  - water and refusals a rim click.
- A stroke held down builds a chord. Each new tile adds the next chord tone, and the chord
  resolves on release.
- The tool's price sets the weight.
- Chalk, when it exists, plays the pen's own instruments (harp, lead, bell, tom), which the engine
  keeps apart from the city's voices.

**Players.** In multiplayer each player's tool plays from their side of the stereo field.
Everyone hears everyone's building.

## Controls

- A Music node in the outliner, and the same `MusicPanel` in the sound settings:
  - on or off;
  - volume;
  - style (Auto follows the city);
  - tempo (Auto follows the speed);
  - mute per voice;
  - loops;
  - the twist word.
- Settings persist like the sound and voice preferences.
- Commands on the bus (`music.style`, `music.mute`, `music.twist`), so scripts, recordings and
  other players can drive the music like anything else.

## Order of work

1. Move the engine into `@hyperties/music`, with its tests. WWSFF imports it. The cabinet suite
   stays green, and the bus dance sounds the same in the computer cabinets.
2. Write the Micropolis adapter with the watched values and tempo from speed. Test it in a
   headless browser by stubbing the player and checking the notes for a known city.
3. Add hits from the engine. This needs the engine to report zone growth and traffic bands. Those
   are binding gaps, listed with the others in `CURRENT-STATE.md`.
4. Drawing percussion and chords.
5. Style and tension from the evaluation, and kicks from events.
6. The Music node and panel.

## Recorded music: the Jukebox

Beside the music the city makes, recorded music: pieces by composers who agree to share them
(Jerry Martin and Juho Hietala have been asked), and any page a player wants to play from.

- **One piece per city.** A city's sidecar (`city.yml`, snapshot.ts) names its music:
  `music: { track: <id> }` for a piece we have, or `music: { url: <page> }` for anything else.
  The bundled cities have no sidecar of their own, so `content/micropolis/cities/music.yml`
  names theirs: welcome music for the Welcome city, and each scenario its own (dull Dullsville,
  the bombing of Hamburg, monster music for Tokyo). A city with none plays the Jukebox's choice.
- **The Jukebox panel** (not "Music"):
  - Every piece we have, with its composer and a link to them, each with a checkbox, all on to
    start. The Jukebox plays the checked ones in turn or at random.
  - The city's own piece plays first when a city loads.
  - **Play from a page:** a field for any URL (Bandcamp, YouTube, SoundCloud, a radio station).
    It opens that page in a browser panel and lets it play. Players can keep a list of their
    own, which join the Jukebox with checkboxes like the rest.
  - Many sites refuse to be shown inside another page. Those open in a tab of their own instead;
    YouTube and Bandcamp offer embeddable players, and those are used where the URL allows.
- **No playlists yet**: one piece per city, and the Jukebox's list.
- **Where the files live** follows each composer's terms: in the repo if their license allows it,
  otherwise only on the game's own server, fetched by the game and not linked for download.

## The Welcome city

New players start in the world, not on a form: the game opens on a Welcome city, the word
"Welcome" (or "Micropolis") drawn in roads and buildings, centred and playing welcome music.

- `about.cty` is a placeholder for it; a better one is to be built.
- The panels at the start are a start stack: new random city (with a preview), the scenarios with
  their pictures, the player's saved cities, open a file, the level. A big **Play** closes the
  start stack and opens the play stack (the panels open now: speed, demand, graphs, notice,
  messages, the map). Stacks are already named JSON (`stack.svelte.ts`), so this is two stacks.
- It replaces the start screen listed under PANELS.md's Next.

## Left open

- Whether hits come from the engine as events (a callback per changed zone) or from diffing the
  map once a beat. Diffing needs no engine change but costs a scan.
- How loud the music should be against the sound effects by default.
