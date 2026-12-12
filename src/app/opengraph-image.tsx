import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 85% 22%, #FFD5A2 0%, #FAF6EF 52%, #F3EDE4 100%)",
          color: "#1C1009",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "20px",
              background: "linear-gradient(145deg, #41230F, #1C1009)",
              color: "#FFFCF8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 800,
            }}
          >
            DP
          </div>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "#67594D",
              letterSpacing: "0.08em",
            }}
          >
            FINAL-YEAR CSE STUDENT
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            Debasish Pradhan
          </div>
          <div
            style={{
              fontSize: "36px",
              fontWeight: 700,
              color: "#C85C0B",
            }}
          >
            Software Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(65, 35, 15, 0.14)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#67594D",
          }}
        >
          <span>Web Development · Problem Solving · Computer Science</span>
          <span style={{ color: "#41230F", fontWeight: 700 }}>Portfolio</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
