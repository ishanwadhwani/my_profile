import { ImageResponse } from "next/og";

export const alt = "Ishan Wadhwani, data engineer and product builder";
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
          padding: "72px",
          background: "#f5f3ee",
          color: "#1a1916",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 12,
              background: "#1a1916",
              color: "#f5f3ee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
            }}
          >
            iw
          </div>
          <div style={{ fontSize: 30, color: "#5d5950" }}>ishanwadhwani.vercel.app</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 26, color: "#2346c7", fontFamily: "monospace" }}>
            SELECT * FROM ishan;
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, display: "flex", flexWrap: "wrap" }}>
            <span>Data engineer who also ships the whole&nbsp;</span>
            <span style={{ color: "#c2410c" }}>product.</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 32, fontSize: 26, color: "#5d5950" }}>
          <span>Snowflake</span>
          <span>Terraform</span>
          <span>Airflow</span>
          <span>Next.js</span>
          <span>TypeScript</span>
          <span>Postgres</span>
        </div>
      </div>
    ),
    size,
  );
}
