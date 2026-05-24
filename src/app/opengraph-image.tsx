import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = business.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          fontFamily: "serif",
          padding: 72,
          position: "relative",
        }}
      >
        {/* Editorial top rule */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `1px solid ${inkMuted}`,
            paddingBottom: 16,
            color: inkMuted,
            fontFamily: "monospace",
            fontSize: 18,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span>Vol. 4 · Spring 2026</span>
          <span style={{ color: accent }}>● {business.name}</span>
        </div>

        {/* Headline */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            color: ink,
            paddingTop: 40,
            paddingBottom: 40,
          }}
        >
          <div
            style={{
              fontSize: 124,
              lineHeight: 0.95,
              fontWeight: 400,
              letterSpacing: -3,
              color: ink,
              display: "flex",
            }}
          >
            On the discipline
          </div>
          <div
            style={{
              fontSize: 124,
              lineHeight: 0.95,
              fontWeight: 300,
              fontStyle: "italic",
              color: accent,
              letterSpacing: -3,
              display: "flex",
            }}
          >
            of leaving the room early.
          </div>
        </div>

        {/* Bottom rule */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${inkMuted}`,
            paddingTop: 16,
            color: inkMuted,
            fontFamily: "monospace",
            fontSize: 16,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span>An independent quarterly on the craft of design</span>
          <span>{new URL(business.url).hostname}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
