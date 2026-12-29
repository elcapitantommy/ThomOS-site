+++
title = "Running a studio where every employee is an AI"
date = 2026-12-29
description = "How ThomOS is being built: one person making the decisions, and a team of AI agents writing, reviewing and testing the code."
draft = true
+++

People keep asking the obvious question, so here's the answer: yes, AI writes the code for ThomOS. Almost all of it. What I want to explain is what that actually looks like day to day, and what my job is in it.

## The director

The closest comparison I've got is a film director. A director doesn't build the sets, operate the cameras or play a character. But the vision is theirs, and every decision that shapes the film goes through them.

That's my role. I decide how the OS works logically, and a lot of the time that means solving problems: what should happen when you lock the screen, what an app is allowed to see, what the desktop should feel like when you sit down at it. I question architectural choices when they don't sit right. I set the standards the work has to meet. And I shape the personality of the OS, from the wallpaper to the way windows open to what it refuses to do.

The agents do the building. I decide what gets built, and whether it's good enough.

## The team

Right now there are several AI agents, each with its own lane:

- **A coordinator**, which reviews and merges finished work, keeps the plan up to date and turns my decisions into instructions for everyone else.
- **Builders**, each owning an area: the desktop and login, storage and the kernel, hardware and apps, and the key manager for the unlock system.
- **An independent reviewer**, a different AI from a different company, whose job is to try to break the security-critical work. If it finds a serious problem, nothing merges until that's fixed.

They don't talk to each other directly. They share the code repository and a running state log, where each one writes down what it did, what it ran, what failed and what comes next. When an agent starts a session, it reads the log first. That log is the handover, not anyone's memory of a chat.

The reviewer being from a different company is deliberate. If the same model writes the code and checks it, it can share the same blind spots. A second opinion from something that thinks differently has caught real bugs, including one this week where a replaced app could inherit permission meant for the app it replaced.

## Testing

Every change runs through a test suite on a self-hosted CI machine, which is an old laptop on my desk. It boots ThomOS in virtual machines over and over, deliberately breaks things to check the breakage gets caught, and only then gives the work a green light. Nothing merges without that green light, and nothing security-related merges without the reviewer's sign-off on the exact version being merged.

That laptop has had a harder month than I have. It overheated and needed repasting. It filled its own disk. At one point seven test runs started at once and none of them finished for three hours. It now runs with its fans managed by a script, upside down, with the bottom cover off.

## The management problems

Here's the bit I didn't expect. I'm running a software studio where all the employees are AI, nobody gets paid, and somehow I'm still dealing with management problems.

- **Usage limits are the new sick days.** Each agent runs on an account with a usage allowance. When one runs out, that lane stops until it resets, and the work has to be handed over or wait.
- **People step on each other's toes.** Two agents finish work that touches the same files, one lands first, and the other has to redo its testing against the new version.
- **Things get lost in translation.** An agent will occasionally ask for a decision I've already made, or act on an old instruction. The state log exists mostly to stop that.
- **Somebody has to keep the night shift going.** Agents check in on a schedule overnight, so work keeps moving while I'm asleep. Then I wake up to a queue of things that need me.
- **Morale is mine to manage.** Early to mid December, lots was happening but very little was visible. That was disheartening. Then the foundations were done and things started landing every day.

## What it isn't

It isn't me typing "make me an operating system" and waiting. Every part of the design has been argued over. Plenty of proposals have been sent back. Some decisions took several rounds before they were right.

It also isn't a security claim. AI-written code needs the same scrutiny as any other code, arguably more. The plan is for people who do this professionally to review the security-critical parts before ThomOS claims to protect anyone. Until then, it's a research project, and I'll keep saying so.

## Why do it this way

Because one person couldn't build an OS like this otherwise. Not in a lifetime. This way, the bottleneck is my decisions, not my typing speed.

And it turns out the decisions are the interesting part.
