import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { prisma } from "@/lib/prisma";
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION, PROFILE } from "@/data/portfolio";
import {
  REAL_RESUMES,
  RESUME_PROJECTS_EXACT,
  RESUME_SKILLS_EXACT,
  type ResumeVariant,
} from "@/data/resumes";

interface LinkAnnot {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  url: string;
}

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

// Generates a clean 1-page Times-serif PDF with REAL clickable URI link annotations
function buildResumePdf(variant: ResumeVariant): Buffer {
  const ops: string[] = [];
  const annots: LinkAnnot[] = [];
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

  const drawLink = (
    text: string,
    x: number,
    yPos: number,
    url: string,
    font: "/F1" | "/F2" = "/F1",
    size = 9
  ): number => {
    const estWidth = text.length * size * 0.48;
    ops.push("0.09 0.36 0.27 rg"); // subtle forest green link tint
    drawText(text, x, yPos, font, size);
    ops.push("0 0 0 rg");
    annots.push({ x1: x, y1: yPos - 2, x2: x + estWidth, y2: yPos + size, url });
    return estWidth;
  };

  const drawCentered = (text: string, yPos: number, font: "/F1" | "/F2" = "/F1", size = 9.5) => {
    const estWidth = text.length * size * 0.46;
    drawText(text, Math.max(L, (612 - estWidth) / 2), yPos, font, size);
  };

  const drawRight = (text: string, yPos: number, font: "/F1" | "/F2" | "/F3" = "/F1", size = 9) => {
    const estWidth = text.length * size * 0.46;
    drawText(text, Math.max(L, R - estWidth), yPos, font, size);
  };

  const drawSection = (title: string) => {
    y -= 15.5;
    drawText(title, L, y, "/F2", 11);
    y -= 3.5;
    ops.push(`0.15 0.15 0.15 RG 0.75 w ${L} ${y.toFixed(1)} m ${R} ${y.toFixed(1)} l S`);
    y -= 12.5;
  };

  // Header with real clickable Email, LinkedIn & GitHub
  drawCentered(PROFILE.fullName, y, "/F2", 19);
  y -= 15;
  drawCentered(variant.roleTitle, y, "/F1", 10);
  y -= 13;

  let hx = 132;
  drawText(`${PROFILE.phone}  |  `, hx, y, "/F1", 8.8);
  hx += (`${PROFILE.phone}  |  `).length * 4.25;
  hx += drawLink(PROFILE.email, hx, y, `mailto:${PROFILE.email}`, "/F1", 8.8);
  drawText("  |  ", hx, y, "/F1", 8.8);
  hx += 18;
  hx += drawLink("LinkedIn", hx, y, PROFILE.linkedin, "/F1", 8.8);
  drawText("  |  ", hx, y, "/F1", 8.8);
  hx += 18;
  drawLink("GitHub", hx, y, PROFILE.github, "/F1", 8.8);
  y -= 6;

  drawSection("Summary");
  for (const line of wrapText(variant.summary, 102)) {
    drawText(line, L, y, "/F1", 9.3);
    y -= 11.8;
  }

  drawSection("Education");
  drawText(EDUCATION.school, L, y, "/F2", 9.8);
  drawRight("Jul 2023 - Present", y, "/F1", 9.1);
  y -= 12;
  drawText(EDUCATION.degree, L, y, "/F1", 9.3);
  drawRight(EDUCATION.location, y, "/F1", 9.1);
  y -= 12;
  drawText(`CGPA: ${EDUCATION.cgpa}`, L, y, "/F1", 9.3);
  drawRight("Expected Graduation: 2027", y, "/F1", 9.1);
  y -= 4;

  drawSection("Projects");
  for (const slug of variant.projectOrder) {
    const p = RESUME_PROJECTS_EXACT[slug];
    const titlePrefix = `${p.title}  `;
    drawText(titlePrefix, L, y, "/F2", 9.5);
    let lx = L + titlePrefix.length * 4.75;
    if (p.liveUrl) {
      drawText("|  ", lx, y, "/F1", 8.8);
      lx += 9;
      lx += drawLink("Live", lx, y, p.liveUrl, "/F2", 8.8);
      drawText("  ", lx, y, "/F1", 8.8);
      lx += 6;
    }
    drawText("|  ", lx, y, "/F1", 8.8);
    lx += 9;
    drawLink("GitHub", lx, y, p.repoUrl, "/F2", 8.8);
    drawRight(p.stackLine, y, "/F3", 8.7);
    y -= 12.2;

    for (const bullet of p.bullets) {
      const wrapped = wrapText(bullet, 98);
      wrapped.forEach((line, idx) => {
        if (idx === 0) drawText("*", L + 6, y, "/F2", 8.5);
        drawText(line, L + 16, y, "/F1", 9.0);
        y -= 11.2;
      });
    }
    y -= 5;
  }

  drawSection("Technical Skills");
  const skillMap = new Map(RESUME_SKILLS_EXACT.map((s) => [s.label, s]));
  for (const label of variant.skillOrder) {
    const s = skillMap.get(label);
    if (!s) continue;
    const prefix = `${s.label}: `;
    drawText(prefix, L, y, "/F2", 9.2);
    drawText(s.value, L + prefix.length * 4.65, y, "/F1", 9.0);
    y -= 11.8;
  }

  drawSection("Certifications");
  for (const c of CERTIFICATIONS) {
    drawText(c.title, L, y, "/F2", 9.1);
    drawText(`- ${c.issuer}`, L + c.title.length * 4.8 + 8, y, "/F1", 8.9);
    drawRight(c.date, y, "/F1", 8.9);
    y -= 11.8;
  }

  drawSection("Achievements");
  for (const a of ACHIEVEMENTS) {
    if (a.date === "Ongoing") {
      const line =
        "Solved 800+ competitive programming problems across LeetCode, Codeforces, CodeChef, HackerRank, InterviewBit and SPOJ.";
      for (const wl of wrapText(line, 102)) {
        drawText(wl, L, y, "/F1", 9.0);
        y -= 11.4;
      }
    } else {
      drawText(a.title, L, y, "/F2", 9.1);
      drawText(`- ${a.issuer}`, L + a.title.length * 4.75 + 8, y, "/F1", 8.8);
      drawRight(a.date, y, "/F1", 8.9);
      y -= 11.8;
    }
  }

  const streamContent = ops.join("\n");
  const objects: string[] = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
  ];

  // Build annotation object IDs starting at 8
  const annotIds = annots.map((_, idx) => `${8 + idx} 0 R`).join(" ");
  objects.push(
    `3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R /Annots [${annotIds}] >> endobj`
  );
  objects.push("4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >> endobj");
  objects.push("5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >> endobj");
  objects.push("6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Italic >> endobj");
  objects.push(
    `7 0 obj << /Length ${Buffer.byteLength(streamContent, "utf8")} >> stream\n${streamContent}\nendstream endobj`
  );

  annots.forEach((a, idx) => {
    objects.push(
      `${8 + idx} 0 obj << /Type /Annot /Subtype /Link /Rect [${a.x1.toFixed(1)} ${a.y1.toFixed(1)} ${a.x2.toFixed(1)} ${a.y2.toFixed(1)}] /Border [0 0 0] /A << /S /URI /URI (${esc(a.url)}) >> >> endobj`
    );
  });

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
  const isDownload = url.searchParams.get("download") === "1";
  const variant = REAL_RESUMES.find((r) => r.id === variantParam) ?? REAL_RESUMES[0];

  // Track preview vs download separately when DB is configured
  void prisma.portfolioEvent
    .create({
      data: {
        type: isDownload ? "RESUME_DOWNLOAD" : "RESUME_PREVIEW",
        target: variant.id,
      },
    })
    .catch(() => undefined);

  const disposition = isDownload ? "attachment" : "inline";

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
          "Content-Disposition": `${disposition}; filename="${variant.filename}"`,
          "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
        },
      });
    }
  }

  const pdfBuffer = buildResumePdf(variant);
  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${disposition}; filename="${variant.filename}"`,
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
