import { ImageResponse } from "next/og";

export const alt = "Hive Tech Consultancy — Your outsourced IT department";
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
          justifyContent: "space-between",
          background: "#0E1F3D",
          color: "#FFFFFF",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 12,
              background: "#F5A524",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0E1F3D",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            H
          </div>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, letterSpacing: 1 }}>
            HIVE TECH
          </div>
          <div
            style={{
              marginLeft: "auto",
              border: "1px solid rgba(255,255,255,0.35)",
              borderRadius: 999,
              padding: "10px 20px",
              fontSize: 17,
              color: "#F5A524",
            }}
          >
            NAIROBI · KENYA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2 }}>
            Your outsourced IT department.
          </div>
          <div style={{ marginTop: 18, fontSize: 42, fontWeight: 700, color: "#F5A524" }}>
            Published prices. Written SLA.
          </div>
          <div style={{ marginTop: 28, fontSize: 26, color: "rgba(255,255,255,0.75)" }}>
            Technology that keeps your business moving.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 36,
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: 24,
            fontSize: 20,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          <span>From KES 20,000/month</span>
          <span>30-min critical response</span>
          <span>Named account manager</span>
        </div>
      </div>
    ),
    size,
  );
}
