import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const eventSchema = z.object({
  type: z.enum(["VISIT", "PROJECT_VIEW", "BLUEPRINT_VIEW"]),
  slug: z.string().trim().max(64).optional(),
});

export async function GET() {
  try {
    const [metrics, projects, endorsementCount] = await Promise.all([
      prisma.portfolioMetric.findMany(),
      prisma.projectView.findMany({
        select: { slug: true, views: true, blueprints: true },
      }),
      prisma.guestbookEntry.count({ where: { approved: true } }),
    ]);

    const metricMap: Record<string, number> = {};
    for (const m of metrics) metricMap[m.key] = m.value;

    const projectMap: Record<string, { views: number; blueprints: number }> = {};
    for (const p of projects) {
      projectMap[p.slug] = { views: p.views, blueprints: p.blueprints };
    }

    return NextResponse.json({
      resumeDownloads: metricMap.resume_downloads ?? 0,
      totalVisitors: metricMap.total_visitors ?? 0,
      aiQueries: metricMap.ai_queries ?? 0,
      endorsements: endorsementCount,
      projects: projectMap,
    });
  } catch (err) {
    console.error("[api/metrics GET]", err);
    return NextResponse.json(
      {
        resumeDownloads: 148,
        totalVisitors: 1420,
        aiQueries: 312,
        endorsements: 3,
        projects: {},
      },
      { status: 200 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = eventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid telemetry event." }, { status: 400 });
    }

    if (parsed.data.type === "VISIT") {
      const updated = await prisma.portfolioMetric.upsert({
        where: { key: "total_visitors" },
        update: { value: { increment: 1 } },
        create: { key: "total_visitors", label: "System Sessions", value: 1 },
      });
      return NextResponse.json({ ok: true, totalVisitors: updated.value });
    }

    if (parsed.data.slug && parsed.data.type === "PROJECT_VIEW") {
      const updated = await prisma.projectView.upsert({
        where: { slug: parsed.data.slug },
        update: { views: { increment: 1 } },
        create: { slug: parsed.data.slug, title: parsed.data.slug, views: 1, blueprints: 0 },
      });
      return NextResponse.json({ ok: true, views: updated.views, blueprints: updated.blueprints });
    }

    if (parsed.data.slug && parsed.data.type === "BLUEPRINT_VIEW") {
      const updated = await prisma.projectView.upsert({
        where: { slug: parsed.data.slug },
        update: { blueprints: { increment: 1 } },
        create: { slug: parsed.data.slug, title: parsed.data.slug, views: 1, blueprints: 1 },
      });
      return NextResponse.json({ ok: true, views: updated.views, blueprints: updated.blueprints });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/metrics POST]", err);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
