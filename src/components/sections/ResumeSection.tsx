"use client";

import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { TiltCard } from "@/components/ui/TiltCard";

const SKILL_COLORS = [
  "bg-blue-500/10 text-blue-700 border-blue-500/20 dark:text-blue-300 dark:border-blue-400/25",
  "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/25",
  "bg-orange-500/10 text-orange-700 border-orange-500/20 dark:text-orange-300 dark:border-orange-400/25",
  "bg-teal-500/10 text-teal-700 border-teal-500/20 dark:text-teal-300 dark:border-teal-400/25",
  "bg-indigo-500/10 text-indigo-700 border-indigo-500/20 dark:text-indigo-300 dark:border-indigo-400/25",
  "bg-rose-500/10 text-rose-700 border-rose-500/20 dark:text-rose-300 dark:border-rose-400/25",
  "bg-amber-500/10 text-amber-800 border-amber-500/20 dark:text-amber-300 dark:border-amber-400/25",
];

export function ResumeSection() {
  return (
    <>
      <section id="resume" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="mb-6 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl">
          Education &amp; Credentials
        </h2>

        <div className="grid gap-4 lg:grid-cols-12">
          <TiltCard
            maxTilt={2}
            glowColor="rgba(37, 99, 235, 0.1)"
            className="rounded-2xl p-6 lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
              <GraduationCap className="h-3.5 w-3.5" />
              Education
            </div>
            <h3 className="mt-4 text-lg font-bold text-ink">{EDUCATION.school}</h3>
            <p className="mt-1 text-sm text-ink-secondary">{EDUCATION.degree}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-semibold text-emerald-700 dark:text-emerald-300">
                CGPA: {EDUCATION.cgpa}
              </span>
              <span className="rounded-md border border-border-soft bg-paper px-2.5 py-1 text-ink-secondary">
                {EDUCATION.location}
              </span>
            </div>
            <p className="mt-3 text-xs text-ink-muted">{EDUCATION.period}</p>
          </TiltCard>

          <TiltCard
            maxTilt={2}
            glowColor="rgba(234, 88, 12, 0.1)"
            className="rounded-2xl p-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-2.5 py-1 text-xs font-semibold text-orange-700 dark:text-orange-300">
              <Award className="h-3.5 w-3.5" />
              Hackathons &amp; Achievements
            </div>
            <div className="mt-3 divide-y divide-border-soft">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="text-xs text-ink-secondary">{item.issuer}</p>
                  </div>
                  <span className="tabular-mono shrink-0 text-xs text-ink-muted">
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </TiltCard>

          <div className="bento-card rounded-2xl p-6 lg:col-span-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Certifications
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {CERTIFICATIONS.map((cert, i) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-border-soft bg-paper p-4 transition-colors hover:border-border-strong"
                >
                  <span
                    className={`mb-2 inline-block h-1.5 w-6 rounded-full ${
                      i === 0 ? "bg-blue-500" : i === 1 ? "bg-orange-500" : "bg-emerald-500"
                    }`}
                  />
                  <p className="text-sm font-semibold leading-snug text-ink">{cert.title}</p>
                  <p className="mt-1 text-xs text-ink-secondary">{cert.issuer}</p>
                  <p className="tabular-mono mt-2.5 text-[11px] text-ink-muted">{cert.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="mb-6 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl">
          Technical Skills
        </h2>

        <div className="bento-card divide-y divide-border-soft rounded-2xl px-6">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.label}
              className="grid gap-3 py-4 sm:grid-cols-12 sm:items-center"
            >
              <p className="text-xs font-semibold text-ink sm:col-span-3">{group.label}</p>
              <div className="flex flex-wrap gap-1.5 sm:col-span-9">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium ${SKILL_COLORS[idx % SKILL_COLORS.length]}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
