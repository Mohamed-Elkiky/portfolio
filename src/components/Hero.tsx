import Link from "next/link";
import Container from "@/components/Container";
import { site } from "@/data/site";

const buttonBase =
  "inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(100svh-4rem)] items-center py-16"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">
            {site.role} · {site.location}
          </p>
          <h1
            id="hero-heading"
            className="mt-4 font-display text-5xl font-bold tracking-tight sm:text-6xl"
          >
            {site.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/#projects" className={`${buttonBase} bg-accent text-white hover:bg-ink`}>
              View my projects
            </Link>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} border border-line text-ink hover:border-accent hover:text-accent`}
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Reserved for the Three.js scene (Sprint 6) */}
        <div
          aria-hidden="true"
          className="hidden aspect-square w-full rounded-2xl border border-dashed border-line bg-surface lg:block"
        />
      </Container>
    </section>
  );
}
