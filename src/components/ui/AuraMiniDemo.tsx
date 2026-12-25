"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, ScanSearch, CheckCircle2 } from "lucide-react";

const DEMO_STEPS = [
  {
    id: "scan",
    label: "1. Scanned page",
    title: "Detected missing text layer on page 14",
    body: "Native PDF extraction returned 0 selectable characters. AURA routes only page 14 to Tesseract OCR while keeping clean pages untouched.",
    meta: "ocr_fallback -> pages.json",
  },
  {
    id: "retrieve",
    label: "2. Hybrid search",
    title: "BM25 + dense vector fused with RRF",
    body: "Exact symbol match ('SHA-256') and semantic context are combined via Reciprocal Rank Fusion, then diversified using MMR re-ranking.",
    meta: "k=5 · bm25 + chroma",
  },
  {
    id: "cite",
    label: "3. Cited answer",
    title: "Grounded response with page reference",
    body: "“Duplicate crash events collapse into a single incident using a SHA-256 digest of repo URL, exception type, and normalized frames.” [p. 14]",
    meta: "citation verified",
  },
];

export function AuraMiniDemo() {
  const [stepIdx, setStepIdx] = useState(0);
  const active = DEMO_STEPS[stepIdx];

  return (
    <div className="rounded-lg border border-line bg-surface p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-ink">
          <ScanSearch className="h-4 w-4 text-accent" />
          <span>Interactive walkthrough · AURA</span>
        </div>
        <Link
          href="/projects/aura"
          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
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

      {/* Query context */}
      <div className="mt-4 rounded-md border border-line bg-paper px-3.5 py-2.5">
        <p className="font-tech text-[11px] text-ink-muted">Sample query</p>
        <p className="mt-0.5 text-sm text-ink">
          How does the system prevent duplicate incidents during a crash storm?
        </p>
      </div>

      {/* Active pipeline stage */}
      <div className="mt-3 min-h-[126px] rounded-md border border-line bg-surface-sub/60 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
            {stepIdx === 2 ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
            ) : (
              <FileText className="h-3.5 w-3.5 text-accent" />
            )}
            {active.title}
          </p>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{active.body}</p>
        <p className="font-tech mt-3 text-[11px] text-ink-muted">{active.meta}</p>
      </div>

      <p className="mt-3 text-[11px] text-ink-muted">
        Illustrative walkthrough of AURA&apos;s retrieval pipeline — not a live benchmark run.
      </p>
    </div>
  );
}
