import { ImageResponse } from "next/og";

export const runtime = "edge";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: "#111210",
          color: "#F2F2ED",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #30332D",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#9ED9B9",
            letterSpacing: "0.02em",
          }}
        >
          <span>Akash Kumar</span>
          <span style={{ color: "#82877D" }}>meetakash-ai.vercel.app</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 960,
            }}
          >
            I build software that makes{" "}
            <span style={{ color: "#9ED9B9", fontStyle: "italic" }}>AI useful.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#B0B4AB",
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            AI agents, document intelligence, and Java/Python backend systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 20,
            color: "#82877D",
            borderTop: "1px solid #30332D",
            paddingTop: 28,
          }}
        >
          <span>AURA · Corrective RAG</span>
          <span>·</span>
          <span>Auto-SRE</span>
          <span>·</span>
          <span>Twiggy Genie · MCP</span>
          <span>·</span>
          <span>JobConnect · Spring Boot</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
