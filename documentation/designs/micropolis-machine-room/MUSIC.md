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

Beside the music the city makes, recorded music: pieces by composers who agree to share them, and
any page a player wants to play from. Built as [`@hyperties/jukebox`](../../../packages/jukebox/), a
panel in Micropolis (Infinite Jukebox, beside Sound) and in VitaMoo's sidebar.

- **Our music.** Jerry Martin's album *Be Tonal* (2024): he gave permission by email on 25 December
  2026 to use anything from it. The MP3s are on hyperties.org under `/packs/music/` (put there by
  WWSFF `packages/cabinet/scripts/music-packs-upload.sh`), not in git. What describes them is in
  [`content/music/`](../../../content/music/): an `ALBUM.yml`, a sidecar per track with every musician
  from the album's credits sheet, notes and links to where Jerry sells it, and the cover. While a
  piece plays, the Jukebox shows its cover, its musicians, its note and those links.
  [`JUKEBOX.yml`](../../../content/music/JUKEBOX.yml) is the starting playlist.
- **Any URL.** A field takes a YouTube video or playlist, a Bandcamp embed, an audio file, or another
  page (opened in a tab of its own: most sites refuse to be framed).
- **One player contract** (`MusicSource`): load, play, pause, position, duration, volume, and events
  for playing, paused, ended, waiting and errors. An audio element plays MP3s; YouTube's IFrame
  player plays videos and playlists, going on through a playlist itself; Bandcamp's embed has no
  programming interface, so it is shown, the player presses its play button, and the Jukebox waits
  for them to choose the next piece instead of pretending to control it.
- **The player is in charge.** Play, pause, back, next; in turn or at random; a checkbox on each
  piece. Automatic goes on to the next piece by itself; Manual stops at the end of each piece, and
  plays only what is chosen; either can be switched back at any time.
- **It keeps going.** A piece that says it plays but whose clock has not moved for 15 seconds is tried
  again from where it was, then skipped. Network errors are retried after 2, 4 and 8 seconds. A piece
  that cannot play (gone, or its owner forbids embedding) is skipped with a note saying why. Offline,
  it waits, and picks up when the network is back. After every checked piece has failed in a row it
  stops and says so instead of spinning.
- **The game can interrupt it.** `sharedJukebox().interrupt('pause' | 'duck')` returns a release:
  while held, the music is paused or turned down, and when the last hold is released it comes back as
  it was. For easter eggs' videos and sounds that must be heard.
- **A beat track and a mood track for each piece** (to do). Each sidecar gains what the dancers can
  follow: beat times, downbeats and tempo; sections, where the music changes; a loudness and energy
  curve; and a track of interpretive values (energy, danceability, mood, tension) and events (a drop,
  a break, a new section). The Echo Nest offered such tracks before Spotify bought it, and Spotify's
  Audio Analysis and Audio Features services are closed to new applications, so we make our own:
  - **Tapped first.** Tap along with a piece once while it plays (VitaMoo's beat tap), and write the
    tempo and the first downbeat into its sidecar.
  - **Analyzed offline** for our own albums: Essentia (the MTG's library, in Python, or essentia.js in
    WebAssembly) over each WAV: `RhythmExtractor2013` for beats and tempo, onsets, loudness and
    energy, danceability, key, and its trained models for mood, arousal and valence; written into the
    sidecars, so playing a piece hands the dancers its beats and moods with no analysis in the page.
  - **Live**, for music we do not have files for, only where the page can hear it: Meyda or aubio on
    the audio, once hyperties.org sends cross-origin headers for `/packs/music`. YouTube's audio
    cannot be read by a page at all, so there the beat stays tapped.
  - **Mapped to dancing** in VitaMoo: the beat drives the show's beat; sections change formation or
    choreography; energy drives how far parameters swing; events trigger dance changes, a scramble,
    a burst of spin. The mappings are themselves parameters, saved with a production.
- **Still to come:** one piece per city (a city's sidecar naming its music, and
  `content/micropolis/cities/music.yml` for the bundled ones); playlists of players' own, kept; the
  Jukebox on the command bus, so scripts and the city can drive it.

## The Infinite Jukebox

Named for [Paul Lamere's Infinite Jukebox](https://musicmachinery.com/2012/11/12/the-infinite-jukebox/)
(2012), which played a song forever by jumping between beats that sound alike, using
[The Echo Nest](https://en.wikipedia.org/wiki/The_Echo_Nest)'s analysis (the work of Tristan Jehan,
Brian Whitman and their colleagues). Ours does the same with our own analysis. The ∞ button in the
Jukebox panel turns it on.

Paul built it at the Boston Music Hack Day at MIT in November 2012
([ten years later](https://musicmachinery.substack.com/p/the-infinite-jukebox-10-years-later)).
When the hosted version was shut down, Izzy Dahanela's
[Eternal Jukebox](https://github.com/UnderMybrella/EternalJukebox) carried it on by pairing the
Echo Nest / Spotify analysis with the same song on YouTube, until Spotify ended its audio analysis
service. Ours depends on no service: the analysis is made from the audio with Essentia and kept
beside the music, so it lasts as long as the files do.

- **The jumps are found offline.** [`analyze.py`](../../../tools/music-analysis/analyze.py) measures
  every beat's timbre (MFCCs), harmony (HPCP chroma) and loudness. Two beats can stand in for each
  other when all three are close, they fall at the same place in the bar, and the beats before them
  are close too, so the way into the jump sounds as it would have. The closest 6% of such pairs are
  kept, at most four from each beat, at least eight beats apart. Each beat also gets a color from its
  timbre (its first three principal components), for the map. A piece of Be Tonal has 1,300 to 2,600
  jumps. They are checked in with the rest of the analysis.
- **It plays through Web Audio.** [`infinite.ts`](../../../packages/jukebox/src/infinite.ts) decodes
  the MP3 once into an AudioBuffer (hyperties.org sends CORS headers on `/packs/music` for this) and
  schedules it 2.5 seconds ahead. One stretch of audio plays until a jump; the next stretch starts
  exactly on the beat, crossfaded over 8 milliseconds. Its position is the place in the song, so the
  heads-up display and the dancers follow the jumps.
- **It chooses like a Sim.** At each beat every choice (carry on, or each jump from here) gets a score
  from rules, each with a strength: *stay* (carry on as the piece goes); *jump* (more the longer since
  the last jump, more for a closer match); *novelty* (land somewhere not heard lately); *mood* (head
  for the energy, brightness or danceability asked for, looking 16 beats ahead on each path). Noise
  is added to every score, and one of the best few is picked at random, weighted by score, as The
  Sims picks among its best advertised actions. All of these are sliders under *How it chooses*.
- **Guided by mood.** Set a target energy, brightness or danceability, and it heads for the parts of
  the piece that are like it, staying there while the target holds and shifting when it changes.
- **As long as asked.** Forever, or a length; once that much has played it stops jumping and plays on
  to the piece's own ending. Playing forever, it always takes a jump back near the end.
- **The map** ([`InfiniteMap.svelte`](../../../packages/jukebox/src/InfiniteMap.svelte)) is drawn as
  Lamere's was: the beats round a circle, colored by timbre, each beat's best jump as an arc, the beat
  playing lit, the jumps open from it brighter, the last jump taken in green. Click a beat to go there.

### Any YouTube video, analyzed in the browser [proposed] (Don, 27 December 2026)

Prefab analyses stay on Don's server, beside the music, as now. A person can also make one for any
YouTube video, in their own browser.

- **The analysis in the browser.** `analyze.py` is Essentia: `RhythmExtractor2013`, `MFCC`, `HPCP`,
  `SpectralPeaks`, `RMS`, `Loudness`, `BeatsLoudness`, `OnsetRate`, `Danceability`, `KeyExtractor`
  and `SBic`. Essentia has an official WebAssembly build,
  [Essentia.js](https://mtg.github.io/essentia.js/), with most of these (SBic to check; sections
  can fall back to a novelty curve over the MFCCs). The port is `analyze.py` in a Web Worker, and
  the jump graph (`infinite()`) in TypeScript beside `infinite.ts`. A four-minute song analyzes in
  seconds.
- **The audio is the hard part.** A YouTube player is a cross-origin frame, so the page can't read
  its samples. The ways in:
  1. **The person shares the tab's audio** (`getDisplayMedia` with audio, which Chrome and Edge
     offer for a tab): the song plays through once, the page records what it hears into an audio
     buffer and analyzes it. This takes the song's length, in real time, and it works only in
     Chromium browsers.
  2. **A file the person has**, dropped on the page, for a song they own; decoded by the browser
     and analyzed at once.
  3. **The server fetches it** (yt-dlp) and analyzes it with `analyze.py`, as the Eternal Jukebox
     did. This is fastest for the person, but YouTube's terms forbid downloading, so it stays off
     for public use.
- **Jumps.** The YouTube player's `seekTo` buffers on every jump, so a jump in the YouTube player
  stutters where the Infinite Jukebox wants it seamless. The recorded buffer from way 1 plays
  through Web Audio, with seamless jumps, while the video plays muted beside it for the picture,
  kept in step; the recording stays in the person's browser and is never uploaded.
- **What is kept and shared** is the analysis alone, keyed by the video's id: a few tens of
  kilobytes, no audio. Saved in the browser, and, once a person signs in, shared, so the next
  person who infinitizes that video gets the map at once and only has to record the audio, or
  plays it in the YouTube player with its stutters.

### Next: jukeboxes between jukeboxes (to design)

One piece's jumps are routes within a room. An album's pieces, each with its own map, can be joined
by routes between rooms: points where one piece can hand over to another as a good DJ would, beat
matched and crossfaded.

- **Finding the crossings.** The same per-beat features, compared across pieces, with tempo and key
  taken into account: a crossing needs beats alike in timbre and harmony, keys that sit well together
  (the same, relative, or a fifth apart), and tempos close enough to stretch one to the other over the
  crossfade, which takes Web Audio's playback rate, or a time-stretch for larger gaps. Phrase
  boundaries (every 8 or 16 bars) are the best places to cross.
- **A field of cloverleafs.** The album becomes one graph: each piece a loop of beats with its own
  jumps, and crossings between them like interchanges between highways. The same chooser drives
  around it, with a rule for wanting to change pieces, and the mood target pulling toward the piece
  and the part of it that fits.
- **Maps of maps.** The album's map draws each piece as its own circle, and the crossings as arcs
  between circles.
- **ECG over the topology.** The graph is a simplicial complex: the pieces' parts as regions, the
  jumps and crossings as their joins. [ECG](https://hyperties.org/read/ecg/toward-a-blend-you-can-push/)
  navigation over it means asking for a direction ("more exciting", "calmer") and letting the chooser
  find the route, within a piece or across to another, and the dancers' rigs and concepts steering by
  the same coordinates (see the
  [production numbers design](../vitamoo-production-numbers.md#a-song-as-a-manifold-to-design)).

## The Welcome city

New players start in the world, not on a form: the game opens on a Welcome city, the word
"Welcome" (or "Micropolis") drawn in roads and buildings, centered and playing welcome music.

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
