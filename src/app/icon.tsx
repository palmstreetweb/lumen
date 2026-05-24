import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
        <span style={{ fontSize: 24, lineHeight: 1, fontWeight: 400, letterSpacing: -1 }}>
          L
        </span>
        <span
          style={{
            position: "absolute",
            top: 6,
            right: 6,
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: accent,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
