"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface FooterSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function FooterSection({ onOpenContact, onOpenResume }: FooterSectionProps) {
  return (
    <footer className="mx-auto max-w-[1200px] border-t border-line px-5 pb-14 pt-16 sm:px-8">
      <div className="grid gap-10 pb-14 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-7">
          <p className="font-tech text-xs text-accent">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Available for 2027 graduate roles and internships.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
            Always happy to talk about AI agents, document intelligence, or backend engineering roles.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 sm:col-span-5 sm:justify-end">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-1.5 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="rounded-md border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            View résumé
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
            {PROFILE.email}
          </a>
          <Link href="/writing" className="hover:text-ink">
            Writing
          </Link>
          <Link href="/playground" className="hover:text-ink">
            Playground
          </Link>
        </div>
        <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
      </div>
    </footer>
  );
}
