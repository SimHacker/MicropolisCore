# The HyperLook line

Steps 4 to 7 of the goal in `README.md`: HyperLook SimCity's 1992 interface driving the modern
engine, then editable again, then running without emulation, then speaking JSON. This extends
`../one-simcity-api.md`, "HyperLook SimCity on WASM Micropolis", which lists the messages the
stacks send and the open questions.

HyperLook's source and the decoded SimCity stacks are in Don's private HyperLook repository,
which carries a Turing Institute confidentiality notice. Nothing from it goes in this public
repository: no source, no file names from it beyond what is already public. The plans for
running HyperLook on Noticias and in the Machine Room are written there. What is public, and
enough to design against here:

- the messages, in `../../notes/legacy/outline.txt` ("stacks"): each HyperLook stack of the
  1992 version with its controls and the PostScript messages it receives and sends. For
  example the Budget stack receives `/SetBudget`, `/SetMaxFunds`, `/StartWaiting` and sends
  `/SetTaxRate`, `/SetFireFund`, `/SetPoliceFund`, `/SetTransFund`, `/GoWithTheseFigures`,
  `/ResumeSim`; the Editor stack sends `/SetOptions`, `/MakeMonster`..., `/SetSpeed`,
  `/SetNice`, `/SetDelay`, `/DoSetWandState` and receives `/SetDemand`, `/SetMessage`,
  `/DoEarthQuake`; the Notice stack receives `/ShowPicture`, `/ShowZoneStatus`, `/AreYouSure?`;
  the Surveyor receives `/AutoGoto`;
- the message list in `../one-simcity-api.md`;
- [Noticias](https://github.com/noticias-ps/noticias), Duncan Mak's NeWS server in TypeScript,
  drawing to a canvas, which already runs PSIBER and parts of HyperNeWS 1.4;
- the emulated SPARCstation in WWSFF, where HyperLook SimCity runs today with its original `sim`
  binary (catalog entry `simcity-hyperlook`).

## The four steps

**1. The modern engine behind HyperLook, on the emulated SPARCstation.** HyperLook SimCity's
stacks talk to `sim`, a C program, over the NeWS connection: they send it messages (the
`ClientSend` calls in `outline.txt`) and it sends messages back to the stacks and draws the city
into canvases shared through a memory-mapped file. Replace `sim` with a small client on the
guest that relays those messages over the virtual network to the room, where an adaptor speaks
`sim`'s side against a CityModel. Or have the NeWS connection itself reach the room: the guest's
NeWS clients choose their server by `NEWSSERVER`, and the room's virtual host (Titan) can listen
on a port, as it already does for SimCity for X11 on 7777. Open, as `../one-simcity-api.md` says:
the wire format of the client's messages; the full list of messages `sim` sends; and the shared
canvases. An engine outside the guest cannot share memory with the guest's NeWS server, so the
adaptor sends what changed: pixels of a region, or tile numbers inside the rectangles each view
shows for the guest to draw from its own tiles (the OpenLaszlo client's protocol,
`../../openlaszlo/NOTES.txt`). The license check answers as a licensed copy.

What it proves: the 1992 interface, unchanged, on the 2026 engine, the engine shared by the
SPARCstation's HyperLook and the cabinet's new windows at the same moment. Two interfaces to
one city, on one page.

**2. HyperLook's editor back, on the SPARCstation.** The HyperLook runtime that shipped with
SimCity left out the authoring environment. Rebuilding the stack editor (property sheets, edit
mode, scripts) from what remains makes SimCity's interface editable again, in OpenWindows on the
emulated machine. That work is planned in the private repository.

**3. HyperLook on Noticias, in the browser, no emulation.** Noticias runs the PostScript; the
HyperLook runtime and the SimCity stacks run on it; the SimCity client is TypeScript over the
CityModel, in the same page, and the shared canvases become a typed array both sides see. The
private plan's steps, in outline: HyperNeWS 1.4 complete with its editor; NeWS compressed
tokens; The NeWS Toolkit; the HyperLook runtime; clients over a connection; shared canvases;
the colour cube; sound; SimCity; the stack editor.

**4. JSON instead of the NeWS wire.** Once both ends are ours, the messages between the stacks
and the engine become JSON lines (the machine link's format, `../one-simcity-api.md`), the same
protocol every other client of the CityModel speaks. Then a HyperLook stack, a Svelte window,
Snap!, the Apple's card and an agent are all the same kind of client.

## How it meets the cabinet

- The adaptor in step 1 is one more client of the CityModel, and its message list is one more
  view of the command list. Every HyperLook message maps to a command id; the table belongs in
  `UI-INVENTORY.yml` as each part's `was.hyperlook`.
- The HyperLook stacks' arrangement (Editor, Map, Surveyor, Budget, Graph, Evaluation, Notice,
  Help) is the first complete arrangement of separate windows this game had. The new interface's
  windows can be checked against it side by side.
- An editable interface is the long goal for the new windows too: HyperLook's editor and the
  Machine Room's planned cartridge maker ("a HyperLook-like cartridge maker, programming by
  demonstration") are the same idea. Skins as data (`UI-INVENTORY.yml`, conventions) are the
  first step toward it.
