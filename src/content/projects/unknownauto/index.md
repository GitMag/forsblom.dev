---
title: UnknownAuto
subtitle: Sideloaded apps that Android Auto accepts
tagline: "Installs a self-built or sideloaded Android Auto app so that the car runs it, on the phone alone, free and open."
description: "UnknownAuto: a free, open-source Android tool that installs self-built or sideloaded Android Auto apps so the car accepts them. On the phone, no computer."
tags: [Android, Android Auto, Open source]
card: featured
group: open-source
order: 2
repo: GitMag/UnknownAuto
stack: [Java, Android SDK, Shizuku, AIDL]
accent: "#2f8a3e"
why: "Android Auto refused a car app I had built myself, and the only fix was a paid, closed tool. So I made a free, open one."
diagram:
  inputs:
    - "APK or XAPK file"
    - "Shizuku: the shell user's rights"
    - "Root, optional"
  core:
    - "Preflight: version and signing key"
    - "Install through Android's own installer"
    - "Result check: will Android Auto accept it?"
    - "Retry the other way, remembered per phone"
  outputs:
    - "An install Android Auto accepts"
    - "Details log for bug reports"
history:
  - { date: "2026-10-29", rev: "1.0", change: "First release: installs an app the way Android Auto requires, through Shizuku, on the phone alone." }
  - { date: "2026-10-30", rev: "1.1", change: "Works on more Android 17 builds: tries the other way and remembers it per phone; clearer results." }
  - { date: "2026-11-02", rev: "1.2", change: "Works on Android 14 and older." }
  - { date: "2026-11-02", rev: "1.3", change: "A Ko-fi link, and a step-by-step Shizuku guide in the README." }
  - { date: "2026-11-07", rev: "1.5", change: "XAPK bundles; multi-APK bundles get the full mark on rooted phones." }
  - { date: "2026-11-12", rev: "1.6", change: "Works on phones without Google's package installer, and past third-party installer apps." }
application: "You have built a car app, or got one from its developer: load the APK, tap Install once, and it is in Android Auto on the next drive."
specs:
  - { label: Platform, value: "Android app, Android 8 or newer; on the phone alone from Android 11" }
  - { label: Needs, value: "Shizuku; root only for multi-APK bundles" }
  - { label: Installs, value: "APK and XAPK files" }
  - { label: Licence, value: "MIT" }
  - { label: Status, value: "Released, maintained" }
  - { label: Built, value: "2026" }
links:
  - label: Download the APK
    url: https://github.com/GitMag/UnknownAuto/releases/latest
  - label: Source on GitHub
    url: https://github.com/GitMag/UnknownAuto
  - label: Support on Ko-fi
    url: https://ko-fi.com/forsblomdev
code: https://github.com/GitMag/UnknownAuto
press:
  - outlet: Android Authority
    title: "Android Auto can run sideloaded apps for free with this new tool"
    url: https://www.androidauthority.com/android-auto-unknownauto-tool-3730284/
    date: "2026-10-30"
    top: true
  - outlet: Sammyfans
    title: "Android Auto users get a free way to run apps outside Play Store"
    url: https://www.sammyfans.com/2026/10/31/android-auto-users-get-a-free-way-to-run-apps-outside-play-store/
    date: "2026-10-31"
  - outlet: BornCity
    title: "Android Auto: UnknownAuto bringt unbegrenztes Sideloading kostenlos ins Auto"
    url: https://borncity.com/news/android-auto-unknownauto-bringt-unbegrenztes-sideloading-kostenlos-ins-auto/
    date: "2026-10-31"
    language: German
  - outlet: Everyeye
    title: "Come installare app su Android Auto senza passare dal Play Store: c'è un tool open source"
    url: https://auto.everyeye.it/notizie/come-installare-app-android-auto-passare-play-store-e-tool-open-source-909445.html
    date: "2026-11-03"
    language: Italian
  - outlet: How-To Geek
    title: "This tool finally lets me use sideloaded apps in Android Auto"
    url: https://www.howtogeek.com/this-tool-finally-lets-me-use-sideloaded-apps-in-android-auto/
    date: "2026-11-27"
    top: true
images:
  - src: ./01-installed.png
    alt: "UnknownAuto after an install: AnyAuto is installed and Android Auto will accept it; the details show which installer started it and that the Play mark is there."
    frame: phone
  - src: ./02-confirm.png
    alt: "Install: Android's own installer asks once, Do you want to install this app?"
    frame: phone
  - src: ./03-details.png
    alt: "Show details on an Android 17 build that drops the mark when the shell starts the installer: UnknownAuto tries the other way once, and the second install has it."
    frame: phone
---

## The problem

Android Auto runs an app built with Google's Car App Library only when Android has recorded it as installed from
Google Play. Install the same app from a file or from a computer and Android Auto quietly ignores it. Developers
testing their own car apps, and people using car apps that aren't on Play, had a paid closed tool or nothing.

## What it does

Load an APK or an XAPK bundle, tap Install and confirm once in Android's own installer. A banner then says whether
Android Auto will accept the app. Everything happens on the phone: no computer, no account, no internet and no
analytics.

Before it installs, it checks for a downgrade or a different signing key, which would fail anyway. Show details has a
log of the install to paste into a bug report.

## How it's built

- Android records where an app came from only when it is installed. UnknownAuto uses Shizuku, which has the same
  shell rights as a computer's adb, to drive Android's own package installer so that the install counts as one from
  Google Play.
- Android builds differ. Some Android 17 builds keep the mark only when UnknownAuto starts the installer itself, and
  Android 14 and older refuse an install the shell starts. When an install comes out without the mark, UnknownAuto
  tries the other way and remembers which one works on that phone.
- Most fixes started as bug reports on GitHub from phones I don't have. Each fix was tested on Android 14 and 17
  emulators before the release.
- About 2,500 lines of Java, built with the plain Android SDK tools, no Gradle. MIT licence.
