import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { prisma } from "@/lib/prisma";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
} from "@/data/portfolio";
import {
  REAL_RESUMES,
  RESUME_PROJECTS_EXACT,
  RESUME_SKILLS_EXACT,
  type ResumeVariant,
} from "@/data/resumes";

function esc(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if (cur.length + 1 + w.length <= maxChars) cur += " " + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

// Faithful 1-page Times-serif LaTeX-style PDF 1.4 generator matching Akash's exact uploaded resume layout
function buildExactLatexPdf(variant: ResumeVariant): Buffer {
  const ops: string[] = [];
  const L = 40;
  const R = 572;
  let y = 754;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: "/F1" | "/F2" | "/F3" = "/F1",
    size = 9.5
  ) => {
    ops.push(`BT ${font} ${size} Tf ${x.toFixed(1)} ${yPos.toFixed(1)} Td (${esc(text)}) Tj ET`);
  };

  const drawCentered = (
    text: string,
    yPos: number,
    font: "/F1" | "/F2" | "/F3" = "/F1",
    size = 9.5
  ) => {
    const estWidth = text.length * size * 0.455;
    const x = Math.max(L, (612 - estWidth) / 2);
    drawText(text, x, yPos, font, size);
  };

  const drawRight = (
    text: string,
    yPos: number,
    font: "/F1" | "/F2" | "/F3" = "/F1",
    size = 9
  ) => {
    const estWidth = text.length * size * 0.46;
    drawText(text, Math.max(L, R - estWidth), yPos, font, size);
  };

  const drawRule = (yPos: number, width = 0.7) => {
    ops.push(`0.15 0.15 0.15 RG ${width} w ${L} ${yPos.toFixed(1)} m ${R} ${yPos.toFixed(1)} l S`);
  };

  const drawSection = (title: string) => {
    y -= 16;
    drawText(title, L, y, "/F2", 11);
    y -= 3.5;
    drawRule(y, 0.75);
    y -= 12.5;
  };

  // Header (centered, classic LaTeX CV style)
  drawCentered(PROFILE.fullName, y, "/F2", 19);
  y -= 15;
  drawCentered(variant.roleTitle, y, "/F1", 10);
  y -= 13;
  drawCentered(
    `${PROFILE.phone}  |  ${PROFILE.email}  |  LinkedIn  |  GitHub`,
    y,
    "/F1",
    8.8
  );
  y -= 6;

  // Summary
  drawSection("Summary");
  for (const line of wrapText(variant.summary, 102)) {
    drawText(line, L, y, "/F1", 9.4);
    y -= 12;
  }

  // Education
  drawSection("Education");
  drawText(EDUCATION.school, L, y, "/F2", 9.8);
  drawRight("Jul 2023 - Present", y, "/F1", 9.2);
  y -= 12;
  drawText(EDUCATION.degree, L, y, "/F1", 9.3);
  drawRight(EDUCATION.location, y, "/F1", 9.2);
  y -= 12;
  drawText(`CGPA: ${EDUCATION.cgpa}`, L, y, "/F1", 9.3);
  drawRight("Expected Graduation: 2027", y, "/F1", 9.2);
  y -= 4;

  // Projects (exact ordering per role variant!)
  drawSection("Projects");
  for (const slug of variant.projectOrder) {
    const p = RESUME_PROJECTS_EXACT[slug];
    drawText(`${p.title}  |  Live  |  GitHub`, L, y, "/F2", 9.6);
    drawRight(p.stackLine, y, "/F3", 8.8);
    y -= 12.5;

    for (const bullet of p.bullets) {
      const wrapped = wrapText(bullet, 98);
      wrapped.forEach((line, idx) => {
        if (idx === 0) {
          drawText("*", L + 6, y, "/F2", 8.5);
        }
        drawText(line, L + 16, y, "/F1", 9.1);
        y -= 11.4;
      });
    }
    y -= 5;
  }

  // Technical Skills (exact ordering per role variant!)
  drawSection("Technical Skills");
  const skillMap = new Map(RESUME_SKILLS_EXACT.map((s) => [s.label, s]));
  for (const label of variant.skillOrder) {
    const s = skillMap.get(label);
    if (!s) continue;
    const prefix = `${s.label}: `;
    drawText(prefix, L, y, "/F2", 9.2);
    const valueX = L + prefix.length * 4.55;
    drawText(s.value, valueX, y, "/F1", 9.1);
    y -= 12;
  }

  // Certifications
  drawSection("Certifications");
  for (const c of CERTIFICATIONS) {
    drawText(c.title, L, y, "/F2", 9.2);
    drawText(`- ${c.issuer}`, L + c.title.length * 4.85 + 6, y, "/F1", 9.0);
    drawRight(c.date, y, "/F1", 9.0);
    y -= 12;
  }

  // Achievements
  drawSection("Achievements");
  for (const a of ACHIEVEMENTS) {
    if (a.date === "Ongoing") {
      const line = `Solved 800+ competitive programming problems across LeetCode, Codeforces, CodeChef, HackerRank, InterviewBit and SPOJ.`;
      for (const wl of wrapText(line, 102)) {
        drawText(wl, L, y, "/F1", 9.1);
        y -= 11.5;
      }
    } else {
      drawText(a.title, L, y, "/F2", 9.2);
      drawText(`- ${a.issuer}`, L + a.title.length * 4.75 + 8, y, "/F1", 8.9);
      drawRight(a.date, y, "/F1", 9.0);
      y -= 12;
    }
  }

  const streamContent = ops.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >> endobj",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >> endobj",
    "6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Italic >> endobj",
    `7 0 obj << /Length ${Buffer.byteLength(streamContent, "utf8")} >> stream\n${streamContent}\nendstream endobj`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj + "\n";
  }
  const xref = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;

  return Buffer.from(pdf, "utf8");
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const variantParam = (url.searchParams.get("variant") || "ai").toLowerCase();
  const variant = REAL_RESUMES.find((r) => r.id === variantParam) ?? REAL_RESUMES[0];

  // Track views softly
  void prisma.portfolioMetric
    .upsert({
      where: { key: "resume_downloads" },
      update: { value: { increment: 1 } },
      create: { key: "resume_downloads", label: "Resume views", value: 1 },
    })
    .catch(() => undefined);

  // If Akash places his untouched PDF at public/resume.pdf (or resume-ai.pdf, etc.), serve it directly!
  const candidateFiles = [
    path.join(process.cwd(), "public", `resume-${variant.id}.pdf`),
    path.join(process.cwd(), "public", "resume.pdf"),
  ];
  for (const filePath of candidateFiles) {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath);
      return new NextResponse(new Uint8Array(raw), {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `inline; filename="Akash_Kumar_${variant.id}_Resume.pdf"`,
          "Cache-Control": "no-store",
        },
      });
    }
  }

  const pdfBuffer = buildExactLatexPdf(variant);
  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="Akash_Kumar_${variant.id}_Resume.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
