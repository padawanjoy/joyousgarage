import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site-config";
import { formatPostDate, getAllPosts, getPostBySlug } from "@/lib/posts";
import { ogFonts } from "@/lib/og-fonts";

export const alt = "JoyousGarage post";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PostOGImage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const fonts = await ogFonts();

  if (!post) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 64,
            fontWeight: 700,
            background: "#FAFAF9",
            color: "#23262A",
            fontFamily: "Pretendard",
          }}
        >
          {SITE.name}
        </div>
      ),
      { ...size, fonts },
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#FAFAF9",
          fontFamily: "Pretendard",
          color: "#23262A",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#F08081" }} />
          <div style={{ display: "flex", fontSize: 26, letterSpacing: "-0.02em" }}>
            <span style={{ fontWeight: 600, color: "#23262A" }}>Joyous</span>
            <span style={{ fontWeight: 400, color: "#61666D" }}>Garage</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26, maxWidth: "92%" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              fontSize: 22,
              fontWeight: 600,
              color: "#B23F4A",
              background: "#F1F1EF",
              border: "1px solid #E3E3DF",
              borderRadius: 999,
            }}
          >
            {post.category}
          </div>
          <div
            style={{
              fontSize: post.title.length > 24 ? 60 : 76,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: "-0.025em",
              wordBreak: "keep-all",
              color: "#23262A",
            }}
          >
            {post.title}
          </div>
          {post.description && (
            <div
              style={{
                fontSize: 26,
                wordBreak: "keep-all",
                fontWeight: 400,
                lineHeight: 1.45,
                color: "#61666D",
                maxWidth: "88%",
              }}
            >
              {post.description.length > 90
                ? `${post.description.slice(0, 90)}…`
                : post.description}
            </div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 24,
            borderTop: "1px solid #E3E3DF",
            fontSize: 22,
            color: "#61666D",
          }}
        >
          <div style={{ display: "flex", gap: 24 }}>
            <span>{formatPostDate(post.date)}</span>
            <span>{`${post.readingMinutes} min read`}</span>
          </div>
          <span>{SITE.author.name}</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
