import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Mdx from "@/components/Mdx";
import { site } from "@/data/site";
import { getAllProjects, getProjectBySlug, getProjectSlugs } from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

// Static export can't render unknown slugs on request, so only build the ones that exist
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

// Backup to dynamicParams: a slug with no MDX file renders the 404 page instead of crashing
function loadProject(slug: string) {
  if (!getProjectSlugs().includes(slug)) notFound();
  return getProjectBySlug(slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = loadProject(slug);
  return {
    // The layout title template adds my name
    title: project.title,
    description: project.summary,
    openGraph: {
      type: "article",
      title: `${project.title} | ${site.name}`,
      description: project.summary,
      images: [{ url: project.cover, width: 1600, height: 900, alt: project.coverAlt }],
    },
  };
}

const linkClass =
  "text-sm font-semibold text-ink transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = loadProject(slug);
  const date = new Date(project.date).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

  // Projects are sorted newest first, so "previous" is the newer one
  const projects = getAllProjects();
  const index = projects.findIndex((item) => item.slug === slug);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <Container className="max-w-3xl py-16">
      <Link href="/#projects" className={linkClass}>
        &larr; All projects
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span
            className={`rounded-full px-2.5 py-1 ${
              project.status === "In progress"
                ? "bg-accent/10 text-accent"
                : "bg-surface text-muted"
            }`}
          >
            {project.status}
          </span>
          <span className="rounded-full bg-surface px-2.5 py-1 text-muted">{project.context}</span>
          <time dateTime={project.date} className="text-muted">
            {date}
          </time>
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold">{project.title}</h1>
        <p className="mt-3 text-lg text-muted">{project.summary}</p>

        <ul aria-label="Tech used" className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tag) => (
            <li key={tag} className="rounded-md border border-line px-2 py-0.5 text-xs text-muted">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-4">
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Code
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Live site
            </a>
          )}
        </div>
      </header>

      <Image
        src={project.cover}
        alt={project.coverAlt}
        width={1600}
        height={900}
        priority
        sizes="(min-width: 768px) 768px, 100vw"
        className="mt-10 rounded-2xl border border-line"
      />

      <div className="mt-12">
        <Mdx source={project.content} />
      </div>

      {(previous || next) && (
        <nav
          aria-label="More projects"
          className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:justify-between"
        >
          {previous ? (
            <Link href={`/projects/${previous.slug}/`} className={linkClass}>
              <span className="sr-only">Previous project: </span>&larr; {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/projects/${next.slug}/`} className={`${linkClass} sm:text-right`}>
              <span className="sr-only">Next project: </span>
              {next.title} &rarr;
            </Link>
          )}
        </nav>
      )}
    </Container>
  );
}
