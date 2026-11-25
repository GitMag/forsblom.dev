---
title: koti
subtitle: TV home screen
tagline: "The home screen of my living-room TV PC: every app and game on one game controller, with my phone as the remote."
description: "koti: a home screen for a Linux TV PC, with apps, Spotify and YouTube on one game controller, its own volume and Bluetooth, and a phone remote. Qt, C++ and Python."
tags: [Linux, Qt, TV]
card: featured
group: home
order: 1
stack: [Python, C++, Qt Quick (QML), KDE Plasma (KWin), Wayland, PipeWire, BlueZ, libmpv, React, TypeScript]
accent: "#d9861c"
why: "I wanted the TV PC to work like one device from the couch: one controller for everything, and no desktop in sight."
backdrop: ./00-visualizer-poster.jpg
diagram:
  inputs:
    - "Game controllers, read from the kernel"
    - "Phone remote over a WebSocket"
    - "Bluetooth headphones' buttons"
  core:
    - "koti service (Python): apps, pads, windows"
    - "Home screen (C++ and Qt Quick)"
    - "Side menu as a layer-shell overlay"
    - "Volume, Bluetooth and media players"
  outputs:
    - "The TV: home screen and apps"
    - "Admin page on the phone"
    - "Sound on the TV or on headphones"
history:
  - { date: "2026-10-25", rev: "A", change: "Home screen of app tiles, game controllers read directly, emulator controller layouts; Spotify on the TV through the official app." }
  - { date: "2026-10-26", rev: "B", change: "Full-screen music visualizer with synced lyrics." }
  - { date: "2026-10-27", rev: "C", change: "Admin page on the phone, with a Wake button from outside the home." }
  - { date: "2026-11-07", rev: "D", change: "Native Qt home screen; putki, the YouTube app." }
  - { date: "2026-11-11", rev: "E", change: "Bluetooth page; Spotify as a native app with Home, playlists and the DJ." }
  - { date: "2026-11-12", rev: "F", change: "Volume on the controller and the phone; Steam games as their own tiles." }
  - { date: "2026-11-15", rev: "G", change: "YouTube channel pages with banner and About." }
application: "On the couch: pick Spotify with the stick, turn it up with PS + ▲, switch to YouTube from the side menu and put the PC to sleep from the same menu."
specs:
  - { label: Platform, value: "Linux TV PC (KDE Plasma on Wayland)" }
  - { label: Control, value: "Any game controller, the phone, or Bluetooth headphones' buttons" }
  - { label: Apps, value: "Spotify, YouTube, films, evening scenes, retro games and Steam, each from a small app file" }
  - { label: Status, value: "In daily use" }
  - { label: Built, value: "2026" }
code: private
video:
  src: /media/spotify-visualizer.mp4
  poster: ./00-visualizer-poster.jpg
  caption: "The music visualizer of the Spotify app in motion: the cover and its record, then the lyrics in time with the music over the album backdrop, and back to the record."
  position: after
images:
  - src: ./01-home.jpg
    alt: "The home screen with Spotify in focus over its album-cover backdrop and the song playing; the apps along the bottom, the clock, and Controller layouts, Bluetooth and Sleep."
    frame: tv
  - src: ./02-volume.jpg
    alt: "Volume from the controller, anywhere: PS + ▲ shows the TV's volume at the right; ✕ mutes."
    frame: tv
  - src: ./03-spotify-home.jpg
    alt: "Spotify on the TV, with demo data: Home with the DJ, playlists and mixes, and the song playing in the bar at the bottom."
    frame: tv
  - src: ./04-spotify-playlist.jpg
    alt: "A playlist in the Spotify app: Play all or Shuffle, and the tracks at the right."
    frame: tv
  - src: ./05-putki-search.jpg
    alt: "putki, the YouTube app: search results as a grid to move through with the controller."
    frame: tv
  - src: ./06-putki-player.jpg
    alt: "The YouTube player with chapters; seek, chapters, comments and Watch later on the controller. Video: Sprite Fright, © Blender Foundation, CC BY 4.0."
    frame: tv
  - src: ./07-admin-remote.png
    alt: "The admin page on the phone, Remote: media keys, volume, a d-pad, touchpad and keyboard for the TV."
    frame: phone
  - src: ./08-admin-devices.png
    alt: "Devices: controllers and Bluetooth headphones, connected, paired or forgotten from the phone."
    frame: phone
  - src: ./09-admin-system.png
    alt: "System: the PC's load, memory, GPU, disk and temperatures, with its processes and services."
    frame: phone
---

## The problem

The TV PC runs Steam, emulators, Spotify and YouTube. Each has its own menus and its own idea of the controller, and
the Linux desktop shows through between them. I wanted one home screen and one controller for all of it.

## What it does

- A home screen of the apps, driven by any game controller. PS over an app opens a side menu: back to it, close it,
  switch to another app, Bluetooth or sleep.
- Volume from the controller anywhere (PS + ▲▼), whether the sound is on the TV or on Bluetooth headphones, whose own
  buttons play and pause.
- A Bluetooth page that pairs headphones and new controllers from the couch.
- An admin page on the phone: a remote with a touchpad and keyboard, the app files, services and the PC's state. From
  outside the home it is reached over a private network, with a Wake button.
- Apps of my own on it:
  - **Spotify**: a TV app built around the official Spotify app, with Home, playlists, the DJ, synced lyrics and a
    full-screen visualizer.
  - **putki**, a YouTube app for the TV: subscriptions, search, chapters, comments, casting from a phone and signing
    in on the TV.

## How it's built

- The koti service (Python) reads the controllers straight from the kernel and holds them while its own screens are
  open, so an app in the background never reacts to menu presses. It starts and watches the apps and brings their
  windows forward through KWin's scripting interface.
- The home screen is a native Qt Quick app in C++ and QML. Its side menu is a Wayland layer-shell overlay, so it sits
  above any full-screen app, games included.
- Each app is a small TOML file: the command, the tile art and how the controller maps. Emulator controller layouts
  are written into each emulator's own config.
- Spotify and putki are Qt apps of their own, with libmpv for video. Every app has a test harness that runs it in a
  hidden compositor, with demo data or signed out, without touching the TV: the screenshots here come from those.
- The admin page is React and TypeScript, served by the service behind a password.
