+++
title = "What ThomOS is, and why I'm building it"
date = 2026-12-20
description = "A security- and privacy-first operating system, written from scratch in Rust, built by one person and a team of AI agents."
+++

A month ago ThomOS was an idea. Today it boots in a virtual machine, reads files from a real (emulated) NVMe disk through its own driver and file service, each running as its own isolated program, and routes the mouse and keyboard to whichever window has focus. The first desktop is days away. It's still early and very experimental, but it's real, so it felt like the right time to start writing about it.

## What it is

ThomOS is an operating system for x86_64 PCs, written from the ground up in Rust. Not a Linux distro, not a fork of something else. The kernel, the drivers, the file service, the desktop, all of it is new.

The goal is simple to say and hard to do: an OS where security and privacy are the starting point, not something bolted on later.

In practice that means a few things:

- **Everything runs in its own box.** The disk driver, the keyboard driver, the file service, the desktop and every app are separate programs that can only do what they've been explicitly given permission to do. If one of them has a bug, it can't take the rest of the system with it.
- **Devices are boxed in too.** Hardware like the disk controller can read and write memory directly, which is a classic way in for attackers. ThomOS uses the CPU's IOMMU (Intel VT-d) so each device can only touch the memory it's been handed.
- **The disk shouldn't give anything away.** The bit I'm most excited about is what I'm calling the layered unlock: one machine, more than one passphrase, and a disk designed so that nobody can prove what's on it beyond what you choose to show. More on that in a later post, along with the honest list of what it doesn't protect against.

## Why build a whole OS?

Because the things I care about are hard to retrofit. Most operating systems were designed decades ago, when "every program can see everything" was normal. You can add sandboxes and permissions on top, and they do, but the foundations still assume trust that isn't there.

Starting from scratch means the isolation is the design rather than an add-on. It also means I get to make decisions that existing systems can't, like a disk that constantly rewrites its free space on a fixed schedule so that real activity can't be picked out from the noise.

## How it's being built

This is the unusual part. ThomOS is being built by me directing a team of AI agents: several Claude instances each working on their own area (kernel, storage, desktop, hardware), and Codex reviewing every change to security-sensitive code before it goes in. I make the design decisions and set the rules, the agents write and test the code, and nothing touching the kernel, drivers, crypto or unlock path is merged without an independent review.

It's been fascinating, frustrating and occasionally hilarious. I'll write about that properly too, including what went wrong. (Mostly CI. It's always CI.)

## What it isn't, yet

To be clear: ThomOS is a research project. It isn't ready for real data, and nothing here is a security claim until it's been reviewed by people who do this for a living. Where something is designed but not yet proven, I'll say so.

If that sounds interesting, there's an RSS feed, and the next post will cover how it's being built, and the first desktop.

Tom
