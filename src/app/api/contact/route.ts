import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
  email: z.string().trim().email("Provide a valid email address.").max(120),
  company: z.string().trim().max(100).optional().default(""),
  roleType: z
    .enum(["ENGINEERING_ROLE", "AI_SYSTEMS", "FREELANCE_BUILD", "COLLABORATION", "OTHER"])
    .optional()
    .default("ENGINEERING_ROLE"),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(2000),
  // Honeypot field — bots fill it, humans never see it
  website: z.string().max(0).optional().default(""),
});

async function dispatchWebhookNotification(payload: {
  id: string;
  name: string;
  email: string;
  company?: string;
  roleType: string;
  message: string;
}) {
  // Optional Resend email integration
  if (process.env.RESEND_API_KEY && process.env.CONTACT_NOTIFY_EMAIL) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Telemetry <onboarding@resend.dev>",
        to: [process.env.CONTACT_NOTIFY_EMAIL],
        reply_to: payload.email,
        subject: `[PORTFOLIO] ${payload.roleType} inquiry from ${payload.name}`,
        text: `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company || "N/A"}\nType: ${payload.roleType}\n\n${payload.message}\n\nRef: ${payload.id}`,
      }),
      signal: AbortSignal.timeout(5000),
    }).catch(() => undefined);
  }

  // Optional generic webhook (Slack/Discord/custom relay)
  if (process.env.CONTACT_WEBHOOK_URL) {
    await fetch(process.env.CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: `New Portfolio Inquiry [${payload.roleType}] from ${payload.name} (${payload.email}) — ${payload.company || "Direct"}`,
        inquiry: payload,
      }),
      signal: AbortSignal.timeout(5000),
    }).catch(() => undefined);
  }
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`contact:${ip}`, 5, 60_000 * 10);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Rate limit reached. Retry in ${limit.retryAfterSec}s.` },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
      );
    }

    const body = await req.json();

    // Silent honeypot drop for bots
    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "dropped" }, { status: 200 });
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid inquiry payload." },
        { status: 400 }
      );
    }

    const record = await prisma.contactSubmission.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        company: parsed.data.company || null,
        roleType: parsed.data.roleType,
        message: parsed.data.message,
        ipHash: hashIp(ip),
      },
      select: { id: true, createdAt: true, roleType: true },
    });

    // Fire-and-forget notification webhook
    void dispatchWebhookNotification({
      id: record.id,
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company,
      roleType: parsed.data.roleType,
      message: parsed.data.message,
    });

    return NextResponse.json(
      {
        ok: true,
        id: record.id,
        createdAt: record.createdAt,
        message: "Transmission logged. Akash responds within 24 hours.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/contact]", err);
    return NextResponse.json(
      { error: "Unable to persist inquiry right now. Please email directly." },
      { status: 500 }
    );
  }
}
