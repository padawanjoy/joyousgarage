import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PostCard } from "@/components/post-card";
import { formatPostDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = pageMeta({
  path: "/writing",
  title: "Writing",
  description: "개발하며 배우고 경험한 것들을 기록합니다.",
});

interface Props {
  searchParams: Promise<{ tag?: string }>;
}

export default async function WritingIndex({ searchParams }: Props) {
  const { tag } = await searchParams;
  const all = getAllPosts();
  const posts = tag ? all.filter((p) => p.tags?.includes(tag)) : all;

  const grouped = new Map<number, typeof posts>();
  for (const post of posts) {
    const year = new Date(post.date).getFullYear();
    if (!grouped.has(year)) grouped.set(year, []);
    grouped.get(year)!.push(post);
  }
  const years = Array.from(grouped.keys()).sort((a, b) => b - a);

  return (
    <>
      <Header />
      <main id="main" className="writing-page">
        <header className="page-header">
          <h1 className="section-title">Writing</h1>
          {tag ? (
            <p className="page-lead writing-filter">
              <span className="writing-filter-tag">#{tag}</span>
              <Link href="/writing" className="writing-filter-clear" aria-label="필터 지우기">
                ×
              </Link>
            </p>
          ) : (
            <p className="page-lead">개발하며 배우고 경험한 것들을 기록합니다.</p>
          )}
          <p className="page-meta">
            {posts.length} {tag ? `match${posts.length === 1 ? "" : "es"}` : "posts"}
            {!tag && all.length > 0 && ` since ${new Date(all[all.length - 1].date).getFullYear()}`}
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="writing-empty">
            {tag ? `#${tag} 태그의 글이 없어요.` : "아직 발행된 글이 없어요."}
          </p>
        ) : (
          years.map((year) => (
            <section key={year} className="row">
              <div className="row-head">
                <h2 className="row-title">{year}</h2>
              </div>
              <div className="row-body posts">
                {grouped.get(year)!.map((post) => (
                  <PostCard
                    key={post.slug}
                    post={{
                      href: `/writing/${post.slug}`,
                      category: post.category,
                      date: formatPostDate(post.date),
                      readingMinutes: post.readingMinutes,
                      title: post.title,
                      description: post.description,
                    }}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </main>
      <Footer />
    </>
  );
}
