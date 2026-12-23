"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink, Github, Layers, ListChecks } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ArchitectureViewer } from "@/components/ui/ArchitectureViewer";

interface WorksSectionProps {
  projectStats: Record<string, { views: number; blueprints: number }>;
  onTrackEvent: (type: "PROJECT_VIEW" | "BLUEPRINT_VIEW", slug: string) => void;
}

type TabKey = "overview" | "architecture" | "code";

const PROJECT_THEME: Record<
  string,
  {
    stripe: string;
    ring: string;
    badge: string;
    dot: string;
    liveBtn: string;
    accentText: string;
  }
> = {
  "aura-rag": {
    stripe: "from-blue-600 to-indigo-500",
    ring: "border-blue-500/60 ring-2 ring-blue-500/15",
    badge: "bg-blue-500/10 text-blue-700 border-blue-500/20 dark:text-blue-300 dark:border-blue-400/25",
    dot: "bg-blue-500",
    liveBtn: "bg-blue-600 hover:bg-blue-700 text-white",
    accentText: "text-blue-600 dark:text-blue-400",
  },
  "twiggy-genie": {
    stripe: "from-orange-500 to-amber-500",
    ring: "border-orange-500/60 ring-2 ring-orange-500/15",
    badge: "bg-orange-500/10 text-orange-700 border-orange-500/20 dark:text-orange-300 dark:border-orange-400/25",
    dot: "bg-orange-500",
    liveBtn: "bg-orange-600 hover:bg-orange-700 text-white",
    accentText: "text-orange-600 dark:text-orange-400",
  },
  jobconnect: {
    stripe: "from-emerald-500 to-teal-500",
    ring: "border-emerald-500/60 ring-2 ring-emerald-500/15",
    badge: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/25",
    dot: "bg-emerald-500",
    liveBtn: "bg-emerald-600 hover:bg-emerald-700 text-white",
    accentText: "text-emerald-600 dark:text-emerald-400",
  },
  "auto-sre": {
    stripe: "from-teal-500 to-cyan-500",
    ring: "border-teal-500/60 ring-2 ring-teal-500/15",
    badge: "bg-teal-500/10 text-teal-700 border-teal-500/20 dark:text-teal-300 dark:border-teal-400/25",
    dot: "bg-teal-500",
    liveBtn: "bg-teal-600 hover:bg-teal-700 text-white",
    accentText: "text-teal-600 dark:text-teal-400",
  },
};

export function WorksSection({ projectStats, onTrackEvent }: WorksSectionProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(PROJECTS[0].slug);
  const [tab, setTab] = useState<TabKey>("overview");

  const activeProject = PROJECTS.find((p) => p.slug === selectedSlug) ?? PROJECTS[0];
  const theme = PROJECT_THEME[activeProject.slug] ?? PROJECT_THEME["aura-rag"];
  const activeStats = projectStats[activeProject.slug];

  const selectProject = (slug: string) => {
    setSelectedSlug(slug);
    setTab("overview");
    onTrackEvent("PROJECT_VIEW", slug);
  };

  const switchTab = (next: TabKey) => {
    setTab(next);
    if (next === "architecture") onTrackEvent("BLUEPRINT_VIEW", activeProject.slug);
  };

  return (
    <section id="projects" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="bento-card overflow-hidden rounded-2xl">
        {/* Section Heading Bar */}
        <div className="flex flex-col justify-between gap-2 border-b border-border-soft bg-paper/60 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.025em] text-ink sm:text-2xl">
              Projects
            </h2>
            <p className="text-xs text-ink-secondary">
              Click any card to inspect its architecture diagram and code below.
            </p>
          </div>
          <span className="tabular-mono text-xs text-ink-muted">4 featured builds</span>
        </div>

        {/* All 4 Projects in One Compact 2x2 Grid */}
        <div className="grid gap-3 border-b border-border-soft p-4 sm:grid-cols-2 sm:p-5">
          {PROJECTS.map((project) => {
            const isSelected = project.slug === activeProject.slug;
            const pTheme = PROJECT_THEME[project.slug] ?? PROJECT_THEME["aura-rag"];

            return (
              <div
                key={project.slug}
                id={`project-${project.slug}`}
                onClick={() => selectProject(project.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectProject(project.slug);
                  }
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-xl border bg-card p-4 transition-all duration-200 ${
                  isSelected
                    ? pTheme.ring
                    : "border-border-soft hover:border-border-strong hover:bg-paper/40"
                }`}
              >
                <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${pTheme.stripe}`} />

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${pTheme.badge}`}>
                      {project.index} · {project.category}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-ink">{project.shortTitle}</h3>
                  </div>
                  <span className={`tabular-mono text-xs font-bold ${pTheme.accentText}`}>
                    {project.metrics[0]?.value}
                  </span>
                </div>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                  {project.tagline}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-soft pt-2.5">
                  <div className="flex flex-wrap gap-1">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-paper px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex items-center gap-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold transition-opacity hover:opacity-90 ${pTheme.liveBtn}`}
                      >
                        <ExternalLink className="h-2.5 w-2.5" />
                        Live
                      </a>
                    ) : (
                      <span
                        title="Currently in active development — repo available on GitHub"
                        className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold text-amber-700 dark:text-amber-300"
                      >
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                        In progress
                      </span>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-paper px-2.5 py-1 text-[10px] font-semibold text-ink hover:bg-ink hover:text-card"
                    >
                      <Github className="h-2.5 w-2.5" />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Single Unified Deep-Dive Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-soft pb-4">
              <div>
                <h3 className="text-lg font-bold tracking-[-0.015em] text-ink sm:text-xl">
                  {activeProject.title}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {activeProject.year}
                  {activeStats ? ` · ${activeStats.views} views` : ""}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`sheen-btn fancy-link rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm ${theme.liveBtn}`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Live Site
                    <ArrowUpRight className="fancy-link-arrow h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    title="Auto-SRE is actively being built — inspect the repo and architecture in the meantime"
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300"
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                    Still in building
                  </span>
                )}
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="fancy-link rounded-full border border-border-strong bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-ink hover:text-card"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub Repo
                </a>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "overview", label: "Overview", icon: ListChecks },
                  { id: "architecture", label: "Architecture", icon: Layers },
                  { id: "code", label: "Code snippet", icon: Code2 },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => switchTab(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "bg-paper-sub text-ink shadow-xs"
                        : "text-ink-muted hover:bg-paper hover:text-ink"
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${active ? theme.accentText : ""}`} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="mt-5">
              {tab === "overview" && (
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="space-y-3.5 lg:col-span-7">
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      <strong className="font-semibold text-ink">Problem: </strong>
                      {activeProject.problem}
                    </p>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {activeProject.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border-soft bg-paper px-2.5 py-0.5 text-xs font-medium text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    <div className="grid grid-cols-2 gap-2">
                      {activeProject.metrics.map((m) => (
                        <div key={m.label} className="rounded-xl border border-border-soft bg-paper px-3 py-2">
                          <p className={`text-sm font-bold ${theme.accentText}`}>{m.value}</p>
                          <p className="text-[11px] text-ink-muted">{m.label}</p>
                        </div>
                      ))}
                    </div>
                    <ul className="space-y-1.5">
                      {activeProject.highlights.map((h, i) => (
                        <li key={i} className="flex gap-2 text-xs leading-relaxed text-ink-secondary">
                          <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {tab === "architecture" && <ArchitectureViewer slug={activeProject.slug} />}

              {tab === "code" && (
                <div className="grid gap-4 lg:grid-cols-12">
                  <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#121215] p-4 lg:col-span-8">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 text-xs">
                      <span className="tabular-mono text-zinc-300">{activeProject.previewSpec.file}</span>
                      <span className="rounded bg-white/10 px-2 py-0.5 tabular-mono text-[10px] text-zinc-200">
                        {activeProject.previewSpec.endpoint}
                      </span>
                    </div>
                    <pre className="tabular-mono text-xs leading-[1.7] text-zinc-100">
                      <code>{activeProject.previewSpec.codeSnippet}</code>
                    </pre>
                  </div>

                  <div className="rounded-xl border border-border-soft bg-paper p-4 lg:col-span-4">
                    <p className="text-xs font-semibold text-ink">Key details</p>
                    <ul className="mt-2.5 space-y-2">
                      {activeProject.previewSpec.notes.map((note, idx) => (
                        <li key={idx} className="flex gap-2 text-xs leading-relaxed text-ink-secondary">
                          <span className={`tabular-mono font-semibold ${theme.accentText}`}>
                            {idx + 1}.
                          </span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
