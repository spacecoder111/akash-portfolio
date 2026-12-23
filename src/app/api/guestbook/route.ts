import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";

const BANNED_TERMS = ["http://", "https://", "crypto", "casino", "telegram", "whatsapp"];

const guestbookSchema = z.object({
  author: z.string().trim().min(2, "Please enter your name.").max(48),
  role: z.string().trim().max(56).optional().default(""),
  tag: z.string().trim().max(24).optional().default("Note"),
  message: z.string().trim().min(6, "Please write at least a short note.").max(260),
  website: z.string().max(0).optional().default(""),
});

export async function GET() {
  try {
    const entries = await prisma.guestbookEntry.findMany({
      where: { approved: true },
      orderBy: { createdAt: "desc" },
      take: 24,
      select: {
        id: true,
        author: true,
        role: true,
        tag: true,
        message: true,
        createdAt: true,
      },
    });
    return NextResponse.json({ entries });
  } catch (err) {
    console.error("[api/guestbook GET]", err);
    return NextResponse.json({ entries: [] }, { status: 200 });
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

    const lowerMsg = parsed.data.message.toLowerCase();
    const flagged = BANNED_TERMS.some((term) => lowerMsg.includes(term));

    const entry = await prisma.guestbookEntry.create({
      data: {
        author: parsed.data.author,
        role: parsed.data.role || null,
        tag: parsed.data.tag || "Note",
        message: parsed.data.message,
        approved: !flagged,
        ipHash: hashIp(ip),
      },
      select: {
        id: true,
        author: true,
        role: true,
        tag: true,
        message: true,
        createdAt: true,
        approved: true,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        entry,
        moderated: flagged,
        message: flagged
          ? "Thanks — your note is waiting for quick review."
          : "Thanks for leaving a note.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/guestbook POST]", err);
    return NextResponse.json({ error: "Couldn't save your note right now." }, { status: 500 });
  }
}
