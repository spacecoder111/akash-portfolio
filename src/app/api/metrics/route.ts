import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const eventSchema = z.object({
  type: z.enum(["RESUME_PREVIEW", "RESUME_DOWNLOAD", "PROJECT_VIEW"]),
  target: z.string().trim().max(64).optional(),
});

// Intentionally no public visitor/download counters returned with fabricated defaults.
export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`metrics:${ip}`, 30, 60_000);
    if (!limit.allowed) {
      return NextResponse.json({ recorded: false }, { status: 429 });
    }

    const origin = req.headers.get("origin");
    const host = req.headers.get("host");
    if (origin && host && !origin.includes(host)) {
      return NextResponse.json({ recorded: false }, { status: 403 });
    }

    const body = await req.json();
    const parsed = eventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid event." }, { status: 400 });
    }

    await prisma.portfolioEvent.create({
      data: {
        type: parsed.data.type,
        target: parsed.data.target ?? null,
      },
    });

    return NextResponse.json({ recorded: true }, { status: 201 });
  } catch {
    return NextResponse.json({ recorded: false }, { status: 503 });
  }
}
