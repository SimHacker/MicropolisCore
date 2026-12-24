# Gonzo UI: fear and loathing of boring interfaces

This is how I want the Micropolis interface to feel, and the rules I hold its pie menus, windows,
maps and tools to.

Related: [Calm technology was never an excuse to hide state](classical-hci-vs-aesthetic-ui.md) ·
[pie menu design](../../skills/pie-menu-design/SKILL.md) ·
[pie menus on tabbed windows](../notes/PIE-TAB-WINDOWS.md) ·
[the tool palette](simcity-tool-palette-design.md) ·
[map overlays and measurement](map-compositing-and-measurement.md) ·
[window frames](ui-frame-nine-slice.md)

## Why "Gonzo"

Three reasons.

When I worked on The Sims, the Windows application shell in its source code was code-named Gonzo.
It never shipped under that name. I like keeping names that meant something to the people who
built the thing, the same way the open source SimCity kept Micropolis, the game's original working
title.

Hunter S. Thompson's [gonzo journalism](https://en.wikipedia.org/wiki/Gonzo_journalism) put the
writer in the middle of the story instead of pretending to be an objective observer. I want the
interface to do the same: to have a voice and a point of view, and to talk to you like a person
instead of a bureaucrat.

And then there's the Muppet who shot himself out of a cannon for art. Jim Henson's puppets were
made of felt and you could see the seams, and you loved them anyway, because they committed
completely to the act and let you fill in the rest. That's the attitude. We don't use the
character, his name in any product, or anything else of the Muppets'. We just admire the nerve.

None of this means ignoring the classic rules of interface design. Gonzo UI keeps everything
Shneiderman, Tognazzini and Weiser taught: you can always see what's going on, every action gives
you feedback, and you can undo it. The difference is that the feedback is allowed to have some
personality.

## What I can't stand

- **Chrome that pretends nobody made it.** Bland "professional" interfaces teach people that
  software can't have taste.
- **The passive voice of doom.** "An error has occurred." By whom? What do I do now?
- **Usability as sterilization.** Scrubbing out every cue that would help you build muscle memory
  or care about what you're doing.
- **Retro with air quotes.** Nostalgia you're embarrassed about. Either mean it or don't do it.
- **Designing for the screenshot.** It looks great on the keynote slide and then you have to use
  it.
- **Hidden gestures.** Three-finger swipes and edge pulls that nothing on screen tells you about.
- **Dashboards instead of the world.** Watching numbers in a separate window when you could be
  looking at the city itself.
- **Punishing exploration.** Red error banners that make people afraid to try things.

My nightmare is shipping another row of flat blue pill buttons that could belong to any web app.
A close second is treating the city under the cursor like a spreadsheet.

## What I want instead

1. **Commit to the bit.** If the interface is playful, go all the way, with real frames, real
   splash text and labels with a voice, not an apologetic wink.
2. **Show the state.** Never hide a scrollbar to look modern. If something is happening, you
   should be able to see it.
3. **Grab the thing itself.** Drag the object, see the result immediately, undo it if you don't
   like it. Feedback can bounce, blink and talk, but it never replaces direct manipulation with a
   form to fill out.
4. **Pie menus.** They're fast, they're easy to learn, and once you know where something is you
   can flick to it without looking. They're a little bit of a stunt, and that's fine. See the
   [pie menu design rules](../../skills/pie-menu-design/SKILL.md).
5. **Tabs on any edge.** Windows can stack, float and dock, with tabs on whichever side fits, and
   every tab has a pie menu. HyperCard had the right idea about cards; we just let them move
   around ([details](../notes/PIE-TAB-WINDOWS.md)).
6. **Maps are places, not charts.** Zooming and panning should feel like moving a camera over a
   city. Pollution, traffic and land value are layers drawn on the city itself, not graphs in
   another window.
7. **Mistakes should be funny, not shameful.** If you put a building where it doesn't fit, it
   should bounce back and tell you why, not scold you.
8. **Bring your own game.** No copyrighted art from EA or anyone else goes in the code. A look can
   remind you of a game without copying it, and people supply their own game files.
9. **The look is a skin.** The code that makes pie menus, tabs, frames and dragging work doesn't
   know what any game looks like. Colors, fonts, frame art, cursors and the voice of the messages
   live in a skin, so one interface can wear many costumes.

## One interface, many skins

[Soul City](soul-city.md) is my plan to connect Micropolis with The Sims and other games, so a
character or a city can move between them. When you have several of those games open at once,
each window should look like its own game at a glance, so you never wonder which world you're
touching.

So there's one implementation of the interaction and one skin per game:

| Part | What it owns | What it must not own |
|---|---|---|
| The interaction code | How pie menus, tabs, frames and dragging behave; accessibility | Any game's colors, fonts or art |
| A skin | Colors, fonts, frame images, cursors, icons, message voice, sounds | How anything behaves |
| The connection to a game | Which skin a game's windows wear | Its own copy of the pie menu or tabs |

A new game gets a new skin, not a fork of the pie menu code. Components read colors and art from
the current skin, never from hard-coded values. The first skin will evoke The Sims for the Sims
connection, and Micropolis gets one of its own.

This is also a chance to fix things. Plenty of games look great and feel terrible: radial menus
whose items jump around, inventory grids with tiny targets, dialogs that freeze the world. A skin
can keep a game's look while the menus, windows and dragging underneath work properly.

## Area by area

**Direct manipulation.** Drag instead of opening a property sheet. Undo instead of "are you sure?"
dialogs. A building you can't place shows you why instead of pretending it fits.

**Pie menus.** Items in stable directions so you can learn them. Mouse ahead: flick before the
menu even shows up. Labels that say what each item does. And no fear of patents, because there
aren't any on pie menus.

**Windows.** Tabs on any edge. Cards that peel off into floating windows and dock again.
Messages from the city that take you to where things happened when you click them.

**The map.** Zoom around the point you're looking at. Scrollbars you can see and grab. A minimap
whose rectangle you can drag to move the main view.

**Overlays.** Data drawn on the map, not in a separate dashboard. Layers you can stack. Legends in
the palette and the cursor, where you're already looking.

**Tools and cursors.** In the tool palette, bigger icons mean more expensive tools, the way the
original SimCity did it. Each tool's cursor shows the size of what it builds.

## The test

If a change makes the city harder to feel your way around, it fails, even if it makes a cleaner
screenshot. If a change bakes one game's look into the shared code, so the next game can't wear
its own, it fails too.
