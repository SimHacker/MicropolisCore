# VitaMoo production numbers

A production number is the theatre and film word for a big staged song-and-dance sequence. The kind
this design is after is the Busby Berkeley number: dozens or hundreds of dancers moving in geometric
patterns, filmed from overhead so the crowd becomes a kaleidoscope (*42nd Street* and *Footlight
Parade*, both 1933). VitaMoo can stage that with any number of Sims, and this page says how it is
divided so that each part is easy to play live, to music, from a keyboard, a mouse or a game
controller.

The other model is Dave Tristram's Electropaint, the SGI graphics demo, where every parameter of
the pattern was a slider that could bounce between its limits by itself. One of its sliders set how
long the trail of triangles behind the leading one was. Turning it down hid the most recent ones and
turning it back up showed them again, because they were all still in its memory. VitaMoo's number of
dancers works the same way.

It extends the [dance party design](vitamoo-dance-party.md), which covers the pies, pose snapshots,
body regions and the conductor.

## Lineage

VitaMoo descends from SimShow, the tool Maxis shipped with The Sims so players could look at their
characters wearing their skins and playing their animations. Before VitaMoo, Don wrapped The Sims'
own character animation library, VitaBoy, as an ActiveX control so that JavaScript on a web page could
drive the characters (Free The Sims; never given permission to ship), and made a similar native module
for Python. VitaMoo is that idea again, in TypeScript, and free to ship. Screen Angel descends from Simplifier.
And the bridge between The Sims and Soul City, with its tools, its marketplace and the city that grows
up beside it, descends from the user-created-content tools made and planned for The Sims:
Transmogrifier, Show-n-Tell, RugOMatic, the tombstone generator and SimProv.

## The parts

A production number has four parts, and each can change without the others:

| Part | What it decides | Lives in |
|---|---|---|
| People | How many dance | `MooShowStage.setCrowdSize` |
| Formation | Where each one stands, and which way they face | [`formations.ts`](../../packages/mooshow/src/runtime/formations.ts) |
| Choreography | Who dances what, and when in the loop | `MooShowStage.setChoreography`, `setRipple` |
| Glide | How fast everyone moves to a new place | `MooShowStage.setGlide` |

A playing scene (Solo, The Couple, … Stadium) is a production number as its author placed it: its
own cast, places and dances. Changing the number of people or the formation leaves the scene, and
the scene menu then says "-- none --". Choosing a scene puts it back exactly as authored.

### People

The stage keeps every dancer it has built, in order. The first *n* are on stage. Dialing down hides
the newest. Dialing back up shows them again at once, already placed and dancing. Going past what is
built builds new dancers eight at a time, from the characters in the pack in turn, each placed in the
formation and given a dance by the choreography as it steps on. Going from 12 to 400 takes about
0.4 seconds; going from 400 down to 40 and back takes 10 ms.

The People slider runs on a square curve, so the first part of its travel covers small counts one
by one and the end covers the hundreds.

### Formation

A formation is a function from (dancer *i*, count *n*, parameters, time) to a place: x, z, facing,
and two things for choreography: a group (ring, row, arm) and a reach (0 at the centre, 1 at the
edge). Each has four parameters, and each parameter can bounce.

| Formation | Parameters | Notes |
|---|---|---|
| Sunflower spiral | spacing, angle, spin, facing | 137.5° between dancers is the golden angle; a few degrees off turns it into arms. Stadium is this. |
| Rings | ring gap, elbow room, spin, facing | Alternate rings turn opposite ways |
| Block | columns, spacing, shear, turn | A marching band |
| Chorus line | lines, spacing, bow, line gap | Lines across the stage, straight or bowed |
| Wave | spacing, swell, wavelength, speed | A block whose rows surge forward and back |
| Kaleidoscope | mirrors, spacing, curl, spin | One curled arm, mirrored round the centre |
| Couples | spacing, partners, twirl, floor spin | A ballroom: dancers 0 and 1, 2 and 3, … face each other in pairs over the floor, twirling round each other |
| Contra lines | sets, spacing, across, progress | Line dancing: leads in one line, follows facing them, the lines sliding along each other as a contra dance progresses |
| Square dance | square, between, partners, promenade | Sets of four couples on the sides of a square, side by side, facing in; they promenade round it |
| Circle of couples | radius, partners, ring spin, twirl | One ring, partners facing round it |
| Soul Train line | aisle, spacing, down the aisle, partners | Two facing lines with an aisle, one couple at a time dancing down it, then the next, as at a wedding |
| Scatter | radius, seed, drift, turn | A random crowd; the seed picks which |

The stage eases each dancer toward its place every frame, with the glide time as the time constant,
so a change of formation, count or parameter flows instead of jumping. Formations that move
(spin, wave, drift) run on the dance clock, so pausing or slowing the dance pauses or slows them.

### Choreography

| Choreography | Who dances what |
|---|---|
| As they are | Nobody changes dance |
| In unison | Everyone dances the lead's dance |
| By group | Each ring, row or arm its own dance, stepping through the list from the lead's |
| Alternating | Neighbours alternate between the lead's dance and the next |
| Shuffled | Each dancer a dance at random |

The lead is the selected Sim, or the first when everyone is selected. "Everyone to the next dance"
(the `.` key, A on a controller) keeps the pattern: in groups, every group moves on one.

Ripple sets how far behind the centre the edge dances, as a fraction of the loop, so a move starts in
the middle and spreads outward.

### Moving parameters, after Electropaint

Dave Tristram's Electropaint gave each slider its own lower and upper limit inside its full range,
a small speed slider under it, a toggle between bounce and wrap, and a reset button; grabbing the
value stopped it moving while you held it, and a global speed scaled them all. Its source, with the
Panel Library it was built on, is in the [IGL archive](https://github.com/sgi-demos/igl) (GPL 2,
included with Dave's permission); the modulated slider is `animateslider` in `ep.c`.

VitaMoo's formation parameters work the same way, with more motions:

| Motion | What it does |
|---|---|
| Still | Stays where you put it |
| Bounce | Back and forth between its limits, turning sharply (a triangle wave) |
| Wrap | Up to the top limit, then from the bottom again (a sawtooth) |
| Smooth | Back and forth, easing into each limit like a pendulum |
| Drift | Wanders at random between its limits |

Each has a speed, the fraction of the way between its limits it travels a second, scaled by the
dance speed, so pausing pauses it.

The ⋯ beside each parameter opens its full controls in place, as Electropaint's panel always showed them: how it moves, its high and low limits, its speed, its graph, and Reset. Pressing a parameter's name opens its pie, the quick way to the same: Bounce, Wrap, Still, Faster and Slower (pull-outs that
change the speed as you pull), Top and Bottom (pull-outs that move the limits), and More: Tap the beat (tap on it with each beat, two or more times, and the menu stays up between taps; one full swing then takes one beat, and each tap brings the swing back to its start so it lands on the beat; pulling out past it finishes), Smooth,
Drift, Full range, Reset, and Graph. The graph shows its last eight seconds, with its limits
shaded. Dragging in it sets the value (up and down, and it holds still while you hold it) and the
speed (across).

The same pie will serve any number in VitaMoo once those numbers can move by themselves: the Dancer
panel's size, tempo and spin, the camera, glide and ripple.

### The show's beat

One tempo for the whole show, tapped from the music: the ; key, or Tap beat in the Production number
panel, two taps or more, the last of them a downbeat. With Lock on (it starts on), every moving
parameter swings in time: one swing every ¼, ½, 1, 2, 4, 8 or 16 beats, whichever is nearest its own
speed, all starting together on the downbeat, and a parameter set moving later joins in. Next: dance
changes, choreography steps and the walking machine on the beat, and the beat from the music itself:
each piece's beat and mood tracks in its sidecar, tapped or analysed with Essentia, driving the show
as the Jukebox plays it (MUSIC.md, "A beat track and a mood track for each piece").

### Trails

Electropaint's smear stopped erasing the picture between frames. VitaMoo's Trails do the same: each
frame lays the background over the last picture at the fade amount instead of erasing it, so 0 keeps
everything and the moving crowd paints. On WebGPU the picture is drawn into a texture of its own that
lasts from frame to frame and is copied to the canvas, because the canvas's own texture is not kept.
The key is T. Image warping (Warpomatic) and cellular automata over the picture come later.

### Sequences of dances

The Sequence choreography deals a list of dances out over the dancers, by one of three rules:

| Rule | Dancer *i* gets | For example |
|---|---|---|
| By arm | dance number (*i* + offset) mod count, round the list | In the sunflower, dancers whose numbers share a remainder modulo a Fibonacci number (8, 13, 21) line up in spiral arms, so 13 arms with two dances gives two families of spirals |
| In runs | (*i* + offset) ÷ count, round the list | A bunch of one dance, then a bunch of the next |
| In bands | the ring of its distance from the centre | Rings of different dances, from the middle out |

Two, three or more dances can be in the list, each with ‹ › to change it.

## Values, rigs and concepts: mapping music to dancing

### The namespace

Every value the show has has a path: each formation parameter (`formation.spacing`), the show
(`show.speed`, `show.glide`, `show.trails.fade`, `show.people`), the camera (`camera.zoom`,
`camera.rotY`, `camera.rotX`), the concepts (`concept.exciting`), and, read-only, the music's live
analysis (`music.energy`, `music.brightness`, `music.density`, `music.beatPhase`, `music.barPhase`,
`music.section`) and the beat (`beat.phase`, `beat.bar`). `valuePaths`, `getValue` and `setValue`
read and write them; `setValue` is a command, so it is recorded, played back and shared between
windows; the Machine Room's port and `titan://vitamoo/values` and `/value/PATH` serve them to Snap!.

### Rigs

A rig ([`rigs.ts`](../../packages/mooshow/src/runtime/rigs.ts)) is a list of wires, each from a source
path to a target path: an input range, an output range, a curve (linear, smooth, step, pulse for a
beat, sine for a bar), a mode (set, add or scale) and smoothing. A rig never overwrites a value: it
modulates it, and the show uses the modulated value, so with every rig at weight 0 each value is
exactly as its control (or its own bouncing) put it. Rigs layer in order, each with a weight from 0
to 1; `crossfadeRigs` fades to a set of weights over seconds, as a dance crossfades. Five to start:
Breathe with the energy, Pulse on the beat, Brightness spins, The camera sways with the bar, Busy
music looks down. `defineRig` adds more, from Snap!, a script or a saved production.

### Concepts, and steering by them

A concept is a direction over the rigs' weights (and some values): More exciting and Calmer,
Funkier and Straighter, Ringier and Drier. Each has a position from -2 to 2, itself a moving
parameter that can bounce, swing, drift and lock to the beat; the weights the show uses are the
song's own, moved along each concept by where the show is. So the player says what they want and
every rig moves at once: ECG's push, through the rigs, by the same machinery as Electropaint's
sliders.

### A mapping for each song

Keep these rigs for this song stores the weights and concept positions for the piece playing; when
it plays again, the show crossfades to them over three seconds. They are kept in the browser now;
next they go into the track's sidecar, so a mapping travels with the music, and several mappings
per song become a set to switch between and layer.

### Rooms, and pivoting at the edges

The concepts are one room: three axes, each with two ends. A room is a simplex whose corners are
mappings, and a knob is a coordinate along one of its edges; turning a knob past its end reaches the
room's boundary. There a pie menu offers the other rooms that share that edge, vertex or face, of any
dimension, and turning on carries the show into the room chosen: through semantic space, the way
[ECG](https://hyperties.org/read/ecg/toward-a-blend-you-can-push/) moves through a simplicial complex
of blends. To build: rooms as data (their corners as mappings), the pie at a slider's end, and the
crossfade into the next room.

### A song as a manifold (to design)

A song's mapping can be more than one room: a complex shaped like the song. A piece with two parts and
a bridge is two regions, each with its own topology (one a triangle of three mappings, the other a
square of four, say), joined across the bridge. The music's sections say which region the show is in;
the knobs and the concepts move within it; and the bridge is a choice of how to cross: straight across
an edge the two regions share, by way of a vertex they share, or along a path of its own that the
bridge's music walks. Different songs, different shapes; the same song can have several, to switch
between and layer. These are ECG's simplicial complexes put to work: a performer steering through a
space someone authored for that piece of music.

## Playing it

Every part has a key, a sidebar control with ‹ › steppers, and a controller binding.

| Key | Does |
|---|---|
| `−` `=` | One fewer, one more person (Shift: ten) |
| `G` | Next formation (Shift: previous) |
| `I` `K` | Choose the parameter to play |
| `J` `L` | Turn it down, up (Shift: finely) |
| `B` | Bounce every parameter, or hold them still |
| `M` | Next choreography (Shift: previous) |
| `,` `.` | Everyone to the previous, next dance |
| `X` | Shuffle the dances |
| `U` `O` | Less, more ripple |
| `T` | Trails on or off |

The keys for the camera and single Sims are in the Help tab: V eyes, F follow, Esc back, C copy, R
spin, `]` `[` `\` size, and Space or D and A for the next and previous person. Next and previous
person work in first person and over the shoulder too: the camera goes to the person you step to, as
The Sims moves its camera when you switch Sims.

A game controller, using the browser's standard mapping:

| Control | Does |
|---|---|
| Left stick across | The chosen parameter, continuously |
| Left stick up and down | People, faster the further you push |
| Right stick | Orbit and tilt the camera |
| D-pad left, right | Formation |
| D-pad up, down | Which parameter |
| A | Everyone to the next dance |
| B | Everyone copies the selected Sim |
| X, Y | Eyes, follow (again to come back) |
| Bumpers | Choreography |
| Back | Bounce all |
| Start | Pause |
| Left stick press | Back to the stage camera |

## Menus as roads, panels for the land between

The sidebar has two layers, for two ways of playing.

The dropdowns are the paved roads. Each names a ready-made, safe choice (a scene, a formation, a
choreography, a template, a skill), and each has ‹ and › beside it on the same line, so the sidebar
holds many of them without rows of big Previous and Next buttons. Nothing on them destroys anything:
a scene choice puts its cast back exactly, and the rest can be stepped back.

A dropdown that summarises many Sims tells the truth about them:

- When every selected Sim has the same value, it shows that value.
- When they differ, it says "-- many --".
- When no choice describes the stage any more (after the number of people or the formation changed),
  the scene menu says "-- none --", and the formation menu says "-- where they stand --".
- From one of those, ‹ sets everyone to the first choice and › to the last, so one press brings the
  crowd back onto a road. Choosing from the dropdown does the same with any choice.

The panels are the land between the roads. They are ordinary collapsible sections, closed until
opened, and they show the settings the menus summarise, one level down:

- **Dancer:** size, tempo, phase in the dance loop, spin, facing, and position, for the selected Sim
  or for everyone. For everyone, a setting where they differ says "many" with the range, and moving
  its slider sets them all the same. Facing and position say when a formation is placing the Sims,
  and how to take over by hand ("-- where they stand --").
- **Every dancer:** a table of the Sims with name, template, dance, size and tempo. Clicking a row
  selects that Sim, and the menus and the Dancer panel follow.
- **Production number:** the formation's parameters as sliders, each with a bounce toggle, under the
  formation menu.

So a player can take the roads to get near what they want, then open a panel and wander off them.

## Selection and broadcasting

The two cases that matter most come first: one person, stepping to the next and previous as The Sims
does (in first person too, the camera going with them), and many people doing the same thing at once.

The selection is one Sim, everyone, or a set:

- Click a Sim to select it; click the floor for everyone.
- Shift- or Ctrl-click a Sim to add it to the set or take it out.
- All, None, Invert and Every 2nd under Person. Invert swaps who is in and who is out, so two
  teams, partners, or the other half are one press apart.
- The Person menu says "-- 5 selected --" or "-- nobody selected --", and the template and skill
  menus count what they summarise: "-- 7 different templates --".

Everything said to "everyone" goes to the selection: dances, size, spin, tempo, templates, skills,
scramble suits. A Sim's pie has Select (or Unselect), like Shift-click.

Still to come: selecting by group (this ring, row or arm), by pattern (every *k*th, the outer half,
a random share), stepping a selection of *n* along by *n*, and rules for broadcast values (the same,
dealt from a list, blended from the first dancer to the last, or random from a seed) for size,
spin, speed and phase, as the choreographies already do for dance.

## Moving Sims by hand

A Sim's pie has Slide: the Sim follows the pointer across the floor (with the rest of the selection,
when it is selected) until the next click, or Esc. A formation stops placing them, so they stay where
they are put.

## Scramble suits

After the suits in *A Scanner Darkly*: each selected Sim wears a different whole character (body,
head and hands, never mixed parts) every frame, or every few frames (H, and a rate). Turning it off
gives everyone their own back. Each character's parts are loaded once and shared, and each Sim's GPU
buffers are kept by body part, not by mesh, so 256 Sims changing every frame use the same 1,024
buffers and hold 120 frames a second.

## Recording, snapshots and playback

VitaMoo uses the shared command system, [`@hyperties/commands`](../../packages/commands/) and
[`@hyperties/stream`](../../packages/stream/), described in the Machine Room's
[EVENTS.md](micropolis-machine-room/EVENTS.md). Every change a person can make is a command on one
bus, `vitamoo.<method>` for each of the stage's 42 recorded methods (scene, people, formation and
parameters, choreography and sequences, selection, each dancer's size, tempo, phase, facing and
place, trails, scramble suits, camera, pause). The sidebar, the pies, the keys and the game controller
all dispatch through it; the interface holds a stand-in for the stage that turns those method calls
into commands ([`vitamoo-commands.ts`](../../apps/vitamoospace/src/lib/vitamoo-commands.ts)), and the
stage's own keys and controller go through the same stand-in. Snap! scripts, the command line, MCP
and language models can use the same list.

The Performance section records, stops, plays, saves and loads:

- **Record** takes a snapshot of the whole show (`MooShowStage.snapshot`: scene or crowd, formation
  and every parameter's motion, limits and speed, choreography, trails, scramble suits, camera,
  selection, and each dancer's character, dance, size, tempo and place), then logs every command in
  milliseconds with the bus's `CommandLog`.
- **Play** restores the snapshot and plays the commands back at their times with the stream's
  `StreamPlayer`, dispatching each again as source `replay` (which is not recorded again).
- **Save** writes the recording as a stream file, the format the Machine Room's tapes use: the
  snapshot in `from.snapshot`, then `[ms, "command", "do", id, argsJson, source, actor]` events.

A recording of people, formation, bouncing, choreography, selection, size and trails, played back
after switching to another scene, ends exactly where the recording ended.

## Driving, and the moonwalk

Y turns on drive mode: the arrow keys drive the selected Sims like Logo turtles, ↑ forward, ↓ back,
← and → turning, and Shift+↓ is the moonwalk, the walking loop played forward while the Sim glides
back. Sliding stays, for comedy. As commands, for Snap! and scripts: `turtleForward(actor, n)`,
`turtleTurn(actor, degrees)`, `setDrive(actor, speed, turn)` and `moonwalk(actor, on)`. Walking
proper comes with the walking machine.

## Screens: the stage on its own display

Every window of a show stays in step: a command carried out in one is carried out in the others
(over a BroadcastChannel, [`vitamoo-port.ts`](../../apps/vitamoospace/src/lib/vitamoo-port.ts)), and
a window that opens copies the show from one already open. The top right of the stage has ☰ (pull
the panels in or push them away), ⛶ (full screen) and ⧉ (open the stage in a window of its own).
That window is the stage view, `?view=stage`: the dancers, the pies, and the panels pulled in only
when wanted. So a performer can put the stage full screen on one display and dance on it with pie
menus, while the control window on another orchestrates, records, plays back and takes over.

The same file has the port the Machine Room frames VitaMoo through, as it frames Micropolis: take
and put (a snapshot of the show for the room's shelf), dispatch, commands and state, by message from
hyperties.org.

## Next

- **Walking between formations.** A walking machine, like The Sims' routing but better, to move
  dancers to their new places on foot. New dancers run in and leaving ones run out, or grow from
  nothing and shrink to nothing.
- **Snap! choreography.** Children script dances in Snap! blocks: formations, sequences and cues on
  the beat. The model is the halftime parade in Edmark's *Thinkin' Things Collection 3*, which Alan
  Kay named as a precursor of block programming
  ([the emails](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/alan-kay/sources/2018-05-03-blockropolis-thinkin-things.md)):
  a marching band on a football field, Sims carrying instruments.
- **Webcam chroma key** behind the dancers.
- **A composition space with the PDP-7.** The Machine Room's 340 display, its phosphor simulated,
  projected into the dance view: the Forth turtle graphics demos with video hand tracking,
  Spacewar!, munching squares; then video feedback through Warpomatic distortion, with the dancers
  and the phosphor mixed in.
- **Snap! with VitaMoo plugged in,** as Snap! has Micropolis: an embed module for the Machine
  Room's Snap! cartridge, and `titan://vitamoo/` for its url blocks.
- **Warpomatic and cellular automata** over the trails.
- **Into the Machine Room,** where VitaMoo gets outliners, inspectors and views of its own, and the
  growing set of controls becomes something to explore and learn instead of one long sidebar.

The Electropaint and Panel Library source Dave Tristram allowed into the IGL archive is in Will Wright
Show for Food, with notes on where to look
([panel-library-electropaint](https://github.com/SimHacker/WillWrightShowForFood/blob/main/characters/dave-tristram/sources/panel-library-electropaint/README.md)).

## Order of work

1. Done: people, the seven formations, bouncing parameters, the five choreographies, ripple,
   glide, the keys, the controller, the sidebar panel, and next and previous person in first person.
2. Done: selection as a set (Shift- and Ctrl-click, All, None, Invert, Every 2nd), Slide, scramble
   suits, counting menus. Next: selection by group and pattern, and stepping a selection along.
3. Broadcast rules (same, enumerated, interpolated, randomised) for size, spin, speed and phase.
4. Formations saved as scenes, so a number you play can be kept and loaded like Stadium.
5. Music: the conductor from the dance party design, with bouncing parameters locked to the beat.
