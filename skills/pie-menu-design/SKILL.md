---
name: pie-menu-design
description: Designs, lays out, reviews and implements pie menus by the principles Don Hopkins gathered from 1986 on (NeWS, X10 uwm, HyperTIES, SimCity, The Sims, ActiveX, JavaScript, Unity), with Kando's, Blender's and Krystian Samp's ideas, using @hyperties/pie. Use when an agent makes a pie menu from a list of commands, arranges or reviews one, puts a pie on a key, a button or a panel, or changes the pie library.
license: GPL-3.0
tier: 2
allowed-tools: [read_file, write_file, run_terminal_cmd]
related: [micropolis-command-bus, micropolis]
tags: [pie-menus, hci, fitts-law, layout, menus, accessibility]
---

# Pie menu design

Rules for making pie menus that are fast, self-revealing (they show a novice what they offer),
and built for rehearsal: choosing by sight practises the gesture an expert later makes by feel,
mousing ahead with eyes shut. Each rule says where it comes from and which part of `@hyperties/pie`
([packages/pie](../../packages/pie/README.md)) carries it out. When rules pull against each
other, the section "Weighing" says how to choose, and the person's own placement always wins.

Three companions go with this file:

- [PRINCIPLES.md](PRINCIPLES.md): the reasons behind the rules (Fitts' law, Hick and Hyman, direct
  manipulation and its four properties, the gulfs of execution and evaluation, least
  astonishment, self-revelation and rehearsal, stable directions, visible modes, novice to expert
  by choice). When a rule doesn't fit a case, decide from these.
- [FROM-THE-WEAPON-WHEEL.md](FROM-THE-WEAPON-WHEEL.md): pie menus for players who already use a
  game's weapon wheel (GTA's), in the game's own words: slot, loadout, equip, tab, stash, and what
  a mouse adds, distance.
- [EXAMPLES.md](EXAMPLES.md): what Micropolis's play view does with these pies, each with its
  reason and how it carries over to other programs and libraries. Examples to choose from, not
  requirements.

## What a pie menu is for

- **Direction, not distance, picks the item.** "Pie menus are fast because the distance to each
  target region is small, and the size of each target area is large" (Don's [pie menu cookbook](https://github.com/SimHacker/PieMenus/blob/master/Misc/piemenu-cookbook.txt), citing
  [Fitts' law](https://en.wikipedia.org/wiki/Fitts%27s_law) as Card used it). Each item is next to the cursor in its own direction; a
  linear menu puts every item in the same direction at a different distance, so the lower ones
  are always slower. In the CHI'88 experiment (Callahan, Hopkins, Weiser and Shneiderman, ["An
  Empirical Comparison of Pie vs. Linear Menus"](https://doi.org/10.1145/57167.57182)), pies were "about 15% faster and with a
  significantly lower error rate" (mean errors per cell 0.55 against 0.95, in the table of ["Pie
  Menus Outside the Box"](https://github.com/SimHacker/PieMenus/blob/master/Misc/PieMenus-Outside-the-Box.html)). "We remember angles much better than distances"
  ([Ted Selker](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/ted-selker/README.md)).
- **A slice reaches to the edge of the screen.** "The active regions actually extend past the
  menu window edge" (cookbook). Moving further out gives "more reliable control over the
  direction". So slices have an open outer edge unless a ring needs one (`Slice.outer` null).
- **The whole gesture is the choice**: the direction between the press and the release. Pies
  "fully saturate gesture space": every stroke means something, and there are no syntax errors,
  unlike handwritten gestures ("Where is the boundary between an S and a 5?").
- **Novices read, experts flick, and one trains the other.** "Easy for novice users, who just
  follow the directions, and efficient for experienced users, who can quickly mouse ahead once
  they know the way." Using the menu by sight rehearses the motion used without it.
- **Self-revealing and correctable.** The menu shows what is there; while the button is down the
  person can move to another item, or back to the centre to cancel.
- **Pies, not only menus.** Calling them pies drops the historical baggage of menus: a pie can be
  a node in a directed graph or a map, not a tree ([MediaGraph](https://donhopkins.medium.com/mediagraph-demo-a7534add63e5)'s user-made "pie maps"
  of songs, [iLoci](https://donhopkins.medium.com/iphone-app-iloci-by-don-hopkins-mobile-dev-camp-6192ca6b5dcd)'s
  memory palaces of pies). From Don's first notes (1986): setting a clock's hands, a colour
  palette, yes and no as up and down, scrolling with distance as the amount, percentages, moving
  in a game.
- **What a pie is not for.** "Pie menus aren't good for dynamically generated lists, or very many
  items" (Don, 2016): they can't be scanned or sorted alphabetically, and a full-screen pie hides
  the view. Use a linear menu, a list inside a slice, or a search for those.

## Rules for laying out a pie

1. **A pie contains slices, and slices contain items.** A pie has N slices, each with zero or
   more items: the model that lets the shape be fixed before anything is in it (layer 0 and 2 of
   `@hyperties/pie`).
2. **Keep directions stable.** Adding or removing an item must not move the others: "Changing
   the number of choices changes the direction the choices are in, and requires the user to look
   at the menu" (cookbook). Decide the shape first, then fill it (`pie({count})`, `put`), and
   leave empty slices empty (Don, 2026: "Item addition never shifts existing directions"; "The
   Sims should have used this approach. Instead we divided by N").
3. **Use even counts: four, then eight.** "Four is the most ideal number" (good for touch and big
   fingers); "eight is the ideal number if the screen is large enough"; ten and twelve are "past
   the 'seven, plus or minus two' sweet spot", so stick to eight "unless your slices semantically
   fit into that number of directions": a dial of digits, hours, months, the zodiac ([30 year
   retrospective](https://donhopkins.medium.com/pie-menus-a-30-year-retrospective-5bdcb24a835a)).
   With two or four slices Fitts' law dominates, each slice half or a quarter of the screen; with
   more, the cost becomes mental: remembering directions, and having a framework for them. Seven
   has none ("no common English word or concept for all but one of the directions"); eight has the
   compass, twelve the clock. The marking menu studies agree: with the menu hidden, performance
   fell off more slowly for even counts ([1993](https://doi.org/10.1207/s15327051hci0801_1)), and
   they recommend even counts up to twelve ([1994](https://doi.org/10.1145/191666.191759)). Pad an
   odd count with inactive dummy slices rather than spreading it unevenly (ActiveX `MaxSlices`: 3
   becomes 4, 5 to 7 become 8). Four and eight also map onto the arrow keys and the numeric keypad.
   One item becomes two, the item one way and a cancel as big as it the other, like an on and off
   switch, as The Sims did, instead of one item in every direction with cancel only in the tiny
   centre. Stop evening past a dozen, where an empty slot is a hole rather than a cancel. (The
   evenizer: `evenify` on `pie` and `fromList`, on by default, up to 12, a number for another
   limit, `false` to turn it off; the `COMPASS` and `CLOCK` dials.)
4. **The first items get the best directions.** Up and down are the easiest and were picked
   fastest by novices with a mouse (CHI'88); left and right next; the diagonals last. Two fills:
   - Don's fixed compass (2026): N, E, S, W, then the diagonals (`FIXED_ORDER`).
   - Blender's, from bpy's [`menu_pie`](https://docs.blender.org/api/current/bpy.types.UILayout.html): opposite pairs first, W, E, S, N, then NW, NE, SW, SE
     (`BLENDER_ORDER`, the default of `fromList`).
   Don's 1998 reading order (N; N S; N W E; then S; at five, eight slices with 2 at NW and 3 at
   NE) reads well but moves items as the count grows; use it only for a menu whose count is
   fixed (`readingOrder(n)`). People search a ring from twelve o'clock, alternating sides, and an
   outer ring outward from its parent (Krystian Samp's
   [visual search study](https://doi.org/10.1007/978-3-642-23768-3_21)), which is another
   reason to start at north.
   Common operations on several menus "must use the same direction regardless of context or high
   error rates will occur" ([Fabrik](https://doi.org/10.1145/62084.62100), Apple, 1988): consistency across menus, not just within one.
5. **Opposites opposite, orthogonals at right angles, spatial items in their own direction.**
   Open and Close, Next and Previous, Undo and Redo face each other; the corners of a Stretch go
   to the corners; a command followed by a click goes in the direction the person will move
   next (cookbook).
6. **Dangerous items need a change of direction.** A confirmation submenu should put "Yes" in a
   different direction from the one that opened it, so a flick can't carry through ("Zap? nuke"
   at the top, not in Zap's own direction). L1-A on a Sun's pie: A up, then Yes down.
7. **Continue a submenu in its parent's direction.** Put the submenu's most common item in the
   same direction as the item that opened it, so the usual case is one straight stroke ("Move…"
   right, then "unconstrained move" right). Give related submenus similar arrangements.
8. **The way back is the centre.** Releasing in a submenu's centre, choosing nothing, pops the
   submenu and goes back to its parent (ActiveX `DoSuperPieMenu`); Escape cancels the whole
   tree. A submenu keeps its own layout whatever opened it, so it is as dense as it can be, isn't
   bent into an awkward shape by the item it hangs from, and stays the same pie when it is
   reused under another parent, a parent built at run time, or one a person made. Kando's back
   slice, the direction opposite the way in reserved for the parent (`withBack`), is an option
   (`backSlice`), off by default.
9. **Pin some, let the rest flow** ([Kando](https://github.com/kando-menu/kando)'s fixed angles): items the person has placed keep their
   directions; the others share the remaining arcs (`flowAround`). Never move a pinned item to
   make room.
10. **Labels: horizontal, never overlapping, obviously theirs.** Centre the top and bottom labels
   above and below their point; justify left and right labels away from the centre; put the
   corner nearest the centre at the point for the rest (`placeLabel`). Push the label radius out
   until no two labels overlap, as NeWS's pie menus could (`labels: { radius, fit: true }`,
   `fitRadius`: each label is measured once and slides along its own direction as the radius
   grows, so the smallest clear radius is found without laying it out again). Off by default, on
   for pies whose labels crowd. Wide labels belong at the top and bottom, where they don't widen
   the menu.
11. **What is drawn is what is hit.** A label is selectable wherever it is drawn, even where it
   reaches into the next slice; only off every label do the slices decide (`Tracker.targets`;
   ActiveX `piemenu.htc` hit-tests labels first too).
12. **Distance can be a value.** Direction picks the primary choice, distance an argument to it:
   the font menu's direction is the style and distance the point size, shown live in the slice;
   the colour menu's distance is brightness. Put the primary choice on direction, so changing the
   argument doesn't change the choice. For a few related sizes (small, medium, large), distance
   can pick among discrete sub-items (pull-out), at the cost of the trade of distance for
   precision.
13. **Many items: submenus by group first, then rings, then paging.** Nesting works when the
   items fall into related groups; don't make trees too deep or too wide. Rings can hold more
   items outside (an atom's shells, `ring`), but look cluttered unless the items are small icons.
   Krystian Samp packs a submenu on an outer ring next to its parent, each item only as wide as
   it needs (`packArc`). For long lists, page through groups of eight, with the other groups
   shrunk above and below and still selectable; spinning a spiral "pretty much sucked". Keep
   directions the same as the person pages. Linear lists inside the up and down slices take
   overflow (`Item.list`).
   For a plain list with no groups of its own, `withMore` keeps the first seven and puts the
   rest behind "More…" (eight to a submenu, since the centre is the way back); group by meaning instead
   wherever the items have one.
   Paging is the weakest of these: Don called his ActiveX paging "a weird way... which I was never
   very happy with". Schneegans's Trace-Menu makes artificial submenus past eight entries, each
   labelled with what it holds. The NeWS 1.0 pie of 360 items is the example of what not to do.
14. **Twelve and other dials.** Compass names are one way to name slices; a clock's hours,
   Roman numerals or the zodiac are others (`CLOCK`, `CLOCK_ORDER`: 12, 6, 9, 3, then the hours
   between). The fill order works the same for any dial.
15. **A submenu shows the path to it.** Don's first notes (1986): submenus "overlayed, offset in
   the direction of the item, by a certain radius. You could then see the path you used", with a
   way to step back. Kando draws connectors between the centres along the chain. [Mark Weiser](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/mark-weiser/README.md)'s
   reading: the path left on the screen is what experts remember, by muscle memory
   ("zig-zag-zig-zig-zag"), not by name. Jaron Lanier, quoted in Don's
   [*Dr. Dobb's* article](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/don-hopkins/sources/ddj-1991-design-implementation-pie-menus.md) (1991): "The mind may forget, but the body remembers."
16. **Slices need not be equal.** "It might be nice to make some sectors wider than others, so
   that they are easier to choose" (1986). Give the most used or most dangerous-to-miss items
   wider slices (`Slice.subtend`), keeping directions where they were.

## Rules for tracking

- **Open under the cursor, in the inactive centre.** "Pie menus should always pop up underneath
  the cursor." The centre, a few pixels across (8 in Don's implementations, 10 in Unity, Kando's
  is larger), selects nothing, or is a target of its own (`center.target`).
- **Both press-drag-release and click.** A press released in the centre leaves the menu up to be
  clicked in; a press moved out and released chooses (`Tracker`, `stayOpenOnClick`).
- **Mouse-ahead, and don't draw a menu the hand has already left.** The menu "pops up only after
  you stop moving": draw it when the pointer has been still a while (ActiveX `PopupDelay` 250 ms,
  Fabrik half a second, "the short delay prevents flashing"), not on a timer that runs while the
  hand moves (`showDelay` counts stillness in the tracker, and `stillRadius`, a few pixels,
  is what counts as still, so a shaky hand or a trackpad still gets its menu). A quick
  flick chooses without the menu appearing, through nested submenus too; and if the hand stops
  partway down a chain, the whole tree so far pops up at once. Buffer the events and process them
  in order; this needs synchronous input handling. Pies "either lead, follow, or get out of the
  way."
- **Never take the menu away from experts.** Kurtenbach and Buxton ([CHI'94](https://doi.org/10.1145/191666.191759)) found a mark 3.5 times
  faster than selecting from the shown menu, and also that experts "still switch back to menus to
  refresh their memory of menu layout": the move from menu to mark is not one way. Marking menus
  did not introduce selecting without the menu shown; pie menus had mouse-ahead display
  suppression from the start, which the 1993 marking menu paper overlooked.
- **Reselection and cancel.** Moving to another item before release changes the choice; back in
  the centre and released, nothing happens (or the parent comes back, in a submenu). Another mouse
  button can also abort, which needs no visual target at all (1986 notes).
- **A direction can start a drag** (Fabrik): once the direction has picked the operation, the
  pointer is free to move anywhere, for moving and connecting things. Fabrik's users split half
  and half until they learned "to first establish the operation, then the direction".
- **By angle or by direction of motion.** Under pointer lock, the slice can come from the
  smoothed direction the hand is moving (`selectBy: 'direction' | 'both'`), as [Cursor Camp](https://neal.fun/cursor-camp/)'s
  wheel does.
- **Gestures through submenus** (Kando's marking mode): while dragging, a turn of more than about
  20 degrees after a stroke of 150 px, or a pause of 100 ms, enters the submenu under the stroke
  without a release. (Planned in the tracker.)
- **Feedback in the world, not only in the menu.** "What's important for feedback when you're
  using mouse-ahead is that the application will show you in real-time what the effects of the
  menu are, so that it's not necessary to see the menu": preview the choice in the document or
  the world as the pointer moves, and leave it as previewed on release (Style Pie Menus changed
  the page's text while tracking). SimCity's tool pies also spoke the tool's name. In The Sims,
  the selected Sim's head at the centre looks at the item under the cursor, and straight at you
  when nothing is selected; first of all it shows which character the menu will affect.
- **In the menu: focus and inform.** Highlight the slice and its label, and show a line
  describing the item: "focus and inform instead of dazzle and distract". Don't move or resize the
  items that are not pointed at. David Ungar's criticism of Don's Unity pie menus, which shrank
  the unselected labels as the pointer moved: motion draws the eye, so the shrinking pulled
  attention to the items the person was leaving. To hide something, fade it in place without
  moving it.

### Navigating a tree of pies

Every input device should be able to do each of these, and a person should be able to map them to
buttons, modifier keys or gestures of their choice:

| Command | What it does |
|---|---|
| **select** | choose the current slice (release, or click) |
| **center** | put the pointer back in the centre, to choose again from scratch in another direction |
| **back** | pop this submenu and return to its parent (releasing in the centre does this) |
| **cancel** | close the whole tree, choosing nothing (Escape) |
| **move** | move the pie, without choosing |
| **pause** | hold the pie still while the pointer rests, so mouse-ahead doesn't take a pause for a choice |
| **pin** | pin the pie (or a submenu) out, so it stays up as a palette |

NeWS, as Don remembers it, used the middle button to back out: pressing it warped the pointer to
the centre, so you could reselect in another direction, then choose a slice by moving into it
and releasing; another button cancelled the whole tree. With fewer buttons (a trackpad, a
finger, a one-button mouse), the fallback is a small on-screen control beside the pie, about the
size of an emoji: an [OPEN LOOK](https://en.wikipedia.org/wiki/OPEN_LOOK) push pin, drawn as a pin that actually pushes in when pinned, not
one that only changes colour. Pinning a submenu out leaves it up on its own.

## Accessibility

- Pies work eyes-free: the hand knows the directions, so "you can be looking at something in one
  window while traversing menus in another" (1986 notes), and audio feedback can serve people who
  are blind (speak the item, as SimCity spoke its tools).
- Four and eight slices map onto the arrow keys and the numeric keypad; a pie must be usable from
  the keyboard alone. `PieMenu.svelte` takes the arrows to aim (two held together aim between
  them), Tab and Shift-Tab to step through every choice, list entries included, Enter or Space to
  choose, the keypad to pick at once, and Escape to cancel; and it speaks what is current through
  a live region. A page's button that opens a pie must open it from Enter too, already drawn.
- Stillness is forgiving (`stillRadius`), so tremor doesn't keep the menu from appearing.
- Use the guides of rule 3 to keep targets large; on touch, see Edges.

## Palettes as maps of pies

When a program also has an on-screen palette of the same commands, lay the palette out to
mirror the pie and its submenus, so the palette is a map of the gestures (Micropolis and SimCity's
tool palette: different from top to bottom, symmetric left to right, "a bouquet of unique flowers"
rather than a grid; icon size for cost, border colour matching the map cursor). "There is never a
best solution, or even always a good one": it takes iteration, testing and measurement.

## Edges

- Near a screen edge, move the menu on screen and move the cursor by the same offset, not to the
  centre (motion may have happened meanwhile). A browser can't move the cursor, except a virtual
  one under pointer lock; without that, draw the menu where it was and let the open slices reach
  past the edge, or bring the label to the pointer (MicropolisCore's
  virtual-pointer-and-pie-cursors.md).
- On touch, nothing can move the finger, and on a touch screen (not a touchpad) the finger
  covers what it touches: the reasons for [HCIL](https://www.cs.umd.edu/hcil/)'s lift-off selection, and for a fine-selection
  cursor drawn above the finger. A pie under the finger is a pie half hidden. Where a pie stays
  under the finger, use a half pie along an edge and a quarter pie in a corner, with slices only
  where the finger can go, or keep pies to the middle.

## Remote gestures (touch screens, tilt)

On a small touch screen, separate where the menu is drawn from where the hand is, and say so
plainly: it is a remote gesture, and people accept one when it doesn't pretend to be
anything else (Don, 18 December 2026).

- **Touch below, menu above.** The finger works in the lower part of the screen, the keyboard's
  place, a pad; the pie is drawn in the upper part, where it can be seen, with a cursor in it
  that the finger steers by its motion on the pad. A touch on the pad opens the pie with the
  cursor at its centre; motion moves the cursor; lifting the finger chooses what the cursor is
  on (lift-off), or nothing if it is still in the centre. Nothing is drawn under the finger.
- **Don't straddle.** Don't half-hide a pie under the finger and half-explain it, and don't try for
  direct touch where the hardware can't give it. The pad and the drawn pie are two separate places, and the interface should show them that way.
- **Tilt.** A hand-held device's tilt, smoothed over time, is a direction, and a direction is
  all a pie needs: tilt toward an item, hold, and it is chosen; level again and it is the
  centre. More generally, tilt and motion gestures are one more source the virtual cursor takes
  input from, beside a mouse, a pad and the keys, not something any one program handles.
- The pie code does not change: tracking already selects by smoothed direction of motion
  (`selectBy: "direction"`), and a remote source only has to supply the motion.

## Describing menus

- **As an outline**, for people: one item a line, indented under its parent; `label=action`;
  `@n`, `@s` or `@0` to pin an item's direction ("much simpler than some fancy tree editor").
  The outline is also the menu tree's table of contents.
- **As YAML** (Don's XML of 1999, made easier), for everything else: per menu and per item
  properties that inherit downward (initial angle, clockwise, radii, inactive radius, fixed
  radius, linear direction, colours, actions), shared submenus by reference, comments.
- **A starting angle**: where round the circle the first slice goes, per menu (1986 notes; ActiveX
  `InitialAngle`).
- **Editors that are not direct manipulation fail.** Scrolling-list and tree editors are "the
  antithesis of direct manipulation", and directions shift as you edit; an outline is quick but
  holds no per-item properties; XML "is great if you're a web server, but not fun for human
  beings"; all of them glued together made "Frankinterface's Monster" (ActiveX). Unity edited
  pies both in panels and by moving the 3D objects themselves.
- **Menus are data the person edits.** User-editable menus are the real answer to how many items
  a menu should have. The editor drags items in and out of a pinned pie, pins directions by
  dragging (Kando snaps to 15 degrees, 3 with Shift), and drops a new item where the layout says
  it would land, by trying each insertion and keeping the one nearest the pointer's direction.

## A disabled item says why

A rule without exceptions (Don, 30 December 2026): an item that is disabled must say why, so the
person can tell what stops them and what they could do about it. Pointing at a disabled item
shows the reason where its description would be, in its tooltip, and to a screen reader as
"unavailable: …". The reason states the fact ("You are already here", "Nothing is selected"), and
names what would change it when that is not obvious ("No other line is selected: select another
line first").

In `@hyperties/pie` an `Item` has `whyDisabled`: a string when the reason is always the same,
which is most of the time, or a function called with the item each time it is shown, for a
reason known only then. `disabled` is read when the menu draws, so the easy way is a getter over
Svelte 5 state, set once where the item is made, and it follows along while the menu is up:

```js
{ label: 'Land here', whyDisabled: 'You are already here', get disabled() { return me.on === thing.id; }, action: land }
```

A disabled item with no reason is a bug: `whyDisabled(item)` says so once on the console, and the
menu falls back to the item's `about`.

## What the library should give

Don's goals ([30 year retrospective](https://donhopkins.medium.com/pie-menus-a-30-year-retrospective-5bdcb24a835a)): "free software, tested designs, smart editors, automatic
layout, support and guidance"; pies described in data (JSON, YAML), drawn in the page itself, not
in a plugin window cut off from it; "a complete set of callback events during tracking", so items
can show live samples and the world can preview the choice ("what you see is what you get");
drag-and-drop editing; tools that teach the people making menus Fitts' law; and menus that players
can craft and share (PieCraft, below).

## Teaching pie menu design by play: PieCraft

PieCraft is Don's game for teaching interface design (from 2012, when he took his Unity pie
menus to Unite Amsterdam; the design is in
[documentation/designs/piecraft/PIECRAFT.md](../../documentation/designs/piecraft/PIECRAFT.md)).
It is a play on Minecraft: what you craft is pie menus, not blocks. In a small role-playing
game, pies are things in the world. Players find, buy, build and carry them like chests, and fill
them with weapons, spells, armour and potions, arranged for each fight. Its purpose is not the game
itself but what playing it teaches: that a menu's layout is a design, with reasons, that can be
good or bad, and that the player can make it better. Papert's constructionism, applied to menus:
you learn interface design by making interfaces you depend on
([constructionism](https://en.wikipedia.org/wiki/Constructionism_(learning_theory))).

The game's pressures are the principles of this skill, made into consequences:

| In the game | The principle it teaches |
|---|---|
| A pie that is open leaves you open to attack: pop up, act, pop down | Fast selection and mouse-ahead: the quickest choice is the one made before the menu is drawn |
| The items you use most go in the fastest slices ("Fitts' law feng shui") | Fitts' law, and the best directions for the first items (rule 4) |
| A pie keeps its shape as you fill it; moving an item costs you the stroke you had learned | Stable directions, and the body's memory of them (rule 2, "Stability") |
| Damage knocks items out of a pie; a broken pie spills its loot for enemies and thieves to grab | Rehearsal under stress: a layout you can work blind is one you can work while being hit |
| A loadout per fight: a fast four-slice reflex pie, a deep twelve-slice ring for the rest | Even counts and when to use them (rule 3); submenus by group (rule 13) |
| Better pies come with progress: more slices, pull-out submenus, better materials | Distance as a value, rings, submenus: each technique arrives when the player needs it |

Pies in PieCraft are also typed containers whose geometry is part of their type: a pie's slot
count is its valence. A potion dropped on a loadout files itself into the consumables pie, a
spell into the slice matching its element. Pies bond into molecules: a submenu is a bond between
a slice of one pie and the centre of another, crafting recipes combine small pies into bigger
ones, and a molecule broken in a fight comes apart into its element pies and spills their items.

[Monster Hunter: World](https://en.wikipedia.org/wiki/Monster_Hunter:_World)'s radial menus are the evidence from shipped games that this matters at the
highest skill: players build their own radials and item loadouts and flick through them without
looking away from the monster. PieCraft goes further by making the menu itself a thing in the
world that can be hit, broken and robbed.

SimCity is the inversion. Its palette is a map the designer drew of fixed pie directions
(Palettes as maps of pies, above); in PieCraft the player draws the map. Micropolis takes the
middle path: a curated layout first, then loadouts the player edits, then PieCraft as a game of
its own.

### PieCrafter: the designer's tool

The game teaches; a tool for designers would make layouts to ship and share. PieCrafter (Don's
proposal, named for [PadCrafter](https://www.padcrafter.com/), the tool that documents game controller layouts) would:

- keep directions stable as the hard rule: a label or icon change never moves an item; adding
  items proposes a new layout with a diff ("North was Bulldoze; it still is"), and the directions
  most used are marked and guarded;
- edit by drag and drop with live readings: each slice's angular width, the distance to it,
  labels that overlap, and replays of recorded gestures against a new layout to show where an
  expert's mouse-ahead would now land in the wrong slice;
- hold a base pie with per-context overrides (build, combat, social), and named, versioned
  loadouts people can switch between, share and fork, with attribution;
- export pies as data for the command bus (a slice is a command id), and as SVG and PNG for
  documentation;
- map the same logical pie across mouse, pen, touch, trackball and gamepad, and flag each
  device's hazards (a stick's dead zone against a slice's width, a finger covering what it
  touches);
- offer accessible variants (larger targets, less travel, spoken labels, dwell and
  eye-tracking), saying what each change costs;
- teach: score a layout and say why it is good or bad by these rules, and critique a pie from a
  shipped game.

An LLM can help with layouts, because the constraints are explicit and checkable: propose a
layout from a list of commands and a goal, rearrange for three new items without moving the
directions people know, or explain a layout's trade-offs citing where each rule comes from. The
tool enforces the rules, not the model: every suggestion is checked against stable directions
and the Fitts and rehearsal checks before it is offered, and the designer approves each change.

## Weighing

The rules conflict: the best directions for the first items against stable directions as the
menu grows; eight items against a list of nineteen; a submenu continuing its parent's direction
against the way back. Weigh them in this order:

1. What the person pinned or arranged by hand.
2. Stable directions (rule 2), and a submenu that is the same pie under any parent (rule 8).
3. Dangerous items needing a turn (rule 6).
4. Opposites, orthogonals and spatial meaning (rule 5).
5. Best directions for the most used items (rule 4).
6. Even counts, label fit, fewer than eight (rules 3, 10, 13).

Explain the choices made in a short note with the menu, so the person can disagree with one.

## Before handing a menu over

- No direction moved that the person had used or pinned.
- Releasing in every submenu's centre goes back to its parent, and Escape cancels the tree. If
  back slices are on, each is opposite its submenu's entry and counted among its eight.
- No more than eight items in a ring without a reason given; odd counts padded.
- Labels don't overlap at the chosen radius; wide labels at the top and bottom.
- Dangerous items behind a change of direction.
- Every disabled item says why (`whyDisabled`), and the reason is true at that moment.
- Mouse-ahead works: a flick chooses without the menu being drawn, and the choice is confirmed
  some other way (the action itself, a sound, a highlight).
- Works from the keyboard alone, opening included, and every item can be reached by Tab.
- Run the package's tests (`pnpm test` in packages/pie) after changing the library.

## Open questions, from Don's notes

- Whether paging and reading-order layouts help, which "hasn't been scientifically evaluated".
- Stay-up menus, and coming back to the last submenu the person was in.
- Fair comparisons between pies and linear menus (his [Fasteroids](https://github.com/SimHacker/PieMenus/blob/master/ActiveX/fasteroids.html) game).
- Which techniques "actually help users and which are just cosmetic icing".
- Schneegans found the gap between pie and linear menus in everyday use "much closer than it had
  been suggested", since people rarely bring a lab's concentration; and both his radial
  prototypes "suffer from major performance issues when an unknown item has to be searched for".
- Samp's compact radial layout was 20 to 30% faster to navigate, at the cost of slower visual
  search.

## History

- 1969: [PIXIE](https://hyperties.org/databases/pixie/pixie-live/) (Wiseman, [Lemke](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/heinz-lemke/README.md) and Hiles), the first circular menu, of "lightbuttons" picked by
  target, not by direction; Newman and Sproull's textbook (1979) shows it.
- 18 May 1986: Don's email "Theta Menus" to Mark Weiser, forwarded to the University of
  Maryland's HCIL the next day.
- 1988: "How to Choose with Pie Menus" (10 March); CHI'88, 15–19 May: Callahan, Hopkins, Weiser
  and Shneiderman, ["An Empirical Comparison of Pie vs. Linear Menus"](https://doi.org/10.1145/57167.57182); [Fabrik](https://doi.org/10.1145/62084.62100) (Ingalls and others,
  Apple), directional gesture menus.
- 1989: the PSIBER Space Deck, in NeWS. 1990: the CHI'90 *All the Widgets* video.
- 1991: ["The Design and Implementation of Pie Menus"](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/don-hopkins/sources/ddj-1991-design-implementation-pie-menus.md), *Dr. Dobb's Journal*, December.
- 1993 and 1994: Kurtenbach, Sellen and Buxton's marking menus
  ([1993](https://doi.org/10.1207/s15327051hci0801_1)); Kurtenbach and Buxton's study of marking
  menus in use ([CHI'94](https://doi.org/10.1145/191666.191759)).
- 1997: *Scientific American* ("30 percent faster and have half the error rates", Shneiderman).
- 1998: Don's BayCHI talk at PARC, "Natural Selection: The Evolution of Pie Menus".
- 2000: The Sims. 2011: Krystian Samp and Stefan Decker's radial menus (INTERACT 2011) and his
  thesis on graphical radial menus. Simon Schneegans: [Gnome-Pie](https://github.com/Schneegans/Gnome-Pie), the Coral-Menu and Trace-Menu,
  then [Kando](https://github.com/kando-menu/kando).
- 15 May 2018: Don's ["Pie Menus: A 30 Year Retrospective"](https://donhopkins.medium.com/pie-menus-a-30-year-retrospective-5bdcb24a835a).

## Sources

- Don Hopkins, ["Pie Menus: A 30 Year Retrospective"](https://donhopkins.medium.com/pie-menus-a-30-year-retrospective-5bdcb24a835a) (Medium, 2018).
- His [PieMenus repository](https://github.com/SimHacker/PieMenus): the
  [cookbook](https://github.com/SimHacker/PieMenus/blob/master/Misc/piemenu-cookbook.txt) and its
  [rewrite](https://github.com/SimHacker/PieMenus/blob/master/Misc/PieMenuCookbookRewrite.txt),
  ["Pie Menus Outside the Box"](https://github.com/SimHacker/PieMenus/blob/master/Misc/PieMenus-Outside-the-Box.html),
  [scrolling pie menus](https://github.com/SimHacker/PieMenus/blob/master/Misc/scrolling-pie-menus.txt), the
  [ActiveX documentation](https://github.com/SimHacker/PieMenus/blob/master/ActiveX/PieMenuDocumentation.html) and
  [piemenu.htc](https://github.com/SimHacker/PieMenus/blob/master/ActiveX/piemenu.htc), and the NeWS, SunView, Unity and Emacs notes.
- His Hacker News comments on pie menus.
- [Kando](https://github.com/kando-menu/kando)'s source (Simon Schneegans): computeItemAngles, the
  parent wedge, marking mode, the editor's drop targets.
- Blender's [`UILayout.menu_pie`](https://docs.blender.org/api/current/bpy.types.UILayout.html).
- Krystian Samp's 2006 letter to Don about radial menus packed along rings, and Samp and Decker,
  ["Visual Search in Radial Menus"](https://doi.org/10.1007/978-3-642-23768-3_21) (INTERACT 2011).
- Kurtenbach, Sellen and Buxton,
  ["An Empirical Evaluation of Some Articulatory and Cognitive Aspects of Marking Menus"](https://doi.org/10.1207/s15327051hci0801_1)
  (1993); Kurtenbach and Buxton,
  ["User Learning and Performance with Marking Menus"](https://doi.org/10.1145/191666.191759) (CHI'94).
