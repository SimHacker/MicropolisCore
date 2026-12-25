# VitaMoo dance party

A plan for a dance party in VitaMoo, driven by pie menus. Sims dance freestyle to a beat, made from
the animations the demo already has. You steer the crowd, one Sim, or one part of one Sim with
pull-out slices that change things live while the pie is open. The same parts later carry the
Machine Room's people: a pose space for the light pen and the teletype, made from authored poses.

Any number of Sims in formations, with choreography, bouncing parameters and controller play: [VitaMoo production numbers](vitamoo-production-numbers.md).

## What exists now

- **The demo.** [VitaMooSpace](../../apps/vitamoospace/src/lib/components/VitaMooSpace.svelte) at
  [vitamoo.space](https://vitamoo.space/) and at [micropolisweb.com/vitamoo](https://micropolisweb.com/vitamoo/).
  Scenes run from 1 to 256 Sims ([content-exchange.json](../../content/vitamoo/sims-demo/content-exchange.json)).
- **Pie menus.** [moopies.ts](../../apps/vitamoospace/src/lib/moopies.ts) builds a stage pie
  (camera, speed, the whole crowd's dance, scenes) and a pie for each Sim (dance, size, spin, see
  through its eyes, follow it, outfit, flash mob). They are drawn by the shared
  [pie package](../../packages/pie/src/PieMenu.svelte), which already has pull-out slices
  (`pull`), live previews while an item is pointed at (`preview`), checkboxes, radio items and
  submenus ([pie.ts](../../packages/pie/src/pie.ts)).
- **Animation layers.** VitaMoo plays animations as layers, as The Sims did
  ([animation.ts](../../packages/vitamoo/vitamoo/animation.ts)). Each layer is a skill, its place in
  time (0 to 1 over the skill), a playback speed, a weight, a priority, and fades: `fadeIn` and
  `fadeOut` change the weight over time and drop a layer once it is silent. Layers apply in priority
  order, each blending into the bones by its weight. The stage's
  [crossfadeAnimation](../../packages/mooshow/src/runtime/stage.ts) uses this for every dance the
  pies choose.
- **Both animation paths read the same layers.** WebGPU animates on the GPU; WebGL and the CPU path
  animate in TypeScript. Both take each layer's skill, time, weight and priority, so anything built
  from those works on both without new shader work.

## Building blocks

### Pose snapshots

A layer frozen at one moment of a skill: speed 0, time pinned at the chosen point. Its fades still
run (the fade code runs before the speed check), so a snapshot can crossfade in and out while it
holds still. Any frame of any skill becomes a pose, with no new animation authored.

The demo has 24 skills: 8 idles, approve, bored, energetic, the twist (start, loop, stop), walking
(start, loop, fast, frantic), and 6 test animations. Sampling, say, 16 moments of each gives about
380 poses to dance between.

### Body regions

A partial-body layer is a copy of a skill that keeps only the motions for some bones. Because it is
an ordinary skill, both animation paths handle it with no change: the GPU skill cache keys by the
skill object, so each region's copy gets its own cache entry. Copies are made once per skill and
region, and kept.

Regions, from the Sims skeleton:

| Region | Bones |
|---|---|
| Legs | `PELVIS`, `L_LEG` to `L_TOE02`, `R_LEG` to `R_TOE02` |
| Torso | `SPINE`, `SPINE1`, `SPINE2` |
| Head | `NECK`, `HEAD` |
| Left arm | `L_ARM`, `L_ARM1`, `L_ARM2`, `L_HAND`, `L_FINGER0` |
| Right arm | `R_ARM`, `R_ARM1`, `R_ARM2`, `R_HAND`, `R_FINGER0` |

`ROOT` stays with whichever layer moves the whole body.

The legs keep a real looping step under everything (the twist loop, or a walk loop slowed to a
stomp), so the Sim stays standing and in time. Torso, head and arms take snapshots on top, each on
its own schedule.

### The conductor

A clock in beats, from a tempo (60 to 180 beats a minute). On each beat, for each dancing Sim, the
conductor picks which regions change this beat, picks a new snapshot for each, fades it in, and
fades the old one out. Two settings steer it:

- **Wildness, 0 to 1.** How many regions change per beat, how short the fades are (half a beat when
  calm, a tenth of a beat when wild), and how far the next pose may be from the last. At 0 a Sim
  sways between neighbouring frames of one dance; at 1 every limb flails independently.
- **Togetherness, 0 to 1.** How many Sims share the conductor's choices. At 1 the crowd moves as one
  (a line dance); at 0 each Sim picks for itself; in between, groups of neighbours share choices,
  so waves pass through the crowd.

A beat's choices come from a seeded random sequence, so a dance can be replayed exactly, and a
recorded party can be played back with the same moves.

### Music

- **Tap tempo.** A pie item to tap on the beat: each tap's interval sets the tempo, with the pie's
  label showing the tempo as you tap.
- **Beat from audio.** Play a track through Web Audio and find its beats (energy onsets in the low
  band, then a tempo estimate). The conductor follows the found beat.
- **Moves to the music.** Louder passages raise wildness; quiet ones calm the crowd.

## The pies

A **Party** pie on the stage:

| Item | Kind | What it does |
|---|---|---|
| Freestyle! | Choice | Everyone starts freestyling |
| Wildness | Pull-out, smooth | 0 to 1, live: the crowd gets wilder as you pull |
| Tempo | Pull-out, notches | 60 to 180 in steps of 5, live; the label shows beats a minute |
| Tap tempo | Choice | Tap on the beat; the tempo follows the taps |
| Together | Pull-out, smooth | 0 to 1, live: from everyone for themselves to one line dance |
| Wave | Choice | A move passes across the crowd from left to right |
| Freeze! | Choice | Everyone holds their pose on the next beat; again to go on |
| Dances | Submenu | The full-body dances, previewed as you point, as now |

A **Moves** submenu on each Sim's pie, one slice per region:

| Item | Kind | What it does |
|---|---|---|
| Arms | Submenu | A pie of arm moves (wave, flail, point, clap, raise the roof), each a set of snapshots |
| Legs | Submenu | Stomp, twist, walk in place, march |
| Head | Pull-out, smooth | Head bob, from none to headbanging |
| Hips | Pull-out, smooth | Sway, from none to wild |
| Mirror me | Choice | Everyone copies this Sim's moves, beat for beat |
| Solo | Choice | The others stop, and the camera follows this Sim |

Pointing at a move previews it live on the Sim, as the dance list does now; letting go keeps it.
Each region's moves are kept separately, so a Sim can stomp with its legs, headbang, and wave one arm
while flailing the other.

**Gestures in the pie.** A pull-out reads distance; it can also read the motion of the pull.
Wiggling the pointer back and forth along a slice could set how fast that region moves, so you dance
the Sim with the pointer. The tracker already follows the pointer within a slice, so this is an
addition to how a pull's value is computed, not a new kind of menu.

## The Machine Room's pose spaces

The same parts, with authored poses in place of snapshots:

- A person at the cabinet holding the light pen, with four poses for the pen at the four corners of
  the screen. Blending the four by the pen's position on the screen (bilinear weights, or barycentric
  weights over two triangles) points the pen anywhere on the screen.
- A pose with the pen lifted off the screen, a pose turned toward the teletype, and typing poses for
  each hand over the keyboard.
- Moving between these is a path through the space of poses: from the screen corners to pen-off, to
  turned, to typing. Each step is a crossfade between neighbouring poses, so the person never
  blends through poses that are far apart.

These need poses authored for the purpose, partial or full body; the dance party needs none, so it
comes first and tests the blending and the regions on existing material.

## Performance

At 256 Sims, WebGPU spends its time on about 4,000 small dispatches and draws a frame. Freestyle
adds layers (up to five a Sim), so it adds dispatches. Before large freestyle crowds, the per-Sim
dispatches should be batched into one dispatch per stage for all Sims (each Sim's data at an offset
in shared buffers). Snapshots are cheap on both paths: a frozen layer reads one frame per bone.

## Order of work

1. Pose snapshots and body regions in VitaMoo, with tests that a region copy moves only its bones,
   on the CPU path and on WebGPU (pixel comparison against the CPU path in Chromium).
2. The conductor in the stage: tempo, wildness, togetherness, seeded choices.
3. The Party pie and the Moves submenus, previewing live.
4. Tap tempo, then beats from audio.
5. Batching the per-Sim dispatches, then a 256-Sim freestyle stadium.
6. The Machine Room's light pen and teletype pose spaces, once poses are authored.
