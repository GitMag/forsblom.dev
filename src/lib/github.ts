// The GitHub numbers saved by scripts/github-stats.ts (run before every build): per-repo stars, downloads and
// releases, and the helpers that put them into the pages.
import data from "../data/github-stats.json";
import type { Project } from "./projects";

export type Release = { tag: string; date: string; url: string; downloads: number };
export type RepoStats = {
  url: string;
  stars: number;
  forks: number;
  license: string | null;
  downloads: number;
  releases: Release[];
};

const repos = (data as { fetchedAt: string; repos: Record<string, RepoStats> }).repos;

/** The numbers of a project's repo, or undefined for a project without `repo`. */
export function statsOf(project: Project): RepoStats | undefined {
  const repo = project.data.repo;
  if (!repo) return undefined;
  const stats = repos[repo];
  if (!stats) throw new Error(`${project.id}: no GitHub numbers for ${repo}; run node scripts/github-stats.ts`);
  return stats;
}

export const latestRelease = (stats: RepoStats): Release | undefined => stats.releases[stats.releases.length - 1];

const number = new Intl.NumberFormat("en-GB");
export const formatNumber = (n: number) => number.format(n);

/** "16 Nov 2026" from "2026-11-16". */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** A total for running text that doesn't change every day: 11,361 → "11,000+", 380 → "380". */
export function roundDown(n: number): string {
  if (n < 1000) return number.format(n);
  const step = n < 10_000 ? 500 : 1000;
  return `${number.format(Math.floor(n / step) * step)}+`;
}

/** The totals over every repo: downloads of all releases and stars. */
export function totals(): { downloads: number; stars: number } {
  return Object.values(repos).reduce((t, r) => ({ downloads: t.downloads + r.downloads, stars: t.stars + r.stars }), {
    downloads: 0,
    stars: 0,
  });
}

/** Fills {downloads} and {stars} in a text from site.yaml with the rounded totals. */
export function fillTotals(text: string): string {
  const t = totals();
  return text.replaceAll("{downloads}", roundDown(t.downloads)).replaceAll("{stars}", roundDown(t.stars));
}

/**
 * A project's spec rows with the live GitHub rows (Downloads, GitHub stars, Latest release) put in before Status,
 * or at the end when there is no Status row. Projects without `repo` get their rows unchanged.
 */
export function specsWithStats(project: Project): { label: string; value: string }[] {
  const { specs } = project.data;
  const stats = statsOf(project);
  if (!stats) return specs;
  const latest = latestRelease(stats);
  const live = [
    { label: "Downloads", value: `${formatNumber(stats.downloads)} (all releases)` },
    { label: "GitHub stars", value: formatNumber(stats.stars) },
    ...(latest ? [{ label: "Latest release", value: `${latest.tag}, ${formatDate(latest.date)}` }] : []),
  ];
  const at = specs.findIndex((s) => s.label.toLowerCase() === "status");
  return at < 0 ? [...specs, ...live] : [...specs.slice(0, at), ...live, ...specs.slice(at)];
}
