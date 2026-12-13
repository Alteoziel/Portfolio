import { ImageResponse } from "next/og";

export const alt = "Aedin Richardson, product builder";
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
          justifyContent: "flex-end",
          padding: 80,
          background: "#06110d",
          backgroundImage:
            "radial-gradient(circle at 25% 30%, #1a4a36 0%, #06110d 60%)",
          color: "#e7f3ea",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            color: "#c9b07a",
            textTransform: "uppercase",
          }}
        >
          Cedar City, Utah
        </div>
        <div style={{ display: "flex", fontSize: 96, marginTop: 20 }}>
          Aedin Richardson
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 40,
            marginTop: 24,
            color: "#6ee7a8",
          }}
        >
          Product builder · 4 live apps · Built with AI
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            marginTop: 16,
            color: "#8eaa99",
          }}
        >
          Software development, Southern Utah University, spring 2027
        </div>
      </div>
    ),
    { ...size },
  );
}
