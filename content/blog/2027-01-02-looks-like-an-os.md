+++
title = "It's starting to look like an OS"
date = 2027-01-02
description = "The real login, the desktop design, three layouts and a Settings app: what ThomOS looks like now, and why it looks that way."
draft = true
+++

<!-- TOM: set the date when you publish. Screenshots go where the SCREENSHOT notes are; put the files in static/ and replace each note with ![description](/filename.png). -->

For most of December, ThomOS worked but didn't look like much. It booted, it read files from a disk, it ran Doom. But it looked like a test program, because it was one. This week that changed: it got its real design.

<!-- SCREENSHOT 1: the login screen with the ensō and wordmark -->

## The login

The first thing you see is the lake, my ensō and the ThomOS wordmark fading in. Press a key and it takes you to the desktop.

Along the very bottom of the screen is a thin strip that no app can draw over. It's drawn by the kernel itself, the trusted core of the OS, not by the desktop. It shows which app you're really talking to and whether the machine is locked. If an app tried to fake a login prompt or pretend to be something else, the strip would give it away. It's a small thing on screen, but a lot of the design rests on it.

Lock works properly now too. It takes you back to the login, like Windows does, rather than just hiding the screen.

## The desktop

<!-- SCREENSHOT 2: the desktop in the ThomOS layout, with a window or two open -->

What I wanted from the default layout was something that feels unique to ThomOS, but is still instantly recognisable and easy to use. You should be able to sit down at it for the first time and know what to do: a taskbar, windows, a menu button. The differences are in the details, not in anything you'd have to learn.

Some of those details are a bit unusual, so here's the thinking:

- **Window controls along the bottom.** Each window's title bar sits at its bottom edge, with one small icon at the bottom right that opens up into minimise, maximise and close. The controls you use most end up near the taskbar, where your pointer already is.
- **The ensō.** The brush circle is my artwork, and it's in the taskbar as the main menu button. In Zen it stands for a moment of clarity, and also for imperfection. It felt right for this.
- **The lake.** Also my artwork. I wanted something calm to sit behind everything.
- **Glass.** Panels and windows blur what's behind them, so the desktop feels layered rather than flat.

## Three layouts

<!-- SCREENSHOT 3: the same desktop in Panes and in Raincoat, side by side -->

Not everyone wants their window controls at the bottom. So ThomOS has three complete layouts, and you can switch between them in Settings:

- **ThomOS**, the default: title bars along the bottom, the taskbar at the bottom.
- **Panes**: title bar on top, controls top right. If you've used Windows, you'll feel at home.
- **Raincoat**: controls top left, a dock, and the app's menus in a bar across the top of the screen. You can probably guess the inspiration.

The layouts copy where things go, not anyone's icons, fonts or logos. And each one is just data the OS reads, never code, so a theme can't hide or restyle the trusted parts like the kernel strip and the lock.

<!-- If #408 has merged by the time you publish, add: Each layout is getting its own version of the lake, recoloured to match, and you'll be able to choose your own picture as the wallpaper. -->

## Settings

<!-- SCREENSHOT 4: Settings open on the appearance page -->

There's a Settings app now. For the moment it mostly covers appearance: the layout, and things like reduced motion. Settings can't be saved to disk yet. That comes with the next big piece of work, the storage that the layered unlock is built on.

## And yes, it still runs Doom

<!-- SCREENSHOT 5: Toom running in a window on the new desktop -->

Toom (my Doom build) now opens from the desktop as a proper app, in its own sandboxed window, on the new design.

## What's still rough

- It still only runs in a virtual machine. Getting it onto real hardware is next on the list.
- Some things are still on the way: a clock in the taskbar, double-click to open like Windows (at the moment one click opens things), and being able to move icons around on the desktop.
- None of this is a security claim. The design is built around security, but nothing counts until people who do this professionally have reviewed it.

Next up is the layered unlock itself, the part I'm most excited about. That post will take some care, because the honest version is as much about what it doesn't protect against as what it does.
