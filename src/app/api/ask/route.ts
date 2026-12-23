import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { askPortfolioTwin } from "@/lib/rag-engine";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const askSchema = z.object({
  question: z.string().trim().min(2, "Ask a technical question.").max(400),
});

export async function POST(req: Request) {
  const started = Date.now();
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`ask:${ip}`, 15, 60_000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `AI twin rate limit hit. Wait ${limit.retryAfterSec}s.` },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = askSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid question." },
        { status: 400 }
      );
    }

    const result = await askPortfolioTwin(parsed.data.question);
    const latencyMs = Math.max(12, Date.now() - started);

    // Log telemetry asynchronously (non-blocking if SQLite is locked briefly)
    void Promise.all([
      prisma.askQueryLog.create({
        data: {
          question: parsed.data.question,
          matched: result.matchedId,
          mode: result.mode,
          latencyMs,
        },
      }),
      prisma.portfolioMetric.upsert({
        where: { key: "ai_queries" },
        update: { value: { increment: 1 } },
        create: { key: "ai_queries", label: "AI Twin Queries", value: 1 },
      }),
    ]).catch(() => undefined);

    return NextResponse.json({
      answer: result.answer,
      sources: result.sources,
      mode: result.mode,
      latencyMs,
    });
  } catch (err) {
    console.error("[api/ask]", err);
    return NextResponse.json(
      { error: "AI twin temporarily unavailable." },
      { status: 500 }
    );
  }
}
