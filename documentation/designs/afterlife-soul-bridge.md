# The Afterlife Soul Bridge: moving the population of an abandoned game into a living city

Status: design seed (speculative: no code, no committed schedule).
Monorepo: MicropolisCore.
Protocol: [moollm `skills/soul-city/SOUL-BRIDGES.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md). This document is a worked example of that protocol, not the protocol itself.
Companion documents: [`soul-city.md`](soul-city.md), [`federation-peer-games.md`](federation-peer-games.md), [`characters-as-hydrogen.md`](characters-as-hydrogen.md), [`micropolis-role-sheets.md`](micropolis-role-sheets.md), [`moollm-microworld-os.md`](moollm-microworld-os.md).

> *"I want the games to actually be able to have persistent data that can move from one game to another."*
> — Will Wright, Stanford, 26 April 1996

---

## Why this game

Every other peer game in [`federation-peer-games.md`](federation-peer-games.md) has characters
we want to make portable. Afterlife (LucasArts, 1996) is the only one whose basic unit of
population is already a soul.

The player is a demiurge zoning Heaven and Hell for the dead of a nearby planet. Per the manual
it is not Earth but a fictional world of EMBOs, "ethically mature biological organisms" (lead
designer Mike Stemmle marched in the Stanford Band, whose officers have the same initials).
Zones are sins and virtues. The currency is pennies from heaven, power is Ad Infinitum, crime is
bad vibes, dissatisfied residents are lost souls, the late-game buildings (the equivalent of
SimCity's arcologies) are Omnibolges and Love Domes, and the disasters include Heaven's Nose and
the Disco Inferno.

Stemmle's idea was SimCity combined with Dante, played straight: simulation games were being
called god games, so he made one where the player is actually a god. Critics described it as
"little more than a clone of SimCity 2000"
([Richard Cobbett, PC Gamer](https://www.pcgamer.com/saturday-crapshoot-afterlife/)), and that
closeness to SimCity is what makes it practical to bridge. It shipped in 1996, the same year
Wright spoke in Terry Winograd's class at Stanford about data that moves between games.

## Three properties that make it the reference case

1. The way out already exists in the game's story. Afterlife has karma stations and karma
   trains, where souls travel to be reincarnated, if they believe in reincarnation. Since
   reincarnation is already a mechanic in the game, a bridge that takes a soul out of Afterlife
   and puts it somewhere else is consistent with the game's own rules: it uses the same transit
   system with a longer route.

2. Moving things between saves was already possible, by accident. The zoning selection on the
   cursor survives loading a game, so you can select a building in one save or scenario, load a
   different game and place it there. This has been
   [documented as a cheat since the nineties](https://www.cheatbook.de/files/afterl.htm). So
   moving data between saves happened in 1996 as a bug in the interface's state handling, and
   this design is an attempt to do deliberately what that bug did by accident.

3. The saves contain stranded souls. The game is effectively abandonware, with no sequel and
   almost no active community. A blog post that comes up on Hacker News from time to time notes
   it is the only game of its era with no subreddit
   ([To Game For Life](https://togameforlife.wordpress.com/2023/12/09/on-lucasarts-afterlife/),
   [HN discussion](https://news.ycombinator.com/item?id=49719751)). Old drives hold billions of
   processed souls in saves nobody opens anymore.

We treat them as refugees, not inventory, and this sets the approach for the whole bridge. These
souls didn't choose to leave; their world became unreachable while they were in it: a 1996 DOS
program, an undocumented format, no community, no successor. That is displacement, and what a
destination owes a displaced population is
[asylum](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/GLOSSARY.md#borders-migration-and-standing),
not asset recovery. Two rules follow:

- Nobody is lost in transit. The number drained equals the number squirted (moved in). The
  count is an audit: a crossing where the numbers don't match is one where souls were lost.
- Never send a soul back to a world that can no longer hold it. A round trip only makes sense
  where the original game still runs. For this game, assume the trip is one way and design for
  arrival, not for travel back and forth.

Afterlife is also not a walled garden. Nobody locked these souls in; the game aged out, and its
files sit unprotected on the player's own disk. The populations that are really held captive are
on live, account-bound platforms whose terms of service forbid taking data out. That is why an
abandoned game is the right place to build this first. Nothing here requires defeating a
protection measure, because there isn't one.

## Which gate it uses

Afterlife fails the first criterion of a federation peer game as
[`federation-peer-games.md`](federation-peer-games.md#what-we-mean-by-federation-peer-game)
defines it: its souls are not named individuals with traits and relationships. They are
anonymous units in a total.

That doesn't rule it out; it puts it in another category. Afterlife is the reference case for
the hydraulics gate (moving a population as a count) rather than the role gate (moving a named
character into an office):

| Gate | What crosses | Afterlife |
|---|---|---|
| Hydraulics | Population, as a conserved quantity | Yes, this is what it has |
| Role gate | A named character taking an office | No, nobody to name |

The protocol has three operations: `measure` a save, `drain` souls out, `squirt` souls in, and
nothing is created or destroyed by the bridge. The demonstration is simple: `measure` an
Afterlife save, `drain` sixty thousand dead, `squirt` them into a small Micropolis town, and the
town's population and buildings grow.

### The limit, in Micropolis terms

A squirt only simulates growth (or decline) in zones that already exist: the same tile changes
the Micropolis engine makes over time, applied at once. It does not zone new land. If the player
hasn't zoned enough residential, commercial and industrial capacity for the arrivals to live and
work, that is a real limit and the extra people wait; no suburb is built for them. Draining makes
the same edit in the other direction.

This is what separates a bridge from a cheat, and why the feature can be shown on a stream
without the audience feeling misled.

### Where the two gates meet

The most interesting part is what happens after the crowd arrives, because Micropolis zones
already link to Sims neighborhoods through the
[zone-binding scanner](soul-city.md#how-sims-save-files-actually-bind-to-micropolis-tiles):

```
Afterlife save        Micropolis city            Sims neighborhood
──────────────        ───────────────            ─────────────────
60,000 souls    →     zones evolve up      →     one household binds to zone-23-47
(anonymous)           (still statistical)        (named, with a face and a bathroom)
                                            ↓
                                     picks up a role sheet: Mayor, columnist,
                                     three minutes at the public microphone
```

A soul arrives as part of a count and can leave as a named citizen. Hydraulics moves the crowd;
the [role gate](micropolis-role-sheets.md) is where one of them becomes an individual. That change,
from anonymous count to named individual and back, is what this bridge can show best, and no
other peer game we have looked at sets it up as directly.

## Running it in the other direction

Hell is full. Take damned souls out of a Hell save by denomination and create a matching wave of
undead in a life simulation, with a look per denomination, and credit the outcomes back to the
Hell count so the trip goes both ways. The comedy is a supply chain: the Hell save is the
industrial supplier, and a custom content author's set of objects is the small-batch brand on
the label. Where do the zombies come from: artisanal, farm-grown, soil to spike? The target for
scale is the horde size of [They Are Billions](https://en.wikipedia.org/wiki/They_Are_Billions).

Dezombify. The reverse follows directly: every zombie in that horde was a person. Run the bridge
as the cure and move the horde into high-rise apartments. A game about sixty thousand bodies
attacking your walls turns into sixty thousand residents moving into your towers, with success
measured in occupancy.

Both directions conserve the population, and both use the same three operations in opposite
directions.

## Prior art

A deep version of nested simulation was released years ago by a custom content author, not a
studio. SliceCity (Steve Alvey, SimSlice,
[archived](https://web.archive.org/web/*/simslice.com)) put a working, playable miniature SimCity
in a Sims back yard: a real nested simulation, not a prop that plays an animation when clicked.

| | What it is |
|---|---|
| Shallow | An object in one game that "plays" a toy version of another. Decorative. Done many times. |
| Deep | Real simulations nested, with data flowing between them: actual save files linked, emulators run, state carried both ways. |

Everything in this document is the deep kind.

## Technical reality check

| Aspect | Notes |
|---|---|
| Grade | 🟡: an excellent thematic fit, a poor technical fit. The theme is right; the file format is hard. |
| Save format | Undocumented DOS-era binary. No equivalent of SMAPI, ck3-tiger or SimPE (the modding tools for Stardew Valley, Crusader Kings III and The Sims). Reverse engineering starts from nothing, on a set of files nobody has catalogued. |
| Community tooling | Almost none. A FAQ, some forum posts, one enthusiast's blog. |
| Runtime | DOS/Windows/Mac, 1996; it runs today under DOSBox or similar. We don't need to run it to bridge it; we need to read and write its saves. |
| IP position | Abandonware in practice, not in law. The same position as every retro target: refer to the game by name only, work on files the user already owns, never redistribute assets or binaries. |
| First step | `measure` only. Parse a save well enough to report a soul count by zone type, and stop. If that can't be done reliably, nothing after it matters. |

## Open questions

- Does the save store souls as counts per zone, per building, or as one total from which the
  distribution is derived? The answer decides whether `drain` can select by denomination at all.
- Can denomination (the sin and virtue axis) be read from the save, or only from the running
  game? The "debit by religion" idea depends on it.
- Reincarnation is in the game; is it in the file? A karma train counter would fit the theme
  better than any field in any game we have looked at.
- Is there a scenario file format separate from the save format? Scenarios are where the cursor
  transplant cheat becomes useful.

## References

| | |
|---|---|
| Protocol (the two gates, conservation, the limit on squirts) | [moollm `SOUL-BRIDGES.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md) |
| Soul model (souls, minds, organelles) | [moollm `SOUL-MODEL.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-MODEL.md) |
| Why characters come first | [`characters-as-hydrogen.md`](characters-as-hydrogen.md) |
| Afterlife (game) | [Wikipedia](https://en.wikipedia.org/wiki/Afterlife_(video_game)) |
| Critical reappraisal | [Richard Cobbett, PC Gamer](https://www.pcgamer.com/saturday-crapshoot-afterlife/) |
| Cheats, including the cross-save building transplant | [CheatBook Afterlife file](https://www.cheatbook.de/files/afterl.htm) |
| Contemporary review | [GameSpot](https://www.gamespot.com/reviews/afterlife-review/1900-2537845/) |
| Video walkthrough of the mechanics | [LGR review](https://www.youtube.com/watch?v=-azFNwF6fa0) |
| Strategy notes and the 2023 revival | [To Game For Life](https://togameforlife.wordpress.com/2023/12/09/on-lucasarts-afterlife/), [HN](https://news.ycombinator.com/item?id=49719751) |
