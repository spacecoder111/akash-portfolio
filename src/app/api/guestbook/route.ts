import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";

const guestbookSchema = z.object({
  author: z.string().trim().min(2, "Please enter your name.").max(48),
  role: z.string().trim().max(56).optional().default(""),
  message: z.string().trim().min(6, "Please write at least a short note.").max(260),
  website: z.string().max(0).optional().default(""),
});

export async function GET() {
  try {
    const entries = await prisma.guestbookEntry.findMany({
      where: { approved: true },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        author: true,
        role: true,
        message: true,
        createdAt: true,
      },
    });
    return NextResponse.json({ entries, available: true });
  } catch (err) {
    console.error("[api/guestbook GET]", err);
    // Honest outage status instead of pretending there are 0 entries
    return NextResponse.json(
      { error: "Guestbook database is not configured or temporarily unavailable.", available: false },
      { status: 503 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`guestbook:${ip}`, 4, 60_000 * 5);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Please wait ${limit.retryAfterSec}s before posting again.` },
        { status: 429 }
      );
    }

    const body = await req.json();
    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const parsed = guestbookSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Please check your note." },
        { status: 400 }
      );
    }

    const entry = await prisma.guestbookEntry.create({
      data: {
        author: parsed.data.author,
        role: parsed.data.role || null,
        tag: "Note",
        message: parsed.data.message,
        approved: false, // Requires explicit moderation before public display
        ipHash: hashIp(ip),
      },
      select: { id: true, createdAt: true },
    });

    return NextResponse.json(
      {
        ok: true,
        id: entry.id,
        moderated: true,
        message: "Thanks — your note has been submitted for quick review before appearing publicly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/guestbook POST]", err);
    return NextResponse.json(
      { error: "Database unavailable right now. Please try again later." },
      { status: 503 }
    );
  }
}
