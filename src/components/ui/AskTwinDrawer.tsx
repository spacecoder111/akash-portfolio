"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AlertTriangle, ArrowUpRight, Briefcase, MessageSquare, Send, Trash2, X } from "lucide-react";
import type { RoleMatchResult, SourceLink } from "@/lib/rag-engine";
import type { ResumeVariant } from "@/data/resumes";
import { useDialogA11y } from "@/lib/useDialogA11y";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  sources?: SourceLink[];
  mode?: "gemini" | "local-search";
  modelUsed?: string;
  warning?: string;
  cached?: boolean;
  latencyMs?: number;
}

interface AskTwinDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenResumeVariant: (variant: ResumeVariant["id"]) => void;
}

const RECRUITER_PROMPTS = [
  "Why should I interview Akash?",
  "Which project demonstrates his Java skills?",
  "What is the hardest bug he has solved?",
  "How does AURA handle scanned PDFs?",
  "Is he available for internships?",
];

export function AskTwinDrawer({
  open,
  onClose,
  onOpenResumeVariant,
}: AskTwinDrawerProps) {
  const [tab, setTab] = useState<"ask" | "match">("ask");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [jdText, setJdText] = useState("");
  const [matchResult, setMatchResult] = useState<RoleMatchResult | null>(null);
  const [matchLatency, setMatchLatency] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  useDialogA11y(open, onClose, panelRef);

  if (!open) return null;

  const sendQuestion = async (rawQuestion: string) => {
    const q = rawQuestion.trim();
    if (q.length < 2 || loading) return;
    setError(null);
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setLoading(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent: "ask", question: q }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not get an answer right now.");
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: data.answer,
            sources: data.sources ?? [],
            mode: data.mode,
            modelUsed: data.modelUsed,
            warning: data.warning,
            cached: Boolean(data.cached),
            latencyMs: typeof data.latencyMs === "number" ? data.latencyMs : undefined,
          },
        ]);
      }
    } catch {
      setError("Network error while reaching the assistant.");
    } finally {
      setLoading(false);
    }
  };

  const analyzeRole = async (e: React.FormEvent) => {
    e.preventDefault();
    const jd = jdText.trim();
    if (jd.length < 15 || loading) {
      setError("Paste at least a short job description (15+ characters).");
      return;
    }
    setError(null);
    setLoading(true);
    setMatchResult(null);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent: "match", jobDescription: jd }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to analyze job description.");
      } else {
        setMatchResult(data.match);
        setMatchLatency(typeof data.latencyMs === "number" ? data.latencyMs : null);
      }
    } catch {
      setError("Network error while analyzing the job description.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Ask about Akash's portfolio"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full flex-col bg-surface outline-none sm:max-w-lg sm:border-l sm:border-line-strong"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-ink">Portfolio Assistant</p>
            <p className="text-xs text-ink-muted">
              Grounded strictly on Akash&apos;s verified projects &amp; résumé
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {tab === "ask" && messages.length > 0 && (
              <button
                type="button"
                onClick={() => setMessages([])}
                className="flex h-8 items-center gap-1 rounded-md border border-line px-2 text-[11px] text-ink-secondary hover:border-line-strong hover:text-ink"
                aria-label="Clear conversation"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-ink-secondary hover:border-line-strong hover:text-ink"
              aria-label="Close assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mode tabs */}
        <div className="grid grid-cols-2 border-b border-line bg-surface-sub/50 p-1.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => {
              setTab("ask");
              setError(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-2 transition-colors ${
              tab === "ask"
                ? "bg-surface text-ink shadow-xs"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Ask a question
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("match");
              setError(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-2 transition-colors ${
              tab === "match"
                ? "bg-surface text-ink shadow-xs"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            Match me to a role
          </button>
        </div>

        {tab === "ask" ? (
          <>
            {/* Conversation body */}
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    Ask technical questions about AURA, Auto-SRE, Twiggy Genie, JobConnect, or internship availability. Responses show whether they came from a live Gemini model or local portfolio search.
                  </p>
                  <div className="space-y-2">
                    <p className="font-tech text-[11px] text-ink-muted">
                      Suggested questions
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {RECRUITER_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendQuestion(prompt)}
                          className="rounded-md border border-line bg-paper px-3 py-2 text-left text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={
                      msg.role === "user"
                        ? "ml-auto max-w-[85%] rounded-md bg-ink px-3.5 py-2.5 text-sm text-paper"
                        : "space-y-2 rounded-md border border-line bg-paper p-3.5 text-sm text-ink"
                    }
                  >
                    {msg.role === "assistant" && (
                      <div className="flex flex-wrap items-center justify-between gap-2 font-tech text-[10px] text-ink-muted">
                        <span
                          className={
                            msg.mode === "gemini"
                              ? "rounded bg-accent-soft px-1.5 py-0.5 text-accent"
                              : "rounded border border-line bg-surface px-1.5 py-0.5 text-ink-secondary"
                          }
                        >
                          {msg.mode === "gemini"
                            ? `Gemini (${msg.modelUsed || "live"})`
                            : "Local portfolio search"}
                        </span>
                        {typeof msg.latencyMs === "number" && (
                          <span>
                            {msg.latencyMs}ms{msg.cached ? " · cached" : ""}
                          </span>
                        )}
                      </div>
                    )}

                    {msg.warning && (
                      <div className="flex items-start gap-2 rounded border border-amber-500/35 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-800 dark:text-amber-300">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{msg.warning}</span>
                      </div>
                    )}

                    <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="border-t border-line pt-2.5">
                        <p className="font-tech text-[10px] uppercase tracking-wider text-ink-muted">
                          Sources
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {msg.sources.map((src) => (
                            <Link
                              key={`${src.href}-${src.label}`}
                              href={src.href}
                              onClick={onClose}
                              className="inline-flex items-center gap-1 rounded border border-line bg-surface px-2 py-0.5 text-[11px] text-accent hover:border-accent"
                            >
                              {src.label}
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}

              {loading && (
                <p className="font-tech text-xs text-ink-muted">Searching portfolio…</p>
              )}
              {error && (
                <p className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
                  {error}
                </p>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              className="border-t border-line p-4"
            >
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, stack, or roles…"
                  className="flex-1 rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || input.trim().length < 2}
                  className="inline-flex items-center justify-center rounded-md bg-accent px-3.5 py-2 text-paper transition-opacity hover:opacity-90 disabled:opacity-40"
                  aria-label="Send question"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-[11px] text-ink-muted">
                Questions are not persisted or logged by default.
              </p>
            </form>
          </>
        ) : (
          /* Match me to a role tab */
          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
            <form onSubmit={analyzeRole} className="space-y-3">
              <label
                htmlFor="jd-input"
                className="block text-xs font-medium text-ink"
              >
                Paste a job description
              </label>
              <textarea
                id="jd-input"
                rows={5}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste a role summary or requirements (e.g., Java Spring Boot, Python FastAPI, RAG, Docker, Kubernetes…)"
                className="w-full resize-none rounded-md border border-line bg-paper p-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Analyzing…" : "Compare against portfolio"}
              </button>
            </form>

            {error && (
              <p className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
                {error}
              </p>
            )}

            {matchResult && (
              <div className="space-y-4 rounded-md border border-line bg-paper p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-tech text-[10px] uppercase tracking-wider text-ink-muted">
                      Recommended résumé
                    </p>
                    <p className="text-sm font-semibold text-ink">
                      {matchResult.recommendedResume.label}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenResumeVariant(matchResult.recommendedResume.id);
                    }}
                    className="rounded-md border border-accent bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent hover:bg-accent hover:text-paper"
                  >
                    Open résumé
                  </button>
                </div>

                <div>
                  <p className="font-tech text-[10px] uppercase tracking-wider text-ink-muted">
                    Matched skills in portfolio
                  </p>
                  {matchResult.matchedSkills.length > 0 ? (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {matchResult.matchedSkills.map((s) => (
                        <span
                          key={s}
                          className="rounded bg-accent-soft px-2 py-0.5 font-tech text-[11px] text-accent"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-1 text-xs text-ink-secondary">
                      No direct skill keywords detected in the pasted text.
                    </p>
                  )}
                </div>

                {matchResult.missingSkills.length > 0 && (
                  <div>
                    <p className="font-tech text-[10px] uppercase tracking-wider text-ink-muted">
                      Not listed in current projects
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {matchResult.missingSkills.map((s) => (
                        <span
                          key={s}
                          className="rounded border border-line bg-surface px-2 py-0.5 font-tech text-[11px] text-ink-secondary"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="font-tech text-[10px] uppercase tracking-wider text-ink-muted">
                    Relevant case studies
                  </p>
                  <div className="mt-2 space-y-2">
                    {matchResult.relevantProjects.map((p) => (
                      <Link
                        key={p.slug}
                        href={p.href}
                        onClick={onClose}
                        className="block rounded-md border border-line bg-surface p-3 transition-colors hover:border-accent"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold text-ink">
                          <span>{p.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                        </div>
                        <p className="mt-1 text-xs text-ink-secondary">{p.reason}</p>
                      </Link>
                    ))}
                  </div>
                </div>

                <p className="border-t border-line pt-2.5 text-[11px] text-ink-muted">
                  {matchResult.note}
                  {typeof matchLatency === "number" ? ` (${matchLatency}ms)` : ""}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
