# The HyperLook line

Steps 4 to 7 of the goal in `README.md`: HyperLook SimCity's 1992 interface driving the modern
engine, then editable again, then running without emulation, then speaking JSON. This extends
`../one-simcity-api.md`, "HyperLook SimCity on WASM Micropolis", which lists the messages the
stacks send and the open questions.

HyperLook, the HyperCard-like system for NeWS, was made at the Turing Institute in Glasgow by
Arthur van Hoff, with Douglas Scoular and Don Hopkins; Don made SimCity's HyperLook edition with
it (DUX, 1992). The Turing Institute is gone, and the
people who made HyperLook want its code shared and the work known. The sources, the decoded
runtime and the SimCity stacks are gathered in Don's HyperLook repository
([SimHacker/hyperlook](https://github.com/SimHacker/hyperlook), private for now, to be opened):
HyperNeWS 1.4 (1990, plain commented PostScript, editor included), the HyperLook 1.5 runtime
(1992) and its PostScript decoded from NeWS compressed tokens, SimCity's nine stacks decoded,
the `sim` client as a SPARC binary, GoodNeWS 1.2, PdB, the manuals. Its `NOTICIAS.md`,
`MACHINE-ROOM.md`, `EDITOR.md`, `GOALS.md` and `VISION.md` are the plans this file summarizes.

Also public and useful:

- the messages, in `../../notes/legacy/outline.txt` ("stacks"): each SimCity stack with its
  controls and the PostScript messages it receives and sends. The Budget stack receives
  `/SetBudget`, `/SetMaxFunds`, `/StartWaiting` and sends `/SetTaxRate`, `/SetFireFund`,
  `/SetPoliceFund`, `/SetTransFund`, `/GoWithTheseFigures`, `/ResumeSim`; the Editor stack
  sends `/SetOptions`, the disasters, `/SetSpeed`, `/SetNice`, `/SetDelay`, `/DoSetWandState`
  and receives `/SetDemand`, `/SetMessage`, `/DoEarthQuake`; the Notice stack receives
  `/ShowPicture`, `/ShowZoneStatus`, `/AreYouSure?`; the Surveyor receives `/AutoGoto`;
- [Noticias](https://github.com/noticias-ps/noticias), Duncan Mak's NeWS server in TypeScript,
  drawing to a canvas, which already runs PSIBER and parts of HyperNeWS 1.4;
- the emulated SPARCstation in WWSFF, where HyperLook SimCity runs today with its original `sim`
  binary (catalog entry `simcity-hyperlook`).

## How HyperLook SimCity talks to `sim`

- **Messages to `sim`.** A stack sends `[args] /Method ClientSend`. HyperLook's `client.ps`
  keeps `ClientDict`, keyed by each client's connection file (`[program pid tag]`); a stack's
  `/ObjectParent` is its client's file. `TellClient` writes to that file under a monitor so
  writes never interleave, and `clientmessage` writes a type-10 message: the method name, the
  arguments as an array, and the target object. That is what arrives in `sim`.
- **Messages to the stacks.** `sim` uses HyperLook's C interface, `hlps.cps`, which defines user
  tokens on the connection (`Send`, `ConnectShowStack`, `HideStack`, `FindStack`,
  `FindObject`...). A message a stack does not handle goes on to its client.
- **Shared canvases.** `sim` makes a file (in `$SIMCITY_MEM`, `/tmp` by default), maps it, and
  asks the server for a canvas with `/SharedFile` naming it and `/RowBytes` for the stride. The
  server maps the same file. After drawing, `sim` sends `x y w h /update`. Both had to be on one
  machine.
- **Colour.** `sim` asks for the colour cube (`getcubedescription`: `BasePixel`, `ExtraGrays`,
  and red, green and blue samples) and draws 8-bit indexes against it.
- **A port into the client** (Don's design, 16 December 2026): when `sim` connects, HyperLook
  forks a listener in `sim`'s context, so any connection to that port can command the
  simulator as the stacks do and message the stacks. Messages to the stacks already work from a
  `psh` today, through `Send` in `HyperLook`'s dictionary; a message run in the stack's own
  event process (`PostSend`) avoids the missing toolkit in a `psh` process.

## The four steps

**1. The modern engine behind HyperLook, on the emulated SPARCstation.** Replace `sim` with a
client that speaks its side of the connection against a CityModel. Two routes:

- **Relay.** A small client on the guest connects to HyperLook as `sim` did and relays the
  messages over the virtual network to the room, where the adaptor runs the CityModel. The
  guest's NeWS clients choose their server by `NEWSSERVER`; the room's virtual host Titan
  already listens for SimCity for X11 on port 7777 and can listen for this too.
- **Noticias serves the guest.** The guest's NeWS connection goes to Noticias in the room
  (Titan hands each connection on the NeWS port to it as a byte stream), and the SimCity client
  is TypeScript in the page.

The shared canvases cross machines as one of the Machine Room's memory links (WWSFF
`packages/cabinet/CORE-LINKS.md` on `MAPPING.md`): from `sim`'s mapping in the emulated SunOS
(found by watching its `open` and `mmap`) to the canvas's raster, with SPARC byte order,
`RowBytes` as stride and the colour cube as codec, redrawn on `/update`. When the engine is not
in the guest at all, the adaptor sends what changed inside the rectangles each view shows,
pixels or tile numbers, as the OpenLaszlo client's protocol did (`../../openlaszlo/NOTES.txt`).
The license check answers as a licensed copy.

What it proves: the 1992 interface, unchanged, on the 2026 engine, the engine shared by the
SPARCstation's HyperLook and the cabinet's new windows at the same moment. Two interfaces to
one city, on one page.

**2. HyperLook's editor back.** In HyperLook 1.5 the editor is a component: every stack lists an
invisible `#StackEditor` object first, and the stack talks to it through eleven messages. The
runtime shipped with SimCity has a dummy `StackEditor.class` that answers them with nothing. Put
a real class in its place and every stack that lists the object can be edited. Property sheets
are stacks too (`<Class>Props`, found for the nearest class that has one, shown under
`ObjectProps`; each component answers `ResetValue`, `CurrentValue`, `Check`, `Apply`). What is
missing is a short list: the real `StackEditor`, `ObjectProps`, the class sheets, `ScriptProps`
and a few dialogs, rebuilt from HyperNeWS 1.4's editor, the manual and the dummy's method list.
SimCity's stacks lost their editor objects when it was made into a runtime; only the Surveyor
still lists one, so the others get it back.

**3. HyperLook on Noticias, in the browser, no emulation.** The steps, from `NOTICIAS.md`:
HyperNeWS 1.4 complete with its editor (plain PostScript, the shortest way to a stack editor in
the browser); NeWS compressed tokens; The NeWS Toolkit (HyperLook 1.5's input and canvases run
on TNT, and SimCity subclasses it); the HyperLook 1.5 runtime; C clients over a connection (the
user tokens of `hlps.cps`, per connection); shared canvases as a typed array both sides see;
the colour cube; sound; SimCity with a TypeScript client on the Micropolis engine; the 1.5 stack
editor.

**4. JSON instead of the NeWS wire.** Once both ends are ours, the messages between the stacks
and the engine become JSON lines (the machine link's format, `../one-simcity-api.md`), the same
protocol every other client of the CityModel speaks. Then a HyperLook stack, a Svelte window,
Snap!, the Apple's card and an agent are all the same kind of client.

## How it meets the cabinet

- The adaptor in step 1 is one more client of the CityModel, and its message list is one more
  view of the command list. Every HyperLook message maps to a command id; the table belongs in
  `UI-INVENTORY.yml` as each part's `was.hyperlook`.
- The HyperLook stacks' arrangement (Editor, Map, Surveyor, Budget, Graph, Evaluation, Notice,
  Help, and the Micropolis stack itself) is the first complete arrangement of separate windows
  this game had. The new interface's windows can be checked against it side by side.
- An editable interface is the long goal for the new windows too: HyperLook's editor and the
  Machine Room's planned cartridge maker ("a HyperLook-like cartridge maker, programming by
  demonstration") are the same idea. Skins as data (`UI-INVENTORY.yml`, conventions) are the
  first step toward it.
