import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PROJECTS, type Project } from "@/lib/projects";

export const metadata: Metadata = pageMeta({
  path: "/projects",
  title: "Projects",
  description: "지금 만들고 있는 것들.",
});

function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span className={`status status-${status.replace(" ", "-").toLowerCase()}`}>
      {status}
    </span>
  );
}

function ProjectLinks({ links }: { links?: Project["links"] }) {
  if (!links) return null;
  return (
    <div className="project-links">
      {links.github && (
        <a href={links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      )}
      {links.live && (
        <a href={links.live} target="_blank" rel="noreferrer">
          Live
        </a>
      )}
      {links.article && <Link href={links.article}>Series</Link>}
    </div>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="row project-entry" id={project.slug}>
      <div className="row-head">
        <h2 className="row-title">{project.title}</h2>
        <p className="project-entry-meta">
          <StatusBadge status={project.status} />
          <span className="project-since">since {project.startedAt.replace("-", ".")}</span>
        </p>
      </div>
      <div className="row-body">
        <p className="project-entry-desc">{project.longDescription ?? project.description}</p>
        <p className="project-entry-stack">{project.stack.join(", ")}</p>
        <ProjectLinks links={project.links} />
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);
  const ordered = [...featured, ...others];

  return (
    <>
      <Header />
      <main id="main" className="projects-page">
        <header className="page-header">
          <h1 className="section-title">Currently building</h1>
          <p className="page-lead">지금 만들고 있는 것들.</p>
        </header>

        {ordered.length === 0 ? (
          <p className="muted">아직 공개된 프로젝트가 없어요.</p>
        ) : (
          ordered.map((p) => <ProjectEntry key={p.slug} project={p} />)
        )}
      </main>
      <Footer />
    </>
  );
}
