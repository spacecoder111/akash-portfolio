"use client";

import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
} from "@/data/portfolio";
import {
  REAL_RESUMES,
  RESUME_PROJECTS_EXACT,
  RESUME_SKILLS_EXACT,
  RESUME_UPDATED_AT,
  type ResumeVariant,
} from "@/data/resumes";
import { useDialogA11y } from "@/lib/useDialogA11y";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  initialVariant?: ResumeVariant["id"];
}

export function ResumeModal({ open, onClose, initialVariant }: ResumeModalProps) {
  const [activeId, setActiveId] = useState<ResumeVariant["id"]>(initialVariant ?? "ai");
  const panelRef = useRef<HTMLDivElement>(null);

  useDialogA11y(open, onClose, panelRef);

  useEffect(() => {
    if (open && initialVariant) {
      setActiveId(initialVariant);
    }
  }, [open, initialVariant]);

  if (!open) return null;

  const active = REAL_RESUMES.find((r) => r.id === activeId) ?? REAL_RESUMES[0];
  const previewUrl = `/api/resume?variant=${active.id}`;
  const downloadUrl = `/api/resume?variant=${active.id}&download=1`;

  const skillsByLabel = new Map(RESUME_SKILLS_EXACT.map((s) => [s.label, s.value]));

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-0 backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Akash Kumar Résumé"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full flex-col overflow-hidden bg-surface outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-lg sm:border sm:border-line-strong"
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
          <div>
            <p className="text-sm font-semibold text-ink">Résumé</p>
            <p className="font-tech text-[11px] text-ink-muted">
              {RESUME_UPDATED_AT} · {active.filename}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={previewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Open PDF
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={downloadUrl}
              download={active.filename}
              className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-paper transition-opacity hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-ink-secondary hover:border-line-strong hover:text-ink"
              aria-label="Close résumé preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Variant selector */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-line bg-surface-sub/50 px-5 py-3 sm:px-6">
          {REAL_RESUMES.map((variant) => {
            const selected = variant.id === active.id;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => setActiveId(variant.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-ink text-paper"
                    : "text-ink-secondary hover:bg-surface hover:text-ink"
                }`}
              >
                {variant.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable editorial document preview */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          <article className="mx-auto max-w-2xl space-y-6 text-ink">
            {/* Header */}
            <header className="border-b border-line pb-5">
              <h2 className="text-2xl font-semibold tracking-[-0.025em]">{PROFILE.fullName}</h2>
              <p className="mt-1 text-sm font-medium text-accent">{active.roleTitle}</p>
              <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 font-tech text-[11px] text-ink-secondary">
                <span>{PROFILE.location}</span>
                <span>·</span>
                <a href={`mailto:${PROFILE.email}`} className="underline decoration-line-strong underline-offset-2 hover:text-accent">
                  {PROFILE.email}
                </a>
                <span>·</span>
                <span>{PROFILE.phone}</span>
                <span>·</span>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="underline decoration-line-strong underline-offset-2 hover:text-accent">
                  GitHub
                </a>
                <span>·</span>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="underline decoration-line-strong underline-offset-2 hover:text-accent">
                  LinkedIn
                </a>
              </div>
            </header>

            {/* Summary */}
            <section>
              <h3 className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
                Summary
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {active.summary}
              </p>
            </section>

            {/* Projects */}
            <section>
              <h3 className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
                Selected Projects
              </h3>
              <div className="mt-3 space-y-5">
                {active.projectOrder.map((slug) => {
                  const p = RESUME_PROJECTS_EXACT[slug];
                  return (
                    <div key={slug} className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">{p.title}</p>
                        <div className="flex items-center gap-3 font-tech text-[11px]">
                          {p.liveUrl && (
                            <a
                              href={p.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-accent underline underline-offset-2 hover:opacity-80"
                            >
                              Live
                            </a>
                          )}
                          <a
                            href={p.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-ink-secondary underline underline-offset-2 hover:text-ink"
                          >
                            GitHub
                          </a>
                        </div>
                      </div>
                      <p className="font-tech text-[11px] text-ink-muted">{p.stackLine}</p>
                      <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-ink-secondary">
                        {p.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Skills */}
            <section>
              <h3 className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
                Technical Skills
              </h3>
              <div className="mt-2.5 space-y-1.5 text-xs">
                {active.skillOrder.map((label) => (
                  <p key={label} className="text-ink-secondary">
                    <span className="font-semibold text-ink">{label}:</span>{" "}
                    {skillsByLabel.get(label)}
                  </p>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
              <div>
                <h3 className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
                  Education
                </h3>
                <p className="mt-2 text-sm font-semibold text-ink">{EDUCATION.school}</p>
                <p className="text-xs text-ink-secondary">{EDUCATION.degree}</p>
                <p className="mt-1 font-tech text-[11px] text-ink-muted">
                  {EDUCATION.period} · CGPA {EDUCATION.cgpa}
                </p>
              </div>
              <div>
                <h3 className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
                  Certifications &amp; Hackathons
                </h3>
                <ul className="mt-2 space-y-1 text-xs text-ink-secondary">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title}>
                      <span className="font-medium text-ink">{c.title}</span> — {c.date}
                    </li>
                  ))}
                  {ACHIEVEMENTS.slice(0, 2).map((a) => (
                    <li key={a.title}>
                      <span className="font-medium text-ink">{a.title}</span> — {a.date}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
