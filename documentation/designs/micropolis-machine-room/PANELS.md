# PANELS: one model, many views

Every Micropolis window has two parts:

- **A model:** the state it shows, the commands that change it, and when it opens.
- **Its views:** a dialog, a node in the Machine Room's outliner, an overlapping window, or a view
  in another browser tab.

The model knows nothing about how it is shown, so the same budget opens as:
- a dialog at the end of the year on micropolisweb.com;
- a node in the outliner in the cabinet;
- a window on a second monitor.

The budget is the first panel built this way. Evaluation, graphs, messages and the R/C/I gauge
follow the same pattern.

## The budget today

`apps/micropolis/src/lib/BudgetModal.svelte` opens when the engine calls `showBudgetAndWait`.
It offers an auto-budget checkbox, Later and Accept. It falls short of the earlier versions in
two ways:

- **It does not pause.** In the Tk and HyperLook versions the year waited while the budget window
  was open. Here the city keeps running behind the dialog.
- **It has no sliders.** The earlier windows had road, police and fire funding percentages, the
  tax rate, and a table of last year's taxes collected, cash flow, previous and current funds.

Most of these fields exist in the engine but are not bound to JavaScript. In `micropolis.h`:

- `roadPercent`, `policePercent` and `firePercent`: floats from 0 to 1;
- `roadFund`, `policeFund` and `fireFund`: the amounts requested;
- `roadValue`, `policeValue` and `fireValue`: the amounts granted;
- `taxFund`;
- `cashFlow`.

`cityTax`, `setCityTax`, `autoBudget`, `setAutoBudget`, `doBudget`, `pause`, `resume` and
`simPaused` are already bound.

## The budget model

`budgetPanel.svelte.ts` in the app, with these parts.

**State, reactive and read from the engine:**
- the tax rate;
- road, police and fire: each one's percent, amount requested and amount granted;
- taxes collected, cash flow, previous funds, current funds;
- auto-budget;
- whether the year is waiting on the mayor.

**Commands on the bus:**
- `budget.tax.set`;
- `budget.road.percent`, `budget.police.percent`, `budget.fire.percent`;
- `budget.auto.set`;
- `budget.accept`;
- `budget.later`;
- `budget.open`.

Being commands, they are recorded, scripted, sent to other players and offered to MCP like every
other change.

**Opening and pausing:**
- `showBudgetAndWait` sets `waiting`, records the speed and pauses.
- Accept applies the plan and resumes at the recorded speed.
- Later resumes without applying; the engine asks again next year.
- Opening the budget from a menu or the outliner does not pause: it is a look at the books,
  not the year's decision.

**Shared:** in multiplayer the budget is one city's, so every player sees the same sliders move.
Accepting can be put to a vote; that rule lives in the commands' policy, not the view.

## Views

- **`BudgetDialog.svelte`.** The micropolisweb.com dialog, rebuilt on the model with sliders and
  the table. It opens when `waiting` is set.
- **The outliner node.** In the cabinet, `waiting` opens the Budget node in the outliner and
  scrolls to it, instead of putting a dialog over the map. The node shows the same sliders and
  table, built from the same parts as the dialog.
- **A window.** When overlapping windows come, the same body sits in a window.
- **Another tab.** When views can live in other browser tabs, the budget body can be one of them.
  The model's state travels over the port and its commands come back as commands.

The body of each view is one component, `BudgetBody.svelte`, so the four views differ only in
their frame.

## Order of work

1. Bind the budget fields in `emscripten.cpp`: properties for the percents (settable), funds,
   values, `taxFund` and `cashFlow`. Rebuild the WASM and add a binding test.
2. Write `budgetPanel.svelte.ts` with its state, commands, pause and resume. Unit-test pause,
   resume and Later against a city reaching year's end.
3. Write `BudgetBody.svelte` and `BudgetDialog.svelte`, replacing `BudgetModal.svelte`.
   Browser-test that the dialog pauses the city and that the sliders change the granted amounts.
4. Add the outliner node, when the cabinet exists (`CABINET.md`).
5. Apply the same pattern to evaluation, graphs, messages and the R/C/I gauge.

## Views to come

These are needed soon, and need the panel models first:

- **Views in other browser tabs.** The map full screen on one monitor, with the panels in a tab on
  another. Each tab holds views; one tab holds the engine, and the others talk to it over the
  port (`micropolisPort.ts`) with state out and commands in.
- **Several map views.** Minimaps and more editors on the same city. Each one is a `TileView` with
  its own pan and zoom, sharing the engine and the tile textures.
- **Overlapping windows** in the Machine Room, holding any panel's body.
