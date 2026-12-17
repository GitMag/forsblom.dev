# Editing the site

All text and images are in `src/content/`. You never need to touch code to change what the site says.

| What you want to change | File |
| --- | --- |
| Home page intro, the "currently" lines, page title, footer links | `src/content/site.yaml` |
| The project sections (Open source, At home, Web apps): names, order, intro lines | `groups:` in `src/content/site.yaml` |
| The line over the small cards on the home page ("Four more apps on one stack. …") | `strip:` of that section in `groups:` |
| What Google and link previews show for the home, projects and CV pages | `seo:` in `src/content/site.yaml` |
| Your photo | `src/content/photo.jpg` (a portrait, about 4:5); `photo:` and `photoAlt:` in `site.yaml` |
| The photo in the CV PDF | `src/content/photo-cv.jpg`; `cvPhoto:` in `site.yaml` (leave out to use the same photo) |
| About / CV page (and the CV PDF, which is made from it) | `src/content/cv.yaml` |
| A project's text, tags, links or screenshots | `src/content/projects/<name>/index.md` |

## Publishing a change

1. Edit the file. In the browser, open the file on GitHub, press the pencil icon, edit and **Commit changes** to `main`.
   This works on a phone too. Or edit locally and `git push`.
2. GitHub Actions checks and publishes the site. After about a minute, the change is live on forsblom.dev.
3. If a check fails, the live site stays as it was. The **Actions** tab on GitHub shows the red run, and its log names
   the file and line (see "When the build fails" below).

To see a change before publishing: `npm install` once, then `npm run dev` and open http://localhost:4321.

## Projects

Each project is a folder: `src/content/projects/<name>/` with `index.md` and its images. The folder name is the
address: `projects/sali/` → forsblom.dev/projects/sali/.

The top of `index.md`, between the `---` lines, holds the settings:

```yaml
title: Sali                     # the name
subtitle: Gym tracker           # a few words under the name
tagline: A gym tracker for …    # one sentence, shown on the cards
description: "Sali: a gym …"    # what Google shows (120–160 characters); left out = the tagline
tags: [Web app, PWA]            # small labels
card: featured                  # featured = a full entry on the home page; small = a small card in the strip
                                # under its section's full entries (see "Home page and projects page" below)
group: web                      # the section it's listed in: an id from `groups:` in site.yaml
order: 3                        # position inside its section, smallest first (the small cards come after the
                                # featured ones, in their own order)
repo: GitMag/AnyAuto            # optional: a public GitHub repo; stars, downloads and releases are fetched by the
                                # build (see "GitHub numbers" below)
stack: [TypeScript, React]      # technologies; a CV skill with the same name links here
accent: "#0e8a7a"               # the app's own colour: markers, bands and screenshot panels
why: "I wanted …"               # why you built it, in your own voice; shown as a quote on the project page and
                                # instead of the tagline on the home and projects lists
backdrop: ./01-map.png          # optional: a picture for the project's colour field
diagram:                        # the block diagram: what goes in, what does the work, what comes out
  inputs: ["Phone", "Invite links"]
  core: ["Hono API", "SQLite"]
  outputs: ["Installable web app"]   # short labels (up to ~6 words) look best in the boxes
history:                        # revision history; write it oldest first, the page shows it newest first
  - { date: "2026-10-18", rev: "A", change: "First version." }
application: "Between sets: …"  # "Typical application": one sentence about the app in real use
specs:                          # the spec table on the project page, in this order; the home page entry shows
  - { label: Platform, value: "Installable web app (PWA)" }   # four rows of it (see below)
  - { label: Status, value: "In use" }
links:                          # buttons, optional
  - label: Open Parkki
    url: https://parkki-tampere.pages.dev/
code: private                   # or the URL of the public code, e.g. https://github.com/GitMag/x
press:                          # optional: articles about the project, shown on its page; the outlets also go in the
  - outlet: Android Authority   # home page's "Featured in" line
    title: "The article's headline"
    url: https://…
    date: "2026-10-30"
    language: Italian           # only when it isn't in English
    top: true                   # optional: named before the others in the "Featured in" line
images:                         # optional; the first one is the card picture and the cover's product shot
  - src: ./01-train.png         # a file in the same folder
    alt: What the picture shows, in one sentence.
    frame: phone                # phone, tv, car, browser or none
video:                          # optional: a short muted clip, shown first on the page
  src: /media/clip.mp4          # the file goes in public/media/
  poster: ./00-poster.jpg       # a still shown until it plays
  caption: What the clip shows.
  position: after               # optional: under the screenshots instead of before them
hidden: false                   # true = left off the site
```

Under the second `---` is the page text in Markdown: `## Heading`, paragraphs, `- ` for lists and `*italic*`.

- **Add a project:** copy a project folder, rename it, edit `index.md` and replace the images.
- **Swap a screenshot:** put the new file in the folder with the same name, or a new name and change `src:`.
  Phone screenshots look best at 720 × 1560 px (a 360 × 780 phone at 2×), TV ones at 1920 × 1080 or larger.
- **Reorder or feature projects:** change `order` and `card`. To move one to another section, change `group`.
- **Hide a project for a while:** `hidden: true`.
- On a project page every screenshot opens larger when clicked; nothing to set. The clip (`video`) plays in place.

## Home page and projects page

The home page shows a section's `card: featured` projects as full entries (the quote, the typical application, four
spec rows, screenshots) and its `card: small` projects as a strip of small cards under them: four across on a wide
screen, two on a phone, each with the top of its first screenshot, the subtitle, the tagline and the status. Under the
last strip is the button to the projects page, and the page ends with the table of every project.

The projects page shows every project as a full entry, whatever its `card` says.

- **Move a project between the full entries and the strip:** change its `card`. The numbers (4.3, 4.4 …) follow by
  themselves, on both pages and in the table. A row of four small cards looks best; a fifth starts a new row.
- **The line over the strip** is `strip:` of the section in `site.yaml`: `lead` is the bold start, `text` the rest.
  It says "Four more apps", so change the number when you add or remove a small card. Without `strip:` the cards
  have no line over them.

  ```yaml
  groups:
    - id: web
      title: Web apps
      intro: "Parkki and Sähköennuste are open to everyone: …"
      strip:
        lead: "Four more apps on one stack."
        text: "Private phone apps I use every week, …"
  ```

- **The four spec rows of a full entry** are picked from `specs` and `stack`: Platform, then Downloads (GitHub
  projects) or the row labelled Data, or else the first row after Platform, then Stack, then Status. To put a certain
  fact on the entry (like Sähköennuste's Accuracy), make it the row right after Platform.

## GitHub numbers

Every build first runs `node scripts/github-stats.ts` (also `npm run stats`), which asks GitHub for the stars,
downloads and releases of every project with `repo:` and saves them in `src/data/github-stats.json`. The pages read
that file:

- the project's spec table gets Downloads, GitHub stars and Latest release rows (before Status);
- its revision history links each revision named like a release (`rev: "0.10"` ↔ `v0.10`) to its release notes,
  and a new release without a history line shows up by itself, pointing to its notes. Write the line when you like;
- in `site.yaml`, `{downloads}` and `{stars}` in the hero, the groups' intros and the SEO descriptions become the
  totals, rounded down so the text doesn't change every day (e.g. "11,000+").

The site is also rebuilt once a day by GitHub Actions, so the numbers stay current without commits. When GitHub can't
be reached, the build keeps the numbers already in the file. The file changes with every local build: commit it now
and then, it's only the fallback. (GitHub pauses scheduled runs in a repo with no commits for 60 days; a push or
**Run workflow** in the Actions tab starts them again.)

## CV (`cv.yaml`)

The lists are newest first. A job without `to:` is shown as current. A point can be plain text or, to add a link:

```yaml
      - text: "Bachelor's thesis, grade 5: …"
        link:
          label: Read the thesis
          url: https://trepo.tuni.fi/handle/10024/232092
```

Never put a phone number or a private email here; the site's only email is magnus@forsblom.dev.

## Link previews

Each project's link preview (the picture LinkedIn and chats show) is made automatically at every build from the
project's title, subtitle, `why` and first screenshot, in its `accent` colour. Nothing to do by hand.

## The share image and icons

`public/og.png` (the picture shown when a link to the site is shared) and the PNG icons are made from `site.yaml` and
`public/favicon.svg`. After changing your name, the title or the favicon, run `node scripts/brand-images.ts` once
and commit the new files. A project page shares its first landscape screenshot instead, if it has one.

The role line under your name on the CV ("Software developer") is the part of `title` in `site.yaml` after the colon.

## When the build fails

The check prints `file:line` and what is wrong:

- **a schema message** (e.g. `projects → sali: tags: Required`): a setting is missing or misspelled in that file.
- **`ImageNotFound`**: an image's `src:` doesn't match a file in the folder.
- **`guard: … phone number` / `private guard list, entry N`**: the text contains something that must not be
  published. The private list lives in `private/content-guard.txt` on the Mac and in the `CONTENT_GUARD` repository
  secret on GitHub. Its entries are never printed, so the log only says the entry number.
- **`check-dist: broken link`**: a link inside the site points to a page that doesn't exist.

Fix the file and commit again.
