# Where Multiplayer Micropolis Comes From: Engelbart, Piaget, Papert, Kay, Wright

I want multiplayer Micropolis to be a place where a group of people (and, these days, some AI characters) share one city, argue about it, try things, look inside the simulator, and learn something about how cities and groups work. A shared simulation like that is sometimes called a collaborative microworld, a term that comes from Papert, below.

This page traces the ideas I'm borrowing, says what each one means for the design, and lists what is already in the code. If you teach, I'd especially like to hear from you: I want to build courseware for Micropolis with teachers, and the open questions at the end are the ones I can't answer alone. Write to me at [don@DonHopkins.com](mailto:don@DonHopkins.com), or open an issue on [GitHub](https://github.com/SimHacker/MicropolisCore/issues). There are existing classroom materials in [teachers-guides/](../teachers-guides/).

This work is part of a larger plan I call [Soul City](soul-city.md): connecting Micropolis, The Sims and other games so characters and cities can move between them, and using that in classrooms.

## Douglas Engelbart: helping a group think

[Douglas Engelbart](https://en.wikipedia.org/wiki/Douglas_Engelbart) spent his career on tools that make groups of people better at understanding and solving hard problems. He called it [augmenting human intellect](https://en.wikipedia.org/wiki/Augmenting_Human_Intellect). The question he'd ask about multiplayer Micropolis is whether it actually helps the group think and act. Seeing other people's cursors doesn't count.

So the multiplayer features I care about are the ones that help a group:

- build a shared understanding of a complicated system,
- make decisions and see what happens,
- keep a record of proposals, arguments and reasons,
- go back to an earlier decision and try it another way,
- get better at working together over time.

The city is the thing everyone works on. Commands, chat, proposals, logs, diagrams and saved branches are the tools around it. Concretely, that means:

- Action logs detailed enough to replay a game and branch it at any point.
- Simulator messages and chat references you can click to jump the map to the place being talked about.
- A record for big decisions: who proposed it, who approved it, and why.
- Workspaces arranged for different jobs, so people can split up the work.
- Ways for the group to look back at how it decided things, as well as at the state of the city.

## Jean Piaget: you build what you know

[Jean Piaget](https://en.wikipedia.org/wiki/Jean_Piaget) showed that children build their understanding of the world by acting on it, getting surprised, and revising their ideas. That's [constructivism](https://en.wikipedia.org/wiki/Constructivism_(philosophy_of_education)). Nobody learns city dynamics by reading a report about them. You raise taxes and watch people leave.

Micropolis already works this way, and the design should make cause and effect easy to see:

- Change taxes, then watch migration, funds and the mayor's rating.
- Build roads, then watch traffic and land value.
- Zone industry next to houses, then watch the pollution complaints come in.
- Add police, fire and parks, then watch coverage, costs and what happens years later.

The interface shouldn't treat the simulator as an oracle that hands down answers. Players should be able to guess why something happened, test the guess, and change their minds.

## Seymour Papert: learning by making things to share

[Seymour Papert](https://en.wikipedia.org/wiki/Seymour_Papert) worked with Piaget and then built on his ideas. Papert's [constructionism](https://en.wikipedia.org/wiki/Constructionism_(learning_theory)) says people learn especially well when they make something they care about that other people can see and talk about. He invented the [Logo](https://en.wikipedia.org/wiki/Logo_(programming_language)) programming language so children could do that with computers. My [notes on Micropolis for the OLPC laptop](../notes/legacy/OLPC-notes.txt) explain why I think SimCity fits this kind of teaching.

In Micropolis, the city is one thing a student can make. Others:

- a branch of a city's history ("what if we'd built the airport over here?"),
- a written proposal for a stadium, power plant or tax policy,
- a newspaper story about a disaster,
- a before-and-after comparison,
- an explanation of one part of the simulator, like the [reverse diagrams](../../apps/micropolis/website/pages/reverse-diagrams/README.md) Chaim Gingold drew for his book *Building SimCity*,
- a script, plug-in, map overlay, robot or new tool.

What that asks of the design:

- Students can publish snapshots of their cities with notes on them.
- Teams can compare different histories of the same city.
- Teachers can write scenarios that students can open up and read.
- Players can make guides to a city with signs, outlines, links and marked map regions.
- Players can move from playing the simulation to changing it.

## Alan Kay: a medium you can read and write

[Alan Kay](https://en.wikipedia.org/wiki/Alan_Kay) imagined the [Dynabook](https://en.wikipedia.org/wiki/Dynabook), a personal computer for children, and led the team that made [Smalltalk](https://en.wikipedia.org/wiki/Smalltalk) to program it. To Kay, a computer should let people read, write and change ideas the way paper lets them read and write text.

His criticism of SimCity is that you can't see inside it to understand what it's doing, so you have to take it on faith. I talked about this, and about Kay's encouragement, in my [2009 talk at HAR](../talks/har-2009/HAR2009Transcript.html). He's right, and fixing it is one of the main reasons for this project.

The MicropolisCore engine (C++ compiled to WebAssembly so it runs in the browser) and its SvelteKit web front end should head toward:

- interactive versions of the reverse diagrams, wired to the running simulation,
- adjusting simulation parameters live, with a reset button that always works,
- visual or block-based scripting for tools, characters, zones and scenarios,
- several views of the same city, kept in sync,
- building things and playing with them in the same place.

The aim is to let players open up parts of the simulator without breaking the game.

## Will Wright: toys, not puzzles

[Will Wright](https://en.wikipedia.org/wiki/Will_Wright_(game_designer)) designed SimCity to be open-ended. In his words, "One of the paradigms we've tried to use in designing these simulations is to think of them a little bit more as toys rather than games" ([more on Will's design approach](../../apps/micropolis/website/pages/about/will-wright/README.md)). SimCity has no single right answer and no end. You set your own goals and the simulation shows you the consequences. That's what makes it work in a classroom: students can disagree about what a good city is and test their positions against the same model.

## SimCityNet: cooperative multiplayer SimCity, 1993

I wrote a multiplayer version of SimCity for Unix using X11 and Tcl/Tk, called SimCityNet. DUX Software published it, and I demonstrated it at the InterCHI '93 conference in Amsterdam ([the accepted proposal](../historical/1993-interchi-simcitynet-proposal.md), [demo video](https://www.youtube.com/watch?v=_fVl4dGwUrA)). It's the direct ancestor of what I want to build now.

The main decision was to make it cooperative. All the players shared one city, one budget, one map and one set of consequences, so they had to negotiate. Building a nuclear plant, airport, stadium or seaport became a public decision about money, risk and location.

From [my design notes](../notes/MultiPlayerIdeas.txt), this is how expensive buildings worked. When a player placed one, it wasn't built right away. A shadow appeared on the ground where it would go, with the building bouncing up and down above it, so everyone could see it wasn't "plugged in" yet. A voting window opened for every player ("Don has proposed to build a nuclear power plant for $5000. Do you support that proposal?") with YES and NO buttons. You could also vote yes by drawing the same building in the same place. When everyone had voted yes, the building dropped into place and started simulating.

The same notes describe:

- shared chat and messages,
- several map views open at once,
- logs good enough to replay everyone's edits,
- treating every editing command as a point where the city's history could branch.

The new design keeps the bouncing building and makes it say more: the bounce gets lower as fewer votes are still needed, and a player alone sees a small bounce and no dialog. The details are in [map-compositing-and-measurement.md, section 5](map-compositing-and-measurement.md#5-multiplayer-voting-preview-historical--target).

Racing other players for the highest score is less interesting to me than this. When the city's budget and future belong to everyone, the arguing and deal-making become part of what students learn.

## Why a city works for collaboration

People need a reason to work together. A shared cursor or a shared document tab doesn't give them one. A city with scarce money, disasters, tradeoffs and visible results does. Every road, tax rate, power plant, neighborhood, disaster and budget line is something concrete that people can point at and argue about.

## Another model: many cities on one Earth

[GlobalCity](https://globalcity.evertpot.com/), by Evert Pot
([source](https://github.com/evert/globalcity), GPL), is a massively multiplayer Micropolis built on
MicropolisCore. It takes the opposite approach to SimCityNet. Everyone shares one world, a tile map of
the whole Earth made from real coastlines, climate, forests, sea ice and elevation, and each player
claims 64 by 64 tile plots and builds a city of their own there. Neighbours watch each other's cities
grow, and disasters strike only where they really happen on Earth: earthquakes on plate boundaries,
tornadoes where tornadoes form.

SimCityNet shares one city and makes its players govern it together. GlobalCity gives each player a
city and makes them neighbours. Each keeps something the other gives up:

| | SimCityNet (one shared city) | GlobalCity (many cities on one Earth) |
|---|---|---|
| What players share | Everything: map, budget, consequences | The world, the borders, the neighbours |
| Why they talk | They must agree before anything big is built | Their cities touch, trade and suffer the same weather |
| Who did what | Doesn't matter: the city is everyone's | Clear: each plot has an owner |
| How many players | A classroom | As many as the world holds |
| What it teaches | How a group decides | How places depend on each other |

The two can be combined: a classroom governing one city together, inside a world of other classrooms'
cities, with roads and rail between them, trade, and disasters that cross borders. The roles in
[micropolis-role-sheets.md](micropolis-role-sheets.md) would then work at both scales: a mayor and
council inside a city, and envoys, traders and reporters between cities.

## Design principles

1. Shared state should be visible, and it should matter.
2. Big actions start as proposals and become real only when approved.
3. Proposals should appear on the map where they'd be built, rather than hidden in pop-up dialogs. When a dialog is needed (for a city-wide decision like a tax change), it should stay attached to a place on the map, so the dialog and the bouncing building read as one thing.
4. Every action can be logged, replayed and branched.
5. Branches are alternate histories you can explain and compare, which is more than a pile of save files.
6. Players can try things in a private branch and bring the evidence back to the group.
7. AI tutors take part on the same terms as players: they can watch, propose, explain and demonstrate, and their proposals need approval like anyone else's.
8. The interface supports roles: mayor, treasurer, planner, builder, reporter, teacher, researcher, and a debugging "god mode." Players and AI characters take on those roles as described in [micropolis-role-sheets.md](micropolis-role-sheets.md); a character's experience carries over between cities, and each role comes with its own tools.
9. The game should teach how groups reason and decide, along with how cities work.
10. Players should be able to grow into authors.

## What it means for the code

### Command bus

Every action in the game, whether it comes from a menu, a keyboard shortcut, a chat command, the command line or an AI character, goes through one command bus. Each command is an object that can be previewed, proposed, approved, run and recorded.

What exists now:

- The bus itself is in [packages/commands/](../../packages/commands/) ([bus.ts](../../packages/commands/src/bus.ts)). It supports preview, proposals with the statuses pending, approved, rejected and executed, and a recording of every command run, which can be saved and replayed as a stream ([packages/stream/](../../packages/stream/)).
- The same operations are exposed to AI tools over MCP in [mcp.ts](../../packages/commands/src/mcp.ts): list, preview, propose, dispatch, approve, reject, and read the recording.
- The Micropolis commands are registered in [micropolisCommands.ts](../../apps/micropolis/src/lib/micropolisCommands.ts), and there's a command-line front end in [cli/bus/index.ts](../../apps/micropolis/cli/bus/index.ts).
- The [micropolis-command-bus skill](../../skills/micropolis-command-bus/) tells AI agents how to use it.

Not built yet: a proposal needs one approver today. Multiplayer voting, showing proposals on the map, and linking chat messages to proposals are still to do. The plan for multiplayer:

- Expensive or risky commands become proposals.
- The proposal shows up on the map.
- Chat messages can link to it.
- Votes are recorded.
- Once it's approved, the command runs.
- The command log is what you replay and branch from.

### Git as the history tree

Git, the version control system programmers use, already has the right shape for a tree of alternate city histories:

| Git | Micropolis |
|-----|------------|
| Commit | A saved checkpoint at a decision |
| Branch | An alternate timeline |
| Pull request | A proposal to adopt an alternate history |
| Issue | A discussion, or a class assignment |
| Diff | A comparison of two sets of decisions and their results |

This is the "What-If?" history tree from [MultiPlayerIdeas.txt](../notes/MultiPlayerIdeas.txt): players build a tree of saved cities, rewind to any branch point, and try a different choice.

### Workspace

The windowed workspace (see [PIE-TAB-WINDOWS.md](../notes/PIE-TAB-WINDOWS.md)) should offer:

- the shared city view,
- proposal cards,
- chat and a journal,
- small live map views pinned to events,
- the reverse diagrams,
- a graph of branches and history,
- task panels for each role.

## Open questions

These are the questions where teachers can help the most.

- Which actions should need everyone's agreement, which a majority, and which just the right role?
- How do we keep the voting and governance from getting more complicated than fun?
- How does an AI tutor stay helpful without getting bossy?
- How much of the simulator should be opened up at each grade or skill level?
- What's the smallest replay log format that still supports branching?
- When cities are neighbours on one map, what should pass between them: traffic, trade, pollution,
  water, power, people? Which of those make neighbours talk, and which only make them resent each
  other?
- Should disasters come from real geography, as in GlobalCity, so a city's place on Earth matters, or
  stay a teacher's tool for setting up a lesson?

## Further reading

- [MultiPlayerIdeas.txt](../notes/MultiPlayerIdeas.txt): my notes on multiplayer SimCity, including voting and the what-if tree.
- [UserInterfacePlan.txt](../notes/legacy/UserInterfacePlan.txt): an older interface plan.
- [PIE-TAB-WINDOWS.md](../notes/PIE-TAB-WINDOWS.md): the windowed workspace.
- [The 2002 proposal for an educational multiplayer SimCity for Linux](../historical/drupal-blog/2004-02-07-educational-simcity-linux-proposal.md).
- [skills/micropolis/](../../skills/micropolis/) and [skills/micropolis-command-bus/](../../skills/micropolis-command-bus/): instructions for AI agents working with Micropolis.
- [teachers-guides/](../teachers-guides/): classroom materials, including Margy Kuntz's teacher's guide to SimCity 3000 and Doreen Nelson's design-based learning.
- Seymour Papert, [*Mindstorms: Children, Computers, and Powerful Ideas*](https://en.wikipedia.org/wiki/Mindstorms_(book)) (1980).
- Alan Kay, ["A Personal Computer for Children of All Ages"](https://en.wikipedia.org/wiki/Dynabook) (1972), the paper that describes the Dynabook.
- Douglas Engelbart, ["Augmenting Human Intellect: A Conceptual Framework"](https://www.dougengelbart.org/content/view/138) (1962).
