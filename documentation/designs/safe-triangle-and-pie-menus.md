# The time lost to menus: the safe triangle and the pie

**Author:** Don Hopkins
**Date:** December 2026
**Part of:** [Files, souls and machines](https://github.com/SimHacker/moollm/blob/main/designs/DIGITAL-TOPOLOGY-REPLY.md), a reply to Orion Reed's ["Digital Topology & Economic Power"](https://www.orionreed.com/posts/app-file-topology/)

The "safe triangle" that keeps a submenu open is forty years old, was lost, and keeps being rediscovered. It is also one slice of a four-item pie menu.

## How the conversation started

On 16 February 2026 Soren posted a video of a web dropdown menu with a "prediction
cone/safe triangle", which keeps a submenu open while the pointer cuts diagonally across the
parent menu's other items:

> "prediction cone/safe triangle — this is something we take so much for granted in modern
> day native UIs. but it's not the same for most web-based dropdown menus. it took me a while
> to implement this here. Amazon, macOS, Windows all implement some version of this."
> ([Soren, @sorenblank](https://x.com/sorenblank/status/2023214633298039149))

Orion Reed quoted it the same day ([your post](https://x.com/OrionReedOne/status/2023447781315362936)):

> "I wonder the cumulative time humanity has spent clicking on the wrong items in menus when
> this would have saved them"

Three people answered him. Soren: "i wonder that too 🤔". Judah: "most places with menus have
this implemented i believe". Dustin Freeman: "The worst part is this method was invented like
10-15 years ago." It was invented forty years ago, as the rest of this postscript shows.

Soren's post got about 12,400 likes, 650 reposts, 169 replies and 77 quotes. The conversation
around it went three ways:

- **Before and after.** Soren followed up the next day with a side-by-side,
  ["w/o prediction cone" VS "w/ prediction cone"](https://x.com/sorenblank/status/2023607579369500890),
  and pointed to Linear's write-up of the same technique,
  ["Invisible details"](https://linear.app/now/invisible-details), as where he started.
- **Make it native.** Una Kravets quoted it to say that Open UI is
  [defining a native menu element for the web, with a safe triangle for submenus built in](https://x.com/Una/status/2023802345231155513):
  "Fingers crossed you'd never have to implement something like this ever again."
- **Package it.** In the weeks around it, others shipped it as libraries, such as a
  [zero-dependency TypeScript menu library](https://prediction-cone.pavlusha.me/) with
  velocity prediction, and a
  [CSS-only safe triangle](https://ics.media/en/entry/260803/) using `clip-path`.

All three accept the linear cascading menu and patch it, by hand, in a library, or in the
browser. The patch is forty years old.

### Tog's wedge, 1986

Bruce "Tog" Tognazzini specified it for the Macintosh in 1986. He
described it in his column
["A Quiz Designed to Give You Fitts"](https://www.asktog.com/columns/022DesignedToGiveFitts.html):

> "When I specified the Mac hierarchical menu algorithm in the mid-'80s, I called for a
> buffer zone shaped like a <, so that users could make an increasingly-greater error as they
> neared the hierarchical without fear of jumping to an unwanted menu."

His reason was anatomy. The menu demanded a straight horizontal move, but our forearms are
"mounted on a pivot we like to call our elbow", so the hand moves in an arc. The
first edition of Apple's *Human Interface Guidelines* (1987, page 87;
[Internet Archive](https://archive.org/details/applehumaninterf00appl)) documented it as the
"drag delay", which lets the user "drag diagonally from the submenu title into the submenu,
briefly crossing part of the main menu, without the submenu disappearing."

### Frank Leahy's Menu Manager

My friend Frank Leahy worked on it. He rewrote the Menu Manager for the Mac SE and Mac II.
We were working together at Current TV years later, complaining about how far Apple had
fallen from those guidelines, and I mentioned that the 1987 book illustrated and justified
that one subtle feature. Frank told me he had worked on it, and that he was
touched someone had noticed. (Tog remembers Jim Batson working out the math; a developer who
was at Apple then remembers Frank in his office tuning it for direction, time and velocity.
I transcribed the guidelines' passage and figures on Hacker News in
[2018](https://news.ycombinator.com/item?id=17404345), and told the story of meeting Frank
[then](https://news.ycombinator.com/item?id=17404778) and
[in 2022](https://news.ycombinator.com/item?id=32961306).)

### Lost, and found again

Then it was lost. Tog: "Sadly, the NeXT folks, when coming to Apple, copied Windows, rather
than the Mac, in designing the hierarchical menu interface for OSX." Windows used a timer
instead, holding the submenu open for about half a second, which rewards moving fast just
when people slow down to be careful. Ben Kamens's 2013
[write-up of Amazon's mega-dropdown](https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown)
brought Tog's wedge back to the web, and Tog, in its comments, said he was glad to see it
resurrected and that it is "firmly in the public domain." Amazon had meanwhile filed a patent
on its own version, [US9733783B1](https://patents.google.com/patent/US9733783B1/en),
"Controlling a user interface", on 1 November 2012 (Gareth Farrington, Michael Brundage and Drew
Stamps; granted 2017), which claims an "enlarged region" built from the pointer and the item
it left. When that thread turned up the patent, people took it for the origin. The idea is
twenty-five years older, in Apple's printed guidelines. Soren's post is the same
rediscovery thirteen years later, and Open UI's native menu element would be the first time
the web gets it without each site rebuilding it.

### Why it's still the wrong fix

I made this argument on Hacker News in 2024, in the thread
about Simon Schneegans's Kando pie menus
([comment](https://news.ycombinator.com/item?id=39228342)). The safe triangle is a hidden,
non-standard behaviour. Users can't see where the triangle is, why the submenu stayed open,
or when it will close. It's hard to implement, there's no definition of correct, and getting
it right takes the kind of user testing Apple did under Tog and nobody does now. So users
can't count on it, and they're lucky when it works. It violates the
[Principle of Least Astonishment](https://en.wikipedia.org/wiki/Principle_of_least_astonishment):
the computer should interpret your gesture in a way you can predict, and show you
immediately and unambiguously how it's interpreting it. Ben Shneiderman's definition of
direct manipulation asks for the same thing: "continuous representation of objects of
interest together with rapid, reversible, and incremental actions and feedback."

### One slice of a pie

Look at the shape of Tog's fix. A wedge with its point at the pointer, opening in the
direction you're moving, is one slice of a four-item pie menu. The cascading menu uses that slice in
only one direction, toward the submenu, and doesn't show it. Moving up, down or back does
nothing, so it uses one of the four directions and wastes the other three. A pie menu gives
every direction its own wedge and shows them all.

The safe triangle also guesses what you meant from a region of the screen you can't see. Pie
menus, which I've worked on since 1986, remove the need to guess:

- Choice depends on direction, not distance. Every item is the same short distance from the
  pointer, and each item's target is a wedge reaching to the edge of the screen, so a small
  movement in the right direction is enough and overshooting costs nothing.
- A submenu opens centred where the pointer already is. There's no path through other items
  to protect, because there's nothing to travel to.
- The boundaries are visible. Every slice is drawn, so you can see the line between one
  choice and the next, and the current slice is lit as you move. Nothing is decided by an
  invisible zone or a timer.
- It's reversible. Move back to the centre and nothing is chosen; move into another slice
  and that one is current instead.
- Experienced users move before the menu appears (mouse-ahead), and the movement is the same
  one they made while the menu was showing, so using the menu is practice for the gesture.
- In the controlled study Jack Callahan, Mark Weiser, Ben Shneiderman and I ran in 1988, pie
  menus were about 15% faster than linear menus, with a significantly lower error rate.

### Nothing to tune

With respect to Tog and Frank, the developer's memory of Frank tuning his code for direction,
time and velocity says the most. The safe triangle has to be tuned because it's a guess: the
computer infers from how you're moving which item you mean, and the inference has
thresholds. A pie menu's essential mechanism has nothing to tune. Which slice the pointer's
direction falls in is the choice, and that rule is simple enough to live in the user's head,
so the user knows exactly how the menu will read a movement and the computer never guesses.

Pie menus do have parameters, but they're polish around that rule, not the rule: how a pie
near the screen's edge is moved inward and the pointer tracked as if warped, how long the
pointer must be still before the menu is drawn during mouse-ahead, and when drawing gives
way to a gesture already under way. Those should be tuned for each application and device.
None of them changes what a movement means.

One refinement to the rule itself comes from how people actually point. Labels and icons are
targets too, and they sit in front of the slices. A long label or a large icon can spill
across its slice's boundary into the neighbouring wedge; pointing at it chooses its item,
not the neighbour whose wedge it happens to overlap. People aim at what they can see, and
expect to get it. So the full rule is still one a user can hold in their head: what you're
pointing at, if it's a label; otherwise, the slice your direction falls in. The library
implements it that way: items as drawn are hit first, then the slices.

The same argument separates pie menus from gesture recognition. A recognizer is a black box:
where is the line between a "u" and a "v"? A pie menu shows its lines on the screen. That
makes it more than self-revealing. Its model is one the user can see, understand, predict
and trust, and every gesture is a choice the user could have made with the menu showing.

### The new pies, and an invitation to break them

I'm at the start of a new implementation, `@micropolis/pie`, as SvelteKit components (Svelte 5), and I'm
putting it into the Machine Room, where pies are on the outline's rows, the places menu and
the machines' toolbars. It's built in layers that work on their own: exact slice geometry,
layouts, contents, tracking with no DOM at all, and a drawing component. The design rules,
gathered from my own work since 1986 and from Kando, Blender and Krystian Samp, are written
as a skill that people and coding agents can both follow.

- The library: [MicropolisCore/packages/pie](../../packages/pie)
  ([PieMenu.svelte](../../packages/pie/src/PieMenu.svelte))
- The design rules: [skills/pie-menu-design](../../skills/pie-menu-design/SKILL.md)
- In use: [hyperties.org/machine](https://hyperties.org/machine/) (right-click a row of the
  outline), and the Machine Room's
  [places pie](https://github.com/SimHacker/WillWrightShowForFood/blob/main/apps/ties/src/lib/PlacesPie.svelte)

If React is your thing, you're welcome to clone them in React! Only the drawing component,
`PieMenu.svelte`, knows about Svelte. The shapes, layouts, contents and tracking under it are plain
TypeScript with no dependencies, so you can use those as they are and write just the drawing.

There's also a lot of background, which I used as context for the design and the code. It's all there
for you, or for your coding agent, to read:

- Source code for the pie menus I've made and collected since 1986, for NeWS, X10, X11, SunView,
  Emacs, Tcl/Tk, GTK, ActiveX, OpenLaszlo, Palm, Unity and more, with the papers, talks and the data
  from the 1988 experiment: [SimHacker/PieMenus](https://github.com/SimHacker/PieMenus)
- Design documents on
  [Fitts' Law](pie-menus-fitts-law.md),
  [gesture space](gesture-space-and-pie-menus.md),
  [Kando](kando-cross-platform-pie-menu.md),
  [virtual pointers and cursors](virtual-pointer-and-pie-cursors.md),
  and [color and font pies](color-and-font-pies.md)
- Notes on where they could go next, such as memory palaces, reselection and pumping them up:
  [pie-stack-views](https://github.com/SimHacker/moollm/blob/main/designs/pie-stack-views/README.md)

A warning before you look. This is a sketchy prototype that needs a lot more iteration, and
testing against many more kinds of use. What's published now is a touchstone, not a
finished design, and it looks brutalist: plain lines and text. That's deliberate as far as
it goes, because the drawing is meant to be skinned and restyled completely by people who
are better graphic designers than I am. The components are meant to be reused outside the
Machine Room. They're MIT licensed, so you're welcome to use them, take them apart and tell me
what's wrong with them.

## Sources

- Jack Callahan, Don Hopkins, Mark Weiser and Ben Shneiderman, "An Empirical Comparison of Pie vs. Linear Menus", CHI 1988; quoted in [skills/pie-menu-design](https://github.com/SimHacker/MicropolisCore/blob/main/skills/pie-menu-design/SKILL.md).
