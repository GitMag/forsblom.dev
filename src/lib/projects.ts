// Helpers over the projects collection, shared by the pages.
import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;
export type Group = { id: string; title: string; intro?: string; projects: Project[] };

/** Every project that is not hidden: group by group in site.yaml's order, then by `order` inside a group. */
export async function listProjects(): Promise<Project[]> {
  return (await listGroups()).flatMap((g) => g.projects);
}

/** The project sections of site.yaml (`groups`), each with its projects in `order`; empty groups are left out. */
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
      projects: projects.filter((p) => p.data.group === g.id).sort((a, b) => a.data.order - b.data.order),
    }))
    .filter((g) => g.projects.length > 0);
}

export function projectUrl(project: Project): string {
  return `/projects/${project.id}/`;
}

/** The projects whose stack lists this skill (case-insensitive), for the links on the CV page. */
export function projectsUsing(skill: string, projects: Project[]): Project[] {
  const wanted = skill.toLowerCase();
  return projects.filter((p) => p.data.stack.some((item) => item.toLowerCase() === wanted));
}
