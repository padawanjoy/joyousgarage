import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { mdxComponents } from "@/lib/mdx-components";
import {
  formatPostDate,
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
} from "@/lib/posts";
import { SITE } from "@/lib/site-config";
import { ShareButtons } from "@/components/share-buttons";
import { AdSlot } from "@/components/ad-slot";
import { ADS_ENABLED } from "@/lib/ads";
import { SERIES } from "@/lib/series";
import { authorJsonLd, pageMeta, toJsonLdDate } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return pageMeta({
    path: `/writing/${post.slug}`,
    title: post.title,
    description: post.description,
    article: {
      publishedTime: post.date,
      modifiedTime: post.updated,
      tags: post.tags,
    },
  });
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          [
            rehypePrettyCode,
            {
              theme: "github-dark",
              keepBackground: false,
            },
          ],
        ],
      },
    },
  });

  const series = post.series ? SERIES[post.series] : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    author: authorJsonLd,
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    datePublished: toJsonLdDate(post.date),
    dateModified: toJsonLdDate(post.updated ?? post.date),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE.url}/writing/${post.slug}`,
    },
    image: `${SITE.url}/writing/${post.slug}/opengraph-image`,
    keywords: post.tags?.join(", "),
    articleSection: post.category,
    inLanguage: SITE.language,
    ...(series && {
      isPartOf: {
        "@type": "CreativeWorkSeries",
        name: series.name,
        url: `${SITE.url}/series/${series.slug}`,
      },
      position: post.seriesOrder,
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main" className="post-main">
        <article className="post-article">
          <header className="post-header">
            {series && (
              <div className="post-series">
                <Link href={`/series/${series.slug}`}>{series.name}</Link>
                <span>시리즈 {post.seriesOrder}편</span>
              </div>
            )}
            <div className="post-meta-large">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              {post.updated && post.updated !== post.date && (
                <span>
                  Updated{" "}
                  <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
                </span>
              )}
              <span>{post.readingMinutes} min read</span>
              <span className="post-cat">{post.category}</span>
            </div>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-lead">{post.description}</p>
          </header>

          <div className="prose">{content}</div>

          {post.tags && post.tags.length > 0 && (
            <footer className="post-tags">
              {post.tags.map((t) => (
                <Link
                  key={t}
                  href={`/writing?tag=${encodeURIComponent(t)}`}
                  className="post-tag"
                >
                  #{t}
                </Link>
              ))}
            </footer>
          )}

          {ADS_ENABLED && <AdSlot slot="9118372920" />}

          <ShareButtons
            url={`${SITE.url}/writing/${post.slug}`}
            title={post.title}
          />

          <PostNav slug={post.slug} />

          <nav className="post-back">
            <Link className="text-link" href="/writing">All posts</Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}

function PostNav({ slug }: { slug: string }) {
  const { prev, next } = getAdjacentPosts(slug);
  if (!prev && !next) return null;
  return (
    <nav className="post-nav" aria-label="이전 글과 다음 글">
      {prev ? (
        <Link href={`/writing/${prev.slug}`} className="post-nav-link prev">
          <span className="post-nav-direction">Previous post</span>
          <span className="post-nav-title">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/writing/${next.slug}`} className="post-nav-link next">
          <span className="post-nav-direction">Next post</span>
          <span className="post-nav-title">{next.title}</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
