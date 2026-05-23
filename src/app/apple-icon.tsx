import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  const initial = business.name.charAt(0) || "S";

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 110,
          background: "#2563EB", // Royal Blue
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FFFFFF",
          fontWeight: "bold",
          fontFamily: "sans-serif",
          borderRadius: "22%",
        }}
      >
        {initial}
      </div>
    ),
    {
      ...size,
    }
  );
}
