"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const SYMBOLS = [
  { id: "java", label: "Java", glyph: "☕", color: "text-orange-600 dark:text-orange-400" },
  { id: "py", label: "Python", glyph: "🐍", color: "text-blue-600 dark:text-blue-400" },
  { id: "db", label: "SQL", glyph: "🗄️", color: "text-emerald-600 dark:text-emerald-400" },
  { id: "dk", label: "Docker", glyph: "🐳", color: "text-cyan-600 dark:text-cyan-400" },
  { id: "ai", label: "RAG", glyph: "🧠", color: "text-indigo-600 dark:text-indigo-400" },
  { id: "mcp", label: "MCP", glyph: "🔌", color: "text-teal-600 dark:text-teal-400" },
  { id: "git", label: "Git", glyph: "🌿", color: "text-emerald-600 dark:text-emerald-400" },
  { id: "sec", label: "JWT", glyph: "🔐", color: "text-amber-600 dark:text-amber-400" },
];

interface Card {
  uid: number;
  pairId: string;
  label: string;
  glyph: string;
  color: string;
}

function makeDeck(): Card[] {
  const doubled = [...SYMBOLS, ...SYMBOLS].map((s, idx) => ({
    uid: idx,
    pairId: s.id,
    label: s.label,
    glyph: s.glyph,
    color: s.color,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export function MemoryGame() {
  const [deck, setDeck] = useState<Card[]>(() => makeDeck());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [started, setStarted] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);
  const timerRef = useRef<number | null>(null);

  const won = matched.length === SYMBOLS.length;

  const cancelFlipTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setLocked(false);
  };

  useEffect(() => () => cancelFlipTimer(), []);

  useEffect(() => {
    if (!started || won) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [started, won]);

  const flip = (idx: number) => {
    if (locked || flipped.includes(idx) || matched.includes(deck[idx].pairId)) return;
    if (!started) setStarted(true);
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = nextFlipped;
      if (deck[a].pairId === deck[b].pairId) {
        setMatched((prev) => [...prev, deck[a].pairId]);
        setFlipped([]);
      } else {
        setLocked(true);
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          setFlipped([]);
          setLocked(false);
        }, 620);
      }
    }
  };

  const reset = () => {
    cancelFlipTimer();
    setDeck(makeDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setStarted(false);
    setSeconds(0);
  };

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="grid w-full max-w-[300px] grid-cols-4 gap-2">
        {deck.map((card, idx) => {
          const isOpen = flipped.includes(idx) || matched.includes(card.pairId);
          const isDone = matched.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => flip(idx)}
              className={`flex h-16 flex-col items-center justify-center rounded-xl border transition-all active:scale-95 ${
                isDone
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : isOpen
                  ? "border-blue-500/50 bg-card shadow-sm"
                  : "border-border-soft bg-paper hover:border-border-strong hover:bg-card"
              }`}
              aria-label={isOpen ? card.label : "Hidden card"}
            >
              {isOpen ? (
                <>
                  <span className="text-lg leading-none">{card.glyph}</span>
                  <span className={`mt-1 text-[10px] font-semibold ${card.color}`}>
                    {card.label}
                  </span>
                </>
              ) : (
                <span className="text-sm font-bold text-ink-muted">?</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div>
          <p className="text-sm font-semibold text-ink">Tech Stack Memory Match</p>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            Match all 8 engineering pairs in as few moves as possible.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-border-soft bg-paper p-2.5">
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{moves}</p>
            <p className="text-[11px] text-ink-muted">Moves</p>
          </div>
          <div className="rounded-xl border border-border-soft bg-paper p-2.5">
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {matched.length}/{SYMBOLS.length}
            </p>
            <p className="text-[11px] text-ink-muted">Pairs</p>
          </div>
          <div className="rounded-xl border border-border-soft bg-paper p-2.5">
            <p className="tabular-mono text-lg font-bold text-ink">{seconds}s</p>
            <p className="text-[11px] text-ink-muted">Time</p>
          </div>
        </div>

        {won && (
          <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            Cleared in {moves} moves and {seconds}s!
          </p>
        )}

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-paper px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-card"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Shuffle board
        </button>
      </div>
    </div>
  );
}
