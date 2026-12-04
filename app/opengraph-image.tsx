import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site-config";
import { ogFonts } from "@/lib/og-fonts";

export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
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
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 18, height: 18, borderRadius: 999, background: "#F08081" }} />
          <div style={{ display: "flex", fontSize: 32, letterSpacing: "-0.02em" }}>
            <span style={{ fontWeight: 600, color: "#23262A" }}>Joyous</span>
            <span style={{ fontWeight: 400, color: "#61666D" }}>Garage</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "#23262A",
            }}
          >
            Notes from a garage
          </div>
          <div
            style={{
              fontSize: 50,
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#61666D",
            }}
          >
            where code becomes craft.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 28,
            borderTop: "1px solid #E3E3DF",
            fontSize: 24,
            color: "#61666D",
          }}
        >
          <span>{SITE.shortDescription}</span>
          <span>joyousgarage.com</span>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
