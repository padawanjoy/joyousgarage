import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { PostCard } from "@/components/post-card";
import { ProjectCard } from "@/components/project-card";
import { NewsletterCTA } from "@/components/newsletter-cta";
import { formatPostDate, getAllPosts } from "@/lib/posts";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = pageMeta({ path: "/" });

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 5);

  return (
    <>
      <Header />
      <Hero />

      <main id="main">
        <section className="row" id="writing" aria-labelledby="latest-title">
          <div className="row-head">
            <h2 id="latest-title" className="row-title">Latest posts</h2>
            <Link className="text-link" href="/writing">
              All posts
            </Link>
          </div>
          <div className="row-body">
            {recentPosts.length === 0 ? (
              <p className="muted">아직 발행된 글이 없어요.</p>
            ) : (
              <div className="posts">
                {recentPosts.map((p) => (
                  <PostCard
                    key={p.slug}
                    post={{
                      href: `/writing/${p.slug}`,
                      category: p.category,
                      date: formatPostDate(p.date),
                      readingMinutes: p.readingMinutes,
                      title: p.title,
                      description: p.description,
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {PROJECTS.length > 0 && (
          <section className="row" id="projects" aria-labelledby="building-title">
            <div className="row-head">
              <h2 id="building-title" className="row-title">Currently building</h2>
              <Link className="text-link" href="/projects">
                All projects
              </Link>
            </div>
            <div className="row-body">
              <div className="projects">
                {PROJECTS.slice(0, 3).map((p) => (
                  <ProjectCard
                    key={p.slug}
                    project={{
                      href: `/projects#${p.slug}`,
                      stack: p.stack.slice(0, 3),
                      title: p.title,
                      description: p.description,
                    }}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        <NewsletterCTA />
      </main>

      <Footer />
    </>
  );
}
