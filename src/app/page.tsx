import About from "@/components/About";
import Contact from "@/components/Contact";
import Container from "@/components/Container";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import { getAllProjects } from "@/lib/projects";

const featuredProjects = getAllProjects().filter((project) => project.featured);

export default function Home() {
  return (
    <>
      <Hero />
      <Container className="pb-24">
        <section id="projects" aria-labelledby="projects-heading" className="pt-24">
          <h2 id="projects-heading" className="font-display text-3xl font-bold">
            Projects
          </h2>
          <p className="mt-2 text-muted">Things I&apos;ve built, solo and in teams.</p>
          <div className="mt-10">
            <ProjectGrid projects={featuredProjects} />
          </div>
        </section>
        <About />
        <Contact />
      </Container>
    </>
  );
}
