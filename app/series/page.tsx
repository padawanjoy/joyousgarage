import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SERIES } from "@/lib/series";
import { getPostsInSeries } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/series",
  title: "Series",
  description: "하나의 주제를 여러 편에 걸쳐 기록한 글.",
});

export default function SeriesIndexPage() {
  const list = Object.values(SERIES).map((s) => ({ ...s, count: getPostsInSeries(s.slug).length }));

  return (
    <>
      <Header />
      <main id="main" className="series-page">
        <header className="page-header">
          <h1 className="section-title">Series</h1>
          <p className="page-lead">하나의 주제를 여러 편에 걸쳐 기록한 글.</p>
        </header>

        <section className="row series-section">
          <div className="row-head">
            <h2 className="row-title">전체 시리즈</h2>
            <p className="page-meta">{list.length}개</p>
          </div>
          <ol className="row-body series-list">
            {list.map((s) => (
              <li key={s.slug}>
                <Link href={`/series/${s.slug}`} className="series-item">
                  <span className="series-num">{s.count}편</span>
                  <span className="series-item-body">
                    <span className="series-item-title">{s.name}</span>
                    <span className="series-item-desc">{s.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
