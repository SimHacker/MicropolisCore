# Micropolis design notes

Why Micropolis works the way it does, and where it's going. You can play it at
[micropolisweb.com](https://micropolisweb.com). Open work is listed in [TODO.md](../TODO.md), and
the history of the project is on the [About page](https://micropolisweb.com/about.html).

## Start here

- [One SimCity API](one-simcity-api.md): one interface for this engine, the 1993 X11 SimCity, the
  HyperLook SimCity and city files, so scripts, Snap! blocks and AI agents can drive any of them.
- [Gonzo UI](GONZO-UI-MANIFEST.md): what I want the interface to feel like, and the rules it
  follows.
- [Calm technology was never an excuse to hide state](classical-hci-vs-aesthetic-ui.md): why this
  interface follows the classic Macintosh rules of visible state and undo.
- [Soul City](soul-city.md): the plan to use Micropolis in classrooms and connect it with The Sims
  and other games. [The elevator pitch](ELEVATOR-PITCH.md) is the one-page version.
- [Collaborative microworlds](collaborative-microworld-lineage.md): playing together as a way to
  learn, from Engelbart, Papert and Kay to SimCityNet, and many cities on one Earth in GlobalCity.
- [Plug-in buildings and agents](plug-in-buildings-and-agents.md): new buildings, zones and moving
  things, loaded from a file or a URL, with their rules in data or in Snap!.

## Pie menus

- [Pie menu design rules](../../skills/pie-menu-design/SKILL.md), with the
  [principles](../../skills/pie-menu-design/PRINCIPLES.md) behind them.
- [Pie menus and Fitts' law](pie-menus-fitts-law.md): why big targets in every direction are fast.
- [Saturating gesture space](gesture-space-and-pie-menus.md): using every direction and distance.
- [The time lost to menus](safe-triangle-and-pie-menus.md): the safe triangle in linear menus
  versus pies.
- [The 1987 submenu corridor the web forgot](submenu-aiming-and-fitts-law.md).
- [Automotive touch screens versus pie menus](automotive-touch-ui-vs-pie-menus.md).
- [The marking menu patent](pie-menu-patent-fud.md): how a narrow patent scared people off pie
  menus for twenty years.
- [The SimCity tool palette and its pie menu](simcity-tool-palette-design.md).
- [Colour and font pies](color-and-font-pies.md) and [the link pie](link-disposition-pie.md).
- [PieCraft](piecraft/README.md): pie menus you can edit while the program runs.
- [Pie menus in the world](pie-menus-in-the-world.md): live feedback, language models, and editing
  the menu itself.
- [Pie menus in browser extensions](pie-menus-browser-extensions.md),
  [Kando](kando-cross-platform-pie-menu.md) (pie menus for every desktop) and
  [a macOS pie menu app](macos-pie-menu-app-hn-2024.md).

## Interface

- [Tabbed windows with pie menus](../notes/PIE-TAB-WINDOWS.md): tabs on any edge of a window.
- [Window frames](ui-frame-nine-slice.md): borders drawn from nine-slice images, so skins can
  change them.
- [Map overlays and measurement](map-compositing-and-measurement.md): data layers drawn on the map.
- [Tile functions](tile-functions.md): computing what each visible tile shows, such as a blinking
  power outage icon.
- [The predictive tool cursor](predictive-cursor-and-god-zone-editor.md): showing what a tool will
  do before you use it.
- [The virtual pointer and pie cursors](virtual-pointer-and-pie-cursors.md) and
  [the virtual cursor layer](virtual-cursor-layer.md).
- [Globe navigation](globe-city-navigation.md): a city on a sphere you turn instead of a flat map.
- [Four-dimensional navigation](four-dimensional-navigation-hci.md): treating time as part of
  pointing.
- [Steering law and Dasher](dasher-steering-law-accessibility.md): accessibility by steering.
- [aQuery](aquery-programmable-accessibility.md): a jQuery for the operating system's
  accessibility tree.
- [Prefab](prefab-pixel-reverse-engineering.md): reading an application's widgets from its pixels.
- [Bots that drive the GUI](cua-computer-use-agents-and-simplifier.md): from a maze-solving bot
  for The Sims Online to today's computer-use agents.
- [Minsky's K-lines as a window manager](p-pyramid-attention-overlay.md).
- [Designing inward from the player](designing-inward-miyamoto-principles.md): Shigeru Miyamoto's
  design principles.
- [Articles on interaction design](interaction-design-articles-index.md), including
  [Brad Myers on visual programming](brad-myers-visual-programming-hn.md).

## Engine and code

- [The WebAssembly bridge and testing](wasm-bridge-and-testing-trajectory.md).
- [The WebGPU renderer](unified-webgpu-renderer.md), the shared
  [render-core package](render-core-package.md) and
  [renderer plugins](renderer-plugin-roadmap.md).
- [Simulator callbacks](callback-interface-roadmap.md) and
  [naming conventions](naming-conventions.md).
- [Content plugins](content-plugins-and-autodiscovery.md): each piece of content is a directory
  the site finds on its own.
- [Files as objects](filesystem-object-model.md): Micropolis objects as directory trees with
  prototype inheritance.
- [The VitaMoo layout](vitamoo-monorepo-refactor-plan.md): how the Sims character code is arranged
  in this repo.
- [Playable game readiness](micropolis-playable-game-readiness.md) and the
  [playable game planning notes](playable-pie-publishing-cauldron/README.md).
- [Micropolis in the Machine Room](micropolis-machine-room/README.md): the Micropolis interface
  inside the emulated workstation room at [hyperties.org](https://hyperties.org/machine/).
- [Platform history](platform-lineage-index.md): NeWS, X11, OLPC, OpenLaszlo, WebAssembly, and
  where each one's docs are.

## Playing together

- [Lockstep multiplayer](lockstep-multiplayer.md): an engine in every browser, one stream of
  commands.
- [The command path](command-path-collaboration-modes.md): how a command travels from a click to
  the engine, live or taking turns.
- [Commands and git branches](command-timeline-git-branches.md): a city's history as commits, and
  branches as alternate futures.
- [GitHub as a multiplayer game](github-as-mmorpg-multiverse.md): branches, issues, pull requests
  and forks as ways to play.
- [Proposals and generated history](generative-history-and-proposals.md): voting on proposals,
  keeping random seeds so anything generated can be made again.
- [Role sheets](micropolis-role-sheets.md): roles like mayor, each with its own tools.
- [Lessons from multiplayer browsers](multiplayer-browser-lessons.md).
- [The 2002 OPTIMUS proposal](optimus-2002-lall-nsf-proposal.md): Columbia University's plan for a
  platform for teaching urban simulation.

## Soul City and other games

[MOOLLM](https://github.com/SimHacker/moollm) is my system for running AI characters from files
in a git repository. These notes are about using it with Micropolis and The Sims.

- [MOOLLM and Micropolis](moollm-micropolis-integration.md) and
  [MOOLLM as a microworld operating system](moollm-microworld-os.md).
- [Characters as hydrogen](characters-as-hydrogen.md): one character file that many games can
  load.
- [The Soul City roadmap](soul-city-uplift-roadmap.md).
- [The Imagine loop](the-imagine-loop.md): a language model narrates what happens to Sims between
  play sessions, and the result goes back into a real save file.
- [The computer as portal](the-computer-as-portal.md): a Sim's computer that plays Micropolis.
- [The tornado and the archives](the-tornado-and-the-archives.md): recovering Sims families from
  the Internet Archive.
- [The family album as storymaker](family-album-as-storymaker.md).
- [Reprogramming classic objects](reprogramming-classic-objects.md) and the
  [Sims content registry](sims-content-registry.md).
- Bridges to other games: [candidates](federation-peer-games.md),
  [Shattered Pixel Dungeon](shattered-pixel-dungeon-bridge.md),
  [Afterlife](afterlife-soul-bridge.md), [the pet shop](pet-shop-soul-surgery.md) and
  [Apple II floppy disks](apple-ii-floppy-bridge.md).
- [Tomodachi Life](tomodachi-life-and-soul-city.md) and
  [The Sims as the first cozy game](og-cozy-games.md).

## History and correspondence

- [The 2024 web launch on Hacker News](micropolis-web-hn-2024.md).
- [Jeff Braun on Maxis, Toho and Godzilla](jeff-braun-toho-godzilla-email-2024-02-17.md).
- [Maxis shutting down, 2015](maxis-ea-shutdown-hn-2015.md).
- [Andrew Willmott and I on SimCity 2013](simcity-2013-willmott-hopkins-correspondence.md).
- [Ben Shneiderman and I on StoryMaker, 2011](storymaker/shneiderman-2011-correspondence.md),
  with [StoryMaker](storymaker/architectural-overview.md),
  [Bar Karma](bar-karma/overview.md) and [Urban Safari](urban-safari/overview.md).
- [Phoneloper](phoneloper-sfc-speech-toy.md), a speech toy from 2003.
- [CADroid and cforth, 1987](cadroid-cforth-1987.md): Forth as the scripting language of Sun's
  circuit design program.
- [PSI-OPS-5](psi-ops-5-1987-iran-contra-hacking-simulator.md), a 1987 rule-based Iran-Contra
  hacking simulator.
- [The chat transcript index](chat-transcript-corpus-index.md): where in the raw design chats each
  article came from.
