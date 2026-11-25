// Helpers over the projects collection, shared by the pages.
import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;
export type Group = {
  id: string;
  title: string;
  intro?: string;
  /** The line over the strip of small cards on the home page. */
  strip?: { lead: string; text?: string };
  projects: Project[];
};

/** Every project that is not hidden: group by group in site.yaml's order, in each group's own order (listGroups). */
export async function listProjects(): Promise<Project[]> {
  return (await listGroups()).flatMap((g) => g.projects);
}

/**
 * The project sections of site.yaml (`groups`), each with its projects: the featured ones in `order`, then the
 * small ones in `order`, so a project has the same number ("4.3") on every page. Empty groups are left out.
 */
export async function listGroups(): Promise<Group[]> {
  const site = (await getEntry("site", "site"))!.data;
  const projects = await getCollection("projects", (p) => !p.data.hidden);
  for (const p of projects) {
    if (!site.groups.some((g) => g.id === p.data.group)) {
      throw new Error(`${p.id}: group "${p.data.group}" is not one of the groups in site.yaml`);
    }
  }
  return site.groups
    .map((g) => ({
      ...g,
      projects: projects
        .filter((p) => p.data.group === g.id)
        .sort((a, b) => Number(isSmall(a)) - Number(isSmall(b)) || a.data.order - b.data.order),
    }))
    .filter((g) => g.projects.length > 0);
}

/** true for a project shown as a small card in its section's strip on the home page (`card: small`). */
export const isSmall = (project: Project) => project.data.card === "small";

export function projectUrl(project: Project): string {
  return `/projects/${project.id}/`;
}

/** The projects whose stack lists this skill (case-insensitive), for the links on the CV page. */
export function projectsUsing(skill: string, projects: Project[]): Project[] {
  const wanted = skill.toLowerCase();
  return projects.filter((p) => p.data.stack.some((item) => item.toLowerCase() === wanted));
}
