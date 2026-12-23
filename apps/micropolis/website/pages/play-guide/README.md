---
title: Playing Micropolis
slug: play-guide
path: /play-guide
header: Playing Micropolis
description: How to play Micropolis in your browser, at /play/micropolis.
nav:
  order: 15
  tooltip: "How to play Micropolis in the browser"
---

This guide is for [the game](/), which fills the whole window. Press **?** while playing, or
click the **?** in the top left, for the list of keys.

## The screen

- **The map** fills most of the window.
- **The tool palette** runs down the left edge. Each tool shows its price and its key.
- **The heads-up display** is in the top left corner. It shows:
  - your money, the date and the city's name;
  - the demand bars for residential (R), commercial (C) and industrial (I);
  - the tax rate and the speed.

  Clicks pass through it to the map. When you point at it, its background clears so you can see
  what you are building underneath; only the part you point at keeps its own.

  Its parts are controls: the money opens the Budget, the date the Graphs, the city's name its
  Evaluation, and the demand bars the Demand panel; click again to put them away.
  Press the **Tax** or the speed and drag left or right: a slider comes up and the value changes
  as you drag. Click either without dragging to see the Budget or the Speed panel.
- **The panels** are in a column on the right. The **»** button in the top right corner hides
  them, and **«** brings them back. The button never moves.

## Building

Choose a tool from the palette, by its key, or from the tool pie. Then click or drag on the map.

- **Roads, rails and wires** follow your drag tile by tile, so they always join up, however fast
  you move.
- **Zones and buildings** are placed side by side as you drag.
- **A refused tool** says so in the HUD and plays "Sorry", or a quiet boop if you turn Sorry off
  in the Sound panel. The bulldozer is quiet when there is nothing for it to do. Dragging a zone over one of its own kind is quiet too.
- **Ctrl** keeps a drag straight: hold it while drawing a road, rail, wire or a row of zones,
  and the stroke stays on the row or column it started on, whichever way you have gone further.
  You can press it partway through.
- **The bulldozer** clears a building from its centre tile.
- **The query tool** opens a report on the tile you click: what kind of tile or zone it is, and
  its density, land value, crime, pollution and growth.

### The tool pie

Hold the right mouse button on the map and a pie menu opens around the pointer. Move toward a
tool and let go to choose it. Zone and Build open smaller pies with the zones and the larger
buildings. The layout is the one the X11 version of SimCity used, so your hand learns where each
tool is.

The pie has every tool, so the Tools palette on the left can be closed with the **«** button in
its corner, for more map. The button stays in the corner; **»** opens the palette again.

## Moving around

- **Pan:** drag with the middle button, or hold Shift and drag. Holding Shift opens the pointer
  into a hand and puts the tile cursor away; pressing closes the hand on the map. Hold
  Ctrl as well to pan only across or only up and down.
- **Zoom:** the mouse wheel, or the `,` and `.` keys.
- **Arrow keys** pan, faster the longer you hold them.
- **Edge scrolling:** hold the pointer near the edge of the map while drawing and the map scrolls
  that way, faster nearer the edge. While panning it scrolls the other way, so the drag carries
  on. Zoomed out, the same speed on screen covers more of the city.

## Time

The **Speed** panel's slider and the keys **1** to **9** choose a speed, from Super Slow on 1,
through Normal on 3, to Flat Out on 9; each notch is two or three times as fast as the one
before. The slowest speeds still animate smoothly.
**Space** or **0** pauses and resumes; the city resumes at the speed you
chose.

## Panels

Each panel can be opened and closed from the row of buttons at the top of the column, or from the
**menu of panels**: press the 🥧 at the start of the row (its tip explains this side of the screen), click the column's empty background (there is always room at the bottom of the
column to click on), or press the right button there, for a pie of every panel, checked when it
is open. The row of buttons has an edge under it: click it to hide the buttons or bring them back,
or drag it to make the row shorter.

- **Panel pie:** press on a panel's title bar for its pie.
  - Up and Down move it past the next open panel; Top and Bottom, beside them, move it to
    either end.
  - Close closes it.
  - **Size**, on the right, opens a smaller pie: Big up, Small down, its own size to the right.
  - **Panels**, on the left, opens the menu of panels, to open or close any of them.
  - The choices that do not apply are greyed out.
- **Resizing:**
  - Drag a panel's bottom edge to make it taller or shorter. Double-click the edge to give it
    back its own height.
  - Drag the column's left edge to make it wider or narrower.
  - Drag the column's edge well past its narrowest and it reads "Release to close". Let go to
    close it, or drag back out to keep it.

The panels and their order are remembered for your next visit.

### Map

The whole city, small. The white rectangle is what the big map shows. Press or drag in it to move
the big map there, and scroll or pinch over it to zoom the big map. Drag the panel's bottom edge
to make it bigger or smaller.

The **Overlay** menu shows one of the city's maps over it: population density, rate of growth,
traffic, pollution, crime, land value, the power grid, or fire and police coverage. The more there
is in a place, the more of its pixels take the overlay's colour, up to half of them. The pixels are
picked at random each time, so the overlay shimmers. Rate of growth shows rises in green and falls
in red.

### City

Save the city in this browser, under a name, and load it again later. Download it as a `.cty`
file, or open one. Start one of the scenarios, load one of the bundled cities, or make a new
random city.

### Speed

A slider with the nine speeds, the name and rate of the one chosen, and Pause.

### Demand

The residential, commercial and industrial demand bars. A bar up from the middle line means
people want more of that kind of zone. A bar down means there is too much.

### Graphs

The city's history over 10 or 120 years: residential, commercial and industrial population, cash
flow, crime and pollution. Under the graph, choose 10 or 120 years, and tick the **Histories** to
show or hide each line; the arrow beside Histories folds the list away. Drag the edge under the
graph to make it taller or shorter.

### Evaluation

What the people think of the mayor, the problems they complain about most, and the city's
statistics and score.

### Budget

The tax rate and the funding for transportation, police and fire, with the year's taxes, cash
flow and funds.

- **Auto-budget** lets the city set its own funding each year.
- **Without auto-budget,** the city pauses at the end of each year and the Budget panel opens.
  Adjust the sliders, then choose **Accept and continue**, or **Cancel** to keep last year's
  budget.
- **Pause** stops the city. The large **Continue** button resumes it.

### Notice

The latest important news, such as a disaster, a crash or a milestone, with a live view of the
place. A notice about the monster, a tornado or the traffic helicopter follows it while it is
about. **‹** and **›** step through earlier notices; a new one always shows as it comes.
Press the view to slide the big map there, and scroll over it to zoom the view. Clicking the
message bar under the map opens its notice here.

### Messages

Everything the city has told you, newest first, with the month. Scroll down for older messages.
Click a message about a place to slide the map there.

### Options

- **The city's options:** auto budget, auto bulldoze, auto goto, disasters, the city's own
  sounds, animation, messages and notices. With auto goto on, the map slides to where something
  happens.
- **The tile set:** ten looks for the same city. You can also step through them with `-` and `=`.
- **The game level.**
- **Start fresh:** **Reset Options** puts the options back as a new city has them and the tile
  set back to Classic. **Reset Interface** puts the panels, the tool palette, the overlay, sound
  and the voice back as a new player finds them; your saved games are kept. Adding `?reset` to the
  address does the same as Reset Interface.

### Disasters

Make a monster, fire, flood, meltdown, tornado or earthquake happen now, and choose whether
disasters also happen on their own. An earthquake shakes the whole screen for a few seconds: the
map, the minimap, every panel and bar, each its own way. The pies stay still.

### Sound

- **Effects:** sound effects and their volume.
- **Speech:** whether the names of tools and pie items are spoken.
  - They can be spoken with the original recordings, or with your computer's speech synthesizer.
  - Names without a recording use the synthesizer.
  - Items you cannot choose are spoken quietly, at a volume you set.
- **Voice:** the voice for the synthesizer, with its volume, speed and pitch.

### Eggs

Hidden things. Most of them change the city for good, so save it first.

- **Zap:** SimCity's hidden cellular automata. **Melt** runs the city together like wax; **Eco**
  makes patterns that crawl. While one runs, its controls show: the flow added at every tile
  (−128 to +128), the tile map offset, the steps each tick, and what happens at the edges, with a
  🎲 for a random flow or offset. While it runs its button reads **Stop**, which goes back to the
  city simulation, on whatever is left.
- **Money:** **FUND**, SimCity's own cheat, gives $10,000, and one time in four an earthquake.
  The other buttons just add money.
- **Mayhem:** **All Disasters** at once, and the **Mega Earthquake**, which rises, pounds and
  falls, scattering fires as it shakes. Its energy says how hard and how much falls (at 10,
  nothing solid is left), its duration how long. It blinks yellow under the pointer and red while
  it shakes; press it again and it stops at once, which no earthquake can, and what it broke stays
  broken. The Eggs panel holds still while everything else shakes, so its buttons stay under your
  hand. No key starts any of these.

### About

Who made Micropolis, the credits, and links to read more, grouped by who might be reading:
players, the people behind it, teachers, interface designers, game designers, programmers. Every
link opens in a new tab, so the city keeps running.

## Keys

| Keys | What they do |
| --- | --- |
| Tool letters (shown in the palette) | Choose a tool |
| Right button on the map | Tool pie |
| Middle drag, Shift+drag | Pan |
| Ctrl while dragging | Keep the stroke or pan straight |
| Wheel, `,` `.` | Zoom |
| Arrow keys | Pan |
| Space, `0` | Pause and resume |
| `1` to `6` | Speed |
| `[` `]` | Lower and raise taxes |
| `-` `=` | Previous and next tile set |
| `?` | Keys and help |

## More

- [The Micropolis manual](/manual/index.html): the [tutorial](/manual/tutorial.html), the
  [reference](/manual/reference.html), and [inside the simulator](/manual/inside.html).
- [About Micropolis](/pages/about): its history and the people behind it.
