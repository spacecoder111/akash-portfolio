import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z.string().trim().email("Please enter a valid email address.").max(120),
  company: z.string().trim().max(100).optional().default(""),
  roleType: z
    .enum(["ENGINEERING_ROLE", "AI_SYSTEMS", "INTERNSHIP", "COLLABORATION", "OTHER"])
    .optional()
    .default("ENGINEERING_ROLE"),
  message: z.string().trim().min(10, "Please share at least 10 characters.").max(2000),
  website: z.string().max(0).optional().default(""),
});

async function sendNotification(payload: {
  id: string;
  name: string;
  email: string;
  company?: string;
  roleType: string;
  message: string;
}): Promise<{ status: "SENT" | "FAILED" | "SKIPPED_UNCONFIGURED"; error?: string }> {
  const hasResend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_NOTIFY_EMAIL);
  const hasWebhook = Boolean(process.env.CONTACT_WEBHOOK_URL);

  if (!hasResend && !hasWebhook) {
    return { status: "SKIPPED_UNCONFIGURED" };
  }

  const errors: string[] = [];
  let anySent = false;

  if (hasResend) {
    try {
      const fromAddr =
        process.env.RESEND_FROM_EMAIL || "Portfolio Inquiry <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [process.env.CONTACT_NOTIFY_EMAIL],
          reply_to: payload.email,
          subject: `[Portfolio · ${payload.roleType}] Inquiry from ${payload.name}`,
          text: `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company || "N/A"}\nType: ${payload.roleType}\nRef: ${payload.id}\n\n${payload.message}`,
        }),
        signal: AbortSignal.timeout(7000),
      });
      if (res.ok) anySent = true;
      else errors.push(`Resend HTTP ${res.status}`);
    } catch (err) {
      errors.push(`Resend error: ${err instanceof Error ? err.message : "unknown"}`);
    }
  }

  if (hasWebhook) {
    try {
      const res = await fetch(process.env.CONTACT_WEBHOOK_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `New Portfolio Inquiry [${payload.roleType}] from ${payload.name} (${payload.email}) — ${payload.company || "Direct"}`,
          inquiry: payload,
        }),
        signal: AbortSignal.timeout(7000),
      });
      if (res.ok) anySent = true;
      else errors.push(`Webhook HTTP ${res.status}`);
    } catch (err) {
      errors.push(`Webhook error: ${err instanceof Error ? err.message : "unknown"}`);
    }
  }

  if (anySent && errors.length === 0) return { status: "SENT" };
  return { status: "FAILED", error: errors.join("; ").slice(0, 300) };
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`contact:${ip}`, 5, 60_000 * 10);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Too many requests. Please retry in ${limit.retryAfterSec}s.` },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
      );
    }

    const body = await req.json();
    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "dropped" }, { status: 200 });
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid inquiry details." },
        { status: 400 }
      );
    }

    // Require real DB persistence or direct honest failure
    const record = await prisma.contactSubmission.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        company: parsed.data.company || null,
        roleType: parsed.data.roleType,
        message: parsed.data.message,
        ipHash: hashIp(ip),
        notificationStatus: "PENDING",
      },
      select: { id: true, createdAt: true },
    });

    const notify = await sendNotification({
      id: record.id,
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company,
      roleType: parsed.data.roleType,
      message: parsed.data.message,
    });

    await prisma.contactSubmission.update({
      where: { id: record.id },
      data: {
        notificationStatus: notify.status,
        notificationError: notify.error ?? null,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        id: record.id,
        createdAt: record.createdAt,
        notificationStatus: notify.status,
        message:
          notify.status === "SENT"
            ? "Your message was saved and emailed to Akash."
            : notify.status === "FAILED"
            ? "Your message was saved, though email notification failed. Please also email akash319799@gmail.com directly for urgent roles."
            : "Your message was saved to the database. For immediate replies, email akash319799@gmail.com directly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/contact]", err);
    return NextResponse.json(
      {
        error:
          "Storage is currently unavailable. Please email akash319799@gmail.com or message on WhatsApp directly.",
      },
      { status: 503 }
    );
  }
}
