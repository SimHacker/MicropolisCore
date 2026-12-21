# Colour and font pies

Pie menus for choosing a colour or a font, where direction and distance are dimensions of the
thing chosen, and the pies for exploring those dimensions before committing to a choice. Status:
design. The pie library ([@micropolis/pie](../../packages/pie/README.md)) has the pieces they
stand on (pies, submenus, colour profiles, information items, widgets as data); none of these
pies is built yet.

## Where they come from: UniPress Emacs, 1988

Don Hopkins added pie menus to UniPress Emacs (Gosling Emacs, sold by UniPress Software, with a
NeWS front end) in the summer of 1988. UniPress Emacs V2.20 shipped them (24 August 1989). The
code is in the NeMACS and PieMenus repositories; the menus were written as nested info nodes and
compiled into PostScript by a menu compiler (`NeMACS/ps/menu-defs.ps`, generated 7 September
1989). Don described them in an email to James Gosling (jag) and others at Sun (`PieMenus/Emacs/to.jag.txt`):

> There's a pie menu of text and fill colors to change, with distance controling the brightness.
> (Feedback in the menu center.) If you're on a color framebuffer, a hue(direction)/saturation
> (distance) color wheel pops up once you've selected the brightness.
>
> There's also a set of style(direction)/point(distance) font menus based on a new class of pie
> menu that has an array of Things per key, like a cycle item per menu key, controled by
> distance. As you move around the menu, the selected Thing of the selected slice is displayed
> in the menu center.

**The colour pie.** Its four slices chose what to colour: Ink, Paper, Loud Ink and Loud Paper (the
text, the background, and the highlighted text and background). Moving out along a slice chose a
grey, from black to white in 32 steps, shown as a filled disc in the centre. On a grey screen
that was the choice. On a colour screen, letting go opened a colour wheel at that brightness:
20 wedges of hue, direction choosing hue and distance saturation, with the current colour in the
centre disc and nothing chosen inside it (`NeMACS/ps/colorpie.ps`, `/SetMenuValue`). Three
dimensions, then, in two pies: brightness by distance in the first, hue and saturation by
direction and distance in the second. The colour wheel is figure 3 of "The Design and
Implementation of Pie Menus" (Dr. Dobb's Journal, December 1991).

**The font pies.** The top font pie had a slice for each family (Times-Roman, Helvetica, Courier,
Screen, More, Other), each label drawn in its own font. Each family opened a pull-out pie
(`PulloutPieMenu`, `NeMACS/ps/pullout.ps`, 1988): direction chose the style (Roman, Italic, Bold,
Bold Italic), and distance chose the point size from that style's own list of sizes, which were
the sizes the screen had (Times-Roman had 22, from 9 to 92 point; Times-Bold-Italic had 6). The
centre showed the current choice set in that font at that size, so you saw the text before you
let go, and letting go set the Emacs window's font. A later NeWS font menu (`PieMenus/NeWS/
fontmenu.ps`) drew tick marks along each slice for the sizes and showed "24 point" in the font
itself as you moved.

Both are on Don's pie menu demo tape (`PieMenus/Misc/pie-demo-tape.txt`): "Pull-out color wheel
pie menus; UniPress Emacs" at 18:15, and "Font selection pie menus; Pull-out point size" at
27:05.

What carries over: direction and distance are both values, not only a choice of slice; the
centre shows the result as you move, so the menu is its own preview; and a pie can open a pie
along the next dimension, carrying the value chosen so far.

## Dimension pies

The general form. An item stands for a dimension (hue, lightness, a font's weight, its size), and
the pie it opens is a slice along that dimension, laid out by direction, distance, or both, that
you point into for the value you want. The centre shows the value; the description below names
it (`#3a7bd5`, "Helvetica Bold 24"). Letting go chooses it; Escape or the centre leaves it as it
was.

A pie can be made bigger for finer choices by dragging its edge out, as a slice's rings and
subtends will be dragged in the pie editor. The value stays where it is under the pointer; only
the resolution changes.

As data, a dimension is the axis, its range, how it maps (`direction`, `distance`, or the steps
of a list, as UniPress Emacs's sizes were), and how to show a value. The pie library's `widget`
item (`{ type, ... }`) carries it, so a colour pie is written, not programmed.

## Colour pies

- **Colour spaces.** HSB as in 1988, and perceptual spaces (OKLCH: lightness, chroma, hue), where
  equal steps look equal, so the slices of a lightness pie are evenly spaced to the eye. Each
  space is a set of dimension pies; a profile says which to open first.
- **Projections.** The same colours shown different ways: hue round the circle and chroma outward;
  lightness outward on one hue; a slice of the space at the lightness chosen in the pie before.
- **Named colours.** A colour profile (`colors.ts`) is a set of named colours; a pie of its names
  opens a colour pie on each, which is how the profile editor in the library's plans works.

### A palette of paint blobs

A painter's palette is already a pie menu: the paint is round the rim, and the thumb hole is the
centre, set off to one side so the hand holding it is out of the way. A palette pie opens with its
hole where you pressed, the blobs of paint round it, more of them on the far side than the near.

- Common colours, pure or mixed, sit nearer the hole and are bigger blobs, so they are quicker to
  reach (Fitts' law, as in every pie); rarely used ones are further out and smaller.
- Mixing makes a new colour from blobs you choose, and it lands on the palette as a blob of its
  own.
- Pure blobs never overlap and keep their colour. Blendable blobs belong to a set: each keeps its
  shape, and where two of a set meet they blend, drawn as a smooth gradient between them, without
  changing either colour. Moving them apart, or out of the set, undoes the blend.
- A palette is data (each blob's colour, size, place, and set), saved and shared like any pie.

### The colours of an image

A pie of the colours in an image, each colour taking an area in proportion to how much of the
image it covers, clustered so that like colours are near each other: hue by direction and
lightness by distance, say, with each cluster's area its share of the image. Pointing at a blob
picks that colour; its description says where in the image it is most used.

For video, the projection has to stay still while the picture changes: clusters are matched to
the previous frame's, so each keeps its place and its identity, and areas and places move toward
their new values smoothly rather than jumping, so the pie tracks a video without jitter.

## Font pies

- **The UniPress Emacs form, kept.** Families in the first pie, labels in their own fonts; style by
  direction and size by distance in the second, the sizes those the font has (every size, for an
  outline font, in steps the pie's guides choose).
- **Variable fonts.** A variable font's axes (weight, width, slant, optical size, and the font's
  own) are dimensions, each a pie or a direction.
- **Computed dimensions.** Fonts like this one, fonts for headings, fonts with this x-height:
  dimensions computed from the fonts, not stored in them.

### Exploring, not only choosing

A font is often chosen by trying: this family, a little bolder, back, the other family, larger.
The font pie tree is a space to move around in with the menu up, trying changes and seeing them
applied live to the text being set, before letting go:

- moving between pies (family, style, size, the axes) along the tree and back, with nothing
  changed until you change it;
- turning a knob, a dimension pie held open and turned, to change one value while watching;
- every change a step that can be undone, in order, and the whole visit cancelled with Escape,
  leaving the text as it was;
- letting go, or Enter, keeping what you have.

This is direct manipulation in Shneiderman's sense: the objects visible, changes made by
pointing and immediately seen, every action reversible. Applied to a space of parameters along
several dimensions, some computed, it becomes exploration rather than choosing from a list.

## Sources

- NeMACS: [README](https://github.com/SimHacker/NeMACS/blob/08835aa83cada937dd236c49aaac73e45047a3d7/README) (UniPress Emacs V2.20, 24-Aug-89);
  [ps/menu-defs.ps](https://github.com/SimHacker/NeMACS/blob/08835aa83cada937dd236c49aaac73e45047a3d7/ps/menu-defs.ps) (the colour and font menus as shipped);
  [ps/colorpie.ps](https://github.com/SimHacker/NeMACS/blob/08835aa83cada937dd236c49aaac73e45047a3d7/ps/colorpie.ps) (the colour wheel); [ps/pullout.ps](https://github.com/SimHacker/NeMACS/blob/08835aa83cada937dd236c49aaac73e45047a3d7/ps/pullout.ps) (the
  pull-out pie, 1988); [maclib/D.term/NeWS.ml](https://github.com/SimHacker/NeMACS/blob/08835aa83cada937dd236c49aaac73e45047a3d7/maclib/D.term/NeWS.ml) (loading them).
- PieMenus: [Emacs/to.jag.txt](https://github.com/SimHacker/PieMenus/blob/063dce69f01cb6e0bed6f7c30b6c2fbb27e6cf50/Emacs/to.jag.txt) (Don's description, quoted above);
  [NeWS/fontmenu.ps](https://github.com/SimHacker/PieMenus/blob/063dce69f01cb6e0bed6f7c30b6c2fbb27e6cf50/NeWS/fontmenu.ps); [Misc/emacs-menu.ps](https://github.com/SimHacker/PieMenus/blob/063dce69f01cb6e0bed6f7c30b6c2fbb27e6cf50/Misc/emacs-menu.ps) (an earlier
  hand-written version); [Misc/pie-demo-tape.txt](https://github.com/SimHacker/PieMenus/blob/063dce69f01cb6e0bed6f7c30b6c2fbb27e6cf50/Misc/pie-demo-tape.txt) (the demo tape's
  timecodes).
- Don Hopkins, "The Design and Implementation of Pie Menus", Dr. Dobb's Journal, December 1991:
  <https://donhopkins.medium.com/the-design-and-implementation-of-pie-menus-80db1e1b5293>
- Callahan, Hopkins, Weiser and Shneiderman, "An Empirical Comparison of Pie vs. Linear Menus",
  CHI '88: <https://doi.org/10.1145/57167.57182>
- The PieMenus repository: <https://github.com/SimHacker/PieMenus>
- [pie-menus-fitts-law.md](pie-menus-fitts-law.md), [gesture-space-and-pie-menus.md](gesture-space-and-pie-menus.md).
