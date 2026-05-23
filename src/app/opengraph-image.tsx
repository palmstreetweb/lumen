import { ImageResponse } from "next/og";
import { business } from "@/lib/business";
import { content } from "@/lib/content";

export const alt = business.name;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#FFFFFF",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "80px",
          color: "#111827",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Accent Bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "16px",
            background: "#2563EB", // Royal Blue accent
          }}
        />

        {/* Brand Logo / Name */}
        <div
          style={{
            fontSize: 40,
            fontWeight: "bold",
            letterSpacing: "0.1em",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              backgroundColor: "#2563EB",
              borderRadius: "50%",
              marginRight: "16px",
            }}
          />
          {business.name}
        </div>

        {/* Content Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "900px",
            marginTop: "auto",
            marginBottom: "auto",
          }}
        >
          <div
            style={{
              fontSize: 56,
              fontWeight: "bold",
              lineHeight: 1.2,
              marginBottom: "24px",
              color: "#111827",
            }}
          >
            {business.tagline}
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#4B5563",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span>{business.email}</span>
            <span style={{ margin: "0 12px" }}>•</span>
            <span>Design Template Starter</span>
          </div>
        </div>

        {/* Dynamic Graphic Accent */}
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            right: "80px",
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            border: "8px solid #2563EB",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
