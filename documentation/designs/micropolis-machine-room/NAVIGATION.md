# Navigation, views and tree editing: one standard set of commands

From day one, one comprehensive, consistent set of commands for moving around, opening and
closing views, paging and scrolling, editing outlines and trees, and working pie menus, the same
in every machine and panel of the Machine Room and in Micropolis. Each is a command on the one
command list (`EVENTS.md`), so any key, chord, mouse button, gesture, pie slice, gamepad, keyset,
MIDI controller, script or agent can be bound to it, and every use is recorded.

The model is UserLand Frontier's outliner: a keyboard interface as complete as its mouse
interface, designed so that you are never forced back and forth between them, with drag and drop
for everything and commands for the same tree manipulations (hoisting, pushing into a new parent
and the rest). Browser focus navigation (Tab, arrows, Enter, Escape, the Menu key) works as people
expect, and goes further.

## Rules

1. **Everything the mouse does, a command does**, and the other way round. A drag-and-drop has
   commands for the same result (move, copy, link, push into); a key has a pointer gesture.
2. **Commands act on the focus**: the focused view, and in it the current item (the cursor in an
   outline, the tile under the tool cursor, the slice in a pie). One verb, many places: `page.next`
   turns a HyperTIES page, pages an outline, pages a document; `item.open` opens an outline row, a
   catalog entry, a pie submenu.
3. **Names are dotted, big-endian**: the thing, then the action (`outline.item.promote`,
   `view.close`). Generic verbs live in generic namespaces (`focus`, `item`, `page`, `scroll`,
   `view`, `history`); a context adds only what is its own (`hyperties.article.topics`).
4. **Bindings are data**, in the input stack's layers (machine, window system, toolkit, app,
   devices, user: WWSFF `packages/cabinet/input/`), so a person can rebind anything, and a
   device (a keyset, a gamepad) has its own layer. Defaults below.
5. **Disabled, not hidden.** A command that does not apply in the current place stays where it is
   in menus and pies, greyed, so hands learn where things are (HyperTIES's rule).
6. **Undoable where it changes something**, and previewable where a preview helps (the
   destination of a move shown before letting go).

## Focus: where commands act

| Command | Does | Default keys |
|---|---|---|
| `focus.next`, `focus.previous` | Next or previous view, in the page's order | Tab, Shift-Tab |
| `focus.parent`, `focus.child` | Out to the containing view, in to its first part | Escape, Enter |
| `focus.view.<id>` | A view by name | (user) |
| `focus.toolbar`, `focus.map`, `focus.outline` | Jump to a standing part | F6 cycles |
| `focus.follow` | Keep the focus on what was just opened | |

## Items: moving within a view

The same verbs in outlines, lists, trees, grids, the catalog, pies and the map.

| Command | Does | Default keys |
|---|---|---|
| `item.next`, `item.previous` | Next or previous visible item | Down, Up |
| `item.parent` | Up to the parent | Left on a closed or leaf item |
| `item.child` | Into the first child, opening if closed | Right on an open item |
| `item.sibling.next`, `item.sibling.previous` | Same level, skipping children | Alt-Down, Alt-Up (read) |
| `item.first`, `item.last` | First or last item in the view | Home, End |
| `item.find` | Type-ahead: jump to the next item starting with what is typed | letters |
| `item.open`, `item.close`, `item.toggle` | Expand or collapse | Right, Left, Space |
| `item.open.all`, `item.close.all` | Expand or collapse the whole subtree | Shift-Right, Shift-Left |
| `item.expand.level` | Show everything to a depth | 1 to 9 with a modifier |
| `item.activate` | Do the item's main thing (follow a link, open a view, choose) | Enter, double click |
| `item.menu` | The item's pie | Menu key, Shift-F10, right press |
| `item.select`, `item.select.extend`, `item.select.all` | Selection | Space, Shift-arrows, Mod-A |

## Outline and tree editing

| Command | Does | Default keys |
|---|---|---|
| `outline.item.new` | New sibling after the current item | Enter (editing) |
| `outline.item.new.child` | New first child | Mod-Enter |
| `outline.item.move.up`, `outline.item.move.down` | Move among siblings | Alt-Up, Alt-Down (today's outline) |
| `outline.item.promote` | Out one level, after its parent | Shift-Tab (editing) |
| `outline.item.demote` | In one level, under its previous sibling | Tab (editing) |
| `outline.item.push` | Push the selection into a new parent made in its place | Mod-G |
| `outline.item.pop` | Replace an item with its children (the reverse of push) | Mod-Shift-G |
| `outline.item.sort` | Sort the children | |
| `outline.item.cut`, `copy`, `paste`, `duplicate`, `delete` | As everywhere | the usual |
| `outline.item.move.to` | Move to a place chosen by pointing or by name: the drag-and-drop as a command | |
| `outline.item.link.to` | Put a link to the item somewhere else, leaving it in place | |
| `outline.hoist` | Show only the current item's subtree, as if it were the whole outline | Mod-] |
| `outline.dehoist` | Back out one hoist; `outline.dehoist.all` all the way | Mod-[ |
| `outline.zoom.in`, `outline.zoom.out` | Open the item as its own view; back | |

Drag and drop does the same with the pointer: drop between rows to move, onto a row to push into
it, with a modifier to copy or link, the destination drawn while dragging, Escape to cancel.

## Views: opening, closing, arranging

| Command | Does | Default keys |
|---|---|---|
| `view.open.<kind>` | Open a view (`view.open.budget`, `view.open.map`) | (each its own) |
| `view.close` | Close the focused view | Mod-W |
| `view.reopen` | Reopen the last closed | Mod-Shift-T |
| `view.toggle.<kind>` | Open or close | |
| `view.detach`, `view.attach` | Out of the outline into a window, and back | |
| `view.maximize`, `view.restore`, `view.minimize` | | |
| `view.move`, `view.resize` | By keys (arrows) until Enter, or by dragging | |
| `view.tab.next`, `view.tab.previous`, `view.tab.move.left`, `view.tab.move.right` | Tabs | Mod-PageDown, Mod-PageUp |
| `view.split.horizontal`, `view.split.vertical`, `view.unsplit` | Tiling | |
| `view.place.save`, `view.place.restore.<name>` | Arrangements of views, by name (a role's perspective) | |
| `view.zoom.in`, `view.zoom.out`, `view.zoom.reset`, `view.zoom.fit` | Scale, in views that scale (the map) | +, -, 0 |

## Paging, scrolling, history

| Command | Does | Default keys |
|---|---|---|
| `page.next`, `page.previous`, `page.first`, `page.last` | By pages | PageDown, PageUp, Mod-Home, Mod-End |
| `scroll.up`, `scroll.down`, `scroll.left`, `scroll.right` | By a line, or a tile on the map, with a ramp when held (as the map's key pan now) | arrows, wheel |
| `scroll.to.item` | Bring the current item into view | |
| `scroll.center` | Centre the current item | |
| `history.back`, `history.forward` | Along the visit history | Alt-Left, Alt-Right, mouse back/forward |
| `history.return` | Back along the path taken here (HyperTIES's RETURN, a stack separate from the history) | Backspace |
| `history.home` | The view's home | |

## Links

Following a link, and the choice of where it opens: the link disposition pie
(`../link-disposition-pie.md`) offers these on any link.

| Command | Does | Default |
|---|---|---|
| `link.next`, `link.previous` | Move among the links in the focused view | Tab within a document |
| `link.follow` | Open the link where links open in this view | Enter, click |
| `link.open.here` | Replace the focused view's content | |
| `link.open.other` | In the other view: the one most recently focused besides this one, or the one the person named as "other" for this view | Shift-Enter |
| `link.open.panel` | In a new panel on the outline, after this one | |
| `link.open.tab` | In a new tab in this view's tab group | Mod-Enter, middle click |
| `link.open.window` | In a new detached window | Mod-Shift-Enter |
| `link.open.viewer` | In the room's viewer panel | |
| `link.open.browser` | In a new browser tab, outside the room | |
| `link.reading.push` | Onto the reading list, to open later | |
| `link.chat.push` | Into the chat, for the others in the room | |
| `link.copy` | The link as text | |
| `link.menu` | The link disposition pie | right press, Menu key |

## Pie menus

The pie tracker already does these; they become commands so any device can drive a pie.

| Command | Does | Default |
|---|---|---|
| `pie.open` | Open the focused item's pie, at the item or the pointer | Menu key, right press |
| `pie.slice.next`, `pie.slice.previous` | Step round the slices | Tab, Shift-Tab, arrows |
| `pie.slice.direction.<n>` | Aim at a compass direction (n, ne, e ... nw) | numeric keypad, stick |
| `pie.choose` | Choose the current slice | Enter, release |
| `pie.back` | Back to the parent pie | Backspace, the centre |
| `pie.cancel` | Close without choosing | Escape |
| `pie.pin`, `pie.unpin` | Keep it up | |
| `pie.read` | Read the current item aloud (info items) | |

## The map

| Command | Does | Default keys |
|---|---|---|
| `map.pan.<direction>` | Pan with the ramp | arrows |
| `map.pan.to` | To a place: a tile, an event, a sprite | |
| `map.follow` | Keep a sprite or a player in view | |
| `map.cursor.<direction>` | Move the tool cursor by a tile, for drawing from the keyboard | Shift-arrows |
| `tool.apply` | Use the current tool at the tool cursor | Space |
| `tool.select.<id>` | Choose a tool | the palette's letters |

## HyperTIES

HyperTIES's control-panel verbs (`EVENTS.md`) become the generic verbs above where they are
generic, and `hyperties.*` where they are HyperTIES's own. The storyboards' `!Option` names stay
as aliases, so every control panel article works unchanged.

| Storyboard name | Command |
|---|---|
| `!OptionFirst`, `!OptionBack`, `!OptionNext`, `!OptionLast` | `page.first`, `page.previous`, `page.next`, `page.last` |
| `!OptionReturn` | `history.return` |
| `!OptionHistoryBack`, `!OptionHistoryForward` | `history.back`, `history.forward` |
| `!OptionHome` | `history.home` |
| `!OptionRefresh` | `view.refresh` |
| `!OptionQuit` | `view.close` |
| `!OptionTopics` | `hyperties.article.topics` |
| `!OptionIndex` | `hyperties.article.index` |
| `!Full-Entry` | `hyperties.article.full` |
| `!OptionShow` | `hyperties.picture.show` |
| `!OptionSearch` | `hyperties.database.search` |
| `!OptionFree` | `hyperties.article.free` |

## What already exists to build from

- The outline node (WWSFF `apps/ties/src/lib/Outline.svelte`): Alt-Up and Alt-Down move a row,
  the Menu key and Shift-F10 open its pie, Enter and Space on the handle open the view menu.
- The map's key pan with a ramp (`packages/ui/src/keyPanRamp.ts`, `@hyperties/ui`), its zoom and pan
  commands (`micropolisCommands.ts`).
- The pie tracker's keyboard (arrows, Tab, Enter, keypad) in `@hyperties/pie`.
- The input stack and device layers in WWSFF `packages/cabinet/input/`.

## Order of work

1. The command ids above registered with no-op or partial implementations, so bindings and pies
   can name them; the defaults as an input layer.
2. Focus and item navigation in the outline and the catalog.
3. Outline editing (move, promote, demote, push, pop, hoist) with undo, and drag and drop on the
   same commands.
4. View commands as the room's window modes arrive (tabs, tiling, detached windows).
5. Pie and map commands; HyperTIES's verbs on the generic ones.
