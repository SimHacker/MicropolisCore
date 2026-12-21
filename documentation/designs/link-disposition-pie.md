# The link disposition pie

A pie menu on a link that chooses where and how the link opens: in place, beside, in a tab, as a
node in the outline, or not at all (a preview, a copy). Clicking a link keeps doing what it does
now; the pie is on the right button, a long press, or the Menu key, for when where it opens
matters. Status: design. Nothing here is built yet beyond the pie library it would use
([@micropolis/pie](../../packages/pie/README.md)).

## Where it comes from

**Hyperties on NeWS.** The Hyperties workstation browser at the University of Maryland's HCIL had
this pie. From "Designing to Facilitate Browsing: A Look Back at the Hyperties Workstation
Browser" (Shneiderman, Plaisant, Botafogo, Hopkins, Weiland, *Hypermedia* 3(2), 1991; a copy is in
WillWrightShowForFood, `apps/ties/examples/hyperties/articles/a-look-back.md`):

> When a link is selected with the right button (used to access all menus) a pie menu allows the
> selection of the window in which the new article should appear.

The NeWS version split the screen into two large windows, and the pie chose which one the article
went to:

> When users click on a selectable target a pie menu appears (Figure 1) and allows users to
> specify in which window the destination article should be displayed (practically users merely
> click then move the mouse in direction of the desire window). This strategy is easy to explain
> to visitors and satisfying to use. An early pilot test with four subjects was run, but the
> appeal of this strategy is very strong and we have not conducted more rigorous usability tests.

Two things from it carry over directly. The direction you move is the direction of the place the
article goes, so the menu needs no reading once it is learned. And a link's other choices sit
beside following it: a single click showed the destination's definition in a strip at the
bottom of the screen, a double click replaced the current article with it. The same paper's
other pie (its Figure 6) turned pages by direction, back to the left and next to the right,
copying the motion of turning a page. The author tool, for people keeping 15 to 25 articles at
hand, used tab windows, whose tabs stay visible when the windows overlap.

Hyperties links were embedded menus (Koved and Shneiderman, "Embedded Menus: Selecting Items in
Context", CACM 29(4), 1986): the highlighted words in the text are the menu. The disposition pie
is the second level of an embedded menu: the word says what, the direction says where.

**Xanadu.** Ted Nelson's Xanadu (*Computer Lib / Dream Machines*, 1974; *Literary Machines*,
1981) puts linked documents side by side with their connections drawn between them, rather than
jumping from one to the other and losing the first. "Beside" is that disposition: the link's
destination opens next to where it was followed, both stay in view, and the two can be read
together.

**HyperCard and HyperLook.** Following a link in a HyperCard stack went to another card,
replacing what was shown. HyperLook (Arthur van Hoff, on NeWS) made stacks into NeWS windows,
shaped as their authors liked, so going somewhere could also mean another window. Both had one
answer per link, set by the author. The disposition pie leaves the answer to the reader, at the
moment of following.

**Browsers.** A browser offers the same choices without directions: a plain click follows in
place; Ctrl or ⌘ click, or the middle button, opens a new tab (in front or behind, by setting);
Shift click a new window; the context menu lists these with copy and save, as a long linear
menu read every time. Mouse gestures (Opera's, and extensions since) brought direction back for
back, forward and close. Tabbed browsing made "open it, read it later" common, and side by side
views have returned as split screens.

## The pie

Eight directions, each pointing where the result appears. The centre cancels.

| Direction | Choice | Where it goes |
|---|---|---|
| East | Beside | In the viewer, beside what you are reading (Xanadu's side by side) |
| West | Here | Replaces what you are reading (a plain click, a HyperCard go-to) |
| North | New tab | A browser tab, in front |
| South | Preview | The destination's definition or summary, read in place without going (Hyperties' single click); information, so it reads aloud and the menu stays up |
| North-east | Later | Onto a reading pile kept by the page, to open later (see the browser's limits, below) |
| North-west | Window | A window of its own, for another screen |
| South-east | Into the outline | As a node of the outline, a tab that can be moved, docked or pinned (the pie items that become tabs, in the pie library's plans) |
| South-west | Copy 🥧 | A submenu: the link, the title and link, as a citation, into the chat log |

Opposites are opposites: here and beside, a tab and a window, the preview below and the tab
above. Kinds of link add their own items in their own submenus without moving these eight: a
YouTube link at its time or from the start; a GitHub file as source or rendered; a PDF at a page;
a Hyperties article as definition, article, or its pile. A site sets its own eight in data, as
it does any pie.

**The default.** Whichever choice a person makes most for a kind of link can become that kind's
default (OPEN LOOK's default item, in the pie library's plans): a plain click then does it, the
pie draws a ring on it, and Control while choosing sets it.

**Noise.** Every link has the pie, so marking every link would mark the whole page. Links are not
marked; a link's tooltip starts with 🥧 instead, which says the pie is there to anyone who
lingers.

## The browser's limits

A page's script can open a tab only in front, and only from a click; it can't open one behind,
and a new window is the browser's choice (WillWrightShowForFood's `OUTLINE-AND-TOOLBAR.md`, on
the node window). So "later" is the page's own pile, not a background tab, and "window" asks for
one and accepts a tab. The modifier keys still do what the browser does, untouched.

## Keyboard, touch, speech

The Menu key, or Shift+F10, on a focused link opens the pie at the link. A long press opens it on
touch, where there is no right button. Each item is announced with its kind as it becomes
current, as in every pie; the preview reads the destination's definition aloud.

## What the Machine Room does today

In WillWrightShowForFood's `apps/ties`: a plain click on a YouTube link, a GitHub file or a
`data-view` link opens it in the viewer (`web-panel.svelte.js`, `openWeb`); ⌘ or Ctrl click and
the middle button are left to the browser; credits and guides open links in new tabs; a node can
be moved into a tab or window of its own; the Hyperties reader shows a definition on a single
click and follows on a double click, keeping the visit path for RETURN (`pile.svelte.js`). The
pie gathers these into one place and adds beside, later and into the outline.

## Sources

- Shneiderman, Plaisant, Botafogo, Hopkins, Weiland, "Designing to Facilitate Browsing: A Look
  Back at the Hyperties Workstation Browser", *Hypermedia* 3(2), 1991:
  <https://donhopkins.medium.com/designing-to-facilitate-browsing-a-look-back-at-the-hyperties-workstation-browser-535eab3a3b3c>
- Koved and Shneiderman, "Embedded Menus: Selecting Items in Context", CACM 29(4), 1986:
  <https://doi.org/10.1145/5684.5687>
- Callahan, Hopkins, Weiser and Shneiderman, "An Empirical Comparison of Pie vs. Linear Menus",
  CHI '88: <https://doi.org/10.1145/57167.57182>
- The Hyperties reading room: <https://hyperties.org/archive/reading-room/>
- [PIE-TAB-WINDOWS.md](../notes/PIE-TAB-WINDOWS.md): stacks and cards as tabs on any edge.
- [pie-menus-browser-extensions.md](pie-menus-browser-extensions.md): pies over the whole browser.
