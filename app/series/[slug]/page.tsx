import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SERIES } from "@/lib/series";
import { getPostsInSeries, formatPostDate } from "@/lib/posts";
import { SITE } from "@/lib/site-config";
import { pageMeta } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(SERIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const series = SERIES[slug];
  if (!series) return {};
  return pageMeta({
    path: `/series/${slug}`,
    title: series.name,
    description: series.description,
  });
}

export default async function SeriesPage({ params }: Props) {
  const { slug } = await params;
  const series = SERIES[slug];
  if (!series) notFound();

  const posts = getPostsInSeries(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWorkSeries",
    name: series.name,
    description: series.description,
    url: `${SITE.url}/series/${slug}`,
    inLanguage: SITE.language,
    author: {
      "@type": "Person",
      name: SITE.author.name,
      url: `${SITE.url}/about`,
    },
    hasPart: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE.url}/writing/${p.slug}`,
      datePublished: p.date,
      position: p.seriesOrder,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main" className="series-page">
        <header className="page-header">
          <h1 className="section-title">{series.name}</h1>
          <p className="page-lead">{series.intro ?? series.description}</p>
        </header>

        <section className="row series-section">
          <div className="row-head">
            <h2 className="row-title">발행된 글</h2>
            <p className="page-meta">{posts.length}편</p>
          </div>
          <div className="row-body">
            {posts.length === 0 ? (
              <p className="muted">아직 발행된 글이 없어요.</p>
            ) : (
              <ol className="series-list">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/writing/${post.slug}`} className="series-item">
                      <span className="series-num">
                        {String(post.seriesOrder).padStart(2, "0")}
                      </span>
                      <span className="series-item-body">
                        <span className="series-item-title">{post.title}</span>
                        <span className="series-item-meta">
                          <span>{formatPostDate(post.date)}</span>
                          <span>{post.readingMinutes} min read</span>
                        </span>
                        <span className="series-item-desc">{post.description}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        <nav className="post-back">
          <Link className="text-link" href="/writing">All posts</Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
