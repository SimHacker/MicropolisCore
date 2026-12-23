# PieCraft

*A play on Minecraft: you craft pie menus, not blocks.*

> "PieCraft sounds fun! My only worry is that there will be a user revolt when people realise
> that there aren't actual bona fide food pies involved ;)" — Tom Carden, August 2012

PieCraft is a game that teaches interface design by making the player depend on interfaces they
build. Pie menus are things in the world: found, bought, crafted, carried, filled and arranged,
and a well-made pie wins fights while a badly made one gets you hurt. Its purpose is not the game
but what playing it teaches, which is the whole of [the pie menu design
skill](../../../skills/pie-menu-design/SKILL.md): stable directions, the best directions for the
items you use most, rehearsal until you can choose blind, and the reasons behind them
([PRINCIPLES.md](../../../skills/pie-menu-design/PRINCIPLES.md)). Papert's constructionism, with
menus for the material.

Don conceived it in August 2012, on the way to Unite Amsterdam with his Unity pie menus, as the
free example game for a runtime-editable pie component. That component never shipped. What
exists now is better material: `@hyperties/pie` and the Micropolis web edition built on it, which
already do most of what PieCraft needs, in a browser, as free software.

## What the library already gives the game

Each thing PieCraft needs is a feature of [`@hyperties/pie`](../../../packages/pie/README.md) or of
Micropolis, built and in use:

| PieCraft needs | Built |
|---|---|
| A pie whose shape is fixed before it is filled, so adding loot never moves what you learned | `pie({ count })`, `put`, empty slices left empty; `flowAround` for pinned items and the rest flowing |
| Pies of many sizes: a fast four, a combat eight, a deep twelve | `evenify` (on to twelve, or `'always'`), the `COMPASS` and `CLOCK` dials, `fromList` |
| Bags inside bags | submenus, the way back through the centre, `withBack`, `withMore` |
| More than fits | rings (`packArc`), lists inside a slice (`Item.list`), labels pushed out until none overlap (`labels.fit`) |
| Distance as a value: how much, how far, how strong | pull-out items (`Item.pull`) |
| Knowing how the player chose | the `Tracker`: mouse-ahead with display suppression (`showDelay`, `stillRadius`), reselection, cancel, the outcome of each press |
| Feedback in the world while choosing | `onhighlight` previews (the overlay pie shows the overlay on the map as you point), spoken names, sounds |
| Items that explain themselves | `note` for the empty centre, `about` for each item, disabled items that say why and what would enable them |
| Playing without a mouse | the keyboard (arrows, keypad, Tab), speech through a live region, the virtual pointer |
| Every choice a command | the command bus: a slice is a command id, so the same pie is a palette button, a key, a Snap! block, an agent's tool |
| Saving a loadout and a world | Machine Room snapshots and cartridges; the game file's `ui` section |

## Where it starts: PieCraft in Micropolis

The RPG of 2012 is the eventual game. The first PieCraft is smaller and almost built: **the
mayor crafts the tool pies, and the city is the arena.** Micropolis already has the pressure
(fires that spread, floods, a monster, a meltdown, the mega earthquake), the pies (Tools, Zone,
Build), the palette that mirrors them, and the Eggs panel's mayhem to throw at a player on
purpose.

- **Your own tool pie.** The player rearranges the tool pie and its submenus by dragging tools
  into slices. Directions they pin stay put; the rest flow round them. The palette follows the
  pie, so the palette is always a map of the player's own gestures.
- **Pressure from the city.** A fire starts across town; the fire station has to be placed now.
  A flood is coming; the bulldozer and the roads matter. Scenarios (the mega earthquake, the
  monster, all disasters at once) are drills: how fast can you rebuild power and roads, and how
  many of your choices did you make without the menu being drawn?
- **Scores that teach.** The tracker knows, for every choice: how long it took, whether the pie
  was drawn or flicked through blind, how many times the player changed their mind, whether they
  cancelled. After a drill the game shows what it saw and says why, in this skill's terms:
  "Fire Station took 1.4 seconds, drawn each time. It is in a corner slice of a submenu; your
  three fastest choices are Road, Bulldozer and Wire. Try it on the right, where Road is now, and
  move Road up." The advice is the skill's rules, applied to the player's own pie.
- **Loadouts.** A building pie for growing the city, an emergency pie for disasters; switch
  between them by a key or a pie of pies. Saved with the city in the game file and in Machine
  Room snapshots, shared as cartridges.

## The game: pies as things in the world

The full PieCraft is a small role-playing game with these mechanics, each a principle made into a
consequence:

| In the game | The principle it teaches |
|---|---|
| An open pie leaves you open to attack: pop up, act, pop down | Mouse-ahead: the quickest choice is made before the menu is drawn |
| The items you use most go in the fastest slices ("Fitts' law feng shui") | Fitts' law; the best directions for the first items |
| A pie keeps its shape as you fill it; moving an item costs you the stroke you knew | Stable directions, and the body's memory of them ("the mind may forget, but the body remembers") |
| Damage knocks items out of a pie; a broken pie spills its loot for enemies and thieves | Rehearsal under stress: a layout you can work blind is one you can work while hit |
| A loadout per fight: a fast four-slice reflex pie and a deep twelve-slice ring | Even counts and when to use them; submenus by group |
| A dangerous spell sits behind a turn: up, then down to cast it | Dangerous items behind a change of direction |
| Better pies come with progress: more slices, pull-outs, rings | Each technique arrives when the player needs it |
| A spell's power is how far you pull its slice out: each notch spends more mana for a stronger cast, shown live as you pull | Distance as a value: direction picks the spell, distance its strength, so changing the strength never changes the choice |
| A pie's labels and its descriptions are part of the craft | Self-revelation: the front door says what the pie is |

**Spells have power settings.** Pointing at a spell chooses it; pulling further out along its
slice spends more mana on it, a notch at a time (pull-out slices, `Item.pull`, with the notches
drawn and the amount shown as you go). A quick flick casts it at its least; a long, deliberate
pull casts it at full strength, and costs both mana and the moment the pie is open. The trade
between speed and power is the player's to make, every cast, by hand.

**A power pie is crafted like any other.** The player makes an eight-slice pie and drops in their
eight favourite spells. A spell with a power setting takes it from the pull; a spell with none
just casts; and the pull can be bound to any one setting the player likes instead: range,
duration, area, the number of missiles. The second axis is the **twang**: how far the pointer is
off the centre line of its slice, left or right, as a signed value, like a bowstring pulled
sideways. Twang can bend a missile's path, aim a beam left or right of where you face, or
balance two elements in one spell. So one stroke picks the spell (direction), sets its strength
(distance) and its twist (twang), and a flick still casts it plainly. Distance is built
(`Item.pull`); twang is planned for `@hyperties/pie` as `Item.twang`: the angle off the slice's
centre, scaled to a range, with a dead band at the centre so a straight stroke reads as zero,
and shown live as the pointer moves.

**Pies are typed containers, and geometry is part of the type.** A pie's slot count is its
valence: a four-slot compass pie, an eight-slot combat wheel and a twelve-slot spell ring are
different elements. They route what is dropped on them: a potion files itself into the
consumables pie, a spell into the slice of its element. **Pies bond into molecules:** a submenu is
a bond between a slice of one pie and the centre of another; recipes combine small pies into
bigger ones; a molecule broken in a fight comes apart into its element pies and spills their
items. Progress is access to higher valences and rarer bonds.

**Grand Theft Auto**'s weapon wheel is the pie menu more people have in their hands than any
other: slots, a loadout of what you carry, a tab button, the rest in the trunk or a stash. PieCraft
uses those words in the sense players know them, and shows what a mouse adds
([FROM-THE-WEAPON-WHEEL.md](../../../skills/pie-menu-design/FROM-THE-WEAPON-WHEEL.md)).

**Monster Hunter: World** (2018) is the evidence from shipped games: its players build their own
radials and item loadouts and flick through them without looking away from the monster, because
"every second counts". PieCraft goes further: the menu is a thing in the world that can be hit,
broken and robbed.

## Crafting is editing

What a player does to a pie is what a designer does in PieCrafter (the skill's "PieCrafter"):
drag an item into a slice, pin a direction, add slices, nest a submenu, write the label and the
line that describes it. The editor follows the skill's rules ("Menus are data the person
edits"): it never moves a pinned item, it drops a new one where the layout says it would land,
and it shows the cost of each change (this item's slice narrows; three learned directions move).
A pie the player made is data: saved, shared, forked, scored.

## The Machine Room, Snap! and agents

- **Cartridges.** A PieCraft world and its loadouts are a Machine Room cartridge, with snapshots
  of each and pictures made again by script (the social preview's recipe).
- **Snap!.** The game's commands are `titan://` URLs, so a Snap! script can build a pie, score a
  layout, or run a drill; a student can write the disaster the drill runs (SNAP.md in WWSFF's
  cabinet package).
- **Agents.** An agent plays and designs by the same pies and the same command ids as a person
  ("An interface to agency"): it can propose a layout and say why, and it can demonstrate one by
  driving the pies while the player watches, so the player learns the strokes from watching it.
  The game checks every proposal against the rules before it is shown; the player decides.

## Order of work

1. **Editable tool pies in Micropolis:** drag tools into slices, pin and flow, save with the
   game; the palette follows.
2. **What the tracker saw:** timing, drawn or blind, reselection, per choice, kept for a drill.
3. **Drills:** a disaster scenario with a clock and a report in the skill's terms.
4. **Loadouts:** several pies, switched by a pie of pies, saved and shared.
5. **PieCrafter:** the same editor as a designer's tool, with exports and critique.
6. **The RPG:** pies as world objects, damage and spill, valence and bonds.

## Sources

- Don Hopkins's emails: August 2012 (Unite Amsterdam, the Unity pie menus Will Wright let him
  release), March 2013 with Andrew Willmott
  ([simcity-2013-willmott-hopkins-correspondence.md](../simcity-2013-willmott-hopkins-correspondence.md)),
  December 2013 to Lucy Bradshaw, April 2014 (the CMU interview), 2018 to Ben Shneiderman
  (Monster Hunter: World).
- [Hacker News 7263027](https://news.ycombinator.com/item?id=7263027): "compelled to arrange your
  most important items so you could find and select them as quickly and easily as possible ...
  mouse ahead swiftly during combat".
- Brad Myers's CMU class (2014 interview; 2019 lecture,
  [cmu-05640-pie-menus-guest-lecture.md](./cmu-05640-pie-menus-guest-lecture.md)).
- The model: [PIE-MENU-MODEL.md](./PIE-MENU-MODEL.md); related work:
  [RELATED-PROJECTS.md](./RELATED-PROJECTS.md).
- Monster Hunter: World radial menu guides:
  [Radial Menu Guide](https://www.youtube.com/watch?v=JUsvEvhuDZk),
  [Quick Tips: radial and loadouts](https://www.youtube.com/watch?v=9miyhv-kAoU).
