# What is a screen angel?

**Author:** Don Hopkins
**Date:** December 2026
**Part of:** [Files, souls and machines](https://github.com/SimHacker/moollm/blob/main/designs/DIGITAL-TOPOLOGY-REPLY.md), a reply to Orion Reed's ["Digital Topology & Economic Power"](https://www.orionreed.com/posts/app-file-topology/)

A wizard does its magic once and leaves. An angel stays, shows its work, can be undone, and works for you.

## Screen angels: applications that work for you

Orion Reed asked for applications to become users of data rather than containers for it. I use
"screen angel" for the kind of application that's left when you do that. It's a generic term,
like Microsoft's "wizard", for the opposite kind of helper. A wizard appears, does its magic,
making changes you can't see into or undo, and disappears; MFC's AppWizard wrote your program's skeleton once
and was gone. An angel stays with you, shows what it's doing, can be undone, and serves your
needs, not the application's or its company's.

There isn't just one angel; there are many, each for something particular. In the Machine
Room, the Apple ][ angel reads the screen and types for you, and the SPARCstation's recipes and
the PDP-10's program table do the same kind of work in other forms. There
can be angels for input and output devices, operating systems, window systems, applications,
tasks that cross applications, and interfaces people make themselves. Following HyperCard and
HyperLook, angels are made and edited in the same world as what they help: build an
interface or inherit one, then make an angel for it as easily as you made the interface.

The same ecosystem runs on the desktop as a higher-level window manager: an Electron app
with a full-screen transparent overlay and extensions for screen snapshots and video
capture, as Simon Schneegans's [Kando](https://github.com/kando-menu/kando) does for pie
menus, but for any kind of help ([Screen Angel](README.md#not-one-angel)). It works from outside and above applications that give it
no API, reading their pixels and accessibility trees, so a program whose data is locked in
an unreadable format, the first kind of enclosure in Reed's essay, can still be read and driven
from outside. But it comes back to the browser: one programmable
substrate of TypeScript modules and protocols, with direct access to memory, and modules
that decode, encode, import, export, operate on and show live data structures. Soul Angel,
which carries characters out of games into Soul City, is one of those angels.

An angel isn't only an interface for a person. It can export what it does as an importable
TypeScript module with a command-line wrapper, so programs and agents get the same screen
scraping, pattern recognition, input transformation, state machines, expect scripts,
testing and benchmarking, and snapshot setup and restore scripts. That's Reed's "applications as users of data" one level up: the application's abilities become data too, a module
anyone can use, not something you can only reach through its window.

Angels are also users of applications, the ones that were never designed to be used by
anything but a person at the screen: no API, no scripting, no accessibility support. An angel
reads their screens and works their controls the way a person would, and so gives them the
programming interface, and the accessibility, they never had.

Parts of this run in the Machine Room now, and the rest is the plan for making them one
system. There is one adapter interface for a machine: its clock in its own ticks, its screens
as pictures, its text ports, paced keyboard and pointer drivers, and its devices as event
sinks. The SPARCstation implements it today, and the other machines are to follow. One
program player, generic over that interface, runs YAML programs that wait for pictures or
console text, match output expect-style with regular expressions and captures, send input,
repeat steps, and take screenshots and snapshots. The Apple ][ has its own angel engine
already working in the page: it recognizes screens, answers prompts, and speeds up the
machine through the boring parts. Angels read emulated memory without side
effects, including a running ITS job's memory through its page tables. Input is recorded as
streams in each device's own dialect, with a patchbay to connect them, so a recording made on
one machine's device can be played into the same kind of device on another. The same code
runs from the command line: one command boots a SPARCstation into
SunOS, starts OpenWindows and Garnet, waits for the windows, and saves the snapshot the
website serves. Old software that was never meant to be scripted gets a high-level API by
running on an emulated machine with an angel wrapped around it.

The way to make an angel should be to show it what to do. Programming by demonstration
(Pygmalion, SmallStar, Cypher's Eager, and Richard Potter's Triggers at Maryland's HCIL,
which automated Mac applications by reading their pixels) always stalled on
generalization: turning one recorded run into a program that does the right thing next
time. A language model can now read a recording together with what was on the screen before
each action, and propose a readable program: which text is a parameter, what each step waited
for, which repetitions are loops. The person reads it, runs it against a snapshot, and
corrects it.

Screen angels come from that line of work. Morgan Dixon and James Fogarty's
[Prefab](https://doi.org/10.1145/1753326.1753554) (CHI 2010), at the University of
Washington, recovers an application's widgets from its pixels alone and adds behaviour to
programs without their source. Dixon also proposed a public exchange, run like Wikipedia,
where people would write, share and improve Prefab wrappers for each application. The
[collection of screen angels](skills/screen-angel/angels)
in git is meant to be that: one directory per machine, application or
task, anyone can fork it, and improvements come back as pull requests. Prefab and Triggers
inspired my aQuery proposal of 2013, a
jQuery-like selector and event library for the accessibility trees and pixels of desktop
applications
([the proposal and its history](sources)),
and aQuery became the design and implementation of Screen Angel: an Electron app whose native
extensions give it screen snapshots and video capture, and the platform's APIs for
accessibility, window management and desktop integration, all driven from TypeScript.
