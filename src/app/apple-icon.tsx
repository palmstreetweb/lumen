import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const { accent, bg, ink } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: ink,
          fontFamily: "serif",
          position: "relative",
        }}
      >
        <span style={{ fontSize: 132, lineHeight: 1, fontWeight: 400, letterSpacing: -4 }}>
          L
        </span>
        <span
          style={{
            position: "absolute",
            top: 36,
            right: 36,
            width: 24,
            height: 24,
            borderRadius: "50%",
            background: accent,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
