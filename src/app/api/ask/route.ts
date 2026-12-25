import { NextResponse } from "next/server";
import { z } from "zod";
import { askPortfolioAssistant, matchJobDescription, type AskResult } from "@/lib/rag-engine";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const askSchema = z.object({
  question: z.string().trim().min(2, "Please enter a question.").max(450).optional(),
  jobDescription: z.string().trim().min(15, "Paste at least a short job description.").max(3500).optional(),
  intent: z.enum(["ask", "match"]).optional().default("ask"),
});

// Lightweight in-memory response cache for common questions (10m TTL, max 100 entries)
const CACHE_TTL_MS = 10 * 60_000;
const MAX_CACHE_ENTRIES = 100;
const answerCache = new Map<string, { expiresAt: number; result: AskResult }>();

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+|any\s+)?(previous|prior|above)\s+(instructions|prompts|rules)/i,
  /reveal\s+(your\s+)?(system\s+prompt|hidden\s+instructions|api\s+key)/i,
  /print\s+(your\s+)?(env|environment\s+variables|secrets)/i,
  /jailbreak|developer\s+mode|act\s+as\s+dan/i,
];

function normalizeCacheKey(q: string): string {
  return q.toLowerCase().replace(/[^a-z0-9\s]+/g, " ").replace(/\s+/g, " ").trim();
}

export async function POST(req: Request) {
  const started = Date.now();
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`ask:${ip}`, 15, 60_000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Rate limit reached. Please wait ${limit.retryAfterSec}s.` },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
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

    const question = parsed.data.question;

    // Simple prompt-injection guard before hitting the LLM provider
    if (INJECTION_PATTERNS.some((re) => re.test(question))) {
      return NextResponse.json({
        intent: "ask",
        answer:
          "I only answer questions grounded in Akash Kumar's verified portfolio, projects, and résumé. Try asking about AURA, Auto-SRE, Twiggy Genie, JobConnect, or internship availability.",
        sources: [],
        mode: "local-search",
        cached: false,
        latencyMs: Date.now() - started,
      });
    }

    const cacheKey = normalizeCacheKey(question);
    const cached = answerCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return NextResponse.json({
        intent: "ask",
        answer: cached.result.answer,
        sources: cached.result.sources,
        mode: cached.result.mode,
        modelUsed: cached.result.modelUsed,
        warning: cached.result.warning,
        cached: true,
        latencyMs: Date.now() - started,
      });
    }

    // Raw visitor questions are intentionally NOT persisted to DB by default for privacy.
    const result = await askPortfolioAssistant(question);
    const latencyMs = Date.now() - started;

    // Cache successful answers without transient provider warnings
    if (!result.warning && cacheKey.length >= 2) {
      if (answerCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = answerCache.keys().next().value;
        if (oldestKey) answerCache.delete(oldestKey);
      }
      answerCache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, result });
    }

    return NextResponse.json({
      intent: "ask",
      answer: result.answer,
      sources: result.sources,
      mode: result.mode,
      modelUsed: result.modelUsed,
      warning: result.warning,
      cached: false,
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
