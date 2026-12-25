"use client";

import { useRef, useState } from "react";
import { Check, Copy, ExternalLink, Mail, MessageCircle, Phone, Send, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useDialogA11y } from "@/lib/useDialogA11y";

interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

const ROLE_OPTIONS = [
  { value: "ENGINEERING_ROLE", label: "Full-time Engineering Role" },
  { value: "AI_SYSTEMS", label: "AI / GenAI Engineer Role" },
  { value: "INTERNSHIP", label: "Internship Opportunity" },
  { value: "COLLABORATION", label: "Project / Collaboration" },
  { value: "OTHER", label: "Other Inquiry" },
] as const;

export function ContactDrawer({ open, onClose }: ContactDrawerProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [roleType, setRoleType] = useState<(typeof ROLE_OPTIONS)[number]["value"]>(
    "ENGINEERING_ROLE"
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  useDialogA11y(open, onClose, panelRef);

  if (!open) return null;

  const copyValue = async (val: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(field);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, roleType, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult({
          ok: false,
          text:
            data?.error ||
            `Could not submit inquiry right now. Please email ${PROFILE.email} directly.`,
        });
      } else {
        setResult({
          ok: true,
          text: data.message || "Your message has been saved.",
        });
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
      }
    } catch {
      setResult({
        ok: false,
        text: `Network error. Please email ${PROFILE.email} or message on WhatsApp directly.`,
      });
    } finally {
      setSubmitting(false);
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
        aria-label="Contact Akash Kumar"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full flex-col bg-surface outline-none sm:max-w-md sm:border-l sm:border-line-strong"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-ink">Contact</p>
            <p className="text-xs text-ink-muted">Direct channels &amp; inquiry form</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-ink-secondary hover:border-line-strong hover:text-ink"
            aria-label="Close contact drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* Direct Channels */}
          <div className="space-y-2">
            <p className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
              Fastest ways to reach me
            </p>
            <div className="divide-y divide-line rounded-md border border-line bg-paper">
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-sm text-ink hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, "email")}
                  className="shrink-0 rounded p-1.5 text-ink-muted hover:bg-surface hover:text-ink"
                  aria-label="Copy email address"
                >
                  {copied === "email" ? (
                    <Check className="h-3.5 w-3.5 text-accent" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex items-center gap-2.5 text-sm text-ink hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <span>{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phone, "phone")}
                  className="shrink-0 rounded p-1.5 text-ink-muted hover:bg-surface hover:text-ink"
                  aria-label="Copy phone number"
                >
                  {copied === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-accent" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 text-sm text-ink hover:text-accent"
              >
                <span className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-accent" />
                  WhatsApp
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-ink-muted" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 text-sm text-ink hover:text-accent"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 text-ink-muted" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 text-sm text-ink hover:text-accent"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 text-ink-muted" />
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
              Send a message
            </p>

            {/* Honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <label htmlFor="contact-name" className="text-xs font-medium text-ink">
                Name
              </label>
              <input
                id="contact-name"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="contact-email" className="text-xs font-medium text-ink">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label htmlFor="contact-company" className="text-xs font-medium text-ink">
                  Company (optional)
                </label>
                <input
                  id="contact-company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Corp"
                  className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-role" className="text-xs font-medium text-ink">
                  Inquiry type
                </label>
                <select
                  id="contact-role"
                  value={roleType}
                  onChange={(e) =>
                    setRoleType(e.target.value as (typeof ROLE_OPTIONS)[number]["value"])
                  }
                  className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  {ROLE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="contact-message" className="text-xs font-medium text-ink">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                minLength={10}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick overview of the role, team, or project…"
                className="w-full resize-none rounded-md border border-line bg-paper p-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>

            {result && (
              <div
                role="status"
                className={`rounded-md border px-3 py-2.5 text-xs leading-relaxed ${
                  result.ok
                    ? "border-accent/40 bg-accent-soft text-accent"
                    : "border-red-500/35 bg-red-500/10 text-red-700 dark:text-red-300"
                }`}
              >
                <p>{result.text}</p>
                {!result.ok && (
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1.5 inline-block font-medium underline underline-offset-2"
                  >
                    Email {PROFILE.email} directly →
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
