+++
title = "It runs Doom (in a sandbox)"
date = 2026-12-31
description = "Every new system has to run Doom eventually. Here's how a 30-year-old C game ended up running on ThomOS, and why it was a better test than it sounds."
draft = true
+++

There's an unwritten rule that any new computer, operating system, calculator or smart fridge must eventually run Doom. On Boxing Day it was ThomOS's turn.

We called it Toom.

## Why bother?

Honestly? Because my best mate asked "does it run Doom?", half joking. Once someone asks that, you don't really have a choice.

It's also tradition. But it turned out to be a genuinely good test too. Doom needs almost everything an ordinary app needs: a window to draw in, the keyboard, a clock, and a file to read its levels from. If Doom works properly, a lot of other things probably will too.

It also gave me a chance to test something I care about: can a 30-year-old program written in C, with no idea that ThomOS exists, run on it safely?

## How it works

id Software released Doom's source code years ago under the GPL. There's a version called doomgeneric that's designed to be ported: you only have to write a handful of small functions for your system (draw a frame, read a key, sleep, read the clock, open a file) and the original game code does the rest.

ThomOS programs are written in Rust, and Doom is C, so it needed a small layer providing the basic C functions Doom expects, like memory allocation and string handling. That's it. The game itself is unchanged.

The important part is what Toom is allowed to do. It runs as its own isolated program, and ThomOS gives it exactly four things:

- a window from the desktop to draw into,
- the keys you press while its window is focused,
- the timer,
- read-only access to one file: the game data.

Nothing else. It can't see your other files, other programs' windows, the disk directly or anything else. If there were a bug in 30-year-old C code (and there almost certainly is one somewhere), the damage stays inside that one sandbox.

These days it's launched as a proper ThomOS app bundle, the first real app to use the app framework.

## The legal bit

The Doom engine is free software. The levels, sounds and graphics in the original game are not. I own the game, so I can play my copy, but it's never committed to the repository or built into anything shared. The automated tests use Freedoom instead, a free replacement for Doom's game data made by volunteers.

## The first go

It booted, it played, and it was sluggish. QEMU was emulating every instruction in software. Switching it to use the PC's hardware virtualisation (KVM) fixed that, after a bit of fiddling: my user wasn't allowed to use KVM, and QEMU's default CPU model asked for an AMD-only feature my Intel chip doesn't have.

The other problem was more interesting. Every so often a direction would stick: let go of the left arrow and you'd keep turning. That's the classic symptom of a lost "key released" event. The game thought the key was still held because the message saying otherwise never arrived.

The fix was in ThomOS's keyboard path, not in Doom, which means every future app gets it. Then the independent review found a subtler version of the same bug: under heavy load, a "release everything" message could be overtaken by a key press that came after it, so Shift could appear to still be held for the next letter. That's fixed too, with tests for exactly those cases.

## The result

My registered copy of Doom, in a window on my lake wallpaper, with the ThomOS title bar along the bottom saying "Toom · built in", and a desktop icon I'm unreasonably pleased with. I played through the first two levels. My kills were respectable. My time was not. We don't talk about the secrets.

It doesn't have sound yet, because ThomOS doesn't have a sound driver yet. That's coming.

It's a silly milestone, but I'm proud of it. A month earlier, this operating system couldn't draw a rectangle.

Tom
