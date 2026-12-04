import Link from "next/link";

export interface ProjectCardData {
  href: string;
  stack: string[];
  title: string;
  description: string;
}

export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <Link href={project.href} className="project-row">
      <span className="project-row-main">
        <h3 className="project-row-title">{project.title}</h3>
        <span className="project-row-desc">{project.description}</span>
      </span>
      <span className="project-row-stack">{project.stack.join(", ")}</span>
    </Link>
  );
}
