---
name: micropolis-game
description: The saved Micropolis game package, a zip whose MICROPOLIS-GAME.yml is an instance of this skill. Use when reading, writing, or extending saved games, recorded play, snapshots, or the journal.
license: MIT
tier: 2
inherits: [micropolis]
related: [micropolis, micropolis-command-bus, moollm]
tags: [micropolis, save-file, game, snapshot, recording]
---

# Micropolis Game

> *"A city, and how it was being played."*

## What it is

A city file (`.cty`) keeps the city and nothing else: the map, the money, the history, the
options. A Micropolis game keeps everything about how it was being played as well. Download
Game in the City panel writes one; Open file reads one back and puts the interface back as it
was.

A game is a zip:

| File | What it is |
| --- | --- |
| `MICROPOLIS-GAME.yml` | The instance of this skill: what the game is, the city's facts, the interface, the music, the messages so far |
| `city.cty` | The city, the standard SimCity file (27,120 bytes) that any SimCity or Micropolis plays |
| `city.mop` | The same, with each tile's tile set after it, as this engine saves it |
| `recordings/` | Recorded play: the command bus's tapes (to come) |
| `snapshots/` | Snapshots of the city as it went (to come) |
| `journal/` | The city's journal (to come) |

Download City writes `city.cty` alone, for any other SimCity.

## The instance

`MICROPOLIS-GAME.yml` says what it is the MOOLLM way: it `inherits` this skill and its `type` is
`micropolis-game`, so any tool or character that knows the skill can read it.

```yaml
inherits: [skills/micropolis-game]
type: micropolis-game
version: 1
id: 6f1c...            # kept across saves of the same game
name: Haight
saved: 2026-12-23T19:30:00.000Z
saved_by: Micropolis City - Don Hopkins' Web Edition
city: { file: city.cty, tiles: city.mop, year: 2001, month: 3, population: 52000, funds: 991041, score: 512, level: 0 }
music: null            # the city's own music, when the Jukebox comes: { track: ... } or { url: ... }
ui:
  view: { panX: 60.5, panY: 48.2, zoom: 1 }
  tool: road
  speed: normal
  paused: false
  tile_set: 0
  overlay: traffic
  panels: { format: micropolis-stack, ... }   # open panels, their order and heights
  tool_palette: { shown: true, width: null }
messages:              # the latest 500
  - { year: 2000, month: 11, index: 21, text: "A Monster has been sighted!!", x: 65, y: 50, important: true }
recordings: []         # [{ file: recordings/....json, title, ticks }]
snapshots: []          # [{ file: snapshots/..., tick, title }]
journal: []            # [{ tick, kind, text, by }]
```

## Rules

- Unknown fields and files are kept when a game is read and saved again, so newer editions and
  other tools can add to a game without older ones losing it.
- Sound settings are the player's own; a game does not carry them.
- `city.cty` stays standard. Anything this edition adds goes beside it, never inside it.

## To come

- **Recorded play.** The command bus already records every command with the simulator's tick
  (`CommandLog`); a recording is that tape as `recordings/<name>.json`, listed under
  `recordings`, and can be played back from the city as it was when it began.
- **Snapshots.** The city at moments along the way, each a Machine Room snapshot as it is
  (`snapshots/<tick>/`: `SNAPSHOT.yml` and `programs/micropolis/`), listed under `snapshots`, so
  a game can be rewound or branched, and the room's snapshot shelf reads them directly. Between
  two snapshots, a recording replays the commands. How games, snapshots and cartridges fit, and
  how one city moves from the play page into the Machine Room: CABINET.md in
  documentation/designs/micropolis-machine-room.
- **The journal.** Messages, votes, chat and players' notes by tick, under `journal`.

## Code

- Format: `apps/micropolis/src/lib/gameFile.ts`
- Gathering and putting back the interface: `apps/micropolis/src/lib/gameState.svelte.ts`
- Zip: `apps/micropolis/src/lib/zip.ts`
- The City panel: `apps/micropolis/src/lib/panels/CityBody.svelte`
