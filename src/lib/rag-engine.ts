import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

interface KnowledgeDoc {
  id: string;
  source: string;
  keywords: string[];
  content: string;
}

const KNOWLEDGE_BASE: KnowledgeDoc[] = [
  {
    id: "profile",
    source: "About",
    keywords: [
      "who", "akash", "about", "intro", "location", "vadodara", "gujarat", "india",
      "email", "phone", "contact", "linkedin", "github", "resume", "hire", "role",
    ],
    content: `${PROFILE.fullName} is an ${PROFILE.role} based in ${PROFILE.location}. ${PROFILE.bio} Email: ${PROFILE.email}, Phone: ${PROFILE.phone}, LinkedIn: ${PROFILE.linkedin}, GitHub: ${PROFILE.github}.`,
  },
  ...PROJECTS.map((p) => ({
    id: p.slug,
    source: p.shortTitle,
    keywords: [
      p.slug, p.shortTitle.toLowerCase(), p.category.toLowerCase(),
      ...p.stack.map((s) => s.toLowerCase()),
      ...p.title.toLowerCase().split(/[^a-z0-9]+/),
      ...(p.slug === "aura-rag"
        ? ["bm25", "rrf", "mmr", "ocr", "rag", "corrective", "pytest", "sqlite", "chroma", "7-stage", "23"]
        : []),
      ...(p.slug === "twiggy-genie"
        ? ["twiggy", "genie", "mcp", "food", "dishes", "3000", "40", "allergen", "dietary", "prompt-injection", "eval"]
        : []),
      ...(p.slug === "jobconnect"
        ? ["job", "portal", "jwt", "otp", "rbac", "razorpay", "webhook", "tf-idf", "pdf", "ats", "mysql", "spring"]
        : []),
      ...(p.slug === "auto-sre"
        ? ["sre", "docker", "sandbox", "self-healing", "sha-256", "dedup", "langgraph", "ast", "pr"]
        : []),
    ],
    content: `${p.title} (${p.year}). ${p.summary} Highlights: ${p.highlights.join(" ")}`,
  })),
  {
    id: "skills",
    source: "Skills",
    keywords: [
      "skill", "stack", "tech", "language", "java", "python", "typescript", "react",
      "spring", "fastapi", "docker", "mysql", "sqlite", "chroma", "mcp", "langgraph", "pytest", "junit",
    ],
    content: SKILL_GROUPS.map((g) => `${g.label}: ${g.items.join(", ")}`).join(" | "),
  },
  {
    id: "education",
    source: "Education & Certs",
    keywords: [
      "education", "college", "parul", "cgpa", "7.9", "2027", "degree", "btech",
      "cert", "certification", "aws", "ibm", "nptel", "hackathon", "guidewire", "ey",
      "vadodara", "leetcode", "codeforces", "codechef", "spoj", "800", "competitive",
    ],
    content: `${EDUCATION.school} — ${EDUCATION.degree} (${EDUCATION.period}, CGPA ${EDUCATION.cgpa}). Certifications: ${CERTIFICATIONS.map((c) => `${c.title} (${c.issuer}, ${c.date})`).join("; ")}. Achievements: ${ACHIEVEMENTS.map((a) => `${a.title} — ${a.issuer} (${a.date})`).join("; ")}.`,
  },
];

export interface AskResult {
  answer: string;
  sources: string[];
  mode: "local-rag" | "gemini" | "openai";
  matchedId: string | null;
}

function tokenize(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9+#.-]+/g, " ").split(/\s+/).filter((t) => t.length > 1);
}

export function retrieveContext(question: string, topK = 3) {
  const qTokens = tokenize(question);
  const qLower = question.toLowerCase();

  const scored = KNOWLEDGE_BASE.map((doc) => {
    let score = 0;
    const kwSet = new Set(doc.keywords);
    for (const kw of kwSet) {
      if (kw.length > 2 && qLower.includes(kw)) score += kw.includes(" ") ? 4.5 : 3.2;
    }
    const contentLower = doc.content.toLowerCase();
    for (const t of qTokens) {
      if (kwSet.has(t)) score += 2.2;
      else if (t.length > 3 && contentLower.includes(t)) score += 0.9;
    }
    return { doc, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, topK);
  if (top.length === 0) return { docs: [KNOWLEDGE_BASE[0], KNOWLEDGE_BASE[1]], score: 0 };
  return { docs: top.map((t) => t.doc), score: top[0].score };
}

function synthesizeLocalAnswer(question: string, docs: KnowledgeDoc[], score: number): string {
  const q = question.toLowerCase();

  if (q.includes("project") && (q.includes("all") || q.includes("list") || q.includes("built"))) {
    return `Akash's 4 featured projects:\n\n• **AURA** — 7-stage Corrective RAG research assistant with hybrid BM25 + vector search (RRF/MMR), page-level OCR fallback, 23 pytest tests, and Docker CI.\n• **Twiggy Genie** — Food ordering AI agent with a remote MCP server across 3,000 dishes in 6 Indian cities, 40/40 deterministic eval intents, and app-layer safety guards.\n• **JobConnect** — Full-stack job portal (Java Spring Boot, React, MySQL) with rotating JWT refresh tokens, email OTP, RBAC, TF-IDF resume analyzer, and Razorpay webhooks.\n• **Auto-SRE** — Dual-plane self-healing engineer combining a Spring Boot control plane with a LangGraph worker and offline Docker sandbox.`;
  }

  if (q.includes("twiggy") || q.includes("mcp") || q.includes("food") || q.includes("allergen")) {
    const p = PROJECTS[1];
    return `**${p.title}**\n\n${p.summary}\n\n• Passed **40/40 evaluation intents** with zero constraint violations in the non-LLM engine.\n• Protects against dietary mismatches, allergens, high-value orders, and prompt injection in TypeScript code.`;
  }

  if (q.includes("aura") || q.includes("bm25") || q.includes("rrf") || q.includes("ocr") || q.includes("rag")) {
    const p = PROJECTS[0];
    return `**${p.title}**\n\n${p.summary}\n\n• Combines BM25 + vector retrieval using **RRF** and **MMR** re-ranking.\n• Tested by **23 pytest tests**, GitHub Actions CI, and packaged in one Docker image.`;
  }

  if (q.includes("jobconnect") || q.includes("razorpay") || q.includes("otp") || q.includes("jwt")) {
    const p = PROJECTS[2];
    return `**${p.title}**\n\n${p.summary}`;
  }

  if (q.includes("auto-sre") || q.includes("sandbox") || q.includes("docker")) {
    const p = PROJECTS[3];
    return `**${p.title}**\n\n${p.summary}`;
  }

  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("linkedin") || q.includes("hire")) {
    return `You can reach Akash directly:\n\n• Email: \`${PROFILE.email}\`\n• Phone: \`${PROFILE.phone}\`\n• LinkedIn: ${PROFILE.linkedin}\n• GitHub: ${PROFILE.github}`;
  }

  if (score === 0) {
    return `Ask me about **AURA**, **Twiggy Genie (MCP)**, **JobConnect**, **Auto-SRE**, Akash's **800+ coding problems**, **Parul University (CGPA 7.9)**, certifications, or hackathons.`;
  }

  return `${docs[0].content}${docs[1] ? `\n\n${docs[1].content}` : ""}`;
}

export async function askPortfolioTwin(question: string): Promise<AskResult> {
  const { docs, score } = retrieveContext(question, 3);
  const sources = docs.map((d) => d.source);
  const contextBlock = docs.map((d) => `[${d.source}] ${d.content}`).join("\n\n");
  const systemPrompt = `You are Akash Kumar's concise portfolio assistant. Answer strictly from the verified facts below without inventing anything.\n\nFACTS:\n${contextBlock}`;

  if (process.env.GEMINI_API_KEY) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: question }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 380 },
          }),
          signal: AbortSignal.timeout(8000),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return { answer: text, sources, mode: "gemini", matchedId: docs[0]?.id ?? null };
      }
    } catch {
      // fall through
    }
  }

  return {
    answer: synthesizeLocalAnswer(question, docs, score),
    sources,
    mode: "local-rag",
    matchedId: docs[0]?.id ?? null,
  };
}
