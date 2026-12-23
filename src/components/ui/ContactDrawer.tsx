"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const TOPICS = [
  { value: "ENGINEERING_ROLE", label: "Software / Backend role" },
  { value: "AI_SYSTEMS", label: "AI / ML / RAG role" },
  { value: "FREELANCE_BUILD", label: "Internship / Collaboration" },
  { value: "OTHER", label: "Quick chat" },
];

const WHATSAPP_URL = `https://wa.me/919142524773?text=${encodeURIComponent(
  "Hi Akash, I saw your portfolio and would love to connect regarding an opportunity!"
)}`;

export function ContactDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [roleType, setRoleType] = useState("ENGINEERING_ROLE");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const copyText = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, roleType, message, website }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send message.");
      setStatus("sent");
      setFeedback("Message saved — I'll reply as soon as I can.");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex justify-end bg-black/40 backdrop-blur-[3px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Hire Akash — Direct Contact Hub"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-border-soft bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-soft bg-paper px-6 py-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  Available for 2027 roles &amp; internships
                </div>
                <h2 className="mt-0.5 text-lg font-bold text-ink">Hire Akash Kumar</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1.5 text-ink-muted hover:bg-paper-sub hover:text-ink"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {/* Instant Direct Channels */}
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Reach me directly
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="sheen-btn fancy-link col-span-2 justify-between rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#15803D]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </span>
                  <ArrowUpRight className="fancy-link-arrow h-4 w-4" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="fancy-link justify-between rounded-xl border border-[#0A66C2]/25 bg-[#0A66C2]/10 px-3.5 py-2.5 text-xs font-semibold text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white dark:text-[#60a5fa]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </span>
                  <ArrowUpRight className="fancy-link-arrow h-3.5 w-3.5" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="fancy-link justify-between rounded-xl border border-border-strong bg-paper px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-ink hover:text-card"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Github className="h-4 w-4" /> GitHub
                  </span>
                  <ArrowUpRight className="fancy-link-arrow h-3.5 w-3.5" />
                </a>
              </div>

              {/* Direct Call & Email with 1-click copy */}
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between rounded-xl border border-border-soft bg-paper px-3.5 py-2.5 text-xs">
                  <a
                    href={`tel:${PROFILE.phone.replace(/-/g, "")}`}
                    className="inline-flex items-center gap-2 font-medium text-ink hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="tabular-mono">{PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.phone, "phone")}
                    className="inline-flex items-center gap-1 rounded-full border border-border-soft bg-card px-2.5 py-0.5 text-[11px] text-ink-secondary hover:border-border-strong"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedField === "phone" ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border-soft bg-paper px-3.5 py-2.5 text-xs">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 font-medium text-ink hover:text-orange-600 dark:hover:text-orange-400"
                  >
                    <Mail className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.email, "email")}
                    className="inline-flex items-center gap-1 rounded-full border border-border-soft bg-card px-2.5 py-0.5 text-[11px] text-ink-secondary hover:border-border-strong"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedField === "email" ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3 text-[11px] text-ink-muted">
                <span className="h-[1px] flex-1 bg-border-soft" />
                <span>or leave a quick brief</span>
                <span className="h-[1px] flex-1 bg-border-soft" />
              </div>

              {status === "sent" ? (
                <div className="rounded-xl border border-border-soft bg-paper p-5">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                  <h3 className="mt-2.5 text-sm font-semibold text-ink">Message received</h3>
                  <p className="mt-1 text-xs text-ink-secondary">{feedback}</p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 rounded-full border border-border-strong bg-card px-4 py-1.5 text-xs font-medium text-ink"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name *"
                      className="w-full rounded-lg border border-border-soft bg-paper px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-card focus:outline-none"
                    />
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email *"
                      className="w-full rounded-lg border border-border-soft bg-paper px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-card focus:outline-none"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company (optional)"
                      className="w-full rounded-lg border border-border-soft bg-paper px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-card focus:outline-none"
                    />
                    <select
                      value={roleType}
                      onChange={(e) => setRoleType(e.target.value)}
                      className="w-full rounded-lg border border-border-soft bg-paper px-3 py-2 text-xs text-ink focus:border-ink focus:bg-card focus:outline-none"
                    >
                      {TOPICS.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    required
                    minLength={10}
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role, team, or timeline..."
                    className="w-full resize-none rounded-lg border border-border-soft bg-paper px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-card focus:outline-none"
                  />
                  {status === "error" && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                      {feedback}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="sheen-btn w-full rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-card transition-colors hover:bg-blue-600 hover:text-white disabled:opacity-50"
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                  </button>
                </form>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
