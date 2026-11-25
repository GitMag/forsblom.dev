---
title: Raha
subtitle: Spending tracker
tagline: Every bank transaction sorted into categories, per pay period, and how much is left to spend before payday.
description: "Raha: a private spending tracker that syncs bank accounts, sorts transactions with rules and an AI model, splits shared costs and projects savings goals. Security first."
tags: [Web app, PWA, Security]
card: small
group: web
order: 3
stack: [TypeScript, Node.js, React, TanStack Query, Hono, SQLite, Vite, vitest, Playwright, PWAs]
accent: "#0d6a48"
why: "I wanted to know what I can spend this month and still reach my savings goal, without handing my bank statements to someone else's app."
diagram:
  inputs:
    - "Bank accounts over PSD2"
    - "Banks' statement files"
    - "Expected pay and planned one-offs"
  core:
    - "Ledger: bank and file rows merged without duplicates"
    - "Rules, then an AI model for unknown merchants"
    - "Shared-cost matching"
    - "Pay-period projection"
  outputs:
    - "Left to spend until payday"
    - "Goals: on track or not"
    - "Review list of uncertain rows"
history:
  - { date: "2026-11-20", rev: "A", change: "Security base (Unix socket, PIN, strict CSP), the ledger, categories with rules and the AI categoriser." }
  - { date: "2026-11-20", rev: "B", change: "Bank sync over PSD2, goals and their projection, the web app; security review and fixes." }
  - { date: "2026-11-20", rev: "C", change: "Statement file import with a preview and undo; accounts for spending, savings and shared bills; one choice categorises every similar row." }
  - { date: "2026-11-21", rev: "D", change: "Search and filters, own estimates per category, one-off payments left out of the averages." }
  - { date: "2026-11-23", rev: "E", change: "Shared costs: a friend's MobilePay payment is matched to the purchase it pays half of." }
application: "Before a weekend out: the overview says 61 € a day is left until payday if the savings goal is to stay on track."
specs:
  - { label: Platform, value: "Installable web app (PWA) on a home server" }
  - { label: Data, value: "Bank sync over PSD2 a few times a day, statement files" }
  - { label: Access, value: "Its own Tailscale node and a Unix socket, a PIN on top" }
  - { label: Storage, value: "One SQLite file" }
  - { label: Languages, value: "Finnish, English" }
  - { label: Status, value: "In daily use" }
  - { label: Built, value: "2026" }
code: private
images:
  - src: ./01-overview.png
    alt: "The overview with a made-up bank: what is left to spend until payday, per day, the limit that keeps the savings goal on track, and transactions waiting for a category."
    frame: phone
  - src: ./02-transactions.png
    alt: "Transactions by day with their category and account; pending card payments are marked."
    frame: phone
  - src: ./03-category.png
    alt: "A transaction opened: its category came from a rule, the choice reaches 56 similar transactions, and suggested categories are on top."
    frame: phone
  - src: ./04-goals.png
    alt: "A savings goal on track: the projected balance month by month against the goal, and the most that can be spent per pay period."
    frame: phone
---

## The problem

Bank apps show what went out, not what is left to spend this month if I want to reach a savings goal. The trackers that
can answer that want my bank login and every statement on their servers.

## What it does

- Syncs the bank accounts a few times a day over PSD2 and imports the banks' statement files, without duplicates.
- Sorts every transaction into a category: rules first, then an AI model for merchants no rule knows. Uncertain answers
  wait in a review list, and one choice reaches every similar transaction, past and future.
- Pay periods run from payday to payday. The overview shows what is left to spend until the next payday, per day, so
  that the savings goal stays on track.
- Goals are projected from the money on the accounts now, the expected pay, the usual spending and planned one-offs.
- Shared costs: when a friend pays back half of a purchase with MobilePay, the payment is matched to that purchase, so
  only my share counts as spending.

## How it's built

- Security comes first, because it holds every bank statement. It listens only on a Unix socket behind its own Tailscale
  node, with a PIN session on top of the Tailscale sign-in, a strict Content Security Policy, no transaction data in the
  logs, and secrets that only the service can read.
- The AI model sees only the merchant name, a short message and the amount in whole euros, never the account or the
  balance. Account numbers, references, card numbers, e-mail addresses, phone numbers, street addresses and private
  people's names are replaced first, and requests go only to providers that don't keep the data. Anyone can send a
  payment with any message, so the message and the model's answer are both handled as untrusted text.
- A threat model and an adversarial security review came before the first deploy. The statement file import got its own
  review, with hostile test files.
- Hono, React and SQLite in one Node process, with six runtime dependencies. Money is whole cents. Over 1,200 tests, and
  end-to-end flows on a headless phone against a mock bank.
