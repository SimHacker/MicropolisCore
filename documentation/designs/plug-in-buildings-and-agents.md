# Plug-in buildings and agents

New buildings, zones and moving things for Micropolis, added without changing the engine: made by
players, teachers, kids in Snap!, or other games, and loaded from a file or from anywhere on the web.

The classic game is closed. Its 960 tiles fill one fixed tile sheet, its buildings are hard-coded in
C, and its moving things (train, helicopter, plane, ship, monster, tornado) are a fixed list. My
Python version had plug-in zones and agents. One of them was a huge PacMan who followed the roads
eating traffic. This page is how those come back in the TypeScript version, and how they reach further.

## What a plug-in is

Three kinds, sharing one way of being described and loaded:

- **A building or zone**: a footprint of tiles, how it looks (frames, animation), and what it does:
  what it costs, what it needs (power, a road, water), what it gives (jobs, homes, power, land value,
  pollution, crime), how it grows or decays, and what can be done with it (its pie menu, as objects in
  The Sims advertise what they offer).
- **An agent**: something that moves over the map with its own rules: a train, a tornado, a monster,
  a tour bus, PacMan, a protest march.
- **An effect**: a disaster or an event that changes tiles: a fire that spreads along roads, a flood
  that follows the land's height.

## Tiles: composed, not fixed

A plug-in brings its own tiles, so the tile sheet can't be fixed. The renderer composes the tiles it
needs from several sources: the classic 960, a tile-set pack, and each plug-in's frames. Each map
cell's set comes from the mop buffer (see
[map-compositing-and-measurement.md §2.5](map-compositing-and-measurement.md#25-tileset-packs-mop-mixing-and-per-set-sprites)
and the tile-set packs in [renderer-plugin-roadmap.md](renderer-plugin-roadmap.md)). A plug-in's tiles
get numbers when it loads, so two plug-ins never collide. Saves record which plug-in and which frame
a cell shows, not the number it happened to get that session.

[GlobalCity](https://github.com/evert/globalcity) does a version of this already: its tile sheet is
the original 960 Micropolis tiles followed by its own (a city hall drawn in the Micropolis palette,
and more), and its client recolours tiles per biome in the browser. If both projects describe added
buildings the same way, a building made for one could be built in the other.

## A building from a URL

A plug-in is a manifest: a JSON file anyone can host, with its art beside it.

```json
{
  "id": "https://example.org/micropolis/bike-shop/",
  "name": "Bike shop",
  "version": "1.2.0",
  "by": "A. Builder",
  "license": "CC-BY-SA-4.0",
  "footprint": [2, 2],
  "art": { "sheet": "bike-shop.png", "frame": [16, 16], "frames": { "built": [0, 1, 2, 3], "night": [4, 5, 6, 7] } },
  "zone": "commercial",
  "costs": 400,
  "needs": ["road", "power"],
  "gives": { "jobs": 6, "landValue": 2, "traffic": -1 },
  "pie": ["query", "fund", "look inside"]
}
```

Its address is its identity, so a building can be shared by pasting a link, and the art can change
(a new season's frames) without a new release of the game. The sprite manifest in
[SB-01](playable-pie-publishing-cauldron/playbooks-sprites/SB-01-manifest-schema.md) and
[the sprite overlay atlas](playable-pie-publishing-cauldron/SPRITE-OVERLAY-ATLAS.md#json-manifest-per-sprite-kind-per-tileset-pack)
is the same idea for sprites; buildings extend it.

What loading one must get right:

- **Behaviour is data or a script, never arbitrary code.** The numbers above cover most buildings. A
  building that needs real rules gets them as a Snap! script (below), which runs in Snap!'s sandbox
  and talks to the city only through its commands. Nothing from an unknown address runs as JavaScript
  in the page.
- **Pinned versions.** A city records each plug-in's address, version and a hash of its manifest and
  art. Multiplayer needs every player to simulate the same thing
  ([lockstep-multiplayer.md](lockstep-multiplayer.md)), so a city opens with the versions it was made
  with, and updating a plug-in is a choice, not something that happens when its author changes a file.
- **Offline and gone.** Plug-ins are cached with the city, so a city still opens when the address no
  longer answers.
- **Credit.** The manifest's author and licence travel with every city that uses it, and the query
  pie shows them.
- **Proposals.** In a shared city, building something from a plug-in is a proposal like any other big
  building ([collaborative-microworld-lineage.md](collaborative-microworld-lineage.md)): the bouncing
  building above its shadow, then the vote.

## Agents programmed in Snap!

Snap!'s sprites are already agents: they move, sense, clone themselves and inherit. Given blocks for
the city (see [the Snap! plan](micropolis-machine-room/IDEAS.md#jens-mönig-and-brian-harvey-snap) and
[disasters from Snap!](micropolis-machine-room/CABINET.md#disasters-from-snap-commands-built-tiles-next)),
a kid writes an agent the way they'd write a Logo turtle.

PacMan, as the Python plugin did it:

1. Follow the road you're on.
2. At an intersection, look down each road as far as you can see (a few tiles).
3. Turn toward the road with the most traffic.
4. Eat the traffic on your tile, and score a point for each car.

The blocks it needs: "road at x, y", "traffic at x, y", "set traffic at x, y", "move to tile", and
a score. The same blocks make a tornado that follows the wind, a monster that heads for the most
pollution, a parade that blocks traffic, a snow plough, or a train that runs a timetable. Every agent
is a script the kid can read and change, which is Alan Kay's point about SimCity: players should be
able to see the model and change it, not only play it.

## Plug-ins worth making first

Some show off the machinery; some are about cities as people think about them now:

- **Bike lanes**: a road variant that carries less traffic but adds no pollution, and raises land
  value along it.
- **Parking**: commercial zones that need parking lots, which take land and lower land value, so
  players see what parking costs a city.
- **Mixed-use zones**: homes over shops, a zone that grows both.
- **PacMan** and **the parade**: agents, in Snap!.
- **A city hall, a library, a school**: civic buildings with roles attached
  ([micropolis-role-sheets.md](micropolis-role-sheets.md)).

## Order of work

1. Plug-in tile numbering in the composed sheet, and saves that record plug-in and frame.
2. The building manifest, loaded from a file, with data-only behaviour.
3. Loading from a URL, with pinned versions, caching and credit.
4. The city blocks for Snap!, then agents: PacMan first.
5. Agree a manifest with GlobalCity, so buildings move between the two.
