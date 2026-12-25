import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const dynamic = "force-static";

export async function GET() {
  const image = new ImageResponse(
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
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            fontSize: 24,
          }}
        >
          <span style={{ color: "#9ED9B9", fontWeight: 600 }}>Akash Kumar</span>
          <span style={{ color: "#82877D" }}>meetakash-ai.vercel.app</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "#F2F2ED" }}>I build software that</span>
            <div style={{ display: "flex", gap: 18 }}>
              <span style={{ color: "#F2F2ED" }}>makes</span>
              <span style={{ color: "#9ED9B9", fontStyle: "italic" }}>AI useful.</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#B0B4AB",
            }}
          >
            AI agents, document intelligence, and Java/Python backend systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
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

  const png = await image.arrayBuffer();
  return new Response(png, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, s-maxage=604800",
    },
  });
}
