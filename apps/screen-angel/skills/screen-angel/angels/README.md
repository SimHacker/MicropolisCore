# angels

The screen angels: what kinds there are, which machines they run on, and the angels for
particular applications and tasks. The design, with a map of where each job is done in the
code today, is [../ANGELS.md](../ANGELS.md).

| Directory | What it holds |
|---|---|
| `kinds/` | Interfaces. One card per kind of angel (terminal, media-drive, text-adventure, video-player, …): methods, events, advertisements. What, not how. |
| `machines/` | One angel per emulated machine, implementing `kinds/machine`. |
| `apps/` | Angels for particular programs, named big-endian: machine, then system, then window system, then application, so a sorted listing groups everything on one machine. |
| `tasks/` | Work that crosses applications and machines, such as building a snapshot or moving a character in from Soul City. |

Every directory has a `CARD.yml` with Dublin Core metadata (`dc:` title, description,
subject, creator, date, type, identifier, relation, source, language), so the collection can
be listed and searched by people and programs.

Worked examples so far:

- [kinds/text-adventure/CARD.yml](kinds/text-adventure/CARD.yml): an interface.
- [apps/apple2/booter/little-computer-people/CARD.yml](apps/apple2/booter/little-computer-people/CARD.yml):
  the showcase angel, which implements six kinds.

The rest of the tree in [../ANGELS.md](../ANGELS.md#the-collection-angels) is the plan.
