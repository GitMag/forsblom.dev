// The shape of every content file. A file that doesn't match fails the build with a message naming the file and
// the field, so a typo can never reach the live site. EDITING.md explains each field in plain words.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const link = z.object({
  label: z.string(),
  url: z.url(),
});

/** One project: src/content/projects/<slug>/index.md, with its images in the same folder. */
const projects = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/projects", generateId: ({ entry }) => entry.split("/")[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      tagline: z.string(),
      /** The search-engine description; left out, it is the tagline plus "Built with …" from the stack. */
      description: z.string().optional(),
      tags: z.array(z.string()).min(1),
      /**
       * featured = a full entry on the home page; small = a small card in the strip under its section's full
       * entries (they are numbered after them). The projects page shows every project as a full entry.
       */
      card: z.enum(["featured", "small"]),
      /** The section it is listed in: the id of one of the `groups` in site.yaml. */
      group: z.string(),
      /** Order inside its group on the home page and the projects page, smallest first. */
      order: z.number(),
      /** The public GitHub repository ("owner/name"): stars, downloads and releases are fetched at every build. */
      repo: z
        .string()
        .regex(/^[\w.-]+\/[\w.-]+$/, "owner/name, e.g. GitMag/AnyAuto")
        .optional(),
      /** Articles about the project: shown on its page, and the outlets in the home page's "Featured in" line. */
      press: z
        .array(
          z.object({
            outlet: z.string(),
            title: z.string(),
            url: z.url(),
            date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "a date like 2026-10-31"),
            /** The article's language, when it isn't English, e.g. "Italian". */
            language: z.string().optional(),
            /** Named before the others in the home page's "Featured in" line. */
            top: z.boolean().default(false),
          }),
        )
        .default([]),
      stack: z.array(z.string()).min(1),
      /** The app's own colour (#rrggbb), used for this project's markers, bands and screenshot panels. */
      accent: z.string().regex(/^#[0-9a-fA-F]{6}$/, "a colour like #2a78d6"),
      /** Why I built it: one sentence in my own voice. */
      why: z.string().optional(),
      /** A picture for the project's colour field (e.g. a map or album art); the design dims or blurs it. */
      backdrop: image().optional(),
      /** The functional block diagram: what goes in, what does the work, what comes out. One short label per block. */
      diagram: z
        .object({
          inputs: z.array(z.string()).min(1),
          core: z.array(z.string()).min(1),
          outputs: z.array(z.string()).min(1),
        })
        .optional(),
      /** Revision history, oldest first: the date, a revision letter and what changed. */
      history: z.array(z.object({ date: z.string(), rev: z.string(), change: z.string() })).default([]),
      /** "Typical application": one sentence about the app in real use. */
      application: z.string().optional(),
      /** The spec table on the project page: label and value, in this order. */
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      links: z.array(link).default([]),
      /** "private" or the URL of the public code. */
      code: z.union([z.literal("private"), z.url()]),
      /** Screenshots and photos, shown on the project page in this order; the first is the card image. */
      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            frame: z.enum(["phone", "tv", "car", "browser", "none"]).default("none"),
          }),
        )
        .default([]),
      /** A short muted clip, shown first on the project page: the file in public/media/, a poster image, a caption. */
      video: z
        .object({
          src: z.string().regex(/^\/media\/[\w.-]+\.mp4$/, "a file in public/media/, e.g. /media/clip.mp4"),
          poster: image(),
          caption: z.string(),
          /** first = before the screenshots (the default); after = under them. */
          position: z.enum(["first", "after"]).default("first"),
        })
        .optional(),
      /** true = left out of the site (for a page that isn't ready). */
      hidden: z.boolean().default(false),
    }),
});

const site = defineCollection({
  loader: glob({ pattern: "site.yaml", base: "./src/content" }),
  schema: ({ image }) => z.object({
    name: z.string(),
    /** A portrait next to the name (src/content/photo.jpg); leave out for none. */
    photo: image().optional(),
    photoAlt: z.string().default(""),
    /** A more formal portrait for the printed CV PDF (src/content/photo-cv.jpg); without it the PDF uses `photo`. */
    cvPhoto: image().optional(),
    title: z.string(),
    description: z.string(),
    location: z.string(),
    /** The home page intro. {downloads} and {stars} become the open-source projects' totals, e.g. "11,000+". */
    hero: z.string(),
    /** The project sections, in this order; every project names one in `group`. */
    groups: z
      .array(
        z.object({
          id: z.string(),
          title: z.string(),
          intro: z.string().optional(),
          /** The line over the section's strip of small cards on the home page: a bold lead, then the text. */
          strip: z.object({ lead: z.string(), text: z.string().optional() }).optional(),
        }),
      )
      .min(1),
    currently: z.array(z.string()),
    email: z.email(),
    links: z.array(link),
    footerNote: z.string(),
    sourceUrl: z.url(),
    /** Search engines and link previews: page titles and descriptions (about 120–160 characters each). */
    seo: z.object({
      homeTitle: z.string(),
      homeDescription: z.string(),
      projectsTitle: z.string(),
      projectsDescription: z.string(),
      aboutTitle: z.string(),
      aboutDescription: z.string(),
    }),
  }),
});

const cvPoint = z.union([
  z.string(),
  z.object({
    text: z.string(),
    link: link.optional(),
  }),
]);

const cv = defineCollection({
  loader: glob({ pattern: "cv.yaml", base: "./src/content" }),
  schema: z.object({
    intro: z.string(),
    work: z.array(
      z.object({
        org: z.string(),
        role: z.string(),
        /** Shown as written, e.g. "3/2026". */
        from: z.string(),
        /** Leave out for a job that still goes on. */
        to: z.string().optional(),
        place: z.string().optional(),
        points: z.array(cvPoint).default([]),
      }),
    ),
    earlier: z.string().optional(),
    education: z.array(
      z.object({
        org: z.string(),
        field: z.string(),
        from: z.string().optional(),
        to: z.string().optional(),
        points: z.array(cvPoint).default([]),
      }),
    ),
    skills: z.array(
      z.object({
        group: z.string(),
        items: z.array(z.string()),
      }),
    ),
    languages: z.array(z.object({ name: z.string(), level: z.string() })),
    interests: z.array(
      z.object({
        name: z.string(),
        /** The slug of a project this interest links to, e.g. sali. */
        project: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { projects, site, cv };
