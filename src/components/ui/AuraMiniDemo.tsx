"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileText, ScanSearch } from "lucide-react";

const DEMO_STEPS = [
  {
    id: "scan",
    label: "1. Scanned page",
    title: "Detected missing text layer on page 14",
    body: "Native PDF extraction returned 0 selectable characters on page 14 of the uploaded API handbook. AURA routes only that page to Tesseract OCR while keeping digital pages fast.",
    meta: "ocr_fallback -> pages.json",
  },
  {
    id: "retrieve",
    label: "2. Hybrid search",
    title: "BM25 + dense vector fused with RRF",
    body: "Exact symbol match ('4.2', '429') combines with semantic context ('retry backoff') via Reciprocal Rank Fusion, then diversifies passages using MMR re-ranking.",
    meta: "k=5 · bm25 + chroma",
  },
  {
    id: "cite",
    label: "3. Cited answer",
    title: "Grounded response with page reference",
    body: "“Apply exponential backoff starting at 1s with jitter, capped at 32s, and honor the Retry-After header when present.” [p. 14]",
    meta: "citation verified",
  },
];

export function AuraMiniDemo() {
  const [stepIdx, setStepIdx] = useState(0);
  const active = DEMO_STEPS[stepIdx];

  return (
    <div className="rounded-lg border border-line/80 bg-surface/75 p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-line/70 pb-3">
        <div className="flex items-center gap-2 font-tech text-[11px] text-ink-muted">
          <ScanSearch className="h-3.5 w-3.5 text-ink-secondary" />
          <span>Interactive walkthrough · AURA</span>
        </div>
        <Link
          href="/projects/aura"
          className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors hover:text-accent"
        >
          Case study
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Step selector */}
      <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="AURA pipeline steps">
        {DEMO_STEPS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === stepIdx}
            onClick={() => setStepIdx(i)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
              i === stepIdx
                ? "bg-accent-soft text-accent"
                : "text-ink-muted hover:bg-surface-sub hover:text-ink"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Document query context */}
      <div className="mt-4 rounded-md border border-line/80 bg-paper px-3.5 py-2.5">
        <p className="font-tech text-[10px] uppercase tracking-wider text-ink-muted">
          Sample PDF query
        </p>
        <p className="mt-0.5 text-sm text-ink">
          What does section 4.2 say about retry backoff on HTTP 429?
        </p>
      </div>

      {/* Active pipeline stage */}
      <div className="mt-3 min-h-[132px] rounded-md border border-line/70 bg-surface-sub/50 p-4">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
          {stepIdx === 2 ? (
            <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
          ) : (
            <FileText className="h-3.5 w-3.5 text-ink-secondary" />
          )}
          {active.title}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{active.body}</p>
        <p className="font-tech mt-3 text-[11px] text-ink-muted">{active.meta}</p>
      </div>

      <p className="mt-3 text-[11px] text-ink-muted">
        Illustrative walkthrough of AURA&apos;s document pipeline — not a live benchmark run.
      </p>
    </div>
  );
}
