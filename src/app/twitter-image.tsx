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
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Left — large serif L */}
        <div
          style={{
            width: "42%",
            background: ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: bg,
            position: "relative",
          }}
        >
          <span style={{ fontSize: 360, lineHeight: 1, letterSpacing: -16, fontWeight: 400 }}>
            L
          </span>
          <span
            style={{
              position: "absolute",
              top: "30%",
              right: "20%",
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: accent,
            }}
          />
        </div>

        {/* Right — copy */}
        <div
          style={{
            width: "58%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: 64,
            color: ink,
          }}
        >
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 16,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: accent,
              marginBottom: 28,
            }}
          >
            ● Issue Four · Spring 2026
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginBottom: 28 }}>
            <div
              style={{
                fontSize: 76,
                lineHeight: 1.02,
                fontWeight: 400,
                letterSpacing: -2,
                color: ink,
              }}
            >
              On the discipline of
            </div>
            <div
              style={{
                fontSize: 76,
                lineHeight: 1.02,
                fontWeight: 300,
                fontStyle: "italic",
                letterSpacing: -2,
                color: accent,
              }}
            >
              leaving the room early.
            </div>
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 14,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: inkMuted,
            }}
          >
            {new URL(business.url).hostname}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
