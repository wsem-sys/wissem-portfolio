import { ImageResponse } from "next/og";

export const alt = "Wissem Khlifi — Développeur Full-Stack & IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse at 30% 20%, #10254d 0%, #050505 55%)",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 12,
            color: "#7dd3fc",
          }}
        >
          PORTFOLIO — SYSTÈME EN LIGNE
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 110,
            fontWeight: 700,
            letterSpacing: 4,
            color: "#ffffff",
          }}
        >
          WISSEM KHLIFI
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 34,
            color: "#38bdf8",
            letterSpacing: 6,
          }}
        >
          FULL-STACK DEVELOPER · AI BUILDER
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 52,
            width: 240,
            height: 4,
            borderRadius: 2,
            background: "linear-gradient(90deg, #38bdf8, #818cf8)",
          }}
        />
      </div>
    ),
    size,
  );
}
