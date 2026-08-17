import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0b",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 56,
            height: 4,
            background: "#e8283f",
            marginBottom: 40,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#a3a1a0",
            marginBottom: 24,
          }}
        >
          {site.hero.eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            fontWeight: 600,
            color: "#f5f4f0",
            lineHeight: 1.1,
            maxWidth: 980,
          }}
        >
          Pretty edits don&apos;t sell. Conversions do.
        </div>
      </div>
    ),
    { ...size },
  );
}
