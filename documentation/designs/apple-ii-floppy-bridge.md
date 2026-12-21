# The Apple ][ floppy disk image as a save-file container, in both directions

**Status:** Design. Nothing here is built: `packages/apple2-io` does not exist yet, and no sector, filesystem or driver code has been written in this repo. **Monorepo:** MicropolisCore. **Protocol upstream:** moollm [`skills/soul-city/SOUL-BRIDGES.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md). **Same structure as:** the Sims 1 bridge ([OBLITERATOR-TYPESCRIPT.md](../vitamoo/OBLITERATOR-TYPESCRIPT.md) §1.0 L0–L4, §6 layered interchange).

A bridge, in this project, is a tool that reads a character out of one game's save file and writes it into another's (the protocol is in SOUL-BRIDGES.md, linked above). Three of the bridge targets we most want are Apple ][ titles: [Mind Mirror](../../apps/screen-angel/modules/soul-angel/OUT-OF-GAME-JOBS.yml) (1986), [Little Computer People](federation-peer-games.md#little-computer-people-activision-1985) (Apple ][ version, December 1985), and Wizardry (1981, UCSD Pascal). Three separate one-off programs would share nothing. A single layered stack shares everything below the per-game driver, so each new driver adds another game that can make the round trip.

So we standardize on the Apple ][ floppy disk image as the container format: the file that goes into git and the file a bridge reads and writes. A `.dsk` file plays the same role for an Apple ][ character that a `Neighborhood.iff` plays for a Sims one.

## Why the disk image is the right unit

A floppy image is a complete, self-contained, byte-exact copy of the game's state in one file of known size. That gives us several properties the Sims bridge had to build for itself:

- **The whole save is one file.** No scattered user-data directories, no registry, no installer layout to probe. 140 KB holds everything the game knows.
- **It can be diffed and versioned.** A disk image in git with a text export beside it means every session can be a commit, and a character's history is `git log`. Some titles rewrite a known block in place (LCP's 256-byte brain block), so the binary diff is small and readable.
- **Nothing is lost.** Whatever the exporters don't understand is still in the image, unchanged. Not yet knowing what a byte means costs nothing.
- **Preservation already works this way.** Archives hold images and emulators mount them, so the format needs no invention and no negotiation.

## The layer stack

The same layers serve both directions. Each level can be shipped and tested on its own, and each new driver at the top reuses everything below it, which is the reason to build a stack rather than one tool per game.

| Level | What it knows | What it does not know |
|---|---|---|
| **L0: sectors** | Image containers and raw addressing: `.dsk`/`.do`/`.po` ordering, `.nib`, `.woz` flux, `.2mg` with headers. Reads and writes tracks and sectors, in memory. | What a file is. |
| **L1: filesystems** | DOS 3.3 (VTOC, catalog, track/sector lists), ProDOS (volume directories, block files, sparse files), UCSD Pascal p-System (needed for Wizardry and titles like it), CP/M and Pascal oddities as they come up. Named-file read, write, create, delete. | What any file means. |
| **L2: file formats** | Per-format decoders: Applesoft and Integer BASIC tokens, binary with load address, text and random-access text, hi-res and double-hi-res screens, shape tables, DOS-era music and speech data. | Which game this is. |
| **L3: game and character formats** | Per-title drivers: LCP's brain block, Mind Mirror's personality profile, Wizardry's scenario and roster records. The structures a game stores, named in the game's own vocabulary. | Anything about souls. |
| **L4: soul bridge** | Maps a decoded character onto the portable soul format and back, under the [role gate](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md), with the same non-destructive rules as every other bridge. | Bytes. |

A soul, in MOOLLM, is a character's portable record: a directory of YAML files describing who the character is, independent of any one game.

**Rule, inherited from the Sims stack:** only L0 touches physical I/O; L1 and above are pure functions over `Uint8Array`. That is what lets the whole stack run identically in Node, in a browser tab, and inside the emulator's own memory.

**Build order:** L0, then DOS 3.3, then ProDOS, then UCSD Pascal, then one complete vertical slice through L4. Mind Mirror is the right first slice, because its data is a personality profile, which is already the form the destination wants.

**Numbering note.** The earlier planning notes describe this as a three-level stack: L0 raw disk, L1 filesystems, L2 per-game drivers. The layers are the same; this table splits that L2 in two, because generic file formats (Applesoft tokens, hi-res screens, binary load addresses) are shared by every title and per-game character records are shared by none. Where the two numberings disagree, use these: sectors, filesystems, file formats, game formats, soul.

**Read `.woz`, write `.dsk`.** Flux-level imaging exists because copy protection lives below the sector layer, and rewriting flux while keeping a protection scheme intact is a different and much harder job. Original disks arrive as `.woz` and are only read. The disks a bridge writes are ordinary sector-level `.dsk`/`.do` data disks with a real filesystem on them. The games themselves worked the same way: the protected program disk boots, and the player's saves go on a plain formatted disk.

## Unpacking an image into a directory tree

Between a disk image and an editable text file sits a directory. A utility mounts the image, walks the filesystem, and writes every file into a POSIX directory tree, with a manifest recording where each one came from.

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

`decoded/` and `files/` are derived and can be regenerated; `disk.dsk` and `disk.manifest.yml` are canonical. Authority runs the same way as everywhere else in the project: the binary is the source of truth, the exports are views of it, and edited exports go back down the stack to become the binary again.

Writing back is a patch, not a rebuild. Re-encode only the files the author actually changed and write those bytes back into the image, leaving every untouched sector alone. This is the partial-export rule from the Sims side (OBLITERATOR-TYPESCRIPT.md §6 manifest and fidelity profiles). A rebuild would silently discard everything the decoders don't yet understand.

**YAML exports are updated, never regenerated.** People will write comments in `PROFILE.yml`, and those comments are often the only record of what a byte means. The exporter merges into the existing file, keeping comments, key order and formatting, and reports anything it could not place. A tool never overwrites someone's notes.

**Other formats where they fit the data:** hi-res screens as PNG, music tables as MIDI, speech and sampled audio as WAV, and shape tables as SVG where the geometry converts cleanly. A picture should be exported as a picture.

## The emulator

Several emulators are worth supporting, and the interface between the bridge and an emulator is small enough that supporting several is cheap: mount an image, run, read the framebuffer, inject keys and paddle input, snapshot, and hand back the changed image.

| Emulator | Role |
|---|---|
| **apple2js** (TypeScript, MIT) | The primary target. A TypeScript library the bridge can drive directly. The deciding reason: we can write into its in-memory disk buffer while it runs, then reboot in under a second or trigger the game's own load-from-disk. |
| **apple2ts** | Watch it. Its save-state and time-travel features are the ones we would need next. |
| **Internet Archive / Emularity + MAME** | Complementary; we should build on it and contribute to it rather than work around it. It already runs emulators in a browser at scale, legally, with the images preserved. What this project adds is the layer above: programmable disk I/O, filesystems, per-game drivers, and the character round trip. |
| **MAME-wasm alone** | Highest fidelity, but a closed binary rather than a library. Fine for playing, wrong as the thing a bridge controls. |
| **AppleWin + SPoverSLIP + FujiNet-PC** | The native track. Mature, and the only route that tests a network-mounted disk instead of a local file. This is where FujiNet work happens and where CI runs a real machine. |
| **POM2 (wasm)** | Parallel, for demonstrations. Not the emulator the bridge controls. |

**Three tracks, on purpose.** Real hardware with a FujiNet attached, a native emulator for development and CI, and a browser emulator for anything a stranger should be able to click. They don't compete for one slot: each is the cheapest way to do a different job, and the stack above L0 is identical in all three because it is pure functions over bytes.

**The other wide channel: a network-mounted disk.** A [FujiNet](https://fujinet.online/) presents a disk image over the network as a SmartPort device. The image a game is reading can then live on a server the bridge controls, and writing back doesn't require reaching into an emulator's memory at all. It is the same technique as writing into the in-memory buffer, but it works on a real machine on someone's desk. In a browser tab, FujiNet runs alongside as a separate process: the firmware runs server-side as FujiNet-PC and the tab talks to it over a WebSocket, rather than anyone trying to compile firmware into the page. The groundwork is Thomas Cherryhomes's, and the Apple ][ side of FujiNet plus SPoverSLIP is his and his collaborators' work, not ours.

## The test case: Little Computer People in, and back out

The Apple ][ emulator and this bridge are proven by one round trip: import a Little Computer Person from a real Apple ][ disk into a soul file, and export them back to a disk the game boots, with the same person on it. That uses every layer: L0 reads the disk image, L1 the DOS 3.3 catalog, L2 the files, L3 the person's record, L4 the crossing, and back down. It runs in the emulator, so it can also be watched live, which tests the display devices and core links described below. Once it works for LCP, the same path works for the next title with only a new L3 driver.

Mind Mirror is still the easiest first slice, because its data is already a personality profile. LCP is the test that matters, because it is a person living in a house, the ancestor of every Sim.

## Sub-bridges

The Apple ][ bridge is the platform: disk images, filesystems, file formats, the emulator, live memory, display devices. Under it sit sub-bridges, one for each program that stores a character in its own way, each an L3 driver plus its L4 mapping:

| Sub-bridge | Reads and writes | First target |
|---|---|---|
| **Little Computer People** | the person's record on its DOS 3.3 disk; live, the same record in RAM | the test case |
| **Timothy Leary's Mind Mirror** | the personality profile and session files | the first vertical slice |
| **Wizardry** | the UCSD Pascal file system, then the scenario's roster: the party's character records as Pascal records | send a Sim into the dungeon |
| *operating systems* | DOS 3.3, ProDOS, UCSD Pascal, CP/M on the Z-80 card | shared by the titles above them |
| *more games and applications* | one driver each, as they come | |

The operating systems are sub-bridges too: a ProDOS sub-bridge serves every ProDOS title, and the UCSD Pascal one is what Wizardry depends on. Each sub-bridge is registered like any other bridge ([GAME-BRIDGES.yml](../../apps/screen-angel/modules/soul-angel/GAME-BRIDGES.yml)) and keeps its game's own vocabulary for its fields.

**Wizardry's records** are Pascal records in files of the UCSD p-System. The L1 sub-bridge reads the p-System directory and files; the L3 driver decodes the roster's records field by field, using the game's own names. Where Wizardry's Pascal source or published record layouts survive, they are the specification. Where they don't, the fields are found the way LCP's were: change one thing in the game and see which bytes change. microM8 already has the tools for that: `@scan.sequence` searches a recording for addresses that were written a given series of values (a stat going 5, 4, 3, 2, 1), and `@counter.set` counts reads, writes or executes at an address ([microBASIC functions](https://paleotronic.com/software/microm8/help/functions/)).

## Reading a running game: core links and display devices

The disk is the wide channel, but a running game holds the character in memory first. With the cabinet's [core links](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/CORE-LINKS.md) (the cabinet is the emulator host package in the WillWrightShowForFood repo; a core link is a connection to an emulated machine's memory), a read-only link over the Apple's RAM gives the bridge the live record (LCP's person as they eat, read and play) without waiting for a save. A write link, used carefully and only while the game waits for input, can change it in place.

The same links feed [display devices](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/DISPLAY-DEVICES.md): plug-ins that turn read-only memory into RGBA, indexed colour, tiles or vectors, configured for size, layout and view. The game's own screen is one of them; a view of the person's record beside it, changing as the person lives, is another.

## Driving a game that has no API

The floppy is the wide channel, and it is enough for most of what a bridge needs. Where a title only exposes something through its own interface, the bridge drives the interface:

- **Screen scraping.** Text pages are memory at `$400`–`$7FF` in a well-known interleaved layout, so text-mode games can be read directly as text. Graphics screens go through the recognizers the rest of the app already uses ([ACCESSIBLIFY.yml](../../apps/screen-angel/ACCESSIBLIFY.yml)).
- **RAM scraping.** With our own emulator, watchpoints on known addresses are available, which is how you observe a value the game never writes to disk.
- **Input synthesis.** Keystrokes and paddle input injected at the emulator, as the same events a person generates. This keeps the [dual-drivable invariant](../../apps/screen-angel/OPTICAL-CHANNEL.yml) true here too: anything the automation does, a person can do by hand, and the other way round.

The order of preference is the same as elsewhere: read the disk if the disk has the data; watch memory if only the running machine has it; drive the keyboard if only the game's interface exposes it.

## What each driver makes possible

| Title | Filesystem | The character data | The errand |
|---|---|---|---|
| **Timothy Leary's Mind Mirror** (1986) | DOS 3.3 | Personality profile and session state | Visit the shrink: a Sim comes back with an edited personality ([OUT-OF-GAME-JOBS.yml](../../apps/screen-angel/modules/soul-angel/OUT-OF-GAME-JOBS.yml)) |
| **Little Computer People** (Apple ][, Dec 1985) | DOS 3.3 | A 256-byte brain block on the C64, seeded by the disk's serial number; the Apple \]\[ offset still needs finding | Meet the ancestor: read the first computer person off a 1985 disk, live ([federation-peer-games.md](federation-peer-games.md#little-computer-people-activision-1985)) |
| **Wizardry** (1981) | UCSD Pascal | Scenario and roster records: the party's characters as Pascal records | Send a Sim into the dungeon; non-destructive at the soul file, whatever the dungeon does to the copy |

An errand, in SOUL-BRIDGES.md, is a trip a character takes to another game for a reason, coming back changed.

## Legal posture

The same as for the other retro bridges: the tools operate on images the user supplies, titles are used nominatively, and no ROMs or game images are included here. The stack itself is general-purpose Apple ][ infrastructure, useful well beyond this project, which is a reason to keep it in its own package with a permissive license rather than mixed into the GPL engine.

## Where the code goes

`packages/apple2-io`: L0 through L2, plus the unpacker and the export and patch pipeline, following [`packages/sims-io`](../vitamoo/OBLITERATOR-TYPESCRIPT.md) in layering and naming. L3 drivers live one per title. L4 is a [Soul Bridge plugin](../../apps/screen-angel/modules/soul-angel/SOUL-BRIDGE-SDK.yml) like any other, so the app gains an Apple ][ title the same way it gains any game.

## References

- Sims 1 equivalent, the layer stack this copies: [OBLITERATOR-TYPESCRIPT.md](../vitamoo/OBLITERATOR-TYPESCRIPT.md)
- Bridge registry: [GAME-BRIDGES.yml](../../apps/screen-angel/modules/soul-angel/GAME-BRIDGES.yml)
- Peer game survey, including all three Apple \]\[ targets: [federation-peer-games.md](federation-peer-games.md)
- Protocol, gates, and the errand: moollm [`SOUL-BRIDGES.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md)
- Emulated runtimes as organelles: moollm [`CHARACTER-ENDOSYMBIOSIS.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/CHARACTER-ENDOSYMBIOSIS.md)
- `.woz` and flux-level imaging: [Applesauce](https://applesaucefdc.com/woz/reference2/)
- LCP's brain block, from its programmer, for the C64 version: [David Crane's email to the Software Preservation Society](https://web.archive.org/web/20250103095311/http://www.softpres.org/article:game:little_computer_people)
- FujiNet, SmartPort over SLIP, FujiNet-PC: [fujinet.online](https://fujinet.online/) · [FujiNet-Firmware](https://github.com/FujiNetWIFI/fujinet-firmware)
- apple2js: [whscullin/apple2js](https://github.com/whscullin/apple2js) · apple2ts: [ct6502/apple2ts](https://github.com/ct6502/apple2ts) · [Emularity](https://github.com/db48x/emularity)
- Emulator survey, three-track FujiNet plan, and the authoritative L0–L2 stack this expands on: private notes
