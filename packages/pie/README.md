# @micropolis/pie

Pie menus in layers, each usable alone, so a pie's shape can be stated exactly, made by a simple
layout, filled with anything, tracked from any pointer, and drawn by any renderer.

The goal is direct manipulation of the menus themselves: pin a pie up and drag items into and
out of its slices to make new items, submenus (pie, linear, or a mix), and widgets, as Simon
Schneegans's Kando (an open source pie menu application for the desktop) has done with its WYSIWYG menu editor from its first releases, better with
each one, and as Blender's pie menus and its third-party pie menu editor set out to do, though
that editor edits through forms, not the menus themselves. This package is the groundwork for
that, built one layer at a time.

The rules for designing pie menus with it, from Don's writing and implementations since 1986
and from Kando, Blender and Krystian Samp, are written for agents and people alike as a skill:
[skills/pie-menu-design](../../skills/pie-menu-design/SKILL.md).

Why choosing by direction is faster than choosing by distance, and what that saves over the
"safe triangle" of linear cascading menus (the region a pointer may cross on its way to a
submenu without closing it), is summed up for Orion Reed at the end of
[Files, souls and machines](https://github.com/SimHacker/moollm/blob/main/designs/DIGITAL-TOPOLOGY-REPLY.md#postscript-the-time-lost-to-menus).

## The layers

| Layer | File | What it is | State |
|---|---|---|---|
| 0, shape | `shape.ts` | Slices as exact geometry: direction, subtend, inner and outer distance (outer may be open), ring, enabled; a centre with a radius that may itself be a target; gaps where there are no slices. Hit tests by position or by direction alone, and SVG outlines. | built |
| 1, layouts | `layout.ts` | What writes layer 0: `radial` (eight, the first up), `byDirections` (slices at fixed directions, each reaching halfway to its neighbours), rings; and placement inside a slice (`placeLabel`: justified away from the centre by direction, or turned along the slice). | built: radial, byDirections, labels |
| 2, contents | `pie.ts` | A pie is a shape and a map from slice id to an item. A slice may be empty and keeps its place. An item is a label, a submenu, an action, any widget, or a linear list drawn inside the slice. `fromList` makes a pie from a plain list. | built |
| 3, tracking | `tracker.ts` | No DOM: press-drag-release, click mode, mouse-ahead (the menu drawn only once the pointer has been still, within a few pixels, for the delay), selection by angle, by direction of motion, or both; from the keyboard, aim by direction, step through every choice, choose. By angle, the items as drawn are hit first, then the slices. | built |
| 4, drawing | `PieMenu.svelte` | Draws and tracks a pie at a place on the screen, measuring what it drew as the tracker's targets; submenus open where the pointer is, back to the parent from their centre (a back slice too, with `backSlice`); arrows, Tab, Enter and the keypad; what is current spoken to a screen reader; pinned, it stays up and takes clicks on its slices. Drawn with as little as possible: no outline round the outside (a slice extends without limit, so a quick stroke can go as far as it likes), a short line on each boundary out from the inactive centre (`edge`), the current slice lit just outside the centre, black labels on white with the current one gold (a newline in a label breaks it there, so a long label can be two or three lines), a small mark ending each label that opens a submenu (`marks`: 🥧 for a pie, ☰ for a linear menu, none for a command, any of them replaceable, or `false` for none), information drawn apart from choices (an item's `info` or `readout`, the title and the description are square and grey with a thin rule, choices rounded and white; an `info` item chooses nothing unless it has a submenu; letting go on it, clicking it or pressing Enter reads the whole of it, label and description, aloud through a polite live region and `onread`, and the menu stays up so a person listening can browse it item by item; submenus carry `aria-haspopup`, information `aria-roledescription`, and what is current is announced with its kind), and a dark shadow (0.78 opacity by default) solid out past most of the labels (`shadow.radius`, the label radius plus 64 unless given) and then fading over a wide ring, so the labels stand out against any background and only the ends of long ones reach past it. From top to bottom: the pie's name in a large label above the top item (`title`, on by default), the pie, and the current item's description (or the pie's `note` while nothing is current; `describe`, on by default) in smaller text below, wide and at most 96 pixels tall. Too near the window's edge it is drawn moved inward so all three fit, with the description's whole room reserved so a description appearing while tracking never moves it; it tracks the opening press by motion as if the pointer had been warped, with a ring where that is. With `edgeSlide` it slides there instead of appearing there, carrying the cursor with it, so a gesture made during the slide is kept; while up, presses and clicks are its own, not the page's under it. | built |

### Opened from a handle

`clickChoosesCenter` (default true): a click in a centre that is a target chooses it, which is how
a right click on an outline row opens or closes it. A menu opened from a handle passes false, so
a click on the handle shows the menu, to be clicked in, and the centre is chosen by a second
click.

### What is drawn is what is hit

A label often reaches past its slice into the next one, and pointing at the part of it that does
should pick that label; anything else looks like a bug to the person using it. So by angle, the tracker first hit-tests the items
where they are drawn (`targets`, rectangles the renderer measures: labels, list entries,
widgets), and only when the pointer is on none of them do the slices decide. The same targets
make a linear menu inside a slice work entry by entry (`list`, chosen as `S.0`, `S.1`), which is
where a list's overflow goes, and where an up or down slice can hold a column of related items.

### Turning a list into a pie

`fromList` is one way, Blender's: items take the compass directions in the order the
documentation of `UILayout.menu_pie` in bpy (Blender's Python API) gives, opposite pairs first (W, E, S, N) and then the diagonals, so the
first and most important items get the easiest directions; slices without an item stay empty in
their places; items past the eighth go into lists inside the south and north slices rather than
being dropped. Blender stops at eight; here the order and the overflow slices are parameters,
and other ways are other layouts: Don's fixed compass (`FIXED_ORDER`, N, E, S, W, then the
diagonals, so adding never moves anything), his 1998 reading order for fixed counts
(`readingOrder`), any named dial (`CLOCK` and `CLOCK_ORDER`, 12, 6, 9, 3 first), pinned and
flowing slices (`flowAround`), and Samp's arcs packed on an outer ring (`packArc`). On the compass,
`fromList` uses the fewest even slices that hold the items (two, four or eight), padding with
empty ones, as Don's ActiveX pies did.

### Why the shape comes first

A pie's directions are its meaning: the hand learns that Copy is up and right. So the shape is
stated before anything goes in it, and adding, removing or moving an item never moves another.
A pie can be asked for with eight slices and no items, and filled later, by hand or by an editor.
Layer 0 can state any layout exactly (a dial of 36 slices, two rings, a half-pie along a screen
edge, a missing slice where a thumb rests), and the layouts of layer 1 are conveniences that
write it.

### Odd counts

The evenizer pads an odd count with one empty slice, which chooses nothing, so opposite pairs
stay opposite and one item becomes an on and off switch: the item one way, a cancel as big as it
the other, as The Sims' pies did. It is on by default for `pie` and `fromList`, up to pies of
twelve (`EVENIFY_UP_TO`); past that an empty slot would be a hole in the menu, so the count is
kept. `evenify: false` turns it off, and a number sets another limit.

### Many items

A pie holds eight at most by default. `withMore` keeps a list's first seven and puts the rest
behind a last item, "More…", that opens them as a submenu, and so on down, eight to a submenu,
since a submenu's centre is its way back (with back slices on, `withMore(…, back = true)` leaves
one free in each). It groups by position, which is a stand-in: grouping by meaning, by the
person or by a layout agent, is better wherever the items have one.

### Tests, and what is not handled yet

The layers below the component have unit tests (`pnpm test`). The component is checked through
the pages that use it, in a headless Chrome (WillWrightShowForFood's
`apps/ties/scripts/places-pie-check.mjs` and `sparc-input-check.mjs`). Not yet handled: a pie in a window other than the page's
own (it listens on the page's window); touch; rings in the component (layer 0 has them, nothing draws
them specially yet).

### Slices, layouts and kinds of item

What is built:

- Layout policy (`LabelPolicy`), set as `PieMenu`'s `layout` (the default for every pie it
  draws), a pie's `labels`, or one slice's `layout`, each over the one before. `justify: "away"`
  justifies each slice's group by compass direction so it grows away from the centre: north-west
  and north-east stand on their point, south-west and south-east hang from it, west and east are
  centred on it, north stands on it and south hangs from it, both centred. `flow: "away"` runs a
  list away from the centre: leftward in a row on the left, rightward on the right, up at the
  top, down at the bottom, tidy for square icons and short labels. The defaults (`"first"`,
  `"rows"`) keep the first line level with the point and stack lists in rows.
- Linear menus (a pie's `linear` flag). Only the items' own boxes choose, as in a dropdown; the
  slices and the centre choose nothing and aren't drawn; the menu shows at once (there is no
  flick to make); the arrow keys step through the items; each list is drawn as a panel, with
  the title just above and the description just below. The slices still place the lists, so one
  slice pointing down is a pulldown menu (`dropdown(items, { toward })` makes one: down, up,
  left, right, or degrees), and lists in several directions are linear menus round the pointer.
  In a pie that isn't linear, a slice whose item is a list with no label also chooses only by
  its entries.
- Kinds of item: a command (the default), information (`info`, `readout`), a checkbox (`checked`,
  drawn ☑ or ☐, `menuitemcheckbox`) and a radio button (`radio`, the group's name, with `checked`
  on the one set: ◉ or ○, `menuitemradio`). Choosing a checkbox or radio button is a choice like
  any other; the page changes the value, and the pie shows it when next drawn.
- Pull-outs (an item's `pull: { step, most, text }`). Choosing the item does it once; pulling on
  out past its label does it again at each notch, `step` pixels apart, up to `most`. The notches are
  drawn along the slice, and the label says where it has got to (`text(n)`). Distance is measured
  along the slice, so straying sideways changes nothing. From the keyboard, + and - pull it out and
  in. A flick made before the menu is drawn is one notch, however far it goes. `smooth: true` makes
  it continuous: every distance has its own amount, 0 at the centre, 1 at the label's far end, and 1
  more for each `step`, drawn as a rod from the centre. So one menu can have items of any grain:
  one shot, counted in large or small notches, or continuous.
- Previews (an item's `preview(n)`), for any item. While it is current, the thing itself shows
  what choosing it would do, at the notch it is pulled to; leaving it or cancelling the menu calls
  `preview(null)`, which puts everything back; choosing it keeps what is shown. Sketchpad's Turn and
  Resize pies (WillWrightShowForFood, `apps/ties/src/lib/sketchpad/pies.js`) are the example: turns
  of 1°, 10°, 45° and 90° clockwise down the right and anticlockwise down the left, and 180°, which
  is the same both ways, at the bottom where they meet.
- Colour profiles (`colors.ts`). A profile names a pie's colours (`shadow`, `line`, `lit`,
  `text`, `back`, `currentText`, `currentBack`, `infoText`, `infoBack`, `infoRule`), each any CSS
  colour, rgba included. It can be given to `PieMenu` as `colors` (every pie it draws), to a pie
  (`colors`, a tinted submenu) or to an item (`colors`, a colour coded item paired with the
  submenu it opens), each filling in only what it names. `COLOR_PROFILES` has noir (the
  default: a dark shadow, black on white), paper (a light shadow), pastel, and deep. A colour
  profile viewer, picker and editor, shared with the rest of the page, is planned.

## Where it is going

Each of these goes in when it is needed, one step at a time, in the layer it belongs to.

### Planned: options, slices with several items, and default items

These are plans, not built yet. They are written down now so the layers stay ready for them.

Every feature an option, every option a parameter. Each behaviour is switched on or off by an
option with its parameters, and options come from two places that agree: `PieMenu`'s Svelte
properties (bindable, so a page can change them live), and a plain options object that can be
loaded from a config file (JSON or YAML) and passed as one property, with individual properties
overriding it. The options already built (`title`, `marks`, `layout`, `edgeSlide`, `backSlice`, `shadow`, `radius`,
`edge`, `lock`, `pinned`, the evenizer's limit, the tracker's `policy`) move into that object.

The description follows what is current. With nothing selected it describes the whole menu (the
pie's `about`, now its `note`). With an item selected it describes that item, including the
parameters of the selection: the distance pulled out, the amount of twist, and which item of a
pull-out slice is selected.

Slices with several items (layer 2 contents, layer 3 tracking, layer 4 drawing). A slice can hold
a short list of items, compatible with a drop-down menu's list, up to eight slices to a pie (or
twelve if wanted), each holding a list. Item ids are already `${sliceId}.${index}` for the
entries of a slice's `list`, so the contents need only these additions:

- `selected`: the index of the item currently selected in the slice. The pie keeps it as state
  per slice, so the slice reopens with the same item selected, like a drop-down showing its
  current value.
- `default`: the index of the slice's default item (see below).
- `show`: how the slice draws and tracks its items, one of:
  - `pull`: one label at a time. Pulling out further along the slice steps through its items, so
    the distance picks the item; layer 0's rings already describe distance bands within a slice.
  - `all`: every item drawn at once, each with its own label box as a target (as `list` entries
    are now), with the slice's background choosing the first item, typically the most important.

Default items, from OPEN LOOK. In OPEN LOOK, a pinnable menu marked one item as its default with a
ring around it; holding Control while choosing an item made it the default. A button with a menu
(a command menu, radio buttons, a selector of options) then did its default item when clicked,
without opening the menu. Here a slice's `default` index plays that part: a click where the pie
would open can do the default at once, Control while choosing sets it, and the default is drawn
with a ring. A drop-down's list with its default becomes a slice's items with a `default` index.

Pinned and flowing slices (layer 1). Some slices are pinned to a direction; the rest share
the space left between them, each taking an equal part. Kando pins items by angle and lets their
siblings flow; `byDirections` is the pinned half of that, and the flowing half divides the arcs
between pinned slices.

The way back (layers 1 and 3). Releasing in a submenu's centre pops it and goes back to the
parent; Escape cancels the whole tree. A submenu keeps its own layout whatever item opened it, so
it stays dense and is the same pie when reused under another parent, a dynamic one, or one a
person made. Kando's back slice, the direction opposite the way in pinned to the parent
(`withBack`), is an option: `backSlice` on `PieMenu`, off by default.

Guides rather than limits. Blender's built-in pies stop at eight items, a sound default. Here the
count is unlimited, so a 360-degree dial of 36 slices, or a menu of 10 or 12, can be made; the
constraints that help people who are not HCI researchers make good menus are guides, on by
default and each one able to be turned off or tuned: at most eight items before the layout says
so; a smallest subtend; labels that don't overlap; targets sized and placed for Fitts' law
(distance and width, with the open outer edge of a slice making its target as wide as the
screen); keeping the easy directions for the common items.

Pull-out (layers 0, 2 and 3). Distance from the centre is a value as well as a threshold: a
slice can take a parameter from how far out the pointer is (a repeat rate, a size, an angle: built,
in notches, as an item's `pull`), or open the next ring or a submenu past a distance. Rings are layer 0 already.

Anything in a slice (layers 1, 2 and 4). Commands, information, checkboxes and radio buttons are
built (below); then icons, sliders, banks of sliders, swatches, any widget (`widget: { type, ... }`),
placed by layer 1 at a distance and justified by direction like any group, as Blender's pies place
their widgets. A slider either turns to run along its slice's axis (`orient: "slice"`) or sits
level in a row like the rest (`orient: "rows"`). A renderer draws what it knows and shows the rest
by its label. Every slice is then some combination of: empty, one item, or several; several shown
all at once or one at a time (`show`); each item a command, information, a checkbox, a radio
button or a widget; laid out by `layout`. All of it is data, so a menu like Blender's richest is
written and edited, not programmed: no special-purpose code per menu.

Editing by direct manipulation (layer 4 and above): a WYSIWYG pie editor, in the line of
HyperLook's editing of live interfaces, where the menu being edited is the menu in use. Since a
pie is only data (slices, items, layouts, kinds), the editor writes the same data a config file
holds, and a person can change any menu they use. Pinned up, a pie's empty slots are drop
targets (`data-slot`) already. Next: a property sheet for the selected slice or item (its kind,
`layout`, `show`, `default`, its widget's parameters); drag an item out of a slice, into another or into an empty
one; drop on the centre to make a submenu; change the count, the first direction, a slice's
subtend or a ring's radius by dragging its edges, with the guides showing as you go.

Items that become tabs (layer 4 and above, with the webtop). An item can stand for a panel. Choosing
it pops the pie down but leaves that item up, now a tab, and opens its panel beside it with the
tab as the panel's title. The tab stays attached to the panel but can be moved to any position
along any of its edges, as NeWS tabbed windows' tabs could. From there a tab snaps into an outline,
onto a stack (a spike of tabs), or into another window's edges and plugs. A tab carries a richer
interface than a menu item: its own panels, buttons, pie menus and live displays, pulled out of
the pie onto the desktop, into the outline, or into the chat log. Until then an item stays light
and menu-shaped (a label, a kind, a few flags), with nothing in it that a tab would need to undo.

A layout agent, later. The heuristics pull against each other: opposite pairs first, the
easy directions for the common items, related items together, the way back opposite where a
submenu was opened, labels that fit, at most eight before a list or a ring, what the person
asked for and what they have learned. A layout agent, a language model in the stack with these
heuristics and the guides as its tools, could weigh them for each menu, respect what the person
pinned, and explain its choices, with the person's hand always winning.

Menus written as text. HyperLook made nested menus from a nested outline typed in a text
editor. That is easy for anyone and good for linear menus, but it says nothing about an item's
action, layout or overrides without a language of its own. YAML can say everything, with
comments, but asks people to know a file format. Both, then:

- an outline, one item a line and indented under its parent, makes a menu tree with good
  defaults (the count from the items, even-ified, labels from the lines);
- YAML holds what the outline can't (actions, pinned directions, widgets, overrides), keyed to
  the items the outline made;
- the outline is also the menu tree's table of contents: select a line and the editor shows that
  menu, open at that item.

The outline alone never describes a menu completely, and isn't meant to; the YAML fills in the rest.

### Planned: where the title and description go

Today the title is above the menu and the description below it, in a pie and in a linear menu
alike. Later layers of configuration, hooks and code can put them elsewhere: the description
under the title, or beside the current item and moving with it. A colour profile viewer, picker,
editor, maker and deleter, shared by every part of the page that has colours, will edit the
profiles in `colors.ts` and those people make.

### Planned: pies for choosing along dimensions

Design: [color-and-font-pies.md](../../documentation/designs/color-and-font-pies.md), drawing on UniPress
Emacs's colour and font pies (1988), with the paint blob palette and the image palette. Links get
their own: [link-disposition-pie.md](../../documentation/designs/link-disposition-pie.md), from Hyperties'
window-choosing pie on NeWS.

Colour pies. A pie can map a colour space onto direction and distance: hue round the circle and
saturation or lightness outward, or any other representation and projection. Each item stands
for a dimension, and the pie it opens is a slice along that dimension, where you point at the
colour you want. Dragging a pie's edge outward makes it bigger, for finer choices. One kind
shows the colours of an image, each taking an area in proportion to how much of the image it
covers, clustered by use in a stable radial projection that can follow a video smoothly, without
jitter.

Exploring, not only choosing. A font pie tree (family, style, size and the other attributes) is
one to move around in, trying changes along different dimensions before letting go: going
between pies, turning knobs, moving through it without changing anything, and undoing any
change. This is direct manipulation, in Shneiderman's sense, applied to exploring a space of
parameters along several dimensions, some of them computed.

### Planned: speech

Today a pie speaks through the browser's accessibility layer: a live region a screen reader
reads, and `onread` for the page. A later layer gives it a voice of its own through the speech
synthesis library, joined to the page's speech orchestration, so a pie can be heard by anyone who
likes to listen, not only screen reader users: each item as it becomes current, information read
in full when let go on, with voices and timing set by the same options as the rest.

## Where it is used

- WillWrightShowForFood's machine pages: the pie on each button of the mouse on the page, which
  drives an emulated machine's mouse ([INPUT-PROFILES.md](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/INPUT-PROFILES.md));
  next, a pie on every key on the page, and the context pie of Screen Angel (the overlay that
  operates applications through their own interface).
- Micropolis, as the consumer of the virtual pointer
  ([virtual-pointer-and-pie-cursors.md](../../documentation/designs/virtual-pointer-and-pie-cursors.md)),
  in place of `apps/micropolis/src/lib/PieMenu.svelte`.

## Use

```js
import { pie, Tracker, CENTER } from '@micropolis/pie';
import PieMenu from '@micropolis/pie/PieMenu.svelte';

const tools = pie({ count: 8, center: { radius: 12, target: true } }, [{ label: 'Bulldoze' }, { label: 'Road' }, undefined, { label: 'Zone' }]);
```

```svelte
<PieMenu pie={tools} at={{ x, y }} pressed onchoose={(id, item) => run(item)} />
```

`pnpm test` builds and runs the tests with Node's test runner.

## License

MIT ([LICENSE-MIT](../../LICENSE-MIT)), like the rest of the TypeScript in this repository. Only
the Micropolis engine, the C++ from Maxis and Electronic Arts, is GPL ([LICENSE](../../LICENSE)).
