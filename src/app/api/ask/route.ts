import { NextResponse } from "next/server";
import { z } from "zod";
import { askPortfolioAssistant, matchJobDescription } from "@/lib/rag-engine";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const askSchema = z.object({
  question: z.string().trim().min(2, "Please enter a question.").max(450).optional(),
  jobDescription: z.string().trim().min(15, "Paste at least a short job description.").max(3500).optional(),
  intent: z.enum(["ask", "match"]).optional().default("ask"),
});

export async function POST(req: Request) {
  const started = Date.now();
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`ask:${ip}`, 15, 60_000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Rate limit reached. Please wait ${limit.retryAfterSec}s.` },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = askSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request." },
        { status: 400 }
      );
    }

    // Role matcher mode (no raw JD logged!)
    if (parsed.data.intent === "match") {
      if (!parsed.data.jobDescription) {
        return NextResponse.json(
          { error: "Please paste a job description to analyze." },
          { status: 400 }
        );
      }
      const match = matchJobDescription(parsed.data.jobDescription);
      return NextResponse.json({
        intent: "match",
        match,
        latencyMs: Date.now() - started,
      });
    }

    if (!parsed.data.question) {
      return NextResponse.json({ error: "Please ask a question." }, { status: 400 });
    }

    // Raw visitor questions are intentionally NOT stored by default for privacy.
    const result = await askPortfolioAssistant(parsed.data.question);
    const latencyMs = Date.now() - started;

    return NextResponse.json({
      intent: "ask",
      answer: result.answer,
      sources: result.sources,
      mode: result.mode,
      modelUsed: result.modelUsed,
      warning: result.warning,
      latencyMs,
    });
  } catch (err) {
    console.error("[api/ask]", err);
    return NextResponse.json(
      { error: "The assistant is temporarily unavailable." },
      { status: 500 }
    );
  }
}
