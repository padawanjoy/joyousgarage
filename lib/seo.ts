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
