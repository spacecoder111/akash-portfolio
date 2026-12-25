"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface FooterSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
  onOpenAsk: () => void;
}

export function FooterSection({
  onOpenContact,
  onOpenResume,
  onOpenAsk,
}: FooterSectionProps) {
  return (
    <footer className="mx-auto max-w-[1040px] border-t border-line px-5 pb-14 pt-14 sm:px-8">
      <div className="flex flex-col justify-between gap-8 pb-12 sm:flex-row sm:items-end">
        <div className="max-w-lg">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
            Open to 2027 graduate roles and internships.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Always happy to talk about AI agents, retrieval pipelines, or backend engineering roles.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-1.5 rounded bg-accent-bg px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-85"
          >
            Contact
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="rounded border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            Résumé
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-ink">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">
            LinkedIn
          </a>
          <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer" className="hover:text-ink">
            WhatsApp
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-ink">
            Email
          </a>
          <Link href="/writing" className="hover:text-ink">
            Writing
          </Link>
          <Link href="/playground" className="hover:text-ink">
            Playground
          </Link>
          <button type="button" onClick={onOpenAsk} className="hover:text-ink">
            Ask AI
          </button>
        </div>
        <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
      </div>
    </footer>
  );
}
