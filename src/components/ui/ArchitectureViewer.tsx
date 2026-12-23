"use client";

import { useState } from "react";
import { SYSTEM_BLUEPRINTS } from "@/data/blueprints";

export function ArchitectureViewer({ slug }: { slug: string }) {
  const blueprint = SYSTEM_BLUEPRINTS[slug];
  const [selectedId, setSelectedId] = useState<string>(blueprint?.nodes[0]?.id ?? "");

  if (!blueprint) return null;

  const nodeMap = new Map(blueprint.nodes.map((n) => [n.id, n]));
  const active = nodeMap.get(selectedId) ?? blueprint.nodes[0];

  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-semibold text-ink">{blueprint.title}</p>
        <p className="mt-0.5 text-xs text-ink-secondary">{blueprint.summary}</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border-soft bg-paper">
        <div className="diagram-dots relative h-[250px] min-w-[600px] w-full">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <marker
                id={`arr-blue-${slug}`}
                viewBox="0 0 6 6"
                refX="5"
                refY="3"
                markerWidth="3.2"
                markerHeight="3.2"
                orient="auto-start-reverse"
              >
                <path d="M0,0 L6,3 L0,6 z" fill="#2563eb" />
              </marker>
              <marker
                id={`arr-gray-${slug}`}
                viewBox="0 0 6 6"
                refX="5"
                refY="3"
                markerWidth="3.2"
                markerHeight="3.2"
                orient="auto-start-reverse"
              >
                <path d="M0,0 L6,3 L0,6 z" fill="#9ca3af" />
              </marker>
            </defs>

            {blueprint.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;
              const activeEdge = active.id === edge.from || active.id === edge.to;
              const midX = (from.x + to.x) / 2;
              const midY = (from.y + to.y) / 2;
              const curveY = from.y === to.y ? midY - (idx % 2 === 0 ? 4 : -4) : midY;

              return (
                <path
                  key={`${edge.from}-${edge.to}-${idx}`}
                  d={`M ${from.x} ${from.y} Q ${midX} ${curveY} ${to.x} ${to.y}`}
                  fill="none"
                  stroke={activeEdge || edge.accent ? "#2563eb" : "#cbd5e1"}
                  strokeWidth={activeEdge ? "0.52" : "0.38"}
                  strokeDasharray={edge.dashed ? "1.6 1.2" : undefined}
                  markerEnd={`url(#${activeEdge || edge.accent ? "arr-blue" : "arr-gray"}-${slug})`}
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
                className={`absolute w-[124px] -translate-x-1/2 -translate-y-1/2 rounded-lg border px-3 py-2 text-left transition-all ${
                  isSelected
                    ? "z-20 border-link bg-card shadow-md ring-2 ring-blue-500/20"
                    : "z-10 border-border-soft bg-card shadow-xs hover:border-border-strong"
                }`}
              >
                <p className="text-xs font-semibold text-ink">{node.label}</p>
                <p className="mt-0.5 truncate text-[10px] text-ink-secondary">{node.sublabel}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-xl border border-border-soft bg-paper p-3.5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-ink">
            {active.label}{" "}
            <span className="font-normal text-ink-muted">· {active.sublabel}</span>
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{active.details}</p>
        </div>
        <div className="flex shrink-0 gap-1.5 text-[11px] font-medium">
          <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-link">{active.protocol}</span>
          <span className="rounded-md border border-border-soft bg-card px-2 py-0.5 text-ink-secondary">
            {active.latency}
          </span>
        </div>
      </div>
    </div>
  );
}
