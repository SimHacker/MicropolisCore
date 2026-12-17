---
name: pie-menu-design
description: Designs, lays out, reviews and implements pie menus by the principles Don Hopkins gathered from 1986 on (NeWS, X10 uwm, HyperTIES, SimCity, The Sims, ActiveX, JavaScript, Unity), with Kando's, Blender's and Krystian Samp's ideas, using @micropolis/pie. Use when an agent makes a pie menu from a list of commands, arranges or reviews one, puts a pie on a key, a button or a panel, or changes the pie library.
license: GPL-3.0
tier: 2
allowed-tools: [read_file, write_file, run_terminal_cmd]
related: [micropolis-command-bus, micropolis]
tags: [pie-menus, hci, fitts-law, layout, menus, accessibility]
---

# Pie menu design

Rules for making pie menus people can use fast, learn by using, and come to work with their eyes
shut. Each rule says where it comes from and which part of `@micropolis/pie`
([packages/pie](../../packages/pie/README.md)) carries it out. When rules pull against each
other, the section "Weighing" says how to choose, and the person's own placement always wins.

## What a pie menu is for

- **Direction, not distance, picks the item.** "Pie menus are fast because the distance to each
  target region is small, and the size of each target area is large" (Don's pie menu cookbook,
  citing Fitts' law as Card used it). Each item is next to the cursor in its own direction; a
  linear menu puts every item in the same direction at a different distance, so the lower ones
  are always slower. In the CHI'88 experiment, pies were picked in 0.55 s on average against 0.95 s
  for linear menus ("Pie Menus Outside the Box").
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

## Rules for laying out a pie

1. **Keep directions stable.** Adding or removing an item must not move the others: "Changing
   the number of choices changes the direction the choices are in, and requires the user to look
   at the menu" (cookbook). Decide the shape first, then fill it (`pie({count})`, `put`), and
   leave empty slices empty (Don, 2026: "Item addition never shifts existing directions"; "The
   Sims should have used this approach. Instead we divided by N").
2. **Use even counts: four, then eight.** "Four is the most ideal number" (good for touch and big
   fingers); "eight is the ideal number if the screen is large enough"; "twelve is getting
   crowded, but works well because of its association with the clock and zodiac" (Outside the
   Box). Pad an odd count with inactive dummy slices rather than spreading it unevenly (ActiveX
   `MaxSlices`: 3 becomes 4, 5 to 7 become 8). Four and eight also map onto the arrow keys and
   the numeric keypad. (`fromList` with `evenify`, the `COMPASS` and `CLOCK` dials.)
3. **The first items get the best directions.** Up and down are the easiest and were picked
   fastest by novices with a mouse (CHI'88); left and right next; the diagonals last. Two fills:
   - Don's fixed compass (2026): N, E, S, W, then the diagonals (`FIXED_ORDER`).
   - Blender's, from bpy's `menu_pie`: opposite pairs first, W, E, S, N, then NW, NE, SW, SE
     (`BLENDER_ORDER`, the default of `fromList`).
   Don's 1998 reading order (N; N S; N W E; then S; at five, eight slices with 2 at NW and 3 at
   NE) reads well but moves items as the count grows; use it only for a menu whose count is
   fixed (`readingOrder(n)`).
4. **Opposites opposite, orthogonals at right angles, spatial items in their own direction.**
   Open and Close, Next and Previous, Undo and Redo face each other; the corners of a Stretch go
   to the corners; a command followed by a click goes in the direction the person will move
   next (cookbook).
5. **Dangerous items need a change of direction.** A confirmation submenu should put "Yes" in a
   different direction from the one that opened it, so a flick can't carry through ("Zap? nuke"
   at the top, not in Zap's own direction). L1-A on a Sun's pie: A up, then Yes down.
6. **Continue a submenu in its parent's direction.** Put the submenu's most common item in the
   same direction as the item that opened it, so the usual case is one straight stroke ("Move…"
   right, then "unconstrained move" right). Give related submenus similar arrangements.
7. **The way back is opposite the way in** (Kando): a submenu reserves the direction opposite
   the one it was opened from for its parent (`withBack`), and releasing in a submenu's centre
   also goes back (ActiveX `DoSuperPieMenu`).
8. **Pin some, let the rest flow** (Kando's fixed angles): items the person has placed keep their
   directions; the others share the remaining arcs (`flowAround`). Never move a pinned item to
   make room.
9. **Labels: horizontal, never overlapping, obviously theirs.** Centre the top and bottom labels
   above and below their point; justify left and right labels away from the centre; put the
   corner nearest the centre at the point for the rest (`placeLabel`). Push the label radius out
   until no two labels overlap. Wide labels belong at the top and bottom, where they don't widen
   the menu.
10. **What is drawn is what is hit.** A label is selectable wherever it is drawn, even where it
   reaches into the next slice; only off every label do the slices decide (`Tracker.targets`;
   ActiveX `piemenu.htc` hit-tests labels first too).
11. **Distance can be a value.** Direction picks the primary choice, distance an argument to it:
   the font menu's direction is the style and distance the point size, shown live in the slice;
   the colour menu's distance is brightness. Put the primary choice on direction, so changing the
   argument doesn't change the choice. For a few related sizes (small, medium, large), distance
   can pick among discrete sub-items (pull-out), at the cost of the trade of distance for
   precision.
12. **Many items: submenus by group first, then rings, then paging.** Nesting works when the
   items fall into related groups; don't make trees too deep or too wide. Rings can hold more
   items outside (an atom's shells, `ring`), but look cluttered unless the items are small icons.
   Krystian Samp packs a submenu on an outer ring next to its parent, each item only as wide as
   it needs (`packArc`). For long lists, page through groups of eight, with the other groups
   shrunk above and below and still selectable; spinning a spiral "pretty much sucked". Keep
   directions the same as the person pages. Linear lists inside the up and down slices take
   overflow (`Item.list`).
13. **Twelve and other dials.** Compass names are one way to name slices; a clock's hours,
   Roman numerals or the zodiac are others (`CLOCK`, `CLOCK_ORDER`: 12, 6, 9, 3, then the hours
   between). The fill order works the same for any dial.

## Rules for tracking

- **Open under the cursor, in the inactive centre.** "Pie menus should always pop up underneath
  the cursor." The centre, a few pixels across (8 in Don's implementations, 10 in Unity, Kando's
  is larger), selects nothing, or is a target of its own (`center.target`).
- **Both press-drag-release and click.** A press released in the centre leaves the menu up to be
  clicked in; a press moved out and released chooses (`Tracker`, `stayOpenOnClick`).
- **Mouse-ahead, and don't draw a menu the hand has already left.** Wait about 250 ms of
  stillness before drawing (`showDelay`, ActiveX `PopupDelay` 250); a quick flick chooses without
  the menu appearing, and through nested submenus too. Buffer the events and process them in
  order; this needs synchronous input handling.
- **Reselection and cancel.** Moving to another item before release changes the choice; back in
  the centre and released, nothing happens (or the parent comes back, in a submenu).
- **By angle or by direction of motion.** Under pointer lock, the slice can come from the
  smoothed direction the hand is moving (`selectBy: 'direction' | 'both'`), as Cursor Camp's
  wheel does.
- **Gestures through submenus** (Kando's marking mode): while dragging, a turn of more than about
  20 degrees after a stroke of 150 px, or a pause of 100 ms, enters the submenu under the stroke
  without a release. (Planned in the tracker.)
- **Feedback that confirms without looking.** Highlight the slice and label; SimCity's tool pies
  spoke the tool's name, so a flick too fast to draw the menu was still confirmed; The Sims
  turned the person's head to look at the item under the cursor. Acting on the choice is itself
  feedback, which is why the menu can go undrawn.

## Edges

- Near a screen edge, move the menu on screen and move the cursor by the same offset, not to the
  centre (motion may have happened meanwhile). A browser can't move the cursor, except a virtual
  one under pointer lock; without that, draw the menu where it was and let the open slices reach
  past the edge, or bring the label to the pointer (MicropolisCore's
  virtual-pointer-and-pie-cursors.md).
- On touch, nothing can move the finger: use a half pie along an edge and a quarter pie in a
  corner, with slices only where the finger can go, or keep pies to the middle.

## Describing menus

- **As an outline**, for people: one item a line, indented under its parent; `label=action`;
  `@n`, `@s` or `@0` to pin an item's direction ("much simpler than some fancy tree editor").
  The outline is also the menu tree's table of contents.
- **As YAML** (Don's XML of 1999, made easier), for everything else: per menu and per item
  properties that inherit downward (initial angle, clockwise, radii, inactive radius, fixed
  radius, linear direction, colours, actions), shared submenus by reference, comments.
- **Menus are data the person edits.** User-editable menus are the real answer to how many items
  a menu should have. The editor drags items in and out of a pinned pie, pins directions by
  dragging (Kando snaps to 15 degrees, 3 with Shift), and drops a new item where the layout says
  it would land, by trying each insertion and keeping the one nearest the pointer's direction.

## Weighing

The rules conflict: the best directions for the first items against stable directions as the
menu grows; eight items against a list of nineteen; a submenu continuing its parent's direction
against the way back. Weigh them in this order:

1. What the person pinned or arranged by hand.
2. Stable directions (rule 1), and the way back (rule 7).
3. Dangerous items needing a turn (rule 5).
4. Opposites, orthogonals and spatial meaning (rule 4).
5. Best directions for the most used items (rule 3).
6. Even counts, label fit, fewer than eight (rules 2, 9, 12).

Explain the choices made in a short note with the menu, so the person can disagree with one.

## Before handing a menu over

- No direction moved that the person had used or pinned.
- Every submenu's way back is opposite its entry, and releasing in its centre goes back.
- No more than eight items in a ring without a reason given; odd counts padded.
- Labels don't overlap at the chosen radius; wide labels at the top and bottom.
- Dangerous items behind a change of direction.
- Mouse-ahead works: a flick chooses without the menu being drawn, and the choice is confirmed
  some other way (the action itself, a sound, a highlight).
- Works from the keyboard: four or eight items map onto the arrows or the keypad.
- Run the package's tests (`pnpm test` in packages/pie) after changing the library.

## Open questions, from Don's notes

- Whether paging and reading-order layouts help, which "hasn't been scientifically evaluated".
- Stay-up menus, and coming back to the last submenu the person was in.
- Fair comparisons between pies and linear menus (his Fasteroids game).
- Which techniques "actually help users and which are just cosmetic icing".
- Patents: Alias's marking-menu patents claimed the combination of radial items with linear
  overflow; they were filed in the 1990s and are probably expired, but check before relying on
  that.

## Sources

Don Hopkins's PieMenus repository (the cookbook and its rewrite, "Pie Menus Outside the Box",
piemenu-notes, scrolling-pie-menus, piemenus-and-xml, the ActiveX documentation and
piemenu.htc, the SunView, Unity and Emacs notes), his Hacker News comments on pie menus,
Kando's source (Simon Schneegans: computeItemAngles, the parent wedge, marking mode, the
editor's drop targets), Blender's `UILayout.menu_pie`, and Krystian Samp's 2006 letter to Don
about radial menus packed along rings.
