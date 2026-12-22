# Pie menus in the world: live feedback, language models, and editing the menu itself

**Author:** Don Hopkins
**Date:** December 2026
**Part of:** [Files, souls and machines](https://github.com/SimHacker/moollm/blob/main/designs/DIGITAL-TOPOLOGY-REPLY.md), a reply to Orion Reed's ["Digital Topology & Economic Power"](https://www.orionreed.com/posts/app-file-topology/)

Three things I told Orion Reed about in May 2024, and how far each has got since.

## Feedback in the world

Two videos show where this comes from: my [Unity3D pie menus](https://www.youtube.com/watch?v=sMN1LQ7qx9g), and
[MediaGraph](https://www.youtube.com/watch?v=2KfeHNIXYUc), a music navigator that uses them, which I
made for Will Wright's Stupid Fun Club. In those the menu isn't a layer on top of the world. While
you're choosing, the world shows what each choice would do, and undoes and redoes it as you change
item, direction and distance. You can browse the menu without breaking anything. In MediaGraph the
roads and icons you're editing are a kind of pie menu too: you steer by stroking, and the items come
to you.

Since then I've built that into `@micropolis/pie`. Any item can preview its result on the thing
itself, and put it back if you move away. Items can also pull out, so distance sets how much, in
notches or smoothly. You can try both in
[Alex Warth's Sketchpad](https://hyperties.org/machine/applications/sketchpad/), his rebuild of Ivan
Sutherland's, which I gave pie menus. Put an instance of one drawing in another, press the right
button on it, and pull on Turn or Resize.

## Language models as menu designers

Laying out a pie menu well is hard. Most people haven't studied Fitts' Law, or measured which
directions are fastest. I'd been asking ChatGPT to do it from rules of thumb. It's good at seeing
that smile and frown, left and right, or on and off are opposites and belong in opposite directions.
It can tell that some pairs want to be vertical and others horizontal, and that the most important
items deserve up, down, left and right, which are easier to hit than the diagonals. Those wishes
conflict, so it can weigh them, offer you several layouts, and let you say what matters most to you.

Since then I've written the rules down as
[a skill](../../skills/pie-menu-design/SKILL.md) for
people and models, including which rule wins when two disagree. What you've arranged by hand always
comes first, and the model has to explain its choices so you can argue with them. Claude lays out the
Machine Room's menus with it.

Here's one from Sketchpad. Alex's program has Dismember, which takes an instance apart, and
it was asking for an opposite. So now there's Remember, which puts the members back together. Across
from each other the other way are Misremember, which knocks things a little out of place, and
Recollect, which solves the constraints until they're right again.

Still to do: an agent that offers several layouts side by side, and menus that measure how they're
used so the next layout can learn from it.

## Edit the menu itself

What I liked about where Orion was taking tldraw was editing the elements of the interface directly,
with no escape hatch to a dialog box. My Unity menus showed why that matters. You could define them
in JSON, in Unity's property editor, or in the 3D world. The property editor unwinds a circle into a
scrolling list, so you can't see where anything is.

In the new library a menu is plain data that people, programs and models can all read and write. When
a pie is pinned up, its empty slices are already places to drop things. The editor that uses them,
where the menu you're editing is the menu you're using, is designed and not built.

I also wanted "Make It Real" to have a partner, "Keep It Real", that draws the interface and its code
back onto the canvas, where you can go on editing them. I haven't built that either. I want to build
it into a desktop of my own, made from pie menus, moollm and
[Korz](https://github.com/SimHacker/moollm/blob/main/designs/korz/README.md), the language by David Ungar, Harold Ossher and Doug Kimelman where what an
object does depends on its context. The design so far is
[A Korz desktop](https://github.com/SimHacker/moollm/blob/main/designs/korz/korz-desktop.md). Tell me what you'd do differently!
