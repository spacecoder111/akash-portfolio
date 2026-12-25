import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  JOURNAL_POSTS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export interface SourceLink {
  label: string;
  href: string;
}

interface KnowledgeDoc {
  id: string;
  label: string;
  href: string;
  phrases: string[];
  tokens: string[];
  content: string;
}

const KNOWLEDGE_BASE: KnowledgeDoc[] = [
  {
    id: "profile",
    label: "About Akash",
    href: "/#about",
    phrases: ["who is akash", "about akash", "hire akash", "available for", "contact info", "how to reach"],
    tokens: ["who", "akash", "about", "email", "phone", "contact", "linkedin", "github", "resume", "hire", "internship", "vadodara", "interview", "why"],
    content: `${PROFILE.fullName} is an ${PROFILE.role} based in ${PROFILE.location}. ${PROFILE.intro} ${PROFILE.availability} Contact: ${PROFILE.email}, Phone: ${PROFILE.phone}.`,
  },
  ...PROJECTS.map((p) => ({
    id: p.slug,
    label: p.title,
    href: `/projects/${p.slug}`,
    phrases: [
      p.title.toLowerCase(),
      p.category.toLowerCase(),
      ...(p.slug === "aura" ? ["scanned pdf", "hybrid retrieval", "corrective rag", "bm25", "reciprocal rank fusion"] : []),
      ...(p.slug === "twiggy-genie" ? ["mcp server", "food ordering", "prompt injection", "40/40", "constraint violation"] : []),
      ...(p.slug === "jobconnect" ? ["refresh token", "razorpay webhook", "tf-idf", "java backend", "spring boot"] : []),
      ...(p.slug === "auto-sre" ? ["crash deduplication", "hardest bug", "air-gapped", "docker sandbox", "self-healing"] : []),
    ],
    tokens: [
      p.slug,
      p.shortTitle.toLowerCase(),
      ...p.stack.map((s) => s.toLowerCase()),
      ...(p.slug === "aura" ? ["rag", "ocr", "bm25", "rrf", "mmr", "pytest", "chroma", "citations", "scanned"] : []),
      ...(p.slug === "twiggy-genie" ? ["twiggy", "genie", "mcp", "agent", "guardrail", "allergen", "dietary", "dishes", "3000"] : []),
      ...(p.slug === "jobconnect" ? ["job", "portal", "java", "spring", "jwt", "otp", "rbac", "razorpay", "webhook", "ats", "mysql"] : []),
      ...(p.slug === "auto-sre" ? ["sre", "docker", "sandbox", "sha-256", "dedup", "langgraph", "ast", "crash"] : []),
    ],
    content: `${p.title} (${p.status}, ${p.year}): ${p.problem} ${p.approach} Key trade-off: ${p.hardDecision} Outcome: ${p.outcome}`,
  })),
  ...JOURNAL_POSTS.map((post) => ({
    id: `journal-${post.slug}`,
    label: `Note: ${post.title}`,
    href: `/writing/${post.slug}`,
    phrases: [post.title.toLowerCase()],
    tokens: ["article", "writing", "journal", "lesson", "failed", "bug", "debug", ...post.slug.split("-")],
    content: `${post.title} — ${post.subtitle}`,
  })),
  {
    id: "credentials",
    label: "Education & Credentials",
    href: "/#credentials",
    phrases: ["parul university", "competitive programming", "coding problems", "guidewire devtrails"],
    tokens: ["education", "college", "parul", "cgpa", "7.9", "2027", "cert", "certification", "aws", "ibm", "nptel", "hackathon", "leetcode", "codeforces", "800"],
    content: `${EDUCATION.school}, ${EDUCATION.degree} (${EDUCATION.period}, CGPA ${EDUCATION.cgpa}). Certifications: ${CERTIFICATIONS.map((c) => `${c.title} (${c.date})`).join(", ")}. Achievements: ${ACHIEVEMENTS.map((a) => `${a.title} (${a.date})`).join(", ")}.`,
  },
];

export interface AskResult {
  answer: string;
  sources: SourceLink[];
  mode: "gemini" | "local-search";
  modelUsed?: string;
  warning?: string;
  matchedId: string | null;
}

export interface RoleMatchResult {
  recommendedResume: { id: "ai" | "sde" | "backend"; label: string };
  matchedSkills: string[];
  missingSkills: string[];
  relevantProjects: { slug: string; title: string; href: string; reason: string }[];
  note: string;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.-]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

export function retrieveContext(question: string, topK = 3) {
  const qTokens = tokenize(question);
  const qLower = question.toLowerCase();

  const scored = KNOWLEDGE_BASE.map((doc) => {
    let score = 0;
    for (const phrase of doc.phrases) {
      if (qLower.includes(phrase)) score += 6;
    }
    const tokenSet = new Set(doc.tokens);
    for (const t of qTokens) {
      if (tokenSet.has(t)) score += 3;
    }
    return { doc, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const matches = scored.filter((s) => s.score >= 3).slice(0, topK);

  return {
    docs: matches.map((m) => m.doc),
    confidence: matches[0]?.score ?? 0,
  };
}

function synthesizeLocalAnswer(question: string, docs: KnowledgeDoc[], confidence: number): string {
  const q = question.toLowerCase();

  if (confidence < 3 || docs.length === 0) {
    return "I couldn't find verified information in Akash's portfolio to answer that confidently. Try asking about AURA (scanned PDFs & RAG), Twiggy Genie (remote MCP & guardrails), JobConnect (Java Spring Boot & webhooks), Auto-SRE, his education, or internship availability.";
  }

  if (q.includes("why") && q.includes("interview")) {
    return "Three concrete reasons grounded in his work:\n\n• **Evaluated AI systems:** AURA ships with 23 pytest tests and a 7-stage Corrective RAG pipeline; Twiggy Genie passes 40/40 deterministic policy scenarios without relying only on prompts.\n• **Real backend hygiene:** JobConnect implements rotating HttpOnly refresh cookies, hashed email OTP, and constant-time HMAC webhook deduplication with row locks.\n• **Fundamentals:** 800+ problems solved across LeetCode, Codeforces, CodeChef, HackerRank, InterviewBit, and SPOJ.";
  }

  if (q.includes("java") && (q.includes("project") || q.includes("skill") || q.includes("backend"))) {
    const jc = PROJECTS.find((p) => p.slug === "jobconnect")!;
    const sre = PROJECTS.find((p) => p.slug === "auto-sre")!;
    return `**${jc.title}** is his primary deployed Java backend project: ${jc.approach}\n\n**${sre.title}** (${sre.status}) also uses a Java 21 / Spring Boot 3.4 control plane with SHA-256 crash deduplication and Flyway migrations.`;
  }

  if (q.includes("internship") || q.includes("available") || q.includes("2027")) {
    return `${PROFILE.availability}\n\nDirect contact: \`${PROFILE.email}\` or \`${PROFILE.phone}\`.`;
  }

  if (q.includes("hardest") && q.includes("bug")) {
    return "In **AURA**, scanned PDFs silently produced near-empty extracted text, causing chunking to index noise and the model to answer from unrelated pages. Fixing it with a page-level OCR fallback kept native-text PDFs fast while recovering scanned chapters cleanly.";
  }

  return docs
    .slice(0, 2)
    .map((d) => d.content)
    .join("\n\n");
}

export async function askPortfolioAssistant(question: string): Promise<AskResult> {
  const { docs, confidence } = retrieveContext(question, 3);
  const sources: SourceLink[] = docs.map((d) => ({ label: d.label, href: d.href }));
  const contextBlock = docs.map((d) => `[${d.label} -> ${d.href}] ${d.content}`).join("\n\n");

  const systemPrompt = `You are Akash Kumar's portfolio assistant. Answer concisely and honestly using ONLY the verified context below. Never invent metrics, employers, or skills not listed. If context does not answer the question, say so plainly.\n\nVERIFIED CONTEXT:\n${contextBlock}`;

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  if (apiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: question }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 420 },
          }),
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        console.error(`[rag-engine] Gemini (${model}) HTTP ${res.status}:`, errBody.slice(0, 240));
        return {
          answer: synthesizeLocalAnswer(question, docs, confidence),
          sources,
          mode: "local-search",
          warning: `Live AI model (${model}) returned HTTP ${res.status}. Showing local portfolio search result.`,
          matchedId: docs[0]?.id ?? null,
        };
      }

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) {
        return {
          answer: text,
          sources,
          mode: "gemini",
          modelUsed: model,
          matchedId: docs[0]?.id ?? null,
        };
      }
    } catch (err) {
      console.error("[rag-engine] Gemini request failed:", err);
      return {
        answer: synthesizeLocalAnswer(question, docs, confidence),
        sources,
        mode: "local-search",
        warning: "Live AI provider unreachable. Showing local portfolio search result.",
        matchedId: docs[0]?.id ?? null,
      };
    }
  }

  return {
    answer: synthesizeLocalAnswer(question, docs, confidence),
    sources,
    mode: "local-search",
    matchedId: docs[0]?.id ?? null,
  };
}

const TRACKED_SKILLS = [
  { key: "java", label: "Java" },
  { key: "spring boot", label: "Spring Boot" },
  { key: "spring", label: "Spring" },
  { key: "python", label: "Python" },
  { key: "fastapi", label: "FastAPI" },
  { key: "typescript", label: "TypeScript" },
  { key: "javascript", label: "JavaScript" },
  { key: "react", label: "React" },
  { key: "next.js", label: "Next.js" },
  { key: "node.js", label: "Node.js" },
  { key: "rag", label: "RAG" },
  { key: "langgraph", label: "LangGraph" },
  { key: "langchain", label: "LangChain" },
  { key: "mcp", label: "MCP" },
  { key: "ocr", label: "OCR" },
  { key: "docker", label: "Docker" },
  { key: "postgresql", label: "PostgreSQL" },
  { key: "postgres", label: "PostgreSQL" },
  { key: "mysql", label: "MySQL" },
  { key: "sqlite", label: "SQLite" },
  { key: "chromadb", label: "ChromaDB" },
  { key: "sql", label: "SQL" },
  { key: "jwt", label: "JWT" },
  { key: "pytest", label: "pytest" },
  { key: "junit", label: "JUnit" },
  { key: "mockito", label: "Mockito" },
  { key: "github actions", label: "GitHub Actions" },
  { key: "rest", label: "REST APIs" },
];

const COMMON_GAPS = [
  { key: "kubernetes", label: "Kubernetes" },
  { key: "k8s", label: "Kubernetes" },
  { key: "terraform", label: "Terraform" },
  { key: "kafka", label: "Apache Kafka" },
  { key: "go ", label: "Go" },
  { key: "golang", label: "Go" },
  { key: "rust", label: "Rust" },
  { key: "graphql", label: "GraphQL" },
  { key: "c#", label: "C#" },
  { key: ".net", label: ".NET" },
  { key: "swift", label: "Swift" },
  { key: "kotlin", label: "Kotlin" },
  { key: "angular", label: "Angular" },
  { key: "vue", label: "Vue.js" },
  { key: "elasticsearch", label: "Elasticsearch" },
  { key: "pytorch", label: "PyTorch (deep training)" },
];

// Evidence-based job description matcher — no arbitrary percentage scores!
export function matchJobDescription(jd: string): RoleMatchResult {
  const lower = jd.toLowerCase();

  const matchedSet = new Set<string>();
  for (const s of TRACKED_SKILLS) {
    if (lower.includes(s.key)) matchedSet.add(s.label);
  }
  const matchedSkills = Array.from(matchedSet);

  const missingSet = new Set<string>();
  for (const g of COMMON_GAPS) {
    if (lower.includes(g.key)) missingSet.add(g.label);
  }
  const missingSkills = Array.from(missingSet);

  const relevantProjects: RoleMatchResult["relevantProjects"] = [];
  if (lower.includes("rag") || lower.includes("ocr") || lower.includes("python") || lower.includes("fastapi") || lower.includes("ai") || lower.includes("llm")) {
    relevantProjects.push({
      slug: "aura",
      title: "AURA",
      href: "/projects/aura",
      reason: "7-stage Corrective RAG, BM25 + vector hybrid search, OCR fallback, and 23 pytest tests.",
    });
  }
  if (lower.includes("mcp") || lower.includes("agent") || lower.includes("typescript") || lower.includes("node") || lower.includes("safety") || lower.includes("eval")) {
    relevantProjects.push({
      slug: "twiggy-genie",
      title: "Twiggy Genie",
      href: "/projects/twiggy-genie",
      reason: "Remote MCP server in TypeScript with 40/40 deterministic policy scenarios passed.",
    });
  }
  if (lower.includes("java") || lower.includes("spring") || lower.includes("mysql") || lower.includes("jwt") || lower.includes("payment") || lower.includes("backend") || lower.includes("full-stack") || lower.includes("fullstack")) {
    relevantProjects.push({
      slug: "jobconnect",
      title: "JobConnect",
      href: "/projects/jobconnect",
      reason: "Spring Boot REST APIs, rotating refresh cookies, RBAC, and idempotent Razorpay webhooks.",
    });
  }
  if (lower.includes("docker") || lower.includes("sre") || lower.includes("devops") || lower.includes("postgres") || lower.includes("reliability") || lower.includes("distributed")) {
    relevantProjects.push({
      slug: "auto-sre",
      title: "Auto-SRE (In development)",
      href: "/projects/auto-sre",
      reason: "Spring Boot control plane + SHA-256 crash dedup + air-gapped Docker sandbox.",
    });
  }

  if (relevantProjects.length === 0) {
    relevantProjects.push(
      {
        slug: "aura",
        title: "AURA",
        href: "/projects/aura",
        reason: "Primary deployed AI & Python backend project.",
      },
      {
        slug: "jobconnect",
        title: "JobConnect",
        href: "/projects/jobconnect",
        reason: "Primary deployed Java Spring Boot & React full-stack project.",
      }
    );
  }

  const javaScore = (lower.includes("java") ? 2 : 0) + (lower.includes("spring") ? 2 : 0) + (lower.includes("mysql") ? 1 : 0);
  const aiScore = (lower.includes("rag") ? 2 : 0) + (lower.includes("llm") ? 2 : 0) + (lower.includes("agent") ? 2 : 0) + (lower.includes("mcp") ? 2 : 0) + (lower.includes("ai") ? 1 : 0);

  const recommendedResume: RoleMatchResult["recommendedResume"] =
    javaScore >= aiScore && javaScore >= 2
      ? { id: "backend", label: "Java Backend Engineer" }
      : aiScore >= 2
      ? { id: "ai", label: "AI / Generative AI Engineer" }
      : { id: "sde", label: "Software Development Engineer" };

  return {
    recommendedResume,
    matchedSkills,
    missingSkills,
    relevantProjects,
    note: "Evidence-based match computed from Akash's verified portfolio skills — no arbitrary percentage score.",
  };
}
