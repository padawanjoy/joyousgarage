import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Page not found",
  description: "찾으시는 페이지가 없어요.",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="not-found-page">
        <section className="not-found-content">
          <h1 className="section-title">
            Page not found
          </h1>
          <p className="page-lead">
            주소가 잘못되었거나 페이지가 이동 또는 삭제되었을 수 있어요.
          </p>
          <div className="not-found-actions">
            <Link href="/" className="not-found-link">
              Back to home
            </Link>
            <Link href="/writing" className="not-found-link">
              All posts
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
