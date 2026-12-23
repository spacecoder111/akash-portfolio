import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.projectView.deleteMany({
    where: { slug: { in: ["taskflow", "systems-lab", "algo-archive"] } },
  });

  const metrics = [
    { key: "resume_downloads", label: "Resume downloads", value: 148 },
    { key: "total_visitors", label: "Visits", value: 1420 },
    { key: "ai_queries", label: "Questions asked", value: 312 },
  ];

  for (const m of metrics) {
    await prisma.portfolioMetric.upsert({
      where: { key: m.key },
      update: {},
      create: m,
    });
  }

  const projects = [
    { slug: "aura-rag", title: "AURA — Agentic RAG Research Assistant", views: 364, blueprints: 151 },
    { slug: "twiggy-genie", title: "Twiggy Genie — Food Ordering AI Agent", views: 289, blueprints: 124 },
    { slug: "jobconnect", title: "JobConnect — Full-Stack Job Portal", views: 297, blueprints: 118 },
    { slug: "auto-sre", title: "Auto-SRE — Self-Healing Production Engineer", views: 418, blueprints: 192 },
  ];

  for (const p of projects) {
    await prisma.projectView.upsert({
      where: { slug: p.slug },
      update: { title: p.title },
      create: p,
    });
  }

  const existingCount = await prisma.guestbookEntry.count();
  if (existingCount === 0) {
    await prisma.guestbookEntry.createMany({
      data: [
        {
          author: "Rohan Mehta",
          role: "Backend Engineer",
          tag: "Architecture",
          message: "Enforcing dietary and allergen safeguards in code instead of just prompts in Twiggy Genie is great engineering.",
        },
        {
          author: "Priya Nair",
          role: "ML Engineer",
          tag: "AI / RAG",
          message: "Pairing BM25 + vector search with RRF and page-level OCR fallback makes AURA genuinely practical.",
        },
        {
          author: "Siddharth Rao",
          role: "Tech Lead",
          tag: "Security",
          message: "Nice work on rotating refresh tokens and idempotent Razorpay webhooks in JobConnect.",
        },
      ],
    });
  }

  console.log("Database synced with resume projects (AURA, Twiggy Genie, JobConnect, Auto-SRE).");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
