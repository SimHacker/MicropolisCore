# Micropolis role sheets (mayor sheets)

**Status:** Active design  
**Premise:** Micropolis does **not** (yet) represent individual people inside the city sim. It *does* import/export **characters** — real players and simulated agents — that plug into **roles**. Each role is a socket; any character can occupy it; experience travels with the character.

**MOOLLM ontology:** a role sheet is a game **organelle** under a soul — same grain as a Sims family album sheet or CK3 character. See [SOUL-MODEL.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-MODEL.md) · [CHARACTER-ENDOSYMBIOSIS.md](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/CHARACTER-ENDOSYMBIOSIS.md).

**This document is the role gate, implemented.** The upstream protocol calls it that: a city sim has no individuals to receive, so a named character crosses as an **office** rather than as a resident — and scope is the price of the visa, from mayor down to three minutes at the public microphone. Everything below is that gate for one specific city sim. Protocol: [SOUL-BRIDGES.md § The role gate](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md#3-the-role-gate-entering-a-game-that-has-no-individuals).

**Companions:** [collaborative-microworld-lineage.md](collaborative-microworld-lineage.md) § roles · [cua-computer-use-agents-and-simplifier.md](cua-computer-use-agents-and-simplifier.md) · [family-album-as-storymaker.md](family-album-as-storymaker.md) · [github-as-mmorpg-multiverse.md](github-as-mmorpg-multiverse.md) · moollm [`skills/micropolis/artifacts/unfulfilled-dreams.yml`](https://github.com/SimHacker/moollm/blob/main/skills/micropolis/artifacts/unfulfilled-dreams.yml)

---

## The gap

The classic SimCity / Micropolis loop gives you **tools** (zone, bulldoze, budget, disasters) and an abstract “you are the mayor,” but no persistent person who *was* the mayor of Foobaropolis, learned something, and later shows up in The Sims with a photo album titled *My time as mayor*.

MultiPlayerIdeas already named the political cast — mayor, treasurer, planner, builder, reporter, god — as grantable roles. GitHub teams/permissions fulfill the *permission* half. This doc is the **character + experience + history** half.

---

## Roles are sockets; characters plug in

| Layer | What it is |
|-------|------------|
| **Tool / tool cluster** | Bulldozer, zone paint, budget panel, query, disasters, map overlays… |
| **Role** | A named responsibility that owns one tool or a cluster — mayor, architect, bulldozer driver, zoner, city council, journalist, newspaper writer, blogger, photographer, data analyzer, GitHub issue creator / responder / implementor / reviewer |
| **Character** | A real player or simulated agent (a MOOLLM soul, an adventure-4 citizen, an imported Sim) that **occupies** a role for a tour of duty |
| **Role sheet** (mayor sheet when the role is mayor) | The organelle: tenure, skills earned, album pages, city refs, exportable YAML |

Any character can plug into any role their consent and permissions allow. Swapping characters does not rewrite the city; it rewrites who is *accountable* and whose **album** accrues the screenshots.

```
character/                    # soul (portable identity + history)
  micropolis/                 # organelle — do not flatten into Sims sheet
    ROLE-SHEET.yml            # current + past tenures
    album/                    # family-album cards: "My time as mayor of Foobaropolis"
      01-inauguration/
      02-first-fire/
      ...
    cities/
      foobaropolis.yml        # pointer + stats snapshot, not the whole save
```

---

## Experience that means something

Not XP bars for their own sake — **deep, portable craft**:

- Cleared a flood while keeping RCI balance
- Ran a rezoning fight through city council (proposal → vote → merge)
- Filed and closed GitHub issues that became real map edits
- Photographed disasters for the paper; captions later became album cards
- Reviewed a student mayor’s PR timeline and left a teachable comment

That experience **travels with the character** to other games and shows (Sims job nostalgia, Repo Show guest credit, adventure-4 resume). Micropolis keeps Micropolis organization; sync history, don’t smash schemas — [endosymbiosis](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/CHARACTER-ENDOSYMBIOSIS.md).

---

## Family album = tenure record

Screen snapshots of city events land in the character’s **album** (same universal sequence membrane as Sims family albums / blogs / playlists in SOUL-MODEL):

- *My time as mayor of Foobaropolis*
- *Night shift on the bulldozer — industrial fire, 3 a.m.*
- *Council vote: stadium vs park*

Albums are diegetic when re-imported to The Sims (photo book on a coffee table) and documentary when browsed in Soul City / git.

---

## Like a Sims job — orchestrated through Simplifier

Having a Micropolis role is the civic analogue of **having a job in The Sims**: a schedule, a workplace UI, prompts, and a paycheck of *experience + album pages* instead of Simoleons.

Bridge path when the character also lives in The Sims:

1. Custom Sims object / career object (or Simplifier overlay on the career dialog) represents the Micropolis tour of duty.
2. **Simplifier** / computer-use agent ([cua-computer-use-agents-and-simplifier.md](cua-computer-use-agents-and-simplifier.md)) watches the Sims window (or a Micropolis dialog).
3. Game pops a framed prompt: *“Approve rezoning for industrial? [OK] [Cancel] [A] [B] [C]”*
4. Agent screen-scrapes / AX-reads the dialog, decides (character mind / player / LLM policy), injects the button press — **RPC through the glass**.
5. Micropolis applies the command; album gets a frame; role sheet gains a tenure event.

Same observe → recognize → act loop as 2003 Simplifier / TSO bots; now it’s a **consentful job UI** between games, not a silent exploit.

---

## Role catalogue (starter)

Editing tools and civic/git work, each a pluggable socket:

| Role | Typical tools / surfaces |
|------|---------------------------|
| **Mayor** | Budget, overall policy, disaster response authority, inauguration album |
| **Architect** | Large structures, landmarks, design review |
| **Bulldozer driver** | Bulldozer / clear / monster-as-fun-demolition |
| **Zoner** | R/C/I paint, density |
| **City council** | Proposal vote, scarce-fund tradeoffs |
| **Journalist / newspaper writer / blogger** | Narrative of events; GitHub issues-as-press |
| **Photographer** | Snapshot capture → album cards |
| **Data analyzer** | Charts, overlays, evaluation tutors |
| **GitHub issue creator / responder / implementor / reviewer** | Multiverse politics — MultiPlayerIdeas “reporter” fulfilled as real git roles |

Clusters: one character may hold several related roles (mayor + council chair); tools may map many-to-one into a role.

---

## Advisors, and a mayor who weighs them (Don, 12 December 2026)

Soul City plugs characters into the city first as **advisors**, then as a **mayor** who listens
to them.

- **An advisor watches** one map or several: live views of the overlays (pollution, traffic,
  crime, land value), the city's stats as YAML, and its history since it last spoke. It reads
  them with its own personality and with what it has kept from its tours of duty: notes on this
  city, and the prompts it has worked out for the job, saved in its role sheet and improved
  between tours. Then it writes advice, signed, dated in city time, and posted to the room's
  chat or an advisor document. The plain-LLM map advisor in WWSFF's
  [SCREEN-VIEWS.md](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/SCREEN-VIEWS.md#the-map-advisor)
  is this socket with no character in it.
- **The mayor reads all the advisors**, who will disagree (the Pollution Advisor and the
  Industry Advisor want different things), weighs them by what it values and by each advisor's
  record, and decides. A mayor can try advice before taking it: fork the city, apply the plan,
  run it ahead, compare, as in
  [predictive-cursor-and-god-zone-editor.md](predictive-cursor-and-god-zone-editor.md).
- **A mayor can act or advise.** Acting, it drives the same tools human players have, through
  the same command bus, with the same costs and the same votes; in a lockstep room it is a
  player whose commands come from a character, and in a vote it is one person. Advising, it
  tells human players what it would do at the level a mayor speaks: "the southeast industry is
  choking the new homes; move the next industrial zones downriver and put a park between," not
  click-by-click instructions. The players carry it out, or don't, and a "show me" can draw the
  plan on the map as a ghost for them to accept piece by piece.
- **Record and learning**: every piece of advice, whether the mayor took it, and what the city
  did afterwards go into the role sheets, so an advisor whose warnings came true gains weight,
  and the characters' saved prompts get better with each city.
- **In the room** an advisor character is one of the waiting room's roles that isn't a seat:
  its lines show in the chat marked as a character's, beside the human teachers and advisors.
  Any socket can hold a person or a character, and the room says which.

---

## Allowances: tools, abilities and regions (Don, 12 December 2026)

A longer-term multiplayer plan: a role comes with **allowances**, what its holder may do and
where.

- **Tools**: a zoner zones, a road crew builds roads and rails, the power company strings wires
  and builds plants, the mayor sets the budget; the bulldozer is its own grant.
- **Abilities**: casting votes, proposing plans, calling disasters (the god role), spending past
  a limit without a vote.
- **Regions**: a rectangle of the map, or several, granted to a player like a subdivision a
  developer has the rights to build: inside it they bulldoze and build roads, zones and wires;
  outside it they look, propose and vote. A plan that crosses into someone else's subdivision
  needs its holder's yes.
- **Bigger maps**, so a city has room for several subdivisions: in Micropolis the map's size is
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

## Import / export

| Direction | Meaning |
|-----------|---------|
| **Import character → role** | Bind soul (or WWSFF/adventure-4 pointer) to a vacant socket in a city |
| **Export role sheet** | YAML + album cards leave with the character; city retains audit log of *what was done*, not *who they are* |
| **Cross-game** | Micropolis organelle rides inside the soul next to Sims / CK3 / … organelles |

Character pointers use the usual absolute GitHub URL once + shorthand repo path (`moollm/...`, `WillWrightShowForFood/...`).

---

## Implementation sketch

1. `ROLE-SHEET.yml` schema under character `micropolis/` organelle  
2. City-side `roles/` directory: socket → current occupant + permission mask  
3. Command bus tags actions with `role` + `character_id` (collaborative lineage proposals)  
4. Album compiler: event → screenshot/card → character album  
5. Simplifier bridge: dialog RPC for Sims career / Micropolis prompts  
6. GitHub team mapping for human multiplayer (permissions already half-done)

---

## What this is not

- Not a claim that Micropolis already simulates citizens as Sims  
- Not impersonation of real people without portrayal standards  
- Not flattening mayor sheets into Sims motive stats — membranes stay intact
