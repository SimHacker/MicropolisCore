# Maxis and The Sims: Dollhouse in 1996, same-sex romance, the kiss at E3, and how SimCity's source was found

Don Hopkins worked at Maxis on The Sims from January 1997 until after it shipped in 2000, and before
that ported SimCity to Unix. On Hacker News he has told what he saw: Will Wright's first public demo
of the game that became The Sims, how same-sex relationships got into it, the kiss at E3 that saved
it, the objects players and fans made for it, and how a photocopied contract let SimCity's source
become open source as Micropolis, the engine in this repository. This page gathers those accounts,
with links to the originals, the design documents and the videos.

## The people

People with a WWSFF folder link to it; the folders hold their stories and sources.

- **[Will Wright](https://en.wikipedia.org/wiki/Will_Wright_(game_designer))** designed SimCity,
  SimEarth, SimAnt and The Sims.
  ([WWSFF](https://github.com/SimHacker/WillWrightShowForFood/tree/main/characters/will-wright))
- **[Terry Winograd](https://en.wikipedia.org/wiki/Terry_Winograd)** taught Stanford's user
  interface seminar, CS547, where Will spoke in 1996, and worked with Don at Interval Research.
  ([WWSFF](https://github.com/SimHacker/WillWrightShowForFood/tree/main/characters/terry-winograd))
- **Patrick J. Barrett III** programmed The Sims' social interactions, same-sex romance included.
  ([WWSFF](https://github.com/SimHacker/WillWrightShowForFood/tree/main/characters/patrick-j-barrett-iii))
- **[Jacques Servin](https://en.wikipedia.org/wiki/Jacques_Servin)** put the "himbos" into
  SimCopter, and later co-founded the Yes Men.
  ([WWSFF](https://github.com/SimHacker/WillWrightShowForFood/tree/main/characters/jacques-servin))
- **Mike Perry**, a Maxis old-timer, knew where the old filing cabinets were.
  ([WWSFF](https://github.com/SimHacker/WillWrightShowForFood/tree/main/characters/mike-perry))
- **Heather Castillo** founded SimFreaks, and with her husband Steve Alvey, SimSlice, makes Zombie
  Sims. ([WWSFF](https://github.com/SimHacker/WillWrightShowForFood/tree/main/characters/heather-castillo))
- **Alexander Avila** made the video essay "Did The Sims make you gay?".
  ([WWSFF](https://github.com/SimHacker/WillWrightShowForFood/tree/main/characters/alexander-avila))

## 1996: Dollhouse, shown for the first time

On 26 April 1996 Will gave a talk called "Interfacing to Microworlds" to Terry Winograd's CS547
seminar at Stanford. He demonstrated and critiqued SimEarth, SimAnt and SimCity 2000. Then a
student asked what he was working on now, and he showed Dollhouse, the prototype that became The
Sims, in public for the first time: its personalities and behavior, and the AI spread through
programmable plug-in objects in the house.

Don was there, wrote it up, and it convinced him to go to Maxis. By 2023 Stanford had put hundreds of
the seminar's recordings online, this talk among them, after he had looked for a video of it for 27
years. He uploaded it to YouTube, proofread its captions, and updated his write-up with the
transcript and screenshots.

- [The talk, on YouTube](https://www.youtube.com/watch?v=nsxoZXaYJSk)
- [Don's write-up, with the transcript](https://donhopkins.medium.com/designing-user-interfaces-to-simulation-games-bd7a9d81e62d)
- Stanford's records of Will's three talks:
  [1996](https://searchworks.stanford.edu/view/yj113jt5999),
  [2003](https://searchworks.stanford.edu/view/pw467bz3079),
  [2009](https://searchworks.stanford.edu/view/pd936vc7267)

## A convincing illusion

Asked how the people would deal with each other, Will said that simulating ants is hard enough, and
with people "there's really no hope". The answer was not a valid simulation of personality but "a
convincing illusion": something ambiguous enough that players read into it what they want. His
people already conversed without words, only gestures and moods, like the adults in Charlie Brown.

That became Simlish. His interest in storytelling became the Family Album and the Sims Exchange,
where players took snapshots, wrote stories under them and shared them with their houses and
families. Watching the video 27 years later, Don was surprised how much of the final design Will
already had in 1996. Will also mentioned Braitenberg's vehicles, simple machines whose behavior
looks like intention. ([Braitenberg vehicle](https://en.wikipedia.org/wiki/Braitenberg_vehicle))

## SimCopter's himbos

In 1996 Jacques Servin, a programmer on SimCopter, slipped in an easter egg: men in swim trunks,
"himbos", who kissed each other. He was dismissed for inserting unapproved content, not for a bug
and not for being gay, and pulling it delayed SimCopter past Christmas, which cost Maxis a lot. Don
thinks it might have gone differently had he raised his ideas with Will, who loves weird easter
eggs. ([SimCopter](https://en.wikipedia.org/wiki/SimCopter))

## 1998: reviewing the design documents

In the early prototype, when Don tried to have two women kiss, the would-be kissee slapped the
kisser. In his review of design document draft 3, in August 1998, he called the relationship code
heterosexist and monosexist, recalled SimCopter, and proposed a straw man: two numbers per Sim, how
likely they are to be interested in each sex. Drafts 5 and 7 said heterosexual romance would not be
the only kind, and that Will would recommend how to implement the rest.

- [The design documents, with Don's reviews](https://donhopkins.com/home/TheSims/)
- [Draft 3, 7 August 1998](https://donhopkins.com/home/TheSims/TheSimsDesignDocumentDraft3-1998-08-07-DonsReview.pdf),
  [draft 5, 31 August](https://donhopkins.com/home/TheSims/TheSimsDesignDocumentDraft5-1998-08-31-DonsReview.pdf),
  [draft 7, 2 October](https://donhopkins.com/home/TheSims/TheSimsDesignDocumentDraft7-1998-10-02-DonsReview.pdf)

## How it was really done

Patrick J. Barrett III, hired soon after, was set to implement social interactions. Will's
recommendations never reached him, and he implemented same-sex romance anyway, not as a property
of a Sim's personality but as a behavior any character could do at any time. Looking back, Don
prefers Patrick's way to his own proposal, which assumed two genders and put sexuality in a number:
in the game it is defined by what you do and who you're with, and can change, so it's always up to
the player.

## The kiss at E3

At E3 in 1999, EA, which had bought Maxis, gave The Sims a corner of its booth. "We all knew that if
we couldn't generate any interest at E3 that year, then the game would be cancelled for good,"
Patrick told the New Yorker. Within hours an unplanned kiss between two women in the background of
the demo made The Sims the talk of the show. It came soon after Columbine, when games were blamed
for violence, and here was a nonviolent, inclusive one.

- [The Kiss That Changed Video Games, in the New Yorker](https://www.newyorker.com/tech/annals-of-technology/the-kiss-that-changed-video-games)
- [Alexander Avila, "Did The Sims make you gay?"](https://www.youtube.com/watch?v=Xi-HWyh0Ybk),
  whose comments are full of players' own stories

## What players and fans made

The Sims was built to be extended: objects carry their own behavior, written in SimAntics, so
players could make new ones. Don made objects too. The SimProv Wedding Play Set, with graphics by
SimBabes and SimFreaks, was never finished: its Cupid makes anyone fall in love with anyone,
pets included, its Buddha makes everyone happy, and its Crowd Sitter seats the guests. With
Heather's permission he gives the whole collection away, and asks people to support Zombie Sims,
Heather and Steve's expansion for The Sims 1, in return.

- [Don's Sims 1 downloads, SimProv included](https://donhopkins.com/home/DonsSims1Downloads.zip)
- [The SimProv Wedding Play Set, demonstrated](https://www.youtube.com/watch?v=Mwt5LJlrMe8)
- [Zombie Sims](https://zombiesims.com/)
- [VitaMoo, The Sims' character animation, in this repository](../vitamoo/)

## How SimCity's source was found

In the early 1990s DUX Software licensed from Maxis the right to port SimCity to Unix, and hired
Don to do it. He kept his contract, the original PC and Mac source floppies, and his Unix port.
After The Sims shipped, he asked Mike Perry whether the Maxis and DUX contract still existed; it
was in an old filing cabinet, and Don photocopied it. It said the code went back to Maxis after ten
years.

Years later, when the idea came up of having EA relicense SimCity under the GPL to ship with the One
Laptop per Child, nobody at EA knew where the source was. Don had it, and the contract showed EA
owned it in the clear. EA released it under GPLv3 in 2008, as Micropolis. The lesson: keep the
contracts with the code. SimRefinery, by contrast, made by a satellite company, Maxis Business
Simulations, wasn't archived with the rest, and was lost until a copy was recovered in 2020.

- [Micropolis Web, running](https://micropolisweb.com/)
- [SimRefinery](https://en.wikipedia.org/wiki/SimRefinery)

## The originals on Hacker News

| Date | Thread | Comment |
|---|---|---|
| 16 April 2020 | Game developers share what they're most proud of making | [The design documents, the kiss, player-created content](https://news.ycombinator.com/item?id=22886489) |
| 5 June 2020 | SimRefinery Recovered | [The DUX contract and the filing cabinet](https://news.ycombinator.com/item?id=23425368) |
| 31 January 2022 | The Story of Maxis Software | [SimCopter, the design reviews, Patrick's implementation](https://news.ycombinator.com/item?id=30145646) |
| 30 January 2023 | Will Wright on designing user interfaces to simulation games | [The 1996 talk, Simlish and storytelling](https://news.ycombinator.com/item?id=34583729) |
| 12 April 2023 | What if someone mixed The Sims with ChatGPT bots? | [A convincing illusion](https://news.ycombinator.com/item?id=35539087) |
| 16 February 2025 | The Sims Game Design Documents | [The Stanford videos and the design reviews](https://news.ycombinator.com/item?id=43064957) |
| 16 February 2025 | The Sims Game Design Documents | [The kiss at E3, and Alexander Avila's essay](https://news.ycombinator.com/item?id=43065313) |
| 16 February 2025 | The Sims Game Design Documents | [SimProv, Cupid, and Zombie Sims](https://news.ycombinator.com/item?id=43065985) |

↑ [historical](README.md)
