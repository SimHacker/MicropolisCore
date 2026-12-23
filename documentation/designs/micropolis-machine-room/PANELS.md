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
  - It is one column beside the map, as the OLPC version tiled its windows.
  - A strip of chips opens and closes panels.
  - Each panel's title bar moves it up or down, or closes it.
  - Each panel's bottom edge drags to set its height; a double-click gives back its natural
    height.
  - The column's left edge drags to set its width, and the column hides and shows.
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
- **More panels:** the city chooser, options, disasters, the map overview, notices with live
  views, and the zone query.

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
