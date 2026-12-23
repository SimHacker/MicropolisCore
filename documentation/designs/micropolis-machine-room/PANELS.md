# PANELS: one model, many views

Every Micropolis window has two parts:

- **A model:** the state it shows, the commands that change it, and when it opens.
- **Its views:** a dialog, a node in the Machine Room's outliner, an overlapping window, or a view
  in another browser tab.

The model knows nothing about how it is shown, so the same budget opens as:
- a panel in the play page's tiled stack, opening itself at the end of the year;
- a node in the outliner in the cabinet;
- a window on a second monitor.

The budget, evaluation, graphs, messages, R/C/I demand and sound are built this way.

## Stacks

Panels compose into stacks, as HyperLook composed its stacks. A stack is data, not code
(`apps/micropolis/src/lib/panels/stack.svelte.ts`). It holds:
- its name;
- its layout;
- which panels it holds, in what order;
- which panels are open, and the height each one was given.

It is saved as JSON, and can be exported, shared, imported and reset. A stack knows nothing about
how it is drawn; a host draws it.

- **The tiled host** (`TiledStack.svelte`) is the play page's.
  - It is one column tiled beside the map, as the OLPC version tiled its windows: the map ends
    where the column begins, so none of it is hidden and its edge autoscroll works. Hidden, the
    column takes no room.
  - One toggle in the top right corner shows and hides it. It never moves or changes size; only
    its arrow turns.
  - A strip of chips opens and closes panels.
  - Pressing a panel's title bar opens its pie: Up and Down opposite each other, Top and
    Bottom beside them, Fit (its own height) and Close. × closes it at once.
  - Each panel's bottom edge drags to set its height; a double-click gives back its natural
    height.
  - The column's left edge drags to set its width.
- **The cabinet's hosts:** the outliner, and later overlapping windows. They draw the same stack
  JSON with the same panel bodies.
- **An editor** for stacks, as HyperLook's were edited, writes the same JSON.

The panels so far:

| Panel | Shows |
| --- | --- |
| Demand | The R/C/I bars |
| Budget | Tax rate, funding sliders, the year's money, auto-budget; Accept and Cancel while the year waits |
| Evaluation | Public opinion, the worst problems, statistics |
| Graphs | The six histories over 10 or 120 years, in the Tk window's colours and scale |
| Messages | The engine's messages, newest first; those about a place go there when clicked |
| City | Save in the browser and load again, download and open .cty files, bundled cities and scenarios, a new random city |
| Speed | The speeds (`speeds.ts`), each setting the engine's speed, passes and tick rate together; Pause |
| Options | Auto budget, auto bulldoze, auto goto, disasters, city sounds, animation, messages, notices; game level |
| Disasters | Monster, fire, flood, meltdown, tornado, earthquake, as commands; disasters on their own |
| Sound | Effects, speech and voice |

## The budget

The budget is a panel built on `panels/budget.svelte.ts`:

- **When the engine asks** for the year's budget (`showBudgetAndWait`, from inside `simTick`):
  - the model records the budget as it stands;
  - it pauses just after that tick returns, because pausing inside the tick re-enters the engine;
  - the Budget panel opens and flashes.
- **The sliders** set the tax rate and each service's share. A share is set as the Tcl/Tk
  version's `sim RoadFund percent` did it: the share, this year's spending at that share, and the
  service's effect recomputed. The engine binding is `setFundingPercent`.
- **Accept** keeps the budget and resumes, if the city was running.
- **Cancel** puts the budget back as it was, then resumes the same way.
- **Opening it from the strip** does not pause: it is a look at the books, not the year's
  decision.

The engine binds:
- the shares: `roadPercent`, `policePercent`, `firePercent`;
- the amounts requested: `roadFund`, `policeFund`, `fireFund`;
- the amounts granted: `roadValue`, `policeValue`, `fireValue`;
- this year's spending: `roadSpend`, `policeSpend`, `fireSpend`;
- `taxFund`;
- for the other panels: `getHistorySeries`, `getHistoryRange`, `countProblems`,
  `getProblemNumber`, `getProblemVotes`, `getDemands`.

## Next

- **Commands.** The budget's changes go on the command bus (`budget.tax.set`,
  `budget.road.percent`, `budget.accept` and the rest), so they are recorded, scripted, sent to
  other players and offered to MCP. The sliders call the model directly until then.
- **Multiplayer.** The budget is one city's, so every player sees the same sliders move.
  Accepting can be put to a vote; that rule lives in the commands' policy, not the view.
- **A dialog host** for pages without a stack, showing the same bodies.
- **The outliner node** in the cabinet (`CABINET.md`): the year waiting opens the Budget node
  there, as the tiled host opens its panel.
- **The budget flow, to decide** for each way of showing panels, with auto-budget on and off.
  - Now:
    - Beside Auto-budget is a Pause toggle.
    - A big Continue button is enabled whenever the city is paused or the year is waiting.
    - Continue accepts the budget if one is waiting, then resumes.
  - Open questions:
    - Whether Continue should also close the Budget panel. It could be an option.
    - Whether, with auto-budget on, the year should still open the panel to show what it set.
  - The original Mac version put up a modal dialog that paused everything. With several
    players that stops everyone for one person's decision, so SimCityNet gave the budget a
    voting Done/Cancel: the year went on when enough players agreed.
  - The answer depends on the context:
    - one player in a tiled stack;
    - a cabinet with windows;
    - a classroom on one city;
    - players across the network.
  - So the flow belongs to the budget model's policy, not to any one view.
- **Pull-out steps on the panel pie.** Pulling further out along Up or Down moves the panel that
  many places. For stable feedback:
  - Each place is a ring of fixed width beyond the pie's edge.
  - A ring is entered at its outer border and left a few pixels back inside it (hysteresis), so
    the count does not flicker at a border.
  - The slice's label shows the count ("Up 3"), the stack shows a line where the panel will land,
    and a tick sounds for each step.
  - Top and Bottom stay as the far ends.
  - `@hyperties/pie` reports the pointer's distance along the chosen slice, so any pie can
    pull out to a value the same way.
- **The start screen**, as the Tk version's: generate a map and see it before playing, pick a
  scenario from its pictures, load a city, name it, choose the level.
- **The city library**: the City panel's saved cities grown into a browser of many, with
  pictures, the server's library, snapshots and cartridges, and in time a flight over the cities.
- **An illustrated manual for this interface.** Every panel, pie, key and gesture, with screen
  shots of each, in the same look as the guide and the manual (`tools/make-info-pages.mjs`), and
  printable whole. The pages already link to each other, with Play on every one.
- **Rearranging the panels from the menu of panels.** The pie on the column's background lists
  every panel in the column's order. Inside the labels' ring, an inner ring of grab handles, one
  per item, each a target of its own:
  - Pressing a handle (rather than a label) puts the pie in rearrange mode: it stays up, the
    grabbed item lifts and follows the pointer round the ring, and the others slide aside to make
    a gap where it would land.
  - Letting go drops it there: the column's order changes to match, so the menu and the column
    always agree. Escape, or letting go on the centre, puts it back.
  - Plain labels still toggle their panels, so the menu works as it does now for anyone who never
    finds the handles.
  - The same handles could reorder any pie whose items are a list the person owns: tools on a
    custom pie, a playlist in the Jukebox.
- **The zone query as a panel.**
- **Overlays on the big map.** The minimap's dithered overlays (`overlays.ts`) drawn in the
  WebGPU pass as well: each screen pixel is the overlay's colour or the city, never a blend, at
  random each frame, with the share of coloured pixels showing the amount.
- **Notices that pop out.** Dragging the Notice panel out of the column makes it a window over the
  map; later, window management lets people move and size every panel, and pull panels out into
  browser tabs of their own.
- **Mobile, played well.** On a phone or tablet the game should be as good as on a desktop: the
  panels as a sheet that slides up over the map rather than a column beside it, touch targets
  big enough for a finger, pinch to zoom and two fingers to pan, a long press for the tool pie,
  and the HUD and palette laid out for a narrow screen in either orientation.
- **Tilt cursor control.** A hand-held device's tilt, smoothed over time, is a direction, and a
  direction is all a pie needs: tilt toward an item, hold, and it is chosen; level again and it
  is the centre. Tilt can also steer the virtual cursor over the map and pan at its edges.
  Tilt and motion gestures are one more source the virtual cursor takes input from, beside a
  mouse, a pad and the keys, not something one program handles (the pie skill's "Remote
  gestures"). Today TileView only logs `devicemotion`; this needs `deviceorientation`, iOS's
  permission prompt (`DeviceOrientationEvent.requestPermission`, from a tap), a calibration to
  whatever angle the person holds the device at, a dead zone around level, and smoothing.

## Views to come

These are needed soon, and need the panel models first:

- **Views in other browser tabs.** The map full screen on one monitor, with the panels in a tab on
  another. Each tab holds views; one tab holds the engine, and the others talk to it over the
  port (`micropolisPort.ts`) with state out and commands in.
- **Several map views.** Minimaps and more editors on the same city.
  - A map view is a camera, a rectangle, a list of layers and an opacity.
  - A view can have a canvas to itself. Several views can also be composed in one canvas, all in
    the same WebGPU pass. A minimap over the corner of the full-screen map is then just more
    layers.
  - `WebGPUTileRenderer` draws the map as one quad from one uniform buffer. To compose views:
    - each view gets its own uniform buffer and bind group;
    - each view is drawn inside its rectangle with `setViewport` and `setScissorRect`;
    - the tile, sprite and cursor layers follow each view's camera;
    - a frame layer outlines the minimap, and its opacity is a uniform. It is opaque by default,
      translucent when asked.
  - The map and tile textures are uploaded once and shared by every view.
  - At a few pixels per tile, sampling the full tile atlas shimmers. Small views sample the Tk
    version's small-map tiles instead.
    - They are in `images/tilessm.xpm` in the micropolis-activity source: 960 tiles of 3×3
      pixels, each row padded to 4 (an XPM 4 pixels wide and 2880 high).
    - Converted to a PNG atlas, they are a hand-drawn low mip level, chosen by the view's scale.
    - Precision:
      - Each level is its own atlas, looked up by tile number exactly as the full tiles are.
        Hardware mipmaps of an atlas are never used, because they blend across tile edges.
      - Nearest sampling, at texel centres, clamped inside each tile's own cell, so no tile
        bleeds into its neighbour at any scale or sub-pixel pan.
      - A level is chosen by the device pixels per tile: the 3×3 tiles where a tile covers 4
        pixels or fewer, the full tiles above that. Nothing is blended between levels.
    - The data overlays (population, crime, pollution) draw one cell per tile or block in the
      same views.
  - The minimap shows each editor view's rectangle. Dragging a rectangle pans its view, as in the
    Tk and HyperLook versions.
- **Overlapping windows** in the Machine Room, holding any panel's body.
