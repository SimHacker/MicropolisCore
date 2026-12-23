# Notes copied from the micropolis repository

The design and project notes in [SimHacker/micropolis](https://github.com/SimHacker/micropolis)
that this repository did not have yet, copied on 23 December 2026 from its commit `c1ba672`, so
every design is in one place for the Machine Room interface
([../../../designs/micropolis-machine-room/](../../../designs/micropolis-machine-room/README.md)).
Under `tree/`, each file keeps its path in that repository. They are kept as they were, except that the wiki links in `tree/README.md` point at that repository's wiki by full address.

Files that were already here are not copied again. Where the micropolis repository has an older
version of a note that was copied earlier and edited since, the copy here is the newer one and
stays: `../PLAN.txt`, `../ROADMAP.txt`, `../OLPC-notes.txt`, `../../engine/ASSETS.txt`,
`../../engine/CODING-STYLE.txt`, the manual in `../../../manual/`, and the OpenLaszlo client in
`../../../openlaszlo/` (which differs from `laszlo/micropolis` only in whitespace).

| File | What it is |
|---|---|
| [tree/README.md](tree/README.md) | The micropolis repository's README: the versions of Micropolis and where each lives |
| [tree/micropolis-activity/README](tree/micropolis-activity/README) | The OLPC Sugar activity, the Tcl/Tk version: how it is built and run |
| [tree/micropolis-activity/src/notes/MultiPlayerIdeas.txt](tree/micropolis-activity/src/notes/MultiPlayerIdeas.txt) | **A different document from `../../MultiPlayerIdeas.txt`**: a list of interface ideas by window (notices with scenario descriptions, a zone status window with a live map and editors for changing a zone, pie menus and the demand gauge in the editor, and on). A spec for the new interface |
| [tree/micropolis-activity/src/notes/](tree/micropolis-activity/src/notes/) | The rest of the Tcl/Tk version's notes folder (its screenshots, `sim.gif` and `Micropolis-*.gif`, were already here). `outline`, `SharedData` and `DocTCL` were already here as `../outline.txt`, `../SharedData.txt` and `../DocTCL.txt`. `MULTI`, `to.ouster` and `TkVersion` are about running one Tk process on several X displays, written to John Ousterhout; `Dynamic.tcl` is the dynamic zone filter; `Questions`, `Strategy` (a 1992 Usenet post of strategies for players), `Performance` (a profile: `animateTiles` and `MapScan` on top), `NCDAudio`, `Release`, `FirstRelease`, `Changes`, `DONE`, `TODO`, `BUGS`, `Publicity`, `InterCHI-Interactive-Experience-Proposal` (also in `../../../historical/` as markdown), and `Beyond-Intelligent-Machines`, a 1992 thread with Ben Shneiderman and others about pie menus. `OLPC-notes.txt` here is the older version of `../OLPC-notes.txt` |
| [tree/micropolis-activity/src/notes/bugs.txt](tree/micropolis-activity/src/notes/bugs.txt) | Bugs in the activity |
| [tree/micropolis-java/TODO](tree/micropolis-java/TODO) | MicropolisJ's list of work |
| [tree/PROGRESS.txt](tree/PROGRESS.txt) | The 2009 progress report: the engine made independent of its interface, two interfaces built on it (GTK/Cairo desktop, TurboGears/OpenLaszlo web), what was modernized |
| [tree/BUGS.txt](tree/BUGS.txt) | Bugs and wishes for the OpenLaszlo web client and server: resetting state between games, polling, user accounts, shared cities, chat, watching other players |
| [tree/NOTES.txt](tree/NOTES.txt) | Notes on AMF remoting and Flash video for the web client |
| [tree/INSTALL.txt](tree/INSTALL.txt) | Installing the 2009 Python and web versions |
| [tree/turbogears/README.txt](tree/turbogears/README.txt) | The TurboGears server |
| [tree/aws/InstallingOnAWS.txt](tree/aws/InstallingOnAWS.txt) | Running the web version's server on Amazon EC2 |
| [tree/MicropolisCore/src/TileEngine/README.txt](tree/MicropolisCore/src/TileEngine/README.txt) | The Python tile engine (Cairo), ancestor of `packages/tile-renderer` |
| [tree/MicropolisCore/src/CellEngine/README.txt](tree/MicropolisCore/src/CellEngine/README.txt) | The cellular automata engine (CAM-6 style rules) that ran beside the city |
| [tree/MicropolisCore/src/MicropolisEngine/doc/README-Mac.txt](tree/MicropolisCore/src/MicropolisEngine/doc/README-Mac.txt) | Building the engine on the Mac |
| [tree/micropolis-java/README](tree/micropolis-java/README), [FILE_FORMAT.txt](tree/micropolis-java/FILE_FORMAT.txt), [graphics/HACKING.txt](tree/micropolis-java/graphics/HACKING.txt) | MicropolisJ, Jason Long's Java port: its interface, its account of the city file, how its tile graphics are made |
| [tree/micropolis-graphics/buildings_3d/standards.txt](tree/micropolis-graphics/buildings_3d/standards.txt) | Standards for 3D building models |

Code in the micropolis repository that is a spec for the new interface but not copied here (it
is code, and it stays there): the Tcl/Tk interface in `micropolis-activity/res/*.tcl` and its C
side in `micropolis-activity/src/sim/w_*.c`; the PyGTK interface in
`MicropolisCore/src/pyMicropolis/gtkFrontend/` and its pie menus in `.../piemenu/`. What they
contain is summarized in
[../../../designs/micropolis-machine-room/LEGACY-UI-SPEC.md](../../../designs/micropolis-machine-room/LEGACY-UI-SPEC.md).
