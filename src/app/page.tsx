import About from "@/components/About";
import Container from "@/components/Container";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import { projects } from "@/data/projects";

const featuredProjects = projects.filter((project) => project.featured);

const sections = [{ id: "contact", title: "Contact" }];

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
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="min-h-[80vh] pt-24">
            <h2 className="font-display text-3xl font-bold">{section.title}</h2>
          </section>
        ))}
      </Container>
    </>
  );
}
