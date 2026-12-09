import ProjectCard from "@/components/ProjectCard";
import type { ProjectMeta } from "@/lib/projects";

export default function ProjectGrid({ projects }: { projects: ProjectMeta[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
