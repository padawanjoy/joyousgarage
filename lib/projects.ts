export type ProjectStatus = "Active" | "In progress" | "On hold" | "Archived";

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  stack: string[];
  status: ProjectStatus;
  startedAt: string;
  links?: {
    github?: string;
    live?: string;
    article?: string;
  };
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: "self-hosted-newsletter",
    title: "Custom Newsletter System",
    description:
      "Vercel, Resend, Neon을 활용해 직접 구현한 뉴스레터 시스템.",
    stack: ["Next.js", "Resend", "Neon", "Vercel Functions"],
    status: "In progress",
    startedAt: "2026-04",
    links: {
      article: "/series/newsletter",
    },
    featured: true,
  },
];

export function getFeaturedProject(): Project | undefined {
  return PROJECTS.find((p) => p.featured);
}

export function getNonFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => !p.featured);
}
