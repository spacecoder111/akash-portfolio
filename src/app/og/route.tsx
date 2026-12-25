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
          background: "#0A0A0A",
          color: "#FAFAFA",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            fontSize: 22,
          }}
        >
          <span style={{ color: "#FAFAFA", fontWeight: 600 }}>Akash Kumar</span>
          <span style={{ color: "#71717A" }}>meetakash-ai.vercel.app</span>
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
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
            }}
          >
            <span style={{ color: "#FAFAFA" }}>AI applications and</span>
            <span style={{ color: "#FAFAFA" }}>backend systems.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#A1A1AA",
            }}
          >
            Python · Java · Spring Boot · FastAPI · RAG · Remote MCP
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 20,
            color: "#71717A",
            borderTop: "1px solid #242427",
            paddingTop: 28,
          }}
        >
          <span>AURA</span>
          <span>·</span>
          <span>Auto-SRE</span>
          <span>·</span>
          <span>Twiggy Genie</span>
          <span>·</span>
          <span>JobConnect</span>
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
