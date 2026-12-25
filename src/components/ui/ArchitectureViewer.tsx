"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { SYSTEM_BLUEPRINTS } from "@/data/blueprints";

export function ArchitectureViewer({ slug }: { slug: string }) {
  const blueprint = SYSTEM_BLUEPRINTS[slug];
  const [selectedId, setSelectedId] = useState<string>(blueprint?.nodes[0]?.id ?? "");

  if (!blueprint) return null;

  const nodeMap = new Map(blueprint.nodes.map((n) => [n.id, n]));
  const active = nodeMap.get(selectedId) ?? blueprint.nodes[0];

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold text-ink">{blueprint.title}</p>
        <p className="mt-1 text-xs text-ink-secondary">{blueprint.summary}</p>
      </div>

      {/* Mobile: clean vertical flow (zero horizontal scrolling!) */}
      <div className="space-y-2 md:hidden">
        {blueprint.nodes.map((node, i) => {
          const isSelected = node.id === active.id;
          return (
            <div key={node.id}>
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`w-full rounded-md border p-3.5 text-left transition-colors ${
                  isSelected
                    ? "border-accent bg-accent-soft"
                    : "border-line bg-surface hover:border-line-strong"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-ink">{node.label}</span>
                  <span className="font-tech text-[11px] text-accent">{node.protocol}</span>
                </div>
                <p className="mt-0.5 text-xs text-ink-secondary">{node.sublabel}</p>
                {isSelected && (
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {node.details}
                  </p>
                )}
              </button>
              {i < blueprint.nodes.length - 1 && (
                <div className="flex justify-center py-1 text-ink-muted" aria-hidden="true">
                  <ArrowDown className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop: interactive SVG topology */}
      <div className="hidden md:block">
        <div className="diagram-dots relative h-[260px] w-full rounded-lg border border-line bg-paper">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <marker
                id={`arr-accent-${slug}`}
                viewBox="0 0 6 6"
                refX="5"
                refY="3"
                markerWidth="3"
                markerHeight="3"
                orient="auto-start-reverse"
              >
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>

            {blueprint.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;
              const isHighlighted = active.id === edge.from || active.id === edge.to;
              const midX = (from.x + to.x) / 2;
              const midY = (from.y + to.y) / 2;
              const curveY = from.y === to.y ? midY - (idx % 2 === 0 ? 4.5 : -4.5) : midY;

              return (
                <path
                  key={`${edge.from}-${edge.to}-${idx}`}
                  d={`M ${from.x} ${from.y} Q ${midX} ${curveY} ${to.x} ${to.y}`}
                  fill="none"
                  className={isHighlighted || edge.accent ? "text-accent" : "text-line-strong"}
                  stroke="currentColor"
                  strokeWidth={isHighlighted ? "0.52" : "0.38"}
                  strokeDasharray={edge.dashed ? "1.6 1.2" : undefined}
                  markerEnd={`url(#arr-accent-${slug})`}
                />
              );
            })}
          </svg>

          {blueprint.nodes.map((node) => {
            const isSelected = node.id === active.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`absolute w-[132px] -translate-x-1/2 -translate-y-1/2 rounded-md border px-3 py-2 text-left transition-colors ${
                  isSelected
                    ? "z-20 border-accent bg-surface ring-1 ring-accent"
                    : "z-10 border-line bg-surface hover:border-line-strong"
                }`}
              >
                <p className="text-xs font-semibold text-ink">{node.label}</p>
                <p className="mt-0.5 truncate text-[11px] text-ink-muted">{node.sublabel}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-col justify-between gap-3 rounded-md border border-line bg-surface-sub/60 p-4 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-semibold text-ink">
              {active.label}{" "}
              <span className="font-normal text-ink-muted">· {active.sublabel}</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{active.details}</p>
          </div>
          <div className="flex shrink-0 gap-2 font-tech text-[11px]">
            <span className="rounded bg-accent-soft px-2 py-0.5 text-accent">
              {active.protocol}
            </span>
            <span className="rounded border border-line bg-surface px-2 py-0.5 text-ink-secondary">
              {active.latency}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
