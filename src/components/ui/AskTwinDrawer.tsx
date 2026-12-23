"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send, Sparkles } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  latencyMs?: number;
}

const SUGGESTIONS = [
  "Tell me about Twiggy Genie & MCP",
  "How does AURA's hybrid retrieval work?",
  "What's Akash's CGPA & certifications?",
  "List all 4 projects",
];

function renderFormattedText(text: string) {
  return text.split("\n").map((line, li) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <p key={li} className={li > 0 ? "mt-1.5" : ""}>
        {parts.map((part, pi) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={pi} className="font-semibold text-ink">{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith("`") && part.endsWith("`")) {
            return (
              <code key={pi} className="tabular-mono rounded bg-paper-sub px-1 py-0.5 text-[11px] text-link">
                {part.slice(1, -1)}
              </code>
            );
          }
          return <span key={pi}>{part}</span>;
        })}
      </p>
    );
  });
}

export function AskTwinDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi! Ask me anything about Akash's resume, projects (**AURA**, **Twiggy Genie**, **JobConnect**, **Auto-SRE**), skills, or hackathons.",
      sources: ["AURA", "Twiggy Genie", "JobConnect"],
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const ask = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", content: question }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: data.answer, sources: data.sources, latencyMs: data.latencyMs },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { id: `e-${Date.now()}`, role: "assistant", content: err instanceof Error ? err.message : "Could not answer." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex justify-end bg-ink/25 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Ask AI about my resume"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-border-soft bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border-soft px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-link" />
                <div>
                  <p className="text-sm font-semibold text-ink">Ask about my resume</p>
                  <p className="text-[11px] text-ink-muted">Answers grounded strictly on real data</p>
                </div>
              </div>
              <button type="button" onClick={onClose} className="rounded-full p-1.5 text-ink-muted hover:bg-paper hover:text-ink" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3.5 overflow-y-auto bg-paper px-5 py-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.role === "user"
                      ? "ml-auto max-w-[84%] rounded-2xl rounded-br-sm bg-ink px-3.5 py-2.5 text-xs leading-relaxed text-card sm:text-[13px]"
                      : "max-w-[94%] rounded-2xl rounded-bl-sm border border-border-soft bg-card px-4 py-3 text-xs leading-relaxed text-ink-secondary shadow-xs sm:text-[13px]"
                  }
                >
                  {renderFormattedText(msg.content)}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-border-soft pt-2 text-[10px] text-ink-muted">
                      <span>Sources:</span>
                      {msg.sources.map((src) => (
                        <span key={src} className="rounded bg-paper px-1.5 py-0.5 text-ink-secondary">{src}</span>
                      ))}
                      {msg.latencyMs !== undefined && <span className="ml-auto tabular-mono">{msg.latencyMs}ms</span>}
                    </div>
                  )}
                </div>
              ))}
              {loading && <p className="text-xs text-ink-muted">Thinking...</p>}
              <div ref={bottomRef} />
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-border-soft bg-card px-5 py-3">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void ask(s)}
                  className="rounded-full border border-border-soft bg-paper px-2.5 py-1 text-[11px] text-ink-secondary hover:border-border-strong hover:text-ink"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void ask(input);
              }}
              className="flex items-center gap-2 border-t border-border-soft bg-card px-4 py-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 rounded-full border border-border-soft bg-paper px-4 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:bg-card focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-card hover:opacity-88 disabled:opacity-40"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
