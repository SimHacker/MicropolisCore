# The earlier interfaces, as the spec

Six interfaces have been built on this engine or its ancestor. Together they say what a complete
Micropolis interface has to have. This file lists every window and part, where each version has
it, and what the cabinet makes of it. Paths starting `micropolis/` are in the
[micropolis repository](https://github.com/SimHacker/micropolis) (checked out beside this one);
the design notes from it are copied into
[../../notes/legacy/](../../notes/legacy/README.md).

| Version | Where | Read first |
|---|---|---|
| **HyperLook SimCity** (NeWS, 1991–92) | on the emulated SPARCstation (WWSFF catalog `simcity-hyperlook`, with the real SPARC `sim` binary); its stacks and the runtime decoded in Don's HyperLook repository (`HYPERLOOK.md`) | `../one-simcity-api.md`, `HYPERLOOK.md` |
| **Tcl/Tk, multiplayer** (X11, 1993; OLPC 2007) | `micropolis/micropolis-activity/res/*.tcl` (`micropolis.tcl` is 5,456 lines), C side `src/sim/w_*.c` | `../../notes/legacy/UserInterfacePlan.txt` |
| **PyGTK** (2008) | `micropolis/MicropolisCore/src/pyMicropolis/gtkFrontend`, `micropolisEngine/`, `piemenu/` | `../../notes/legacy/DevelopmentPlan.md` |
| **OpenLaszlo / Flash** web client (2009) | `../../openlaszlo/classes/*.lzx` here; server `micropolis/turbogears/` | `../../openlaszlo/README.md`, `TODO.txt`, `NOTES.txt` |
| **MicropolisJ** (Java Swing, Jason Long) | `micropolis/micropolis-java/src/micropolisj/gui/` | its README |
| **micropolisweb.com** (SvelteKit, now) | `apps/micropolis` | `CURRENT-STATE.md` |

## The inventory

The checklist of record is `UserInterfacePlan.txt` ("User interface surfaces to implement").
`micropolis-activity/src/notes/MultiPlayerIdeas.txt` (copied to
`../../notes/legacy/micropolis-repo/tree/...`) adds ideas window by window; `ASSETS.txt` lists the
icons and sounds.

Columns: **Tk** Tcl/Tk, **Py** PyGTK, **OL** OpenLaszlo, **J** MicropolisJ, **Web** the
SvelteKit app now. ✓ has it, ½ partly, blank: no.

| Part | Tk | Py | OL | J | Web | What it is, and notes for the cabinet |
|---|---|---|---|---|---|---|
| Start / new city | ✓ `wscen.tcl` | ✓ start panel | ✓ `startscreen`, `scenariosview`, `generatorview`, `libraryview` | ✓ `NewCityDialog` | | City name, level (easy, medium, hard), generate, load, the 8 scenarios with pictures, a live map preview. Tk kept a **history of generated terrains** (seeds) to page back through; OL had a library of your own and shared cities. In the cabinet: a catalog-style chooser, terrains as thumbnails you can step through, scenarios as cartridges, a city from the snapshot shelf |
| Splash | ✓ | | | | | 5 seconds of picture. The room's intro panel does this |
| Editor view | ✓ `weditor.tcl`, `editorview` widget | ✓ `EditableMicropolisDrawingArea` | ✓ `tileview`, `edittileview` | ✓ | ✓ `TileView` | Pan, zoom (Py: wheel), apply tools with down, drag, up (`ToolDown/Drag/Up`; the engine draws lines of road and fills). **Several editors at once**, each draggable in the map. Auto goto (jump to events), follow a sprite. Keys pan |
| Tool palette | ✓ 18 buttons | ✓ | ✓ `toolpalette` | ✓ | ✓ `Toolbar` (16) | Tk had 18: the 16 plus **chalk** and **eraser** (drawing on the map, a shared whiteboard in multiplayer). Shapes not a grid: `../simcity-tool-palette-design.md` |
| Tool pies | ✓ `toolpie`, `zonepie`, `buildpie` | ✓ `micropolispiemenus.py` | ✓ `piemenu`, `edittileviewpie` | | | Top pie with Zone and Build submenus; OL's `edittileviewpie` put overlays on a pie too. `@micropolis/pie` replaces all three |
| Tool cursor | ✓ | ✓ | ✓ `toolcursor` | ✓ `ToolPreview` | ✓ `CursorLayer` | Footprint, cost; J previewed the stroke before committing (`ToolStroke`) |
| Map overview | ✓ `wmap.tcl` | ✓ navigation view, map panel | ✓ `mapview`, `navigationmapview` | ✓ `OverlayMapView` | | The whole city small, with the editors' rectangles to drag. Zone filter (all, R, C, I, transport) and **9 overlays** (population density, growth, land value, crime, pollution, traffic, power, fire and police coverage), with a legend |
| Dynamic zone filter | ✓ `wfrob.tcl` ("Frob-O-Matic"), `Dynamic.tcl` | | | | | 8 range sliders (density, growth, traffic, pollution, crime, land value, police, fire): show only zones within all ranges. A query language as sliders. Worth bringing back as a filter over the overlays, and as Snap! predicates |
| Graphs | ✓ `wgraph.tcl` | ✓ history view | ✓ `historyview` | ✓ `GraphsPane` | | 6 series (R, C, I, money, crime, pollution), 10 or 120 years, toggles, hover to highlight. The engine has the arrays; only R, C, I have getters (`CURRENT-STATE.md`) |
| Budget | ✓ `wbudget.tcl` | ✓ | ✓ `budgetview` | ✓ `BudgetDialog` | ½ `BudgetModal` | Road, fire, police: "100% of $X = $Y" sliders; tax rate; taxes collected, cash flow, previous and current funds; continue, reset, cancel; a timeout that continues by itself (30 s); auto budget. Pauses the game when due (`showBudgetAndWait`). In multiplayer "continue" is a vote |
| Evaluation | ✓ `weval.tcl` | ✓ | ✓ `evaluationview` | ✓ `EvaluationPane` | | Public opinion (is the mayor doing a good job, yes and no %), the worst problems (crime, pollution, housing costs, taxes, traffic, unemployment, fires, with %), statistics (population, migration, assessed value, class, level), score and its change. Needs `problemVotes`/`problemOrder` bound |
| Demand gauge | ✓ | ✓ gauge view | ✓ `demandgauge` | ✓ `DemandIndicator` | ✓ `GameHud` | R, C, I valves. Tk: clicking it pauses; clicking a letter opens the evaluation |
| Date, funds, tax | ✓ head | ✓ | ✓ `datefundsview` | ✓ | ✓ HUD | Plan: click the date to pause, drag it to change speed; click funds or tax to open the budget |
| Speed, pause | ✓ priority menu, 5 levels | ✓ slider | ✓ `controlpanel` virtual speeds | ✓ | ✓ keys 1–9 | The names in `ASSETS.txt`: Flat Out!, Zoom Zoom, Whoosh Whoosh, Buzz Buzz, Putter Putter, Drip Drip, Snore Snore |
| Options | ✓ | ✓ control panel | ✓ | ✓ | | Auto budget, auto bulldoze, auto goto, disasters, sound, animation, messages, notices |
| Disasters | ✓ menu, confirm first | ✓ panel | ✓ `disastersview` | ✓ | | Monster, fire, flood, meltdown, air crash, tornado, earthquake. A pie |
| Messages | ✓ scrolling log | ✓ messages panel | ✓ | ✓ `MessagesPane` | ✓ `MessageOverlay` | The plan: a journal; click a message to go there, click a date to go back to that checkpoint |
| Notices | ✓ `wnotice.tcl`, 37 messages | ✓ notice panel | ✓ `noticeview`, `wallview` | ✓ `NotificationPane` | | A titled, coloured notice with text and a **live view of the place**, following it. Scenario introductions, alerts, promotions (town to megalopolis), win, impeachment. OL's `wallview` turned notices into a wall you can write on, and its `TODO.txt` into a city journal shared with friends |
| Query / zone status | ✓ notice 9 | ✓ | ✓ | ✓ `ZoneStatus` | ✓ `ZoneStatusPanel` | Zone, density, value, crime, pollution, growth. `MultiPlayerIdeas.txt`: a live map picture and editors to invest in a zone. See `IDEAS.md`, "why" |
| Ask / vote dialog | ✓ `wask.tcl` | | ✓ `questiondialog` | | | Three buttons; in multiplayer a vote frame whose border shrinks as votes come in. Used for plans, the budget, quitting, choosing a map |
| File dialogs | ✓ `wfile.tcl` | ✓ GTK | ✓ library | ✓ | | Load, save, save as. The room has the snapshot shelf (OPFS) and city files as bytes (`@micropolis/city`) |
| Players | ✓ `wplayer.tcl` | | | | | Add a player on another X display. The room's rooms and lobbies (`../lockstep-multiplayer.md`) |
| Chat | ✓ in the head window | | ✓ wall | | | The room has chat and agents (`ChatAgent`) |
| Help | ✓ `whelp.tcl`, help ids on every widget | | ✓ `mytooltip` | | ✓ keys | Context help on right click. The room's guides and info items read aloud |
| Sound | ✓ channels, a server per display | ✓ | ✓ | ✓ | | `makeSound(channel, sound, x, y)` is a no-op in the web app. Sounds are in `content/micropolis/sounds` |
| Sprites | ✓ | ✓ | ✓ | ✓ | ✓ | Train, helicopter, airplane, ship, monster, tornado, explosion, bus |
| Robots | | ✓ `micropolisrobot.py` | ✓ `robot_PacBot`, `robot_Xenu` | | | Scripted agents walking the city, eating roads (PacBot). `simulateRobots` is still a callback. Programmable sprites in Snap! (`IDEAS.md`) |
| Churches | | ✓ `micropoliszone.py` | | | | Zones simulated in Python (`simulateChurch`): the engine calls out so a script can run a zone. The hook for rules written outside C |
| Cellular automata | ✓ `camview` | ✓ `cellEngine/` | | | | CAM-6 rules on a grid beside the city; the engine still has `heatSteps heatFlow heatRule` |
| Screen capture | | | ✓ `screencapture` | | | Postcards of the city. The room has shots |
| Layout | windows | tabbed notebooks whose tabs drag between panes (`micropolisnotebook.py`), modes as hidden tabs | screens with tabs | one window | one page | The room's outline, places, detached windows; Py's dragging tabs between notebooks is the closest to what the room wants |

## How the earlier versions spoke to the engine

All of them had the same shape, which the cabinet keeps:

- **Calls down**: about 150 `sim` subcommands in Tcl (`w_sim.c`: lifecycle, terrain generation,
  disasters, settings, queries, overlays and sprites, multiplayer); view widget subcommands
  (`DoTool ToolDown ToolDrag ToolUp PanTo ChalkTo ShowOverlay Follow`...); the HyperLook stacks'
  `ClientSend` messages (`../one-simcity-api.md` lists them); OL's session messages through the
  TurboGears engine (`handleMessage_*`: disaster, tax and fund percents, load, generate, save,
  speed, `drawToolStart/Move/Stop`, chat, `sendRobot`, `screenCapture`), and Embind now.
- **Calls up**: the Tcl `UI*` procedures (`UISetFunds UISetDate UISetDemand UIShowPicture
  UIShowZoneStatus UISetBudget UISetEvaluation UIShowBudgetAndWait UIMakeSound UIDidTool<Name>
  UIAutoGoto UIDidPan`...); `CALLBACKS.txt`, the list with argument types; Python's
  `handle_<name>` and `update(name)`; the `Callback` class now.
- **Pull, not push.** `UserInterfacePlan.txt`: a callback carries a name, not the data; each view
  pulls what it needs when it next draws. That coalesces redraws and keeps formatting and
  translation out of the engine. Python did it with `expressInterest(view, names)`; the web app
  does it with revision counters. Keep it: big data is pulled from heap views, never copied
  into events.
- **The web client's lesson** (`../../openlaszlo/NOTES.txt`): a remote client tells the server
  the rectangles it shows, the server sends only changed tiles inside them, and the client
  animates tiles itself, sending a whole animation group as its first tile. That is the protocol
  for a city viewed over the network, and for the HyperLook adaptor's shared canvases.

## Multiplayer, as the Tcl/Tk version did it

Each player was a "head", one per X display, in one process. Votes needed every player who was
not abstaining (`NeededVotes = Players - FreeVotes`):

- A tool click became a **plan** (`DoPendTool`): every player was asked "Do you support the plan
  to build a X for $cost?" with Veto, Goto and Support; one veto cancelled; when enough
  supported, the tool ran with `OverRide` set.
- Continuing after the budget, and choosing a map to play, were unanimous votes too.
- `MultiPlayerIdeas.txt` goes on to roles (mayor, treasurer, planner, builder, reporter, god),
  each with its own arrangement of windows, like an Eclipse perspective.

The cabinet does this with the room's rooms and the lockstep design
(`../lockstep-multiplayer.md`, `../micropolis-role-sheets.md`): plans are ghosts on the map that
others can see and vote on.

## Ideas in the old notes still worth building

- **Journal and newspaper**: events, the player's own articles and chat made into a newspaper
  of the city's year, with links back to the moments (OLPC notes, `PLAN.txt`, OL `TODO.txt`).
- **Branching history**: checkpoints, rewind, a tree of saves, "what if" branches compared
  (`PLAN.txt`, `MultiPlayerIdeas.txt`), now `../command-timeline-git-branches.md`.
- **Tools as vehicles**: drive the bulldozer; a road-building vehicle; Logo turtles as the
  general case of the monster, tornado and helicopter (`PLAN.txt`, citing KidSim and
  AgentSheets).
- **Modes as perspectives**: build, query and analysis, finance, communication, and a grid of
  overview maps each with another overlay (OLPC notes).
- **Presence**: everyone's cursor, location-based chat, a whiteboard over the map (chalk).
- **Export**: CSV and XML of the histories, the chalk overlay as vectors, signs on the map.
- **Scripting**: the simulator open to scripts and web services (`PLAN.txt`, "Education").
