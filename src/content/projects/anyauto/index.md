---
title: AnyAuto
subtitle: Phone apps on the Android Auto screen
tagline: "Puts ordinary phone apps on the Android Auto screen: a browser, a video app, Settings or anything else with an icon."
description: "AnyAuto: a free, open-source Android app that runs ordinary phone apps on the Android Auto car screen, with touch, rotary knob and touchpad control. No root."
tags: [Android, Android Auto, Open source]
card: featured
group: open-source
order: 1
repo: GitMag/AnyAuto
stack: [Java, Android SDK, Android for Cars App Library, Shizuku, AIDL, OpenGL ES]
accent: "#1f5ce6"
why: "Android Auto only shows apps made for it. I wanted any app on the car screen, without rooting the phone or a computer in the car."
diagram:
  inputs:
    - "Car screen: taps, drags, flings, pinches"
    - "Rotary knob or touchpad"
    - "Any phone app with an icon"
  core:
    - "Car app (Android for Cars App Library)"
    - "Shizuku service: a car-sized virtual display"
    - "Gestures back into touches"
    - "OpenGL compositor"
  outputs:
    - "The app on the car screen"
    - "Navigation bar and keyboard in the car"
    - "Try preview on the phone"
history:
  - { date: "2026-11-09", rev: "0.3", change: "First release: phone apps on a car-sized virtual display, drawn onto the Android Auto screen, with touches sent back." }
  - { date: "2026-11-09", rev: "0.4", change: "The keyboard opens on the car screen; apps use the whole screen." }
  - { date: "2026-11-10", rev: "0.5", change: "Portrait-only apps stay upright and taps land where you tap." }
  - { date: "2026-11-10", rev: "0.6", change: "Edge-to-edge full screen; on phones that allow it, the phone can be locked while the car screen runs." }
  - { date: "2026-11-11", rev: "0.7", change: "Fix for phones that kept turning their screen back on." }
  - { date: "2026-11-12", rev: "0.8", change: "A navigation bar beside the app (Back, Apps, Keyboard, Close, Hide) and an update check when the app opens." }
  - { date: "2026-11-13", rev: "0.9", change: "A pointer for cars with a rotary knob or a touchpad instead of a touch screen." }
  - { date: "2026-11-16", rev: "0.10", change: "Works with Shizuku forks that use their own package name." }
application: "Parked at a charger: open the browser or a video app on the car's own screen, and close it from the bar before you drive off."
specs:
  - { label: Platform, value: "Android app for Android Auto, Android 10 or newer" }
  - { label: Needs, value: "Shizuku; no root, no computer in the car" }
  - { label: Input, value: "Touch screens, rotary knobs and touchpads" }
  - { label: Licence, value: "GPL-3.0" }
  - { label: Status, value: "Released, in development" }
  - { label: Built, value: "2026" }
links:
  - label: Download the APK
    url: https://github.com/GitMag/AnyAuto/releases/latest
  - label: Source on GitHub
    url: https://github.com/GitMag/AnyAuto
  - label: Support on Ko-fi
    url: https://ko-fi.com/forsblomdev
code: https://github.com/GitMag/AnyAuto
images:
  - src: ./01-car-app.png
    alt: "A browser on the Android Auto screen through AnyAuto, with AnyAuto's bar at the left: Back, Apps, Keyboard, Close and Hide."
    frame: car
  - src: ./02-car-video.png
    alt: "A video full screen on the car screen, with the bar beside it. Video: Big Buck Bunny, © Blender Foundation, CC BY 3.0."
    frame: car
  - src: ./03-car-dashboard.png
    alt: "An early version in Android Auto's dashboard: the browser in the large card, the media card beside it."
    frame: car
  - src: ./04-phone-home.png
    alt: "AnyAuto on the phone: Shizuku is running and seven apps are chosen for the car, each with a Try button."
    frame: phone
  - src: ./05-phone-picker.png
    alt: "Choose apps: a search field, the apps in the car ticked and the other apps below."
    frame: phone
  - src: ./06-phone-try.png
    alt: "Try: an app at car size on the phone, with the same gestures as in the car and a rail with Close, Direct, Card and Back."
    frame: none
---

## The problem

Android Auto shows only apps built for it, and only a few kinds: navigation, media, messaging and a handful more. A
browser, a video app or the phone's own Settings never reach the car screen, even when the car is parked.

## What it does

- Choose the apps for the car on the phone. In the car, AnyAuto shows them in a grid: tap one and it opens on the
  whole screen, or in the dashboard card next to the map.
- A slim bar beside the app has Back, Apps, Keyboard, Close and Hide. The keyboard opens on the car screen, and
  Hide gives a video the full width.
- Cars without a touch screen get a pointer: push the rotary knob or slide on the touchpad to move it, press to
  click, push past an edge to scroll.
- Try shows an app at car size on the phone, with the same gestures, before you are in the car.
- No root, no account and no analytics. The only thing it does online is check GitHub for a new version when you
  open it, and that can be turned off.

## How it's built

- AnyAuto is a car app on Google's Android for Cars App Library, which gives it a surface to draw on in the car.
  Its second half runs in Shizuku with the shell user's rights, which it needs to create a trusted virtual display
  that other apps can open on, and to send input to it.
- The display draws straight into Android Auto's surface through OpenGL, with no video encoding in between.
- Android Auto hands a car app gestures, not raw touches: a tap point, scroll distances, flings and pinch steps.
  AnyAuto turns them back into touches for the app, and draws its own pointer for knobs and touchpads.
- Phones differ. On some, the virtual display sleeps with the phone, so AnyAuto keeps the phone awake with only its
  own screen off, and backs off on phones that fight that.
- Built with the plain Android SDK tools and one build script, no Gradle. Tested on Android 14 and 17 emulators and
  on Google's desktop head unit with a real phone. Updates install through [UnknownAuto](/projects/unknownauto/),
  so Android Auto keeps accepting the app.
