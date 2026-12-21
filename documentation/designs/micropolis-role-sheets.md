# Micropolis role sheets (mayor sheets)

Status: active design.

Premise: Micropolis does not (yet) represent individual people inside the city simulation. It does import and export characters, meaning real players and simulated agents, that fill roles. A role is a slot with a defined set of tools and responsibilities. Any character can fill it, and the character's experience goes with the character when it leaves.

In MOOLLM terms, a role sheet is a game organelle under a soul: a part of the character kept in the game's own format, at the same grain as a Sims family album sheet or a Crusader Kings III character. See [SOUL-MODEL.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-MODEL.md) and [CHARACTER-ENDOSYMBIOSIS.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/CHARACTER-ENDOSYMBIOSIS.md).

This document is the role gate, implemented. The upstream protocol uses that name: a city simulation has no individuals to receive, so a named character crosses in as an office rather than as a resident. The scope of the office can range from mayor down to three minutes at the public microphone. Everything below applies that gate to one specific city simulation. Protocol: [SOUL-BRIDGES.md, The role gate](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md#3-the-role-gate-entering-a-game-that-has-no-individuals).

Companions: [collaborative-microworld-lineage.md](collaborative-microworld-lineage.md) (roles section), [cua-computer-use-agents-and-simplifier.md](cua-computer-use-agents-and-simplifier.md), [family-album-as-storymaker.md](family-album-as-storymaker.md), [github-as-mmorpg-multiverse.md](github-as-mmorpg-multiverse.md), and moollm [`skills/micropolis/artifacts/unfulfilled-dreams.yml`](https://github.com/SimHacker/moollm/blob/main/skills/micropolis/artifacts/unfulfilled-dreams.yml).

---

## The gap

The classic SimCity and Micropolis loop gives you tools (zone, bulldoze, budget, disasters) and an abstract "you are the mayor." It has no persistent person who was the mayor of Foobaropolis, learned something there, and later shows up in The Sims with a photo album titled "My time as mayor."

MultiPlayerIdeas already named the political cast (mayor, treasurer, planner, builder, reporter, god) as roles that could be granted. GitHub teams and permissions cover the permission half. This document covers the other half: the character, its experience and its history.

---

## Roles are sockets; characters plug in

A role is called a socket here because it has a fixed shape: the tools and responsibilities are defined by the role, and any character can occupy it.

| Layer | What it is |
|-------|------------|
| Tool or tool cluster | Bulldozer, zone paint, budget panel, query, disasters, map overlays, and so on |
| Role | A named responsibility that owns one tool or a cluster: mayor, architect, bulldozer driver, zoner, city council, journalist, newspaper writer, blogger, photographer, data analyzer, GitHub issue creator, responder, implementor or reviewer |
| Character | A real player or simulated agent (a MOOLLM soul, an adventure-4 citizen, an imported Sim) that occupies a role for a tour of duty |
| Role sheet (a mayor sheet when the role is mayor) | The organelle: tenure, skills earned, album pages, city references, exportable YAML |

Any character can fill any role its consent and permissions allow. Swapping characters does not rewrite the city. It changes who is accountable for the city's decisions and whose album collects the screenshots.

```
character/                    # soul (portable identity + history)
  micropolis/                 # organelle: do not flatten into Sims sheet
    ROLE-SHEET.yml            # current + past tenures
    album/                    # family-album cards: "My time as mayor of Foobaropolis"
      01-inauguration/
      02-first-fire/
      ...
    cities/
      foobaropolis.yml        # pointer + stats snapshot, not the whole save
```

---

## Experience that carries over

Experience here is not an XP bar for its own sake. It is a record of craft that other games can read:

- Cleared a flood while keeping the residential, commercial and industrial (RCI) demand balanced
- Ran a rezoning fight through city council (proposal, vote, merge)
- Filed and closed GitHub issues that became real map edits
- Photographed disasters for the paper; the captions later became album cards
- Reviewed a student mayor's pull request timeline and left a teaching comment

That experience travels with the character to other games and shows (Sims job nostalgia, a Repo Show guest credit, an adventure-4 resume). Micropolis keeps its own organization of the data. We sync history and don't merge schemas. See [endosymbiosis](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/CHARACTER-ENDOSYMBIOSIS.md).

---

## Family album as tenure record

Screen snapshots of city events go into the character's album. This is the same sequence structure that Sims family albums, blogs and playlists use in SOUL-MODEL. Examples:

- My time as mayor of Foobaropolis
- Night shift on the bulldozer: industrial fire, 3 a.m.
- Council vote: stadium vs park

When an album is imported into The Sims, it appears as an object inside the game (a photo book on a coffee table). When browsed in Soul City or in git, it is a plain document.

---

## Like a Sims job, run through Simplifier

Having a Micropolis role is the civic counterpart of having a job in The Sims: a schedule, a workplace UI, prompts, and a paycheck of experience and album pages instead of Simoleons.

Bridge path when the character also lives in The Sims:

1. A custom Sims object or career object (or a Simplifier overlay on the career dialog) represents the Micropolis tour of duty.
2. Simplifier, a computer-use agent ([cua-computer-use-agents-and-simplifier.md](cua-computer-use-agents-and-simplifier.md)), watches the Sims window or a Micropolis dialog.
3. The game shows a framed prompt: "Approve rezoning for industrial? [OK] [Cancel] [A] [B] [C]"
4. The agent reads the dialog from the screen or through the accessibility interface, decides (using the character's mind, the player, or an LLM policy), and sends the button press. This is a remote procedure call made through the game's window instead of through an API.
5. Micropolis applies the command, the album gets a frame, and the role sheet gains a tenure event.

This is the same observe, recognize, act loop used by the 2003 Simplifier and by The Sims Online bots. The difference is that it is now a job interface between games that the player has agreed to, not a silent exploit.

---

## Role catalogue (starter)

Editing tools and civic or git work, each a pluggable socket:

| Role | Typical tools and surfaces |
|------|---------------------------|
| Mayor | Budget, overall policy, disaster response authority, inauguration album |
| Architect | Large structures, landmarks, design review |
| Bulldozer driver | Bulldozer, clear, the monster as fun demolition |
| Zoner | Residential, commercial and industrial paint, density |
| City council | Proposal vote, trade-offs when funds are scarce |
| Journalist, newspaper writer, blogger | Narrative of events; GitHub issues as press |
| Photographer | Snapshot capture into album cards |
| Data analyzer | Charts, overlays, evaluation tutors |
| GitHub issue creator, responder, implementor, reviewer | Multiverse politics: the MultiPlayerIdeas "reporter" fulfilled as real git roles |

Clusters: one character may hold several related roles (mayor and council chair), and several tools may map into one role.

---

## Advisors, and a mayor who weighs them (Don, 12 December 2026)

Soul City plugs characters into the city first as advisors, then as a mayor who listens
to them.

- An advisor watches one map or several: live views of the overlays (pollution, traffic,
  crime, land value), the city's stats as YAML, and its history since it last spoke. It reads
  them with its own personality and with what it has kept from its tours of duty: notes on this
  city, and the prompts it has worked out for the job, saved in its role sheet and improved
  between tours. Then it writes advice, signed, dated in city time, and posted to the room's
  chat or an advisor document. The plain-LLM map advisor in WWSFF's
  [SCREEN-VIEWS.md](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/SCREEN-VIEWS.md#the-map-advisor)
  is this socket with no character in it.
- The mayor reads all the advisors, who will disagree (the Pollution Advisor and the
  Industry Advisor want different things), weighs them by what it values and by each advisor's
  record, and decides. A mayor can try advice before taking it: fork the city, apply the plan,
  run it ahead, compare, as in
  [predictive-cursor-and-god-zone-editor.md](predictive-cursor-and-god-zone-editor.md).
- A mayor can act or advise. Acting, it drives the same tools human players have, through
  the same command bus, with the same costs and the same votes; in a lockstep room it is a
  player whose commands come from a character, and in a vote it is one person. Advising, it
  tells human players what it would do at the level a mayor speaks: "the southeast industry is
  choking the new homes; move the next industrial zones downriver and put a park between," not
  click-by-click instructions. The players carry it out, or don't, and a "show me" can draw the
  plan on the map as a ghost for them to accept piece by piece.
- Record and learning: every piece of advice, whether the mayor took it, and what the city
  did afterwards go into the role sheets, so an advisor whose warnings came true gains weight,
  and the characters' saved prompts get better with each city.
- In the room an advisor character is one of the waiting room's roles that isn't a seat:
  its lines show in the chat marked as a character's, beside the human teachers and advisors.
  Any socket can hold a person or a character, and the room says which.

---

## Allowances: tools, abilities and regions (Don, 12 December 2026)

A longer-term multiplayer plan: a role comes with allowances, what its holder may do and
where.

- Tools: a zoner zones, a road crew builds roads and rails, the power company strings wires
  and builds plants, the mayor sets the budget; the bulldozer is its own grant.
- Abilities: casting votes, proposing plans, calling disasters (the god role), spending past
  a limit without a vote.
- Regions: a rectangle of the map, or several, granted to a player like a subdivision a
  developer has the rights to build: inside it they bulldoze and build roads, zones and wires;
  outside it they look, propose and vote. A plan that crosses into someone else's subdivision
  needs its holder's yes.
- Bigger maps, so a city has room for several subdivisions: in Micropolis the map's size is
  the engine's `WORLD_W` and `WORLD_H` and the save format's, so a larger world is a build of
  the engine and a version of the file. A region of cities side by side, each its own map with
  traffic and trade between them, is the other way to get room.

In SimCity for X11 2.17 the Tcl can go some of the way: every press and drag in an editor goes
through `EditorTool` before the C code sees it, so a wrapper can refuse a tool its player isn't
granted, or a press outside their region. The tiles a drag fills in between its events are the
C code's, so a strict boundary waits for an engine that checks it, as the command bus here
will: each command carries its role and character, and the engine refuses what the role's
allowances don't cover.

---

## Import and export

| Direction | Meaning |
|-----------|---------|
| Import character to role | Bind a soul (or a WWSFF or adventure-4 pointer) to a vacant socket in a city |
| Export role sheet | YAML and album cards leave with the character; the city keeps an audit log of what was done, not of who they are |
| Cross-game | The Micropolis organelle rides inside the soul next to the Sims, Crusader Kings III and other organelles |

Character pointers use the usual absolute GitHub URL once, then a shorthand repo path (`moollm/...`, `WillWrightShowForFood/...`).

---

## Implementation sketch

1. `ROLE-SHEET.yml` schema under the character's `micropolis/` organelle
2. City-side `roles/` directory: socket, current occupant and permission mask
3. Command bus tags actions with `role` and `character_id` (collaborative lineage proposals)
4. Album compiler: event, then screenshot or card, then character album
5. Simplifier bridge: dialog RPC for Sims career and Micropolis prompts
6. GitHub team mapping for human multiplayer (permissions are already half done)

---

## What this is not

- It is not a claim that Micropolis already simulates citizens as Sims.
- It does not impersonate real people without portrayal standards.
- It does not flatten mayor sheets into Sims motive stats. Each game's data stays in its own format.
