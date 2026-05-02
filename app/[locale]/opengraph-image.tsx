import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Trecaffè — Artisan coffee in Rome";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#2B1810",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "80px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Warm accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "#B5532E",
          }}
        />

        {/* Decorative element */}
        <div
          style={{
            position: "absolute",
            top: "80px",
            right: "80px",
            fontSize: "120px",
            color: "#A47E3B",
            opacity: 0.15,
            fontStyle: "italic",
          }}
        >
          Trecaffè
        </div>

        {/* Label */}
        <div
          style={{
            fontSize: "13px",
            color: "#A47E3B",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginBottom: "20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ width: "48px", height: "1px", background: "#A47E3B", opacity: 0.5 }} />
          Roma · Via dei Due Macelli
        </div>

        {/* Main headline */}
        <div
          style={{
            fontSize: "72px",
            fontStyle: "italic",
            fontWeight: 300,
            color: "#F5EDE0",
            lineHeight: 1.05,
            marginBottom: "24px",
            maxWidth: "800px",
          }}
        >
          Caffè artigianale, nel cuore di Roma
        </div>

        {/* Rating */}
        <div
          style={{
            fontSize: "18px",
            color: "#F5EDE0",
            opacity: 0.6,
            marginBottom: "40px",
          }}
        >
          4.6★ · 5.616 recensioni su Google
        </div>

        {/* Brand */}
        <div
          style={{
            fontSize: "28px",
            fontWeight: 400,
            color: "#F5EDE0",
            opacity: 0.3,
            letterSpacing: "0.05em",
          }}
        >
          trecaffe.it
        </div>
      </div>
    ),
    size
  );
}
