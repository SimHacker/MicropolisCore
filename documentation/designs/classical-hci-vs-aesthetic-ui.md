# Calm technology was never an excuse to hide state

The people who designed the original Macintosh believed you should always be able to see what the
computer is doing and undo what you just did. Then a generation of designers decided interfaces
should look clean in screenshots, hid the controls, and called it "calm". Mark Weiser, who coined
calm technology, meant something else entirely. Micropolis follows the old rules.

Related: [Gonzo UI](GONZO-UI-MANIFEST.md) ·
[pie menus and Fitts' law](pie-menus-fitts-law.md) ·
[the submenu corridor](submenu-aiming-and-fitts-law.md) ·
[four-dimensional navigation](four-dimensional-navigation-hci.md)

## What the classic rules were

The Mac's interface grew out of a conversation in the 1980s between Apple and a few research labs.
The people I have in mind:

- [Bruce Tognazzini](https://en.wikipedia.org/wiki/Bruce_Tognazzini), who wrote Apple's
  [1987 Human Interface Guidelines](https://archive.org/details/applehumaninterf00appl), the
  [Ask Tog](https://www.asktog.com/columns/022DesignedToGiveFitts.html) columns, and later
  [First Principles of Interaction Design](https://asktog.com/atc/principles-of-interaction-design/).
- [Bill Atkinson](https://en.wikipedia.org/wiki/Bill_Atkinson), who wrote QuickDraw, MacPaint and
  HyperCard.
- [Larry Tesler](https://en.wikipedia.org/wiki/Larry_Tesler), who campaigned against modes for his
  whole career. His license plate read NO MODES.
- [Jef Raskin](https://en.wikipedia.org/wiki/Jef_Raskin), who started the Mac project and later
  wrote [The Humane Interface](https://en.wikipedia.org/wiki/The_Humane_Interface).
- [Ben Shneiderman](https://en.wikipedia.org/wiki/Ben_Shneiderman), who named
  [direct manipulation](https://en.wikipedia.org/wiki/Direct_manipulation_interface) and ran the
  Human-Computer Interaction Lab at the University of Maryland, where I worked on pie menus in
  1986.
- [Mark Weiser](https://en.wikipedia.org/wiki/Mark_Weiser) at Xerox PARC, who wrote
  [The Computer for the 21st Century](https://www.lri.fr/~mbl/Stanford/CS477/papers/Weiser-SciAm.pdf)
  in 1991 and, with John Seely Brown,
  [Designing Calm Technology](https://en.wikipedia.org/wiki/Calm_technology) in 1996.

They agreed on a handful of things. You can see the state of whatever you're working on. You can
act without falling into hidden modes. Every action gives you feedback right away. You can undo
it. You can find out what's possible by looking. The same action does the same thing every time.
And the computer doesn't interrupt you when it doesn't need to.

Here's what each of those often turned into:

| Classic rule | What replaced it |
|---|---|
| You can see the state | The state is shown by an animation, and gone when it ends |
| No hidden modes | Three-finger swipes, edge pulls, press-and-hold |
| Immediate feedback | Cinematic transitions that look finished before they are |
| You can undo it | Momentum that keeps going after you let go |
| You can see what's possible | Looks great in the screenshot; learn it later |
| Predictable | The system guesses from half a gesture |
| Doesn't interrupt you | Doesn't tell you anything |

## Direct manipulation

Shneiderman described direct manipulation as "continuous representation of objects of interest
together with rapid, reversible, and incremental actions and feedback"
([summary](https://en.wikipedia.org/wiki/Direct_manipulation_interface); the original is his 1983
paper [Direct Manipulation: A Step Beyond Programming Languages](https://doi.org/10.1109/MC.1983.1654471)).

In practice:

1. The thing you're working on stays on screen the whole time.
2. You see the result within about a tenth of a second.
3. Every step can be undone.
4. You work in small steps, instead of setting everything up and then committing.
5. You see the actual result, not an animation that promises it.

Pie menus keep that contract. A lot of modern trackpad gestures break it.

## Weiser meant calm, not invisible

Weiser's famous line is "The most profound technologies are those that disappear. They weave
themselves into the fabric of everyday life until they are indistinguishable from it."

People read that as "hide the controls". He meant that good tools, like writing or eyeglasses,
stop feeling like something separate from what you're doing. That doesn't mean you can't tell what
they're doing or how to work them. The goal was less on your mind, not less on the screen. Calm
technology stays in the background until you want it, and when you want it, it's there.

## Things on the Mac that break the rules

These all bother me every day. I've ranted about some of them on
[Hacker News](https://news.ycombinator.com/item?id=11219792).

**Mission Control, halfway.** Swipe up with four fingers and the windows start shrinking. Click a
window while it's still animating and you might get the window, the desktop, or nothing, and
sometimes the system thinks you're still in Mission Control after the animation ends. What you see
and what the computer believes have come apart, and you can't tell which mode you're in.

**Zoom by accident.** Rest your palm on the trackpad while typing and the screen zooms. There's no
sign you've entered a mode and no obvious way out except trying gestures until one works. Tesler
would have hated it.

**Momentum after you let go.** Scroll, stop with your finger still down, lift it, and the page
keeps sliding, because the system extrapolated from how fast your finger was moving. You wanted to
stop right there. The computer decided otherwise.

**Scrollbars that hide.** A scrollbar shows three things all the time: where you are, how much you
can see, and how long the document is. A hidden scrollbar shows you none of them until you scroll,
then flashes for a moment and disappears.

What these have in common is that the picture on screen and the state of the input stop agreeing.
The animation says scrolling stopped; the input system says you're still moving at 87 pixels a
second. The classic contract was "what you see is what will happen next". The new one is "what you
see is the prettiest picture we could draw". That matters to anyone using a screen reader, which
reports state, not animation, to anyone watching someone else play, and to anyone trying to test
the software.

## The rules Micropolis follows

- **Nothing slides after you let go unless you threw it.** Dragging the map stops where you stop.
  A deliberate fling may glide, and touching the map again stops it dead.
- **Animations never capture input.** Drawing something and being in a mode are separate states.
- **Gestures are visible.** Every pie menu shows its items and what each one does, and once you've
  learned it you can flick through it without looking.
- **Actions are commands.** Everything you do goes through one
  [command bus](command-path-collaboration-modes.md) that records it and keeps an undo stack, and
  more commands get undo as they're wired in.
- **Every action is a discrete event.** That's what makes it possible to save a city's history as
  [git commits](command-timeline-git-branches.md), replay it, and branch it.
- **Visible to people watching.** Someone watching you play should be able to follow what you're
  doing, which is also what makes it work in classrooms and on streams.

## Sources

- Mark Weiser, [The Computer for the 21st Century](https://www.lri.fr/~mbl/Stanford/CS477/papers/Weiser-SciAm.pdf), Scientific American, 1991.
- Mark Weiser and John Seely Brown, Designing Calm Technology, 1996 ([overview](https://en.wikipedia.org/wiki/Calm_technology)).
- Ben Shneiderman, [Direct Manipulation: A Step Beyond Programming Languages](https://doi.org/10.1109/MC.1983.1654471), IEEE Computer, 1983.
- Apple, [Human Interface Guidelines](https://archive.org/details/applehumaninterf00appl), 1987.
- Bruce Tognazzini, [First Principles of Interaction Design](https://asktog.com/atc/principles-of-interaction-design/) and [his Fitts' law quiz](https://www.asktog.com/columns/022DesignedToGiveFitts.html).
- Jef Raskin, [The Humane Interface](https://en.wikipedia.org/wiki/The_Humane_Interface), 2000.
- Me on macOS scrollbars, the Dock and menus: [Hacker News](https://news.ycombinator.com/item?id=11219792); on what desktops lost: [Hacker News](https://news.ycombinator.com/item?id=32961306).
