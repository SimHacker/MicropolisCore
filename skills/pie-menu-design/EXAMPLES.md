# Examples from Micropolis

Micropolis's play view (`apps/micropolis`) uses `@hyperties/pie` everywhere: the tools, the
panels, the map overlays. It is a working catalogue of things a pie menu can do. These are
**examples, not requirements**: each says what Micropolis does, why (with the principle from
[PRINCIPLES.md](PRINCIPLES.md) it serves), and how the idea carries over to other programs and
other pie libraries. Take the ones that fit, and when one doesn't, go back to the reason.

## The front door: every pie says what it is

**What.** Every pie has a `note` shown in its description line while nothing is pointed at: what
the pie is for and what to do ("Point at a tool, let go", "Point to see one on the map, let go
to keep it", "Check a panel to open it, uncheck to close it"). Every item has an `about` saying
what it does, and for a tool its price ("Rail, $20: moves people without traffic jams; costs
more than road"). Submenus have notes of their own.

**Why.** Self-revelation and the gulf of execution: the first pie someone opens is the front door
to the whole program. A centre with no words tells a novice nothing; a line of words turns
hesitation into learning. Keep it short, one line, so it doesn't cover the world or slow an
expert down.

**Elsewhere.** Any pie: give the menu a description for the empty centre and each item a line of
its own. Write what the item *does*, not only its name.

(`toolPies.ts` DOES, `panels/registry.ts` about, `overlays.ts` about, `pie({note})`.)

## Descriptions: short lines, and more of them

**What.** Descriptions are written as several short lines with explicit line breaks, not one long
line: the item's name and price first, then what it does, broken where a reader would pause
("Wire, $5" / "Carries power from plants to zones;" / "zones need it to grow"). The box keeps the
breaks (`white-space: pre-line`) and is only as wide as its longest line.

**Why.** The description sits under the pie, and a wide one covers the city on both sides and
reaches past the labels. The pie's room is round: it has space below for a few more lines, but
not for width. A narrow box stays inside the pie's footprint, is read in one glance, and moves
less near an edge. Breaking by hand, at phrase boundaries, reads better than letting the browser
wrap at a fixed width, which splits phrases where the width happens to end.

**Checking it.** A single long line can run nearly the width of the screen under a small pie;
explicit breaks fix that without cutting what the text says. Look at a pie in use with its longest description before
deciding how much to write.

## Speaking the choice

**What.** Pointing at an item speaks its name: a recording found by its translation token if
there is one, otherwise the speech synthesizer. A submenu is spoken as a question ("Zone?"),
because it leads to a choice rather than making one. Disabled items are spoken more quietly.
Speech replaces the generic highlight sound, rather than adding to it. A mouse-ahead flick, with
no menu drawn, speaks the item chosen.

**Why.** Feedback in the world, and confirmation of choices made blind (mouse-ahead needs some
way to say what was chosen). Eyes-free use and accessibility: a person can choose while watching
the city, and a blind person can use the menus. The question intonation tells the ear a submenu
from a command, as the arrow tells the eye.

**Lessons.** Feedback that comes late is no feedback: network voices can start seconds late or
drop a word, so rank local voices first and retry a dropped word on a local one. Test speech in
the browsers people use, with their voices; a headless browser has different ones.

(`micropolisSound.svelte.ts` say, synthesize, localVoice; `packages/ui/src/voice`.)

## Saying sorry

**What.** A tool that can't build where it was used says "Sorry" at a random pitch (0.6 to 1.8),
so repeated refusals don't drone; an option ("Polite Canadian Sorrow") swaps the word for a
short boop. Drawing over what is already there stays silent, and makes no build sound either.

**Why.** Informative feedback, and errors that speak: a silent refusal looks like a broken
program. The person controls how much they hear (internal locus of control), and the program
doesn't complain about what was obviously intended (redrawing a road over itself).

## Live preview, and cancel puts it back

**What.** In the map's overlay pie, pointing at an overlay shows it on the map at once, while
the menu is still up. Letting go keeps it; cancelling puts the previous overlay back.

**Why.** Direct manipulation's third property: rapid, incremental, reversible operations whose
effect is immediately visible. The person judges the result, not the label, and pays nothing for
looking. This is the pie at its best: the world shows the effect while the hand is choosing
(Don's Style Pie Menus did this with text).

**Elsewhere.** Any choice whose result can be shown cheaply: colours, fonts, filters, layers,
zoom levels. Use the `onhighlight` callback to preview and `oncancel` to revert.

(`panels/MapBody.svelte` overlayPie, `mapOverlay.svelte.ts`.)

## Side by side with a linear menu

**What.** The overlay control is a pie button 🥧, then a drop-down list of the same ten items,
then the overlay's colour. Both change the same setting.

**Why.** People can choose the way they know and try the other; the two in a row are a running
comparison anyone can make. It also teaches: the pie's directions can be learned while the
drop-down is still there to fall back on.

## Pie buttons: one icon, many ways in

**What.** A fat, readable 🥧 marks every button that opens a pie: before "Tools" on the palette
title, before the panel buttons on the other side of the screen, before the overlay list. The two
sides mirror each other: each starts with a 🥧 whose tip explains that side, then its buttons. Any mouse button on it opens the pie. Its tooltip names the
faster ways (shift-click on the map, the keys), and the palette can be closed once the pie is
known.

**Why.** Novice to expert, by choice. A visible button is where a novice starts; the tip points
to the next step; closing the palette is the person's own decision. Pointer capture on press
means the pie tracks the drag even off the button.

## The palette as a map of the pie

**What.** The tool palette and the tool pie hold the same tools under the same names (Coal
Power, Nuclear Power, Fire Station, Police Station, Bulldozer). The pie has eight slices, two of
them the Zone and Build submenus. The palette's layout follows the pie.

**Why.** Consistency and rehearsal: one name, one place, one spoken word for each tool, whichever
way it is chosen. See "Palettes as maps of pies" in [SKILL.md](SKILL.md).

## A panel's title pie: spatial meaning and room to grow

**What.** A panel's title bar opens an eight-slice pie: Up and Down opposite, Top and Bottom on
the diagonals next to them, Close, a Size submenu on one side (Big up, Small down, the panel's
own size) and a Panels submenu opposite it, and one slice left blank.

**Why.** Opposites opposite and spatial mapping (rule 5): moving a panel up is a stroke up, and
the larger size is up in the Size submenu. The blank slice keeps eight directions now, so the
next command can go there without moving any learned direction (stability). A submenu
reachable from several pies (Panels) is the same pie wherever it opens.

(`panels/TiledStack.svelte` piePosition, sizesOf.)

## A menu of checkboxes, opened from empty space

**What.** A click, or a right-button press, on the panel column's background opens a pie of all
the panels as checkboxes, clockwise in the column's order, even-ified. A blank area is always left
at the bottom of the column ("Click here for the menu of panels") so there is somewhere to click.

It is always even, however many panels there are (`evenify: 'always'`; the default stops
at twelve), and its labels are pushed out until none overlap (`labels.fit`).

**Why.** Fitts: the background is a huge target, and the pixel under the pointer is free. A pie
of checkboxes shows the whole state at once and changes any part with one stroke. The order
matches the column, so the pie is a map of the screen. Reserving empty space guarantees the target
exists however full the column gets.

## One pointer, captured

**What.** While any pie is open, the page captures the pointer, and the cursor is drawn on top of
everything, above the pie, the panels and any overlay. There is never a second cursor. Pointer
lock (which lets the program move the cursor) is optional, behind a URL parameter.

**Why.** Least astonishment: two cursors out of step, or a pie that loses the drag when the
pointer crosses a panel, breaks the one thing a pie must do. Capture keeps the gesture whole
wherever the hand goes.

(`piePointer.svelte.ts`, `MicropolisView.svelte` SvgPointer.)

## Near an edge: move as little as possible

**What.** A pie near the window's edge moves only as far as it must for its ring and labels to
fit; the description line slides along the edge on its own rather than pushing the pie further.

**Why.** Least astonishment and Fitts: the pie belongs under the press, and every pixel it moves
is a pixel the hand must make up. Measure what actually has to fit. A description wider than the
pie is no reason to move the pie.

(`PieMenu.svelte` aboutShift.)

## See through the middle

**What.** The pie's shadow is a dark ring tapering outward, with a lighter centre (about half the
rim's opacity), so the overlay and the city show through.

**Why.** Direct manipulation's first property: keep the objects of interest in view. A live
preview is useless if the menu covers it. The ring still separates the labels from a busy map.

## The pie stays still while the world shakes

**What.** In an earthquake every panel and the map shake, each differently. Open pies don't.

**Why.** The pie is the person's instrument flying over the world, not part of it. A target that
moves under the hand defeats Fitts' law and direction memory. Animate the world for information;
keep the controls still.

## Safety: dangerous things behind a turn, and never on a key

**What.** No key, with or without modifiers, starts a disaster, generates a new city or does
anything else that loses the city; a test enforces it. Disasters live in their own panel, titled
"Do not click!".

**Why.** People press every key to find out what it does. Prevent errors (golden rules) and rule 6:
something that destroys work needs a deliberate change of direction, and a single key press can't
be one. The playful title says what the buttons are while inviting the click anyway.

## Disabled items stay where they are, and say why

**What.** Tools that aren't ready (Ink, Eraser) are in the pie and palette, dimmed and spoken
more quietly, and their description says so and when they come ("Ink: not ready yet / Drawing on
the map is still being built; / it turns on in a later version"). In a panel's title pie, Up and
Top are greyed for the top panel, and say "Already at the top; move a panel above it first";
Big, Small and Own size say which of the others would change the size.

**Why.** Stability: the direction is reserved, so enabling the item later moves nothing. And
feedback: the description turns a dead end into a next step, so the person knows whether to wait,
do something else first, or look elsewhere.

## The same command in many places

**What.** Opening a panel can be done from its button in the row, the panel pie, the menu of
panels on the column's background, a panel's title pie, and the heads-up display (the city's
name opens Evaluation, the money Budget, the date Graphs). Choosing a tool can be done from the
palette, the tool pie, the 🥧 on the palette and a key. Each is a dispatch of the same command,
so they all show the same state.

**Why.** "One command, many controls" (PRINCIPLES.md): a control where the person already is
beats a trip to where it lives. HyperLook went further and let people copy live controls into
stacks of their own; a command bus is what makes that cheap here, since a control is a command
id and a look.

## Buttons that glow under the hand

**What.** Every panel button lights from inside under the pointer, brighter while pressed and a
pixel lower, as if pushed in; the dangerous ones (Stop, the mega earthquake) glow red.

**Why.** Feedback before the click, as a pie highlights its slice before the release: the
person sees what they are about to press, and that it is alive. A control that answers the
pointer invites the hand.

## The same principles beyond the pie

The rest of Micropolis's interface uses the same ideas, which is a test of whether they are
principles or just pie habits:

- **Show what release will do.** Pulling a panel column's edge shows "Release to Open" or
  "Release to Close" before the button comes up. Like a pie's highlight, it is a preview that can
  still be abandoned. (`TiledStack.svelte` releaseTo.)
- **Edges are targets.** A closed column leaves a thin grip along the window edge, which
  highlights under the pointer and while held. The » toggle never moves, so it can be hit
  blind.
- **Click and drag on one control, as a pie does.** On the heads-up display, dragging the tax rate
  or the speed changes it, like distance as a value (rule 12); a click without a drag opens the
  Budget or Speed panel. A second click closes what the first opened, unless the person has since
  changed something (peek: reversible). (`GameHud.svelte`, `stack.svelte.ts` peek.)
- **Modes that show themselves.** Holding Shift over the map turns the cursor into an open hand
  and hides the tile cursor; pressing grabs. Ctrl constrains a drawing stroke to horizontal or
  vertical.
- **Feedback that teaches.** Instant tooltips on the heads-up display, with the shortcuts listed.
- **The world shows events.** A notice panel follows the monster or tornado that caused it, at a
  zoom chosen per kind of event, the way a pie's preview shows the effect of a choice.

## Tuning by use

Most of these examples were found by using the program and fixing what got in the way, one
small change at a time: a pie that moved too far from an edge, a shadow too dark to see the
overlay through, a note too wide, a label crushed with an ellipsis, speech that went silent with
one kind of voice. Each change is small, and each was checked by looking at the real thing. Keep
that loop: open the pie where people will open it, at the size they will see it, and change one
thing at a time.

## How to use these

- Start from the principle when a case is new. Micropolis is one set of answers for one program.
- Prefer what can be tested: a pie's notes and abouts, its speech, its capture and its edge
  placement can all be checked in a real browser. Check feedback paths (speech above all) with
  the voices and devices people actually have.
- When two examples conflict for your program, weigh them as [SKILL.md](SKILL.md) "Weighing"
  says, and write down the choice so someone can disagree with it.
