# Screen Angel: the design argument

Part of MOOLLM · [This skill's directory](https://github.com/SimHacker/MicropolisCore/tree/main/apps/screen-angel/skills/screen-angel)

This is the most detailed level of the four files, and it explains why the design is the way
it is. If you want to use Screen Angel, [SKILL.md](./SKILL.md) is complete on its own and you
do not need this file. Read this one when a decision looks arbitrary and you want to know
what problem it solves.

| Level | File | Answers |
|---|---|---|
| 👁️ Glance | [GLANCE.yml](./GLANCE.yml) | Is this relevant, and what are the verbs? |
| 📇 Card | [CARD.yml](./CARD.yml) | What is the full interface, and how does it fail? |
| 📜 Skill | [SKILL.md](./SKILL.md) | How do I use it, and what goes wrong? |
| 📚 Deep | this file | Why is it built this way? |

---

## The missing recognizer

Almost everything needed to build a useful desktop assistant existed by about 1997.
Accessibility APIs could list every widget in every window. Scripting bridges could read and
set their values. Event hooks could see what the user did. Programming by demonstration had
a working literature: Richard Potter's Triggers system, in Cypher's *Watch What I Do*
(1993), read data from the screen at the pixel level because the accessibility layer of the
day was too thin to support it. The open question was what to do with what you could see.

What did not exist was understanding. A system could report that the widget at `[0,3,12]`
was a push button named "Flatten Image". It could not tell you whether that was what the
user meant by "get rid of the layers", whether it was safe, or which of five applications
was the right one to ask. Every attempt to bridge that gap was written by hand for one
application, by someone who had to anticipate the question in advance. That is why Clippy,
the Microsoft Office assistant, inferred from four signals and often guessed wrong, and why
the automation frameworks of that era are remembered as needing an expert to configure.

Now that gap is cheap to close. An LLM reading a JSON dump of an accessibility tree can tell
you which button flattens an image, in an application nobody wrote an adapter for, in a
language nobody localized for. The selector engine was never the obstacle. Understanding was.

So this skill is not an automation framework with an AI feature added. It is the interface
that connects a recognizer to a desktop, and the interface looks the way it does because the
thing on the other end is a model, not a script.

## Why an agent, not an advisor

A system can watch you work and offer suggestions, or it can operate in the same layer where
the work happens.

Clippy was an assistant presented as an object: a character with enough detail to look like
a separate person in the room, watching. Every design decision in the overlay is a reaction
to that. The status badge is a glyph and a word. `say` is text with an expiry and no
buttons. There is no face, no eyes, no mood, and no mascot, because the layer should read
as a feature of the screen rather than a personality on it.

The I-beam (the text cursor) is the model to aim at: an object that turned out to be able to
help. Nobody experiences a text cursor as an assistant, and nobody resents it.

## Why the protocol is the product

The app could have exposed all this only to its own renderer, which would have been less
work. It does not, for this reason.

An agent that can act as the Screen Angel is more useful than an app with AI inside it. Once
the layer is reachable over a socket, Cursor can drive it, Claude can drive it, a shell
script in CI can drive it, and a Python REPL can drive it, and none of those had to be
anticipated. Adding a fourth caller costs nothing because the vocabulary was designed for
callers in general rather than for the one that happened to exist first.

For the same reason, the renderer and the socket use the same verb list. Two vocabularies
would have drifted apart within a month, and the socket's would have been the neglected one.

## Why Python for the clients and TypeScript for the server

The server half is in Electron's main process because that is where the app runs. There was
no alternative.

The client half is Python because a client is a script. It has to run on a machine that
installed Screen Angel from Steam, where there is no `node_modules`, no pnpm, no bundler,
and no plan to install any of them. The protocol is JSON over a socket, and both are in
Python's standard library, so `screen_angel/protocol.py` has no dependencies. It runs from a
checkout with no install step.

The file list shows the result of this factoring: `client.py` is the whole implementation,
and `cli.py` and `mcp_server.py` are two front ends over it, with no capability either one
lacks. A third front end, such as a Jupyter helper, a Slack bot or a test fixture, is a
wrapper, not a port.

The cost is a seam: the socket path is computed in two languages and the two spellings must
agree. That is real duplication, and it is a good trade, because the alternative is needing a
build step to run a shell command.

## Why the selector language omits things

`:nth-child` and the sibling combinators are missing on purpose. This is the decision most
likely to look like laziness.

Sibling order in an accessibility tree is not stable. It changes when a toolbar gains a
button, when a pane is collapsed, when a narrow window triggers a different layout, and when
the vendor ships an update. A selector written as "the third button in the toolbar" does not
fail with an error when that happens. It matches the wrong button and keeps working.

Matching on what a widget is fails in a better way: the name changed, nothing matched, and
you find out. Every omission here is chosen so that the failure is "no result" rather than
"wrong result", because a system acting on someone's screen should prefer to do nothing.

The same reasoning is why `path` is documented as a short-lived handle instead of an id.
It is a walk-order position. Giving it a name that sounds stable would invite the kind of
bug the selector language is built to avoid.

The language does keep the comma from CSS. The question an agent has is almost never "where
are the buttons" but "what can I act on", and the direct way to ask that is a union of five
roles. Making the caller issue five queries and merge them would mean five tree walks, with
five times the cross-process cost, and each walk would see a slightly different moment, so
the merged answer could describe a screen that never existed. One walk with several branches
gives one consistent answer.

## Why walks are budgeted, and why the cost is printed

Every accessibility attribute read is a synchronous cross-process round trip. Reading a name
is not reading a field; it means asking another program a question and waiting. A full walk
of a browser window is thousands of those, takes seconds, and can make the target
application appear to hang, so Screen Angel's cost lands on another program's
responsiveness.

That is why there are `maxDepth` and `maxNodes`, and why every result includes `visited`,
`durationMs` and `truncated`. The accounting is in the output because a caller that cannot
see the cost will write a loop that polls the whole tree at 10Hz, which is a reasonable
thing to do with the information it had.

`truncated` is reported instead of hidden for the same reason. A budgeted walk that found
nothing and a complete walk that found nothing are different facts, and treating them as the
same leads to an agent telling a user that a button does not exist when it never finished
looking.

## Why a capture returns a descriptor instead of an image

This decision has the largest effect on how the interface is used.

The obvious design is that a screenshot method returns a screenshot. The problem is that the
most common questions an agent has, such as whether a dialog appeared, whether Save is
enabled, or what a field's value is, can be answered by the accessibility tree in a few
hundred bytes of JSON. If capture returned pixels, that question would sometimes be answered
with four megabytes, and a caller who only wanted a boolean would pay for it. Multiply that by
an agent loop and most of the protocol's cost becomes images nobody looked at.

So `capture.grab` returns size, format, byte length, a content hash, and the list of
transports this connection may use. Fetching the bytes is a second, explicit request. The
extra round trip gives the caller a chance to decide not to fetch.

The transports exist because clients differ. A local client wants a file path: no copy is
made, and a path can be handed to ffmpeg or an image viewer without anyone holding the
bytes. A remote client cannot use a path at all and wants a counted binary frame. MCP's image
content type is defined as base64, so it has no choice. Designing for only the first case
would have built "every client shares a filesystem" into the protocol, and that assumption
would have to be removed the first time an agent ran on another machine.

Binary data is counted rather than delimited: the reader reads a length and then reads that
many bytes, so no byte value is special and nothing needs escaping. RESP bulk strings, HTTP
chunked encoding and Docker's stream multiplexing all work this way. It also keeps the text
side of the same socket readable with grep, since a reader that never asks for binary never
sees any.

The server, not the client, decides which transports are offered, based on the listener the
connection arrived on. If a client could claim to be local, it could ask for a path to
someone else's screenshot.

## Why symbolic regions and 1024 pixels

Two small decisions that matter more than they look.

Symbolic regions (`top-right`, `title-bar`, `center`) are used instead of rectangles, because
a rectangle computed from a size read a moment ago is out of date as soon as the user resizes
the window. A named region is resolved against current bounds at capture time, so it cannot
go stale between the query and the grab. It also means naming a target is enough: there is no
size to look up first. That is the difference between "grab that control" and "grab that
control, after two calls and some arithmetic".

The default is 1024px on the longest edge, because a 4K screenshot is both more expensive
than a 1024px one and worse for recognition: more tokens, more latency, and no more legible.
Downscaling belongs at the source, since that is the only place it can happen before the
bytes are paid for. A caller that needs detail should ask for a smaller region, not a bigger
image, which is the same approach as narrowing a selector instead of raising the node budget.

`pad: snug` is the default. It is a minor-looking decision with a real effect. A control
captured at exactly its bounds is often unrecognizable: a checkbox becomes a grey square, and
its label, which says what it does, sits outside the crop.

## Why marks

Set-of-marks is the one place where having an overlay helps in two ways. Screen Angel draws
numbered markers on the real widgets and returns a legend of `{n, path, role, name, bounds}`.
That gives the model and the machine a shared vocabulary grounded in the same pixels. "Click
3" needs no coordinates, no fuzzy description, and no guess about which Save button was
meant.

The markers are also visibly separate from the application: they are drawn on Screen Angel's
transparent window and vanish when cleared. Nothing is written into the application.

## Why read and act are separated in the source

`READ_ONLY_METHODS` is an exported constant, not a comment, and the MCP server registers its
three acting tools only when an environment variable is set.

Granting an agent permission to look at your screen and granting it permission to change your
screen are different decisions, and a person should be able to make them separately.
Encoding the split as data means a future permission prompt, audit log or capability token can
be built on it without anyone having to work out from memory which methods are which.

The environment variable guard on the MCP tools follows the same reasoning: an MCP server is
configured once in a JSON file and then often forgotten for a year, so the setting that
persists by default should be the safe one.

## Why nothing injects input

The native addons can synthesize clicks and keystrokes. kando does it, and the platform APIs
support it. The protocol has no verb for it.

The reason is not reluctance about automation. Meaningful consent for injection has to be
given per use, not per install: "this agent may click in this application, now, for this
task" is a different permission from a checkbox ticked at setup. That mechanism does not exist
yet. A protocol that adds the capability before the consent mechanism ships it without
protection, and the consent then has to be added around callers that already depend on there
being none.

Adding the verb later is easy. Removing it after four clients depend on it is not.

## Where this sits

Screen Angel is the layer, and it works with any application; Microsoft Word counts. Soul
Angel is its first application, and the Sims 1 bridge is Soul Angel's. This order is not the
easiest possible start. It is the one that shows the rest is reachable.

The game-specific parts live in modules the app loads. The module host polls the frontmost
window and asks each registered bridge whether it recognizes it, so the host contains no
game-specific code. You can check this: `rg -i sims src/main/ -t ts` finds nothing in the
app's TypeScript.

- [SCREEN-ANGEL.yml](../../SCREEN-ANGEL.yml): the layer's design document, including the
  full prior-art lineage this file only mentions.
- [PROTOCOL.yml](../../PROTOCOL.yml): the wire format, and which parts are built.
- [modules/soul-angel/](../../modules/soul-angel/): the first application of the layer.

---

## Part of MOOLLM

**This skill's directory (browse and fetch everything):** [apps/screen-angel/skills/screen-angel/](https://github.com/SimHacker/MicropolisCore/tree/main/apps/screen-angel/skills/screen-angel)

- **MOOLLM:** [repo](https://github.com/SimHacker/moollm) · **Skill index and docs:** [skills/README](https://github.com/SimHacker/moollm/blob/main/skills/README.md)

MIT.
