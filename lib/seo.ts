import type { Metadata } from "next";
import { SITE } from "./site-config";

const RSS_TYPES = { "application/rss+xml": `${SITE.url}/rss.xml` };

interface PageMetaInput {
  path: string;
  title?: string;
  description?: string;
  article?: {
    publishedTime: string;
    modifiedTime?: string;
    tags?: string[];
  };
}

// Next.js는 alternates·openGraph·twitter를 하위 세그먼트에서 통째로 덮어쓰므로 페이지마다 전부 채운다.
export function pageMeta({ path, title, description, article }: PageMetaInput): Metadata {
  const url = path === "/" ? SITE.url : `${SITE.url}${path}`;
  const ogTitle = title ?? SITE.name;
  const ogDescription = description ?? SITE.description;
  const common = {
    url,
    title: ogTitle,
    description: ogDescription,
    siteName: SITE.name,
    locale: SITE.locale,
  };

  return {
    ...(title && { title }),
    ...(description && { description }),
    alternates: { canonical: path, types: RSS_TYPES },
    openGraph: article
      ? {
          ...common,
          type: "article",
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime ?? article.publishedTime,
          tags: article.tags,
          authors: [`${SITE.url}/about`],
        }
      : { ...common, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
    },
  };
}

export const authorJsonLd = {
  "@type": "Person",
  name: SITE.author.name,
  url: `${SITE.url}/about`,
  jobTitle: "Full-stack Developer",
  description:
    "20년 가까이 웹, 모바일, 데스크톱, 서버, AI 등 다양한 분야에서 개발해 온 개발자입니다.",
  knowsAbout: ["웹 개발", "모바일 개발", "데스크톱 개발", "서버 개발", "AI"],
  sameAs: [SITE.author.github, SITE.author.threads, SITE.author.x],
};

export function toJsonLdDate(date: string): string {
  return date.includes("T") ? date : `${date}T00:00:00+09:00`;
}
