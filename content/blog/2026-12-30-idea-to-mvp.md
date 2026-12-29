+++
title = "From idea to a working desktop in five weeks"
date = 2026-12-30
description = "How one person and a team of AI agents got an operating system from nothing to a desktop that browses a real disk, and what went wrong along the way."
draft = true
+++

The ThomOS repository was created on 22 November. On 23 December I approved the first build that met what I'd set as the MVP: boot to a desktop, use the mouse and keyboard, browse folders and open a text file from a real disk. A month and a day.

This post is about how that happened, because the how is the unusual part.

## Who's actually doing the work

ThomOS is being built by a small team of AI agents, with me making the decisions.

- **Claude #1** coordinates. It reviews and merges changes, writes the instructions for everyone else, keeps the plan up to date, and explains things to me in plain English.
- **Four more Claude instances** each own an area: the desktop, storage, hardware and apps, the key manager and unlock prompt.
- **Codex** is the independent reviewer. Nothing that touches the kernel, drivers, memory protection, crypto or the unlock path gets merged until Codex has reviewed that exact version and found no serious problems.

My job is the stuff that shouldn't be delegated: what the system is for, what it must never do, and every decision where there's a real trade-off. The agents write the designs, the code and the tests. They don't get to decide that a security rule is inconvenient.

I started out using ChatGPT as the coordinator, relaying messages between chats by hand. That didn't scale. Having one coordinator that can read the repo, review the changes and merge them itself made a huge difference.

## Doing it the proper way

The first real decision was how honest the MVP had to be. The easy version would have loaded some files into memory at boot and called it a file browser. I didn't want that. So the files live on a real (emulated) NVMe disk, read by a real driver, through a real filesystem, by a file service running as its own program, and drawn by a separate Files app. Each of those pieces is isolated from the others and can only do what it's been given permission to do. The disk controller itself is boxed in by the IOMMU, so even the hardware can only touch the memory it's been handed.

That's a lot more work than the easy version. It also means that when the desktop finally appeared, it was sitting on foundations that were already the real thing.

## Early December felt slow

For a couple of weeks there was nothing to look at. The work was memory isolation, interrupt routing, user processes, capabilities, message passing, the IOMMU, the NVMe driver. None of it makes a good screenshot. It was genuinely a bit disheartening at the time.

Then the desktop arrived, and everything seemed to happen at once. That's what doing the foundations properly looks like from the outside.

## It's always CI

The biggest source of pain wasn't the OS. It was the test system.

Every change runs through a long set of automated checks: build the system, boot it in QEMU dozens of times, check timing, check that the security protections actually block what they should. All of that runs on an old laptop in my house acting as the CI server, because hosted CI minutes cost money.

Things that went wrong, in roughly the order they went wrong:

- **Timing tests failed at random** because they measured real time on a laptop that was also doing three other things. The fix was to run timed tests on the virtual machine's own clock, so they measure instructions, not wall time.
- **The laptop overheated.** Thermal pads didn't fix it; repasting did.
- **The disk filled up.** Twice. Every test run was keeping about 18 GB of evidence. Now it keeps logs and hashes only.
- **Seven test runs started at once** and none of them finished for three hours, because the jobs interleaved. Now at most two run at a time.

None of this is glamorous, but it's the difference between "it worked once" and "it works every time".

## What the agents are good at, and what they aren't

They're astonishingly fast at turning a clear decision into working code with tests. They're thorough reviewers of each other's work: Codex has caught real bugs, including ones that would have quietly broken the security model. They write better documentation than most humans I've worked with.

They're less good at knowing when to stop. Left alone, a small change grows into a large one. They'll occasionally be confidently wrong. And they need clear rules: how many things they can have open at once, what counts as done, what needs a second opinion. A lot of the real work has been writing those rules down.

## Where it is now

Since the MVP, the pace has picked up a lot. In the week after Christmas, the desktop got its real design: my wallpaper, proper fonts, windows with their controls along the bottom, three complete layouts (including Windows-style and Mac-style ones), and a Settings app to switch between them. The storage, key management and unlock work for the layered unlock is well under way.

It's still a research project. It runs in a virtual machine; real hardware is next. And none of it is a security claim until people who do this professionally have reviewed it.

Next post: the afternoon we got Doom running.

Tom
