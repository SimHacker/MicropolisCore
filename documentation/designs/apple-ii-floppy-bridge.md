# The Apple ][ floppy as save-file container — a two-way ladder

**Status:** Design. Nothing here is built — `packages/apple2-io` does not exist yet, and no sector, filesystem or driver code has been written in this repo. **Monorepo:** MicropolisCore. **Protocol upstream:** moollm [`skills/soul-city/SOUL-BRIDGES.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md). **Same shape as:** the Sims 1 bridge ([OBLITERATOR-TYPESCRIPT.md](../vitamoo/OBLITERATOR-TYPESCRIPT.md) §1.0 L0–L4, §6 layered interchange).

Three of the most interesting bridge targets are Apple ][ titles — [Mind Mirror](../../apps/screen-angel/modules/soul-angel/OUT-OF-GAME-JOBS.yml) (1986), [Little Computer People](federation-peer-games.md#little-computer-people-activision-1985--the-headwater) (Apple ][ version, December 1985), and Wizardry (1981, UCSD Pascal). Building three one-off hacks would produce three dead ends. One layered stack produces a new playable round-trip every time a driver lands, and the layers below the driver are shared.

So: **standardize on the Apple ][ floppy disk image as the container format** — the coin of the realm, the thing that goes into git, the thing a bridge reads and writes. A `.dsk` is to an Apple ][ character what a `Neighborhood.iff` is to a Sims one.

## Why the disk image is the right unit

A floppy image is a complete, self-contained, byte-exact world state in a single file of known size. That gives properties the Sims bridge had to work for:

- **The whole save is one artifact.** No scattered user-data directories, no registry, no installer layout to probe. 140 KB and you have everything the game knows.
- **It diffs and it versions.** A disk image in git with a text export beside it means every session is a commit, and a character's history is `git log`. Some titles rewrite a known block in place — LCP's 256-byte brain — so the binary diff is small and legible.
- **Byte-exactness is the fidelity floor.** Whatever the exporters fail to understand is still in the image, losslessly. Nothing is lost by not yet knowing what it means.
- **It is already how preservation works.** Images are what archives hold and what emulators mount, so the format needs no invention and no negotiation.

## The ladder

Both directions, the same rungs. Each level is independently shippable and testable, and each new driver at the top reuses everything below it — the reason to build it as a stack rather than per game.

| Level | What it knows | What it does not know |
|---|---|---|
| **L0 — sectors** | Image containers and raw addressing: `.dsk`/`.do`/`.po` ordering, `.nib`, `.woz` flux, `.2mg` with headers. Read *and write* tracks and sectors, in memory. | What a file is. |
| **L1 — filesystems** | DOS 3.3 (VTOC, catalog, track/sector lists), ProDOS (volume directories, block files, sparse files), UCSD Pascal p-System (needed for Wizardry-class titles), CP/M and Pascal oddities as they come up. Named-file read, write, create, delete. | What any file means. |
| **L2 — file formats** | Per-format decoders: Applesoft and Integer BASIC tokens, binary with load address, text and random-access text, hi-res and double-hi-res screens, shape tables, DOS-era music and speech data. | Which game this is. |
| **L3 — game and character formats** | Per-title drivers: LCP's brain block, Mind Mirror's personality profile, Wizardry's scenario and roster records. The structures a *game* stores, named in the game's own vocabulary. | Anything about souls. |
| **L4 — soul bridge** | Maps a decoded character onto the portable soul shape and back, under the [role gate](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md), with the same non-destructive discipline as every other bridge. | Bytes. |

**Rule, inherited from the Sims stack:** only L0 touches physical I/O; L1 and above are pure functions over `Uint8Array`. That is what makes the whole ladder run identically in Node, in a browser tab, and inside the emulator's own memory.

**Build order:** L0, then DOS 3.3, then ProDOS, then UCSD Pascal, then one complete vertical through L4. Mind Mirror is the right first vertical — its data is a personality profile, which is already the shape the destination wants.

**Numbering note.** The earlier planning notes describe this as a three-level stack: L0 raw disk, L1 filesystems, L2 per-game drivers. The rungs are the same; this table splits that L2 in two, because generic file formats (Applesoft tokens, hi-res screens, binary load addresses) are shared by every title and per-game character records are shared by none. Where the two numberings disagree, prefer these: sectors, filesystems, file formats, game formats, soul.

**Read `.woz`, write `.dsk`.** Flux-level imaging exists because copy protection lives below the sector layer, and rewriting flux to keep a protection scheme intact is a different and much harder job. Original disks arrive as `.woz` and are read; the disks a bridge *writes* are ordinary sector-level `.dsk`/`.do` data disks with a real filesystem on them. That is also how the games themselves worked — the protected program disk boots, and the player's saves go on a plain formatted one.

## The exploded tree

The rung between an image and an editable text file is a directory. A utility mounts the image, walks the filesystem, and writes every file into a POSIX subtree, with a manifest recording where each one came from.

```
characters/mind-mirror/leary-session-01/
  disk.dsk                  # canonical, byte-exact, the thing that boots
  disk.manifest.yml         # image geometry, filesystem, catalog, checksums, provenance
  files/                    # one file per catalog entry, verbatim bytes
    PROFILE.BIN
    HELLO
  decoded/                  # L2 output, regenerable
    HELLO.applesoft.txt
    TITLE.hgr.png
    PROFILE.yml             # L3 output — the part a person edits
```

`decoded/` and `files/` are derived and regenerable; `disk.dsk` and `disk.manifest.yml` are canonical. Same direction of authority as everywhere else: the binary is the truth, the exports are views, and the exports go back down the ladder to become the binary again.

Round-tripping is a **patch, not a rebuild**. Re-encode only the files the author actually touched and write those bytes back into the image, leaving every untouched sector alone — the partial-export discipline from the Sims side (OBLITERATOR-TYPESCRIPT.md §6 manifest and fidelity profiles). A rebuild would silently discard everything the decoders do not yet understand.

**YAML exports are updated, never regenerated.** A person will have written comments in `PROFILE.yml`, and those comments are usually the only record of what a byte means. The exporter merges into the existing file, preserving comments, key order and formatting, and reports anything it could not place. Fieldwork is not overwritten by a tool.

**Other formats where the data is really that:** hi-res screens as PNG, music tables as MIDI, speech and sampled audio as WAV, and shape tables as SVG where the geometry survives it. A picture should arrive as a picture.

## The emulator

Several are worth supporting, and the interface between the bridge and an emulator is small enough that supporting several is cheap: mount an image, run, read the framebuffer, inject keys and paddle input, snapshot, and hand back the mutated image.

| Emulator | Role |
|---|---|
| **apple2js** (TypeScript, MIT) | The primary target. A hackable TypeScript library the bridge can drive directly, and — the reason it wins — one whose in-memory disk buffer we can *write into while it runs*, then reboot in under a second or trigger the game's own load-from-disk. |
| **apple2ts** | Watch. Save-state and time-travel are the features that matter next. |
| **Internet Archive / Emularity + MAME** | Complementary, and the right thing to build on and contribute to rather than around. It already solved running emulators in a browser at scale, legally, with the images preserved. The value added here is the layer above: hackable disk I/O, filesystems, per-game drivers, and the character round-trip. |
| **MAME-wasm alone** | Highest fidelity, but an opaque blob rather than a library. Fine for playing, wrong as the thing a bridge steers. |
| **AppleWin + SPoverSLIP + FujiNet-PC** | The native track. Mature, and the only route that exercises a *network-mounted* disk instead of a file on disk. Where FujiNet work happens and where CI runs a real machine. |
| **POM2 (wasm)** | Parallel, for the demo value. Not the thing the bridge steers. |

**Three tracks, deliberately.** Real hardware with a FujiNet on it, a native emulator for development and CI, and a browser emulator for anything a stranger should be able to click. They are not candidates competing for one slot — each is the cheapest way to do a different job, and the ladder above L0 is identical in all three because it is pure functions over bytes.

**The other wide channel: a network-mounted disk.** A [FujiNet](https://fujinet.online/) presents a disk image over the network as a SmartPort device, which means the image a game is reading can live on a server the bridge controls, and the write-back does not require reaching into an emulator's memory at all — the same trick as hot-writing the in-memory buffer, but it works on the real machine on someone's desk. In a browser tab, FujiNet is a **sidecar**: the firmware runs server-side as FujiNet-PC and the tab talks to it over a WebSocket, rather than anyone trying to compile firmware into the page. Groundwork here is Thomas Cherryhomes's, and the Apple ][ side of FujiNet plus SPoverSLIP is his and his collaborators' work, not ours.

## The proving function: Little Computer People in, and back out

The Apple ][ emulator and this bridge prove themselves by one round trip: **import a Little Computer
Person from a real Apple ][ disk into a soul file, and export them back to a disk the game boots,
still themselves.** That exercises every rung: L0 reads the disk image, L1 the DOS 3.3 catalog,
L2 the files, L3 the person's record, L4 the crossing, and back down. It runs in the emulator, so it
can also be watched live, which is the test of the display devices and core links below. When it
works for LCP, the same path works for the next title with only a new L3 driver.

Mind Mirror is still the easiest first vertical, because its data is already a personality profile;
LCP is the proof that matters, because it is a person living in a house, the ancestor of every Sim.

## Sub-bridges

The Apple ][ bridge is the platform: disk images, filesystems, file formats, the emulator, live
memory, display devices. Under it hang **sub-bridges**, one per thing that keeps a soul in its own
way, each an L3 driver plus its L4 mapping:

| Sub-bridge | Reads and writes | First target |
|---|---|---|
| **Little Computer People** | the person's record on its DOS 3.3 disk; live, the same record in RAM | the proving function |
| **Timothy Leary's Mind Mirror** | the personality profile and session files | the first vertical |
| **Wizardry** | the UCSD Pascal file system, then the scenario's roster: the party's character records as Pascal records | send a Sim into the dungeon |
| *operating systems* | DOS 3.3, ProDOS, UCSD Pascal, CP/M on the Z-80 card | shared by the titles above them |
| *more games and applications* | one driver each, as they come | |

The operating systems are sub-bridges too: a ProDOS sub-bridge serves every ProDOS title, and the
UCSD Pascal one is what Wizardry stands on. Each sub-bridge is registered like any other bridge
([GAME-BRIDGES.yml](../../apps/screen-angel/modules/soul-angel/GAME-BRIDGES.yml)) and keeps its game's own vocabulary
for its fields.

**Wizardry's records** are Pascal records in files of the UCSD p-System. The L1 sub-bridge reads the
p-System directory and files; the L3 driver decodes the roster's records field by field, in the
game's own names. Where Wizardry's Pascal source or published record layouts survive, they are the
specification; where they don't, the fields are found as LCP's were, by changing one thing in the
game and seeing which bytes move. microM8 already has the tool for that: `@scan.sequence` searches a
recording for addresses that were written a given series of values (a stat going 5, 4, 3, 2, 1), and
`@counter.set` counts reads, writes or executes at an address
([microBASIC functions](https://paleotronic.com/software/microm8/help/functions/)).

## Reading a running game: core links and display devices

The disk is the wide channel, but a running game holds the soul in memory first. With the
cabinet's [core links](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/CORE-LINKS.md),
a read-only link over the Apple's RAM gives the bridge the live record (LCP's person as they eat,
read and play) without waiting for a save, and a write link, used carefully and only while the game
waits for input, can change it in place.

The same links feed [display devices](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/DISPLAY-DEVICES.md):
plug-ins that turn read-only memory into RGBA, indexed colour, tiles or vectors, configured for size,
layout and view. The game's own screen is one of them; a view of the person's record beside it,
changing as the person lives, is another.

## Driving a game that has no API

The floppy is the wide channel, and it is enough for most of what a bridge wants. Where a title only exposes something through its own interface, the bridge drives the interface:

- **Screen scraping.** Text pages are memory at `$400`–`$7FF` in a famously interleaved layout, so text-mode games are directly readable as text. Graphics screens go through the recognizers the rest of the app already uses ([ACCESSIBLIFY.yml](../../apps/screen-angel/ACCESSIBLIFY.yml)).
- **RAM scraping.** With our own emulator, watchpoints on known addresses are available, which is how you observe a value the game never writes to disk.
- **Input synthesis.** Keystrokes and paddles injected at the emulator, and the same events a human generates, which keeps the [dual-drivable invariant](../../apps/screen-angel/OPTICAL-CHANNEL.yml) true down here too: anything the automation does, a person can do by hand, and vice versa.

Order of preference is unchanged: read the disk if the disk knows; watch memory if only the machine knows; drive the keyboard if only the game knows.

## What this unlocks, per driver

| Title | Filesystem | The character data | The errand |
|---|---|---|---|
| **Timothy Leary's Mind Mirror** (1986) | DOS 3.3 | Personality profile and session state | Visit the shrink — a Sim comes back with an edited personality ([OUT-OF-GAME-JOBS.yml](../../apps/screen-angel/modules/soul-angel/OUT-OF-GAME-JOBS.yml)) |
| **Little Computer People** (Apple ][, Dec 1985) | DOS 3.3 | A 256-byte brain block on the C64, seeded by the disk's serial number; the Apple \]\[ offset still needs finding | Meet the ancestor: read the first computer person off a 1985 disk, live ([federation-peer-games.md](federation-peer-games.md#little-computer-people-activision-1985--the-headwater)) |
| **Wizardry** (1981) | UCSD Pascal | Scenario and roster records: the party's characters as Pascal records | Send a Sim into the dungeon; non-destructive at the soul file, whatever the dungeon does to the copy |

## Legal posture

Unchanged from the other retro bridges: the tooling operates on images the user supplies, nominative use of titles, no ROMs and no game images vendored here. The stack itself is general-purpose Apple ][ infrastructure and useful far outside this project, which is a reason to keep it in its own package with a permissive license rather than tangled into the GPL engine.

## Where the code goes

`packages/apple2-io` — L0 through L2, plus the exploder and the export/patch pipeline, mirroring [`packages/sims-io`](../vitamoo/OBLITERATOR-TYPESCRIPT.md) in layering and naming. L3 drivers live one per title. L4 is a [Soul Bridge plugin](../../apps/screen-angel/modules/soul-angel/SOUL-BRIDGE-SDK.yml) like any other, so the app gains an Apple ][ title the same way it gains any game.

## References

- Sims 1 equivalent, the ladder this copies: [OBLITERATOR-TYPESCRIPT.md](../vitamoo/OBLITERATOR-TYPESCRIPT.md)
- Bridge registry: [GAME-BRIDGES.yml](../../apps/screen-angel/modules/soul-angel/GAME-BRIDGES.yml)
- Peer game survey, including all three Apple ][ targets: [federation-peer-games.md](federation-peer-games.md)
- Protocol, gates, and the errand: moollm [`SOUL-BRIDGES.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md)
- Emulated runtimes as organelles: moollm [`CHARACTER-ENDOSYMBIOSIS.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/CHARACTER-ENDOSYMBIOSIS.md)
- `.woz` and flux-level imaging: [Applesauce](https://applesaucefdc.com/woz/reference2/)
- LCP's brain block, from its programmer, for the C64 version: [David Crane's email to the Software Preservation Society](https://web.archive.org/web/20250103095311/http://www.softpres.org/article:game:little_computer_people)
- FujiNet, SmartPort over SLIP, FujiNet-PC: [fujinet.online](https://fujinet.online/) · [FujiNet-Firmware](https://github.com/FujiNetWIFI/fujinet-firmware)
- apple2js: [whscullin/apple2js](https://github.com/whscullin/apple2js) · apple2ts: [ct6502/apple2ts](https://github.com/ct6502/apple2ts) · [Emularity](https://github.com/db48x/emularity)
- Emulator landscape survey, three-track FujiNet plan, and the authoritative L0–L2 stack this elaborates: private notes
