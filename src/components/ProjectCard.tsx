import Link from "next/link";
import type { ProjectMeta } from "@/lib/projects";

const linkClass =
  "text-sm font-semibold text-ink transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function ProjectCard({ project }: { project: ProjectMeta }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-bg p-6 transition-colors hover:border-accent">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span
          className={`rounded-full px-2.5 py-1 ${
            project.status === "In progress" ? "bg-accent/10 text-accent" : "bg-surface text-muted"
          }`}
        >
          {project.status}
        </span>
        <span className="rounded-full bg-surface px-2.5 py-1 text-muted">{project.context}</span>
      </div>

      <h3 className="mt-4 font-display text-xl font-bold">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{project.summary}</p>

      <ul aria-label="Tech used" className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tag) => (
          <li key={tag} className="rounded-md border border-line px-2 py-0.5 text-xs text-muted">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-4">
        <Link href={`/projects/${project.slug}/`} className={linkClass}>
          Case study <span className="sr-only">for {project.title}</span>
        </Link>
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Code <span className="sr-only">for {project.title}</span>
        </a>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Live site <span className="sr-only">for {project.title}</span>
          </a>
        )}
      </div>
    </article>
  );
}
