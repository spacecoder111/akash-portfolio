"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
} from "@/data/portfolio";
import {
  REAL_RESUMES,
  RESUME_PROJECTS_EXACT,
  RESUME_SKILLS_EXACT,
} from "@/data/resumes";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [variantId, setVariantId] = useState<"ai" | "fullstack" | "genai">("ai");
  const variant = REAL_RESUMES.find((r) => r.id === variantId) ?? REAL_RESUMES[0];
  const skillMap = new Map(RESUME_SKILLS_EXACT.map((s) => [s.label, s]));
  const projectMap = new Map(PROJECTS.map((p) => [p.slug, p]));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-3 backdrop-blur-[3px] sm:p-5"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Akash Kumar Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border-soft bg-card shadow-2xl"
          >
            {/* Top Controls with Variant Switcher matching Akash's 3 real PDF resumes */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-soft bg-paper px-4 py-3 sm:px-6">
              <div className="flex flex-wrap items-center gap-1.5">
                {REAL_RESUMES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setVariantId(r.id)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      variantId === r.id
                        ? "bg-ink text-card"
                        : "border border-border-soft bg-card text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`/api/resume?variant=${variant.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="sheen-btn fancy-link rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full p-1.5 text-ink-secondary hover:bg-paper-sub hover:text-ink"
                  aria-label="Close resume viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Authentic White LaTeX Paper Resume Sheet */}
            <div className="flex-1 overflow-y-auto bg-paper-sub p-3 sm:p-6">
              <div
                className="mx-auto max-w-[780px] rounded-md border border-zinc-300 bg-white px-6 py-8 text-[#111] shadow-md sm:px-12 sm:py-10"
                style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
              >
                {/* Centered Resume Header */}
                <div className="text-center">
                  <h2 className="text-2xl font-bold tracking-tight text-black">
                    {PROFILE.fullName}
                  </h2>
                  <p className="mt-0.5 text-sm text-zinc-800">{variant.roleTitle}</p>
                  <p className="mt-1 text-xs text-zinc-700">
                    {PROFILE.phone} |{" "}
                    <a href={`mailto:${PROFILE.email}`} className="underline">
                      {PROFILE.email}
                    </a>{" "}
                    |{" "}
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="underline">
                      LinkedIn
                    </a>{" "}
                    |{" "}
                    <a href={PROFILE.github} target="_blank" rel="noreferrer" className="underline">
                      GitHub
                    </a>
                  </p>
                </div>

                {/* Summary */}
                <div className="mt-5">
                  <h3 className="border-b border-black pb-0.5 text-[15px] font-bold">Summary</h3>
                  <p className="mt-1.5 text-[13px] leading-[1.48] text-zinc-900">
                    {variant.summary}
                  </p>
                </div>

                {/* Education */}
                <div className="mt-4">
                  <h3 className="border-b border-black pb-0.5 text-[15px] font-bold">Education</h3>
                  <div className="mt-1.5 flex items-baseline justify-between gap-4 text-[13px]">
                    <span className="font-bold">{EDUCATION.school}</span>
                    <span>Jul 2023 – Present</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 text-[12.5px]">
                    <span>{EDUCATION.degree}</span>
                    <span>{EDUCATION.location}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 text-[12.5px]">
                    <span>CGPA: {EDUCATION.cgpa}</span>
                    <span>Expected Graduation: 2027</span>
                  </div>
                </div>

                {/* Projects */}
                <div className="mt-4">
                  <h3 className="border-b border-black pb-0.5 text-[15px] font-bold">Projects</h3>
                  <div className="mt-2 space-y-3">
                    {variant.projectOrder.map((slug) => {
                      const rp = RESUME_PROJECTS_EXACT[slug];
                      const meta = projectMap.get(slug);
                      return (
                        <div key={slug}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
                            <span>
                              <strong className="font-bold">{rp.title}</strong>
                              {meta?.liveUrl ? (
                                <>
                                  {" "}|{" "}
                                  <a
                                    href={meta.liveUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="underline"
                                  >
                                    Live
                                  </a>
                                </>
                              ) : null}{" "}
                              |{" "}
                              <a
                                href={meta?.repoUrl || PROFILE.github}
                                target="_blank"
                                rel="noreferrer"
                                className="underline"
                              >
                                GitHub
                              </a>
                            </span>
                            <em className="text-[12px] text-zinc-800">{rp.stackLine}</em>
                          </div>
                          <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[12.5px] leading-[1.42] text-zinc-900">
                            {rp.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Technical Skills */}
                <div className="mt-4">
                  <h3 className="border-b border-black pb-0.5 text-[15px] font-bold">
                    Technical Skills
                  </h3>
                  <div className="mt-1.5 space-y-0.5 text-[12.5px] leading-[1.45]">
                    {variant.skillOrder.map((label) => {
                      const s = skillMap.get(label);
                      if (!s) return null;
                      return (
                        <p key={label}>
                          <strong>{s.label}:</strong> {s.value}
                        </p>
                      );
                    })}
                  </div>
                </div>

                {/* Certifications */}
                <div className="mt-4">
                  <h3 className="border-b border-black pb-0.5 text-[15px] font-bold">
                    Certifications
                  </h3>
                  <div className="mt-1.5 space-y-0.5 text-[12.5px]">
                    {CERTIFICATIONS.map((c) => (
                      <div key={c.title} className="flex items-baseline justify-between gap-4">
                        <span>
                          <strong>{c.title}</strong> – {c.issuer}
                        </span>
                        <span className="shrink-0">{c.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className="mt-4">
                  <h3 className="border-b border-black pb-0.5 text-[15px] font-bold">
                    Achievements
                  </h3>
                  <div className="mt-1.5 space-y-0.5 text-[12.5px] leading-[1.45]">
                    {ACHIEVEMENTS.map((a) =>
                      a.date === "Ongoing" ? (
                        <p key={a.title}>
                          Solved <strong>800+ competitive programming problems</strong> across
                          LeetCode, Codeforces, CodeChef, HackerRank, InterviewBit and SPOJ.
                        </p>
                      ) : (
                        <div key={a.title} className="flex items-baseline justify-between gap-4">
                          <span>
                            <strong>{a.title}</strong> – {a.issuer}
                          </span>
                          <span className="shrink-0">{a.date}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
