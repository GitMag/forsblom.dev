// GitHub numbers for the open-source projects: stars, downloads and releases, fetched before every build and saved
// to src/data/github-stats.json, which the pages read.
//
//   node scripts/github-stats.ts
//
// Every project with `repo:` in its front matter is fetched. When GitHub can't be reached (or answers with an
// error), the numbers already in the file are kept and the build goes on, so the file in git is the fallback.
// A repo that has no numbers at all, fetched or saved, stops the build. In CI, GITHUB_TOKEN raises the rate limit.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parse } from "yaml";

const PROJECTS = "src/content/projects";
const OUT = "src/data/github-stats.json";

export interface Release {
  tag: string;
  date: string;
  url: string;
  downloads: number;
}

export interface RepoStats {
  url: string;
  stars: number;
  forks: number;
  license: string | null;
  downloads: number;
  releases: Release[];
}

export interface Stats {
  fetchedAt: string;
  repos: Record<string, RepoStats>;
}

function reposInContent(): string[] {
  const repos = new Set<string>();
  for (const dir of readdirSync(PROJECTS)) {
    const file = join(PROJECTS, dir, "index.md");
    if (!existsSync(file)) continue;
    const front = readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const repo = front ? (parse(front[1]) as { repo?: unknown }).repo : undefined;
    if (typeof repo === "string") repos.add(repo);
  }
  return [...repos].sort();
}

async function get(path: string): Promise<unknown> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "forsblom.dev build" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com${path}`, { headers, signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

async function fetchRepo(repo: string): Promise<RepoStats> {
  const info = (await get(`/repos/${repo}`)) as {
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    license: { spdx_id: string } | null;
  };
  const raw = (await get(`/repos/${repo}/releases?per_page=100`)) as {
    tag_name: string;
    published_at: string | null;
    html_url: string;
    draft: boolean;
    assets: { download_count: number }[];
  }[];
  const releases = raw
    .filter((r) => !r.draft && r.published_at)
    .map((r) => ({
      tag: r.tag_name,
      date: r.published_at!.slice(0, 10),
      url: r.html_url,
      downloads: r.assets.reduce((sum, a) => sum + a.download_count, 0),
    }))
    .sort((a, b) => a.date.localeCompare(b.date) || a.tag.localeCompare(b.tag, "en", { numeric: true }));
  return {
    url: info.html_url,
    stars: info.stargazers_count,
    forks: info.forks_count,
    license: info.license?.spdx_id && info.license.spdx_id !== "NOASSERTION" ? info.license.spdx_id : null,
    downloads: releases.reduce((sum, r) => sum + r.downloads, 0),
    releases,
  };
}

const saved: Stats = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : { fetchedAt: "", repos: {} };
const out: Stats = { fetchedAt: saved.fetchedAt, repos: {} };
let fetchedAny = false;
let missing = false;

for (const repo of reposInContent()) {
  try {
    out.repos[repo] = await fetchRepo(repo);
    fetchedAny = true;
    console.log(`github-stats: ${repo}: ${out.repos[repo].stars} stars, ${out.repos[repo].downloads} downloads`);
  } catch (err) {
    if (saved.repos[repo]) {
      out.repos[repo] = saved.repos[repo];
      console.warn(`github-stats: ${repo}: ${(err as Error).message}; keeping the saved numbers from ${saved.fetchedAt}`);
    } else {
      console.error(`github-stats: ${repo}: ${(err as Error).message}, and no saved numbers to fall back on`);
      missing = true;
    }
  }
}

if (missing) process.exit(1);
if (fetchedAny) out.fetchedAt = new Date().toISOString();
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${JSON.stringify(out, null, 2)}\n`);
