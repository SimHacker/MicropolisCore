# The Pet Shop: curing a sick guinea pig by editing its soul

Status: design seed. Monorepo: MicropolisCore.

Protocol: moollm [`skills/soul-city/SOUL-BRIDGES.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUL-BRIDGES.md).
Souvenirs and albums: [`SOUVENIRS.md`](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUVENIRS.md).

Implementation: [`packages/sims-io/`](../../packages/sims-io/) (save and character decoding),
[`packages/vitamoo/`](../../packages/vitamoo/) (IFF and resource layers),
[`apps/screen-angel/modules/soul-angel/`](../../apps/screen-angel/modules/soul-angel/) (the bridge that opens the save).

This is the smallest demonstration of the whole idea, so it is worth specifying before the
larger ones. It involves one animal, one object, one field and about an afternoon of work. If it
works, most of [soul-city.md](soul-city.md) is the same operation on more data.

## The patient

The patient is the guinea pig, The Sims' caged pet known for its fatal illness. If the cage is
neglected, the guinea pig gets sick, bites a Sim, the disease spreads through the household, and
it can kill. Players call it the guinea pig, and so do we. File formats and code may label small
pets inconsistently; where they do, we note the field label and keep using the players' name.

## The short version

Your guinea pig is sick. Instead of loading the game, walking a Sim to a community lot and
clicking a pet shop counter, you point SoulAngel (the module that reads and writes Sims saves)
at the household. It first asks the guinea pig's name. Then it finds the cage, works out why the
animal is sick, cures both patients (the guinea pig and the Sim it bit), gives you an
illustrated book on guinea pig care, and writes the save back. The guinea pig is well, has a
name, and has a memory that you looked after it.

This is the pet shop from [The Sims: Unleashed](https://en.wikipedia.org/wiki/The_Sims:_Unleashed)
(heal, adopt, train, match, revive), done as edits to the save instead of as a minigame.

## Why it is the simplest demonstration

In this project a soul is the file data that defines a character or creature, which a person
can inspect and edit. A guinea pig's soul is a few object attributes; a cat's or dog's is a
`PersonData` record. Both are bytes on disk you can open and change. Healing the animal means
editing those values directly, and the guinea pig is the smallest thing in the game that has
such a record.

We take the same position as everywhere else in the project (BYOB, "bring your own belief"):
we describe what can be checked, which fields change and how, and take no position on whether
the guinea pig suffers. Whether the player feels for it is up to the player, and players do. That
is the question raised in the Seventh Sally of Stanisław Lem's
[The Cyberiad](https://en.wikipedia.org/wiki/The_Cyberiad) (whether simulated beings can suffer),
which we leave open as part of the story rather than settling with a disclaimer.

## The consultation, in four steps

1. Ask the name. A named animal is a different character from a stock one, and the name is used
   in everything that follows: the character file, the book and the memory.
2. Diagnose both patients. The save contains a sick guinea pig and an infected Sim. Explain the
   cause from the household's history (for example, the cage went six days without cleaning
   while a Sim was working toward a promotion), not just the flag that is currently set.
3. Cure both. Clear the cage and illness attributes, restore drained motives (the Sims' needs
   meters), and clear the Sim's infection. Nothing is created; existing state is corrected.
4. Leave with a souvenir: *Guinea Pig Maintenance*, a book you can page through in the game,
   with warning signs, a care schedule and illustrations. It is a kind of album, so it follows
   the [souvenir object model](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/SOUVENIRS.md)
   (a typed object with a title, media, a description and Dublin Core metadata), and the
   [Family Album bridge](../../apps/screen-angel/modules/soul-angel/SOUL-ALBUM.yml) can already
   write into the game's own book formats.

## What the in-game shop does, and the equivalent save edit

| In-game (Unleashed) | Save edit | What the language model adds |
|---|---|---|
| Cure the sick caged guinea pig | Clear the cage's illness attribute, restore health and motive fields, clear the Sim's infection | Reads the history and explains the cause instead of only clearing a flag |
| Adopt or buy a pet | Insert a pet record plus cage object into the lot | Fits the pet to the household: temperament, name, and a backstory that refers to the family |
| Train, teach tricks | Raise skill and relationship fields | Coaching in words; the pet keeps a memory of having learned it |
| Improve the bond | Edit the pet ⇄ owner relationship fields | Works it out as a conversation, then writes the result |
| Pet dies of neglect | Restore motives, clear the death flag | Asks whether it should come back, consent first, per [emigration ethics](../../apps/screen-angel/modules/soul-angel/SOUL-EMIGRATION.yml) |

## The ambitious version: replacing the pet object in the save

Editing the sick guinea pig in place is the safe approach. The more ambitious one is to
generate a new, named, healthy guinea pig object and put it into the save in place of the stock
one: clone the object with a new GUID (what the
[Transmogrifier](https://donhopkins.com/home/TheSimsDesignDocuments/VMDesign.pdf) object editor
was built to do), give it its own identity, set every attribute to healthy, then change the cage
slot so it refers to your guinea pig.

This is the same technique as a polymorphic inline cache (PIC), applied to a save file. A PIC,
from the Self language work of Hölzle, Chambers and Ungar, is a running program rewriting its own
call sites: a general dispatch that handles many types is replaced, while running, by a
specialized one for the type actually seen. The Sims object system is based on prototypes and
delegation, which also comes from Self, so the parts correspond directly:

| PIC | Here |
|---|---|
| Call site | The cage slot in the lot |
| Generic polymorphic target | The stock guinea pig prototype |
| Specialized monomorphic path | Your named, healthy guinea pig |
| The JIT rewriting itself at runtime | The shop generating an object and patching the save |

The difference is that the running system is a twenty-six-year-old game and the specialized
value is a guinea pig called Nibbles.

## Small pets get fuller character records

Cats and dogs already have full `PersonData` records. Caged pets (guinea pigs, birds, fish) have
much less, mostly object attributes. The shop is where they get more: on the first visit the
model writes a character file for the guinea pig (its name, a temperament, a memory of the
cage), so an animal that was a few bytes of health data comes home with a history. In the
moollm terms, that new file is an
[organelle](https://github.com/SimHacker/moollm/blob/main/skills/soul-city/CHARACTER-ENDOSYMBIOSIS.md),
a part of the character kept in its own format: the soul it inherited from the game, plus a new
local one.

## Where it fits

It is a shop in Soul City's marketplace, next to the object shops and the album press, and the
one that works on living characters. In the bridge protocol it uses `measure` and a narrow
`squirt`: read the pet's state, correct or replace it, write it back. It creates nothing the game
didn't already have a slot for, the same limit the
[Afterlife bridge](afterlife-soul-bridge.md) keeps to.

## Open questions

- The exact cage illness attribute, the Sim infection field and the death flag: confirm them
  against a real save through `sims-io` before stating offsets.
- Players' names versus code: players say guinea pig; note the actual field labels where they
  differ.
- The replacement object: can a lot's cage slot be pointed at a newly cloned GUID cleanly, or
  does that require rewriting neighbor and object references? Work this out before promising it.
- Does the guinea pig's character file go back into the save, or stay only on the hub side as
  its web record?

## References

- Protocol and vocabulary: moollm [`skills/soul-city/`](https://github.com/SimHacker/moollm/tree/main/skills/soul-city)
- Album and souvenir schema: [`SOUL-ALBUM.yml`](../../apps/screen-angel/modules/soul-angel/SOUL-ALBUM.yml)
- Phase 0 of the build, which this demonstration belongs to: [soul-city-uplift-roadmap.md](soul-city-uplift-roadmap.md)
- The product it is part of: [soul-city.md](soul-city.md)
