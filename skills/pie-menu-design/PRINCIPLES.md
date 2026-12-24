# The principles behind the rules

The rules in [SKILL.md](SKILL.md) and the examples in [EXAMPLES.md](EXAMPLES.md) come from a
few ideas about people and pointing. When a rule doesn't fit a case, go back to the principle it
serves and decide from that. This file says what each principle is, where it comes from, and
which choices it explains, so a person or an agent can judge a new case rather than copy an old
one.

## Fitts' law: big and near is fast

[Paul Fitts](https://en.wikipedia.org/wiki/Fitts%27s_law) (1954) measured how long it takes to point at a target. The time grows with the
logarithm of distance over width: in MacKenzie's form, T = a + b log2(D/W + 1). Two
consequences decide most of pie menu design:

- **Nearness and size trade against each other, and the pie wins both.** Every slice starts at
  the cursor, so its distance is as small as it can be, and it widens as it goes out, so its
  width grows with the distance travelled. A linear menu puts item n at n times the distance
  with the same width.
- **An edge is a target of infinite depth.** The pointer stops at the screen's edge, so a target
  on the edge can't be overshot (Bruce Tognazzini's
  [essays on Fitts' law](https://asktog.com/columns/022DesignedToGiveFitts.html)). A slice that runs out
  to the edge of the screen, a thin grip along the window edge, and a toggle that never moves
  all use this.
- **The pixel under the pointer is the cheapest of all** (zero distance). That is why the pie
  opens under the cursor, why a click on a background can do something useful instead of
  nothing, and why a press can start the command immediately.

Applied: give the frequent commands big targets near where the hand already is, put things on
edges, and don't make people travel to a menu bar for something they could do where they are.

## Hick and Hyman: fewer, known choices are quicker

Choosing among n equally likely items takes time growing with log2(n + 1)
([Hick 1952, Hyman 1953](https://en.wikipedia.org/wiki/Hick%27s_law)). Once a person knows the layout, choosing is recall of a direction rather than search, and
the cost falls further. Eight directions with names (the compass) or twelve (the clock) are
easier to hold in mind than seven with none. See rule 3.

## Direct manipulation

Ben Shneiderman (["Direct Manipulation: A Step Beyond Programming Languages"](https://doi.org/10.1109/MC.1983.1654471), 1983) named the
properties of interfaces where people feel they act on the thing itself:

1. **A continuous representation of the objects of interest.** The city stays in view, and the
   pie is drawn over it with a see-through centre rather than in front of it.
2. **Physical actions or labelled presses instead of complex syntax.** A stroke in a direction is
   the command. Pies "fully saturate gesture space": every stroke means something.
3. **Rapid, incremental, reversible operations whose effect on the object is immediately
   visible.** A preview while pointing (the overlay shown on the map as the pointer passes over
   its slice), reselection before release, cancel by returning to the centre, and a second click
   that undoes the first.
4. **A layered or spiral approach to learning**, usable with little knowledge and leading on to
   more: the pie read and clicked by a novice is the same pie flicked by an expert.

Hutchins, Hollan and Norman (["Direct Manipulation Interfaces"](https://doi.org/10.1207/s15327051hci0104_2), 1985) describe two gulfs between
person and system: the **gulf of execution** (how do I do what I want?) and the **gulf of
evaluation** (what happened, and is it what I wanted?). A pie narrows the first by showing the
choices around the pointer and saying what each does; feedback in the world, speech and a
preview narrow the second.

## The principle of least astonishment

From programming language and interface design
([least astonishment](https://en.wikipedia.org/wiki/Principle_of_least_astonishment)): a feature should behave as most of the people
using it expect, and when it can't, it should not surprise them in a costly way. In pies:

- The pie appears where the press was, not somewhere it was moved to; it moves only as much as it
  must to stay on screen.
- There is one pointer, never two (a drawn one and the system's out of step).
- The same command is in the same direction on every pie where it appears (Fabrik's finding:
  "high error rates will occur" otherwise).
- A key that people press to see what it does never destroys their work.
- What the label says is what the item does, in the palette, the pie and the speech alike.

## Self-revelation and rehearsal

A menu should **reveal itself** to those who need it (show its items when the person hesitates),
and its use should **rehearse** the expert's motion (choosing by sight makes the same stroke as
choosing blind). Pie menus did both from the start, with mouse-ahead and display suppression in
1986; the marking menu papers of 1993 and 1994 later gave the two ideas these names. This is why the pie waits until the
hand is still before drawing, why a quick flick chooses without drawing, and why the gesture
for a choice is the same whether or not the menu shows.

A front door matters as much: the first pie a person opens should tell them what it is and what
to do in it. An empty centre with no words is a locked door to a novice.

## Feedback, and errors that speak

Shneiderman's eight golden rules include **offer informative feedback**, **permit easy reversal
of actions**, **prevent errors**, and **support an internal locus of control** (people should
feel they are in charge, not the system). Norman ([*The Design of Everyday Things*](https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things)) adds **mapping** (controls arranged like what
they control) and **constraints** (making the wrong action impossible or obvious).

- A refused action says so (a sound, a word) instead of silently doing nothing; silence reads as
  a broken program.
- A choice made without seeing the menu is confirmed some other way: the effect itself, a
  sound, a spoken name.
- People can turn off or soften feedback they find annoying; that is their control, not a loss
  of feedback.
- A disabled item still says what it does, then why it is disabled and what would enable it
  ("Already at the top; move a panel above it first"). A greyed item with no reason is a dead
  end: the person can't tell whether it is broken, forbidden, or waiting for something they
  could do. Keep it in its place (stability), dimmed and spoken more quietly, and make its
  description the way out.

## Focus and inform, instead of dazzle and distract

Don's phrase for in-menu feedback. Highlight what is pointed at, say what it does in a line, and
draw nothing that pulls attention away from the choice or from the world behind it.

Motion draws the eye, wherever it is. David Ungar criticized Don's Unity3D pie menus for
shrinking the unselected items when one was pointed at: the shrinking was movement, so it pulled
the eyes to the items being left, away from the one chosen. The rule he drew: if something has to
be hidden, don't animate it away; fade it smoothly, without moving it. Animation that tells the person something
(a panel swelling as it is revealed, the city shaking in an earthquake) is information;
animation for its own sake is noise. The pie itself stays still while the world under it moves,
because it is the person's instrument, not part of the scene.

## Stability: directions are memory

Experts remember directions, and the path a sequence of strokes leaves ("zig-zag-zig") becomes
muscle memory ([Mark Weiser](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/mark-weiser/README.md)'s reading). As Jaron Lanier put it, quoted in Don's
[*Dr. Dobb's* article](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/don-hopkins/sources/ddj-1991-design-implementation-pie-menus.md) of 1991: "The mind may forget, but the body remembers." Pie menus use the body's memory
of motion and direction even when the mind has forgotten the labels. Anything that moves a direction someone has learned throws
that memory away. Fix a pie's shape before filling it, leave blanks blank, and keep a slot free
for what is coming rather than reshuffling later.

## Modes and their visibility

Jef Raskin ([*The Humane Interface*](https://en.wikipedia.org/wiki/The_Humane_Interface), 2000) warns against modes that people forget they are in.
A pie is a mode, but a **spring-loaded** one: it lasts only as long as the button is held or the
menu is visibly up, so no one forgets it. Other modes should be shown the same way: a banner
saying what release will do ("Release to Close"), a cursor that changes while a modifier key
is held (the open hand under Shift), a highlighted edge while it is being dragged.

## One command, many controls

The same command can have many controls, each fitted to where it is: a palette button, a pie
slice, a key, a click on the number it changes, a menu of checkboxes. Put a control wherever the
person is when they need it, rather than making them travel to the one place it lives. Every
copy runs the same command and shows the same state, so they never disagree.

HyperLook (Arthur van Hoff's HyperNeWS, on Sun's NeWS) took this to its end: its components were
live objects a person could copy and paste between stacks and then edit, so users built their own
interfaces out of working parts. SimCity's HyperLook edition offered its own views and controls
that way. The interface is then something the person makes, not only something they are given:
the strongest form of an internal locus of control. A program built on a command bus, where every
control is a dispatch of a named command, can offer the same: a control is a command id plus a
look, so a copy anywhere is cheap and always right.

## An interface to agency, not agents instead of interfaces

Ben Shneiderman and Pattie Maes debated "Direct Manipulation vs. Interface Agents" at IUI and CHI
in 1997 (*interactions* 4(6), 42–61,
[doi:10.1145/267505.267514](https://doi.org/10.1145/267505.267514)). Maes argued for software
that acts on the person's behalf; Shneiderman for automation that stays comprehensible,
predictable and controllable, with the object of interest in view and every action rapid,
incremental and reversible. The question has come back with LLM agents.

Don Hopkins's position ("An interface to agency" is his phrase, not Shneiderman's): people want
agency, and an agent is one way to give it, which still needs a good interface. Anything an agent
can do, a person should be able to do through the interface, and no capability should be
reachable only by asking the agent. The agent may bring more attention, memory and speed; it may
not have a different set of verbs. People are agents too, and the interface should not care which
kind is holding the pen. The Sims is the classic case: the pie menu the player picks from and the
list the Sims' own autonomy scores are the same list, feeding one visible queue the player can
cancel. See his essay
[An interface to agency](https://github.com/SimHacker/moollm/blob/main/designs/INTERFACE-TO-AGENCY.md)
and his reading of the debate,
[The 1997 agents debate](https://github.com/SimHacker/moollm/blob/main/designs/AGENTS-DEBATE-1997.md).

For pie menus this means:

- An agent chooses from the same pies a person does, through the same command ids, and its
  choices show the same way: the highlight, the spoken name, the effect in the world.
- What an agent does is visible and reversible, as a person's choice is.
- An agent can demonstrate: drive the pies while the person watches, and the person learns the
  gestures from it ([PIXIE](https://hyperties.org/databases/pixie/pixie-live/)'s Demo plays light-pen input into the same channel a person's pen uses).

## Novice to expert, by choice

People move from novice to expert at their own pace and can go back. Offer every way at once
(a palette, a menu button, a pie, a key) and let each teach the next: the palette mirrors the pie,
a tip on the pie's button names the shortcut, and the palette can be closed once the pie is
known. Never take the slower way away from those who want it, and never force the faster one on
those who don't.

## Sources

- Paul Fitts, "The information capacity of the human motor system in controlling the amplitude
  of movement", 1954; I. Scott MacKenzie's Shannon formulation, 1992
  ([Fitts's law](https://en.wikipedia.org/wiki/Fitts%27s_law)).
- W. E. Hick, 1952; Ray Hyman, 1953 ([Hick's law](https://en.wikipedia.org/wiki/Hick%27s_law)).
- Ben Shneiderman, ["Direct Manipulation: A Step Beyond Programming Languages"](https://doi.org/10.1109/MC.1983.1654471),
  *IEEE Computer*, 1983; *Designing the User Interface* (the eight golden rules).
- Edwin Hutchins, James Hollan and Donald Norman,
  ["Direct Manipulation Interfaces"](https://doi.org/10.1207/s15327051hci0104_2), 1985; Donald
  Norman, [*The Design of Everyday Things*](https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things).
- The marking menu papers: Kurtenbach, Sellen and Buxton,
  [1993](https://doi.org/10.1207/s15327051hci0801_1); Kurtenbach and Buxton,
  [1994](https://doi.org/10.1145/191666.191759).
- Jef Raskin, [*The Humane Interface*](https://en.wikipedia.org/wiki/The_Humane_Interface), 2000.
- Ben Shneiderman and Pattie Maes, "Direct Manipulation vs. Interface Agents", *interactions*
  4(6), 1997; Don Hopkins, "An interface to agency" and "The 1997 agents debate" (moollm,
  designs/).
- Arthur van Hoff, HyperNeWS; Don Hopkins, SimCity for HyperLook.
- Bruce Tognazzini, "First Principles of Interaction Design" and his
  [writing on Fitts' law](https://asktog.com/columns/022DesignedToGiveFitts.html).
- Don Hopkins, ["The Design and Implementation of Pie Menus"](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/don-hopkins/sources/ddj-1991-design-implementation-pie-menus.md),
  *Dr. Dobb's Journal*, December 1991 (Jaron Lanier's line).
- Jack Callahan, Don Hopkins, Mark Weiser and Ben Shneiderman,
  ["An Empirical Comparison of Pie vs. Linear Menus"](https://doi.org/10.1145/57167.57182), CHI 1988;
  Don Hopkins, ["Pie Menus: A 30 Year Retrospective"](https://donhopkins.medium.com/pie-menus-a-30-year-retrospective-5bdcb24a835a), 2018.
