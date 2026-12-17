# The Machine Room's SPARCstation, and where MicropolisCore meets it

The emulated SPARCstation and its NeWS workstation live in
[WillWrightShowForFood](https://github.com/SimHacker/WillWrightShowForFood), in the Machine Room
(`packages/cabinet`), and are served at [hyperties.org/machine/](https://hyperties.org/machine/).
This note says what is there and which parts of this repository it touches. The full map, from
the emulator to the deploy, is WWSFF's
[`packages/cabinet/sparcstation/WORK-CONTEXT.md`](https://github.com/SimHacker/WillWrightShowForFood/blob/main/packages/cabinet/sparcstation/WORK-CONTEXT.md).
As of 17 December 2026.

## What is there

- **A SPARCstation emulator in TypeScript** (`packages/cabinet/src/sparc/`), running in the
  browser and in Node: boot PROM, SunOS 4.1.3 and 4.1.4, Solaris 2.1, bwtwo and cgthree frame
  buffers, keyboard, mouse, audio, Ethernet onto the Machine Room's virtual network, snapshots.
  A patched MAME was the reference it was checked against.
- **The NeWS workstation**: a SPARCstation 2 on SunOS 4.1.4 with three NeWS servers on its disk.
  OpenWindows 3.0 is the main desktop, with Don's TNT pie menus, tab windows and Open Window
  Manager. NeWS 1.1, rebuilt with a color driver, runs what will not be ported: GoodNeWS 1.2
  (Arthur van Hoff's, 1989) with its demos, and PSIBER and NeMACS on the server they were
  written for.
- **The work now** (Don, 17 December 2026): the NeWS 1.1 demos made excellent, each with a
  snapshot, then NeMACS and PSIBER on OpenWindows 3. WORK-CONTEXT.md's "Now and next" keeps the
  list, and its "Driving a machine from the command line" has the commands: recipes, `mx` on a
  live run, files in and out of the guest.
- **Lite 3**, an OpenWindows 3 package that brings NeWS 1.1's lite toolkit back under the old
  programs, so PSIBER and NeMACS run unchanged beside TNT and HyperLook on one server. The rule is
  to patch the toolkit, not the programs.
- **Both 1990s Unix SimCitys running on it**: SimCity HyperLook Edition (DUX, 1992) on
  OpenWindows 3, and Multi Player SimCity for X11 5.0, which several browsers can join.

## Where it touches MicropolisCore

- **One SimCity API** ([../designs/one-simcity-api.md](../designs/one-simcity-api.md)) names
  the SPARCstation's two SimCitys as implementations of the shared interface. SimCity for X11 is
  reached through SimCityNet's `simcitynet.tcl` (built). HyperLook SimCity with its `sim` process
  replaced by WASM Micropolis behind a protocol adaptor, so the 1992 NeWS interface drives this
  repository's engine, is proposed.
- **`@micropolis/city`** is built by WWSFF's site build: `scripts/lib/micropoliscore.sh` there
  clones this repository beside WWSFF if it is missing and builds that package. A change to it
  reaches hyperties.org at the next site deploy.
- **Pie menus and pointers**: the SPARC page's single pointer lock across several screens uses
  the virtual pointer design in
  [../designs/virtual-pointer-and-pie-cursors.md](../designs/virtual-pointer-and-pie-cursors.md);
  WWSFF's `packages/cabinet/WORKSTATIONS.md` takes it across machines.
- **Multiplayer**: SimCityNet's floor and schools are written up in WWSFF's
  `packages/cabinet/SIMCITYNET.md`, which [../designs/lockstep-multiplayer.md](../designs/lockstep-multiplayer.md)
  links.

## Deploying

hyperties.org is deployed from WWSFF, not from here: `bash scripts/deploy-remote.sh hyperties`
in WWSFF pulls `main` on the server, builds (including this repository's `@micropolis/city`),
and swaps the live release. The SPARC disks and snapshots are uploaded separately with
`packages/cabinet/scripts/sparc-packs-upload.sh` and need no site deploy.
