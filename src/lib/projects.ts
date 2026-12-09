import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

const frontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  date: z.iso.date(),
  status: z.enum(["Complete", "In progress"]),
  context: z.enum(["Solo", "Team", "Client"]),
  tech: z.array(z.string().min(1)).min(1),
  repoUrl: z.url(),
  liveUrl: z.url().optional(),
  cover: z.string().startsWith("/projects/"),
  coverAlt: z.string().min(1),
  featured: z.boolean().default(true),
});

export type ProjectFrontmatter = z.infer<typeof frontmatterSchema>;

export type ProjectMeta = ProjectFrontmatter & { slug: string };

export type ProjectEntry = ProjectMeta & { content: string };

export function getProjectSlugs(): string[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getProjectBySlug(slug: string): ProjectEntry {
  const file = path.join(PROJECTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(file, "utf8");
  // gray-matter turns unquoted YAML dates into Date objects, so normalise them back to strings
  const { data, content } = matter(raw);
  if (data.date instanceof Date) data.date = data.date.toISOString().slice(0, 10);

  const result = frontmatterSchema.safeParse(data);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid frontmatter in content/projects/${slug}.mdx\n${problems}`);
  }

  if (!result.data.cover.startsWith(`/projects/${slug}/`)) {
    throw new Error(
      `Invalid frontmatter in content/projects/${slug}.mdx\n  - cover: must be under /projects/${slug}/`,
    );
  }

  return { ...result.data, slug, content };
}

export function getAllProjects(): ProjectEntry[] {
  return getProjectSlugs()
    .map(getProjectBySlug)
    .sort((a, b) => b.date.localeCompare(a.date));
}
