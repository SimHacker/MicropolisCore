# Legacy planning notes (OLPC / GTK / Tcl era)

These files captured **shipping plans** and **roadmaps** for Micropolis on **OLPC Sugar**, **Python / PyGTK**, and related stacks. They are **historical receipts**: many “TODO” items were completed or abandoned as the project moved to **WebAssembly + SvelteKit**.

## Files

| File | Description |
|------|-------------|
| **`PLAN.txt`** | OLPC feature checklist (Sugar audio, screen layout, multiplayer flags, etc.). |
| **`TODO.txt`** | Task list from the same period. |
| **`OLPC-notes.txt`** | Longer OLPC integration notes. |
| **`UserInterfacePlan.txt`** | Window / panel layout plans for the Sugar activity. |
| **`DevelopmentPlan.md`** | Don Hopkins’ essay on C++/Python split, tile engine, internationalization — starts with a disclaimer that technology moved on; still useful for **why** the core/UI boundary exists. |
| **`ROADMAP.txt`** | Old source tree map (“`src/notes`”, resources, Tcl widget notes). |
| **`DocTCL.txt`** | Tcl/Tk documentation hooks from the Unix UI line. |
| **`CALLBACKS.txt`** | Simulator → UI callback hooks for the Tcl/Python era (moved from `engine/`). Current Embind/JSCallback design is in **`../../designs/callback-interface-roadmap.md`**. |
| **`SharedData.txt`** | Shared state between UI and engine in the Tcl/Python stack (moved from `engine/`). |
| **`outline.txt`** | Early outline / structure notes for engine or docs (moved from `engine/`). |

If an idea here reappears in modern work, link forward to **`../../designs/`** rather than duplicating.

## Copied from the micropolis repository

**[micropolis-repo/](micropolis-repo/README.md)**: the design and project notes from
[SimHacker/micropolis](https://github.com/SimHacker/micropolis) that were not here yet, copied on
23 December 2026 for the Machine Room interface
([../../designs/micropolis-machine-room/](../../designs/micropolis-machine-room/README.md)): the
Tcl/Tk version's notes folder, its per-window ideas list (`MultiPlayerIdeas.txt`, a different
document from `../MultiPlayerIdeas.txt`), the 2009 progress report, the OpenLaszlo client's bugs,
MicropolisJ's notes, and others, each at its path in that repository.
