import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.brand.shortName} — ${siteConfig.brand.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STAR_PATH =
  "M12 .6c.72 6.6 4.5 10.68 11.4 11.4-6.9.72-10.68 4.8-11.4 11.4-.72-6.6-4.5-10.68-11.4-11.4C7.5 11.28 11.28 7.2 12 .6Z";

/** Social share card generated at build time with next/og (no external assets). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          background:
            "radial-gradient(circle at 82% 18%, #6A4A2E 0%, #2A1C13 38%, #0D0C0B 78%)",
          color: "#F1E7DA",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Halo rings */}
        <div
          style={{
            position: "absolute",
            right: -190,
            top: -210,
            width: 760,
            height: 760,
            borderRadius: 9999,
            border: "2px solid rgba(232,196,156,0.34)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -70,
            top: -90,
            width: 520,
            height: 520,
            borderRadius: 9999,
            border: "2px solid rgba(201,164,119,0.20)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 60,
            top: 50,
            width: 280,
            height: 280,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(232,196,156,0.55) 0%, rgba(201,164,119,0) 70%)",
            display: "flex",
          }}
        />

        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="46" height="46" viewBox="0 0 24 24">
            <path d={STAR_PATH} fill="#E8C49C" />
          </svg>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 9, fontWeight: 700 }}>
            {siteConfig.brand.name}
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 960 }}>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 8,
              color: "#C9A477",
              fontWeight: 700,
              marginBottom: 20,
            }}
          >
            {siteConfig.brand.role}
          </div>
          <div style={{ display: "flex", fontSize: 82, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2 }}>
            AI UGC Ads That Feel Real.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.1,
              color: "#E8C49C",
              marginTop: 6,
            }}
          >
            And Drive Results.
          </div>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 23,
            color: "#B8AA9A",
          }}
        >
          <div style={{ display: "flex" }}>
            {siteConfig.brand.tagline}
          </div>
          <div
            style={{
              display: "flex",
              padding: "14px 32px",
              borderRadius: 9999,
              background: "linear-gradient(135deg, #F3D8B6 0%, #C9A477 100%)",
              color: "#0D0C0B",
              fontWeight: 700,
              fontSize: 22,
            }}
          >
            View Portfolio
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
