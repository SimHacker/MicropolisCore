# Commands and events: one list, one stream

Decided with Don, 23 December 2026, after surveying every command, action, input and
record-and-replay mechanism in MicropolisCore and the Machine Room (WWSFF).

## What there was

About a dozen mechanisms. The four that matter:

- **MicropolisCore's CommandBus** (`apps/micropolis/src/lib/CommandBus.ts`): commands with ids,
  risk levels, LLM policy, proposals with approval, preview, undo, i18n; a recorder with wall
  clock times and no replay; MCP descriptors written by hand; no argument schema. Only keyboard
  shortcuts went through it. Map editing called `doTool` directly.
- **The Machine Room's event stream and tape** (`packages/cabinet/src/stream/`): events
  `[t, device, kind, ...args]` in machine ticks, a vocabulary (dialect) per device, exact record
  and replay. The most used of all (eight machine pages).
- **The Machine Room's `Tool`** (`packages/cabinet/src/tools/tool.ts`): typed arguments, JSON
  Schema made from them for MCP, used by the `mx` command-line tool; only `disk` and `forth` so far.
- **The machine link and the city wire protocol**: the same JSON-lines shape in both repos, the
  `city.*` operations written twice; roles (viewer, player, owner) on one side, risk and approval
  on the other.

Beside them: pie items saying what they do in three ways (closures, plain-data actions, an
untyped `action`); HyperTIES's browser verbs; `pagePart` recording page state; the input mapper
for guest keyboards; tiny-bus, designed and never built.

## Decisions

1. **One command list, in MicropolisCore**, as a new package `@micropolis/commands`. WWSFF already
   links MicropolisCore's packages from the checkout beside it. Later, one monorepo for all the
   MIT packages and their sample apps, with bigger apps in their own repositories.
2. **A command** is the CommandBus's command (dotted id, label, risk, approval, LLM policy,
   preview, undo, shortcut, enabled) with the Machine Room tool's typed arguments, so MCP
   schemas, command-line usage and checking come from one description. `disk ls` becomes
   `disk.ls`. Keyboard, pies, buttons, `mx`, MCP, chat and agents all dispatch through it.
   Tiny-bus becomes this.
3. **One recorder: the Machine Room's stream.** A command is recorded as an event of device
   `command`, kind the command id, its arguments after. The CommandBus's own recorder goes.
   Device input keeps its dialects; page state keeps `pagePart`.
4. **Micropolis records time in simulator ticks**, never view time or the screen's frame rate.
   That is what replay and lockstep play need.
5. **Map editing becomes commands** (`tool.apply` with tool, x and y; a stroke later), so it
   records, replays, plays in lockstep and can be put to a vote.
6. **The engine's events go on the same stream**, as device `city`, kinds the callback names
   (`didTool`, `updateFunds`, `sendMessage`...), in place of a separate `MicropolisEvent` format.
7. **Pie items may use closures or commands; the programmer decides.** Commands are preferred
   where things plug together (HyperLook-style stacks, anything recorded or shared), closures where
   a hand-written, self-contained component is clearer. A pie item names a command id and
   arguments, or carries a function.
8. **One link protocol.** `serveCity` folds into the machine link. Permission is the role (who
   may ask) together with the risk (what needs approval).
9. **HyperTIES's verbs join now** (below).

Not doing: recording everything as events, a cross-tab bus scope, or more than this until it is
used.

## HyperTIES's verbs

`apps/ties/src/lib/commands.js` in WWSFF: the HyperTIES reader's browser verbs (`!OptionFirst`,
`!OptionBack`, `!OptionNext`, `!OptionLast`, `!OptionReturn`, `!OptionHistoryBack`,
`!OptionHistoryForward`, `!OptionTopics` and others). A control panel is an ordinary article whose
storyboard names a verb as a button's target (`.target return-button` / `!OptionReturn`): the
storyboard decides which buttons exist, their names and places; `commands.js` decides what each
does (`run(pile)`) and when it applies (`applies(pile)`, shown disabled rather than hidden so the
panel keeps its shape). Two axes: pages within the article, and the path of visits.

They are already commands in all but name. Joining: where a verb is generic it becomes the
generic navigation command (`page.next`, `history.return`, `history.back`...), acting on the
focused pile; where it is HyperTIES's own it becomes `hyperties.*` (`hyperties.article.topics`,
`hyperties.article.index`). `applies` becomes `enabled`, and the storyboards' `!Option` names stay
as aliases, so every control panel article works unchanged. The full table and the whole standard
set of navigation, view, tree-editing and pie commands are in `NAVIGATION.md`. Then
a HyperTIES page turn records, replays, and can be done from a pie, `mx`, MCP or an agent.

## Picking is per layer, by choice

The renderer's layers do not need pick buffers by default. A layer opts in when what it draws
should be pointed at: Sims characters, objects, walls. The map is one solid background, and the
tile under the pointer is arithmetic, so tiles need no pick buffer. Interface layers (cursors,
pointers, pies) are never picked: the pointer never points at itself. If pointing at another
player's cursor becomes wanted, that cursor layer turns picking on.

## Also to come

Don's CAM-6 simulator in the Machine Room, with its own edit recording and playback, which fits
this design as one more machine: its edits are commands, its time is its generations.

## Order of work

1. `@micropolis/commands`: the command type with typed arguments, the registry, dispatch with
   policy and proposals, schemas for MCP; the CommandBus's commands moved onto it; tests.
2. Recording onto a stream (`[tick, 'command', id, args]`), replay from it; the engine's callbacks
   as `city` events.
3. `tool.apply` and the other tools as commands; the map editor dispatches them.
4. In WWSFF: `Tool` built on the command type (disk and forth first), `mx` and the page over the
   same list; HyperTIES's verbs as commands.
5. The link and `serveCity` as one, with roles and risk.
