"use client";

import { ArrowUp, ArrowUpRight, Eye, Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const WHATSAPP_URL = `https://wa.me/919142524773?text=${encodeURIComponent(
  "Hi Akash, I saw your portfolio and would love to connect!"
)}`;

interface FooterSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function FooterSection({ onOpenContact, onOpenResume }: FooterSectionProps) {
  return (
    <footer className="mx-auto max-w-5xl px-4 pb-12 pt-8 sm:px-6">
      <div className="bento-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div
          className="h-[3px] w-full bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500 absolute top-0 left-0"
          aria-hidden="true"
        />

        <div className="flex flex-col justify-between gap-6 border-b border-border-soft pb-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
              Let&apos;s build something reliable together.
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Open to Software Engineering, Backend, and AI roles · Expected graduation 2027.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onOpenContact}
              className="sheen-btn fancy-link rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              Hire me
              <ArrowUpRight className="fancy-link-arrow h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="fancy-link rounded-full border border-border-strong bg-paper px-4 py-2 text-xs font-semibold text-ink hover:border-blue-500 hover:text-link"
            >
              <Eye className="h-3.5 w-3.5" />
              View Resume
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="fancy-link rounded-full border border-[#16A34A]/30 bg-[#16A34A]/10 px-3 py-1 font-medium text-[#15803D] hover:bg-[#16A34A] hover:text-white dark:text-[#4ade80]"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="fancy-link rounded-full border border-[#0A66C2]/25 bg-[#0A66C2]/10 px-3 py-1 font-medium text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white dark:text-[#60a5fa]"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="fancy-link rounded-full border border-border-strong bg-paper px-3 py-1 font-medium text-ink hover:bg-ink hover:text-card"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="fancy-link rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1 font-medium text-orange-700 hover:bg-orange-600 hover:text-white dark:text-orange-300"
            >
              <Mail className="h-3.5 w-3.5" /> {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/-/g, "")}`}
              className="fancy-link rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 tabular-mono font-medium text-emerald-700 hover:bg-emerald-600 hover:text-white dark:text-emerald-300"
            >
              <Phone className="h-3 w-3" /> {PROFILE.phone}
            </a>
          </div>

          <div className="flex items-center gap-3 text-ink-muted">
            <span>© 2026 {PROFILE.fullName}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1 rounded-full border border-border-soft bg-paper px-2.5 py-1 text-ink-secondary hover:border-border-strong hover:text-ink"
            >
              <ArrowUp className="h-3 w-3" /> Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
