"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw, Trophy } from "lucide-react";

type Grid = number[][];

const TILE_COLORS: Record<number, string> = {
  0: "bg-paper-sub text-transparent",
  2: "bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100",
  4: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  8: "bg-orange-400 text-white",
  16: "bg-orange-500 text-white",
  32: "bg-orange-600 text-white",
  64: "bg-red-500 text-white",
  128: "bg-amber-400 text-zinc-950",
  256: "bg-emerald-500 text-white",
  512: "bg-teal-600 text-white",
  1024: "bg-blue-600 text-white",
  2048: "bg-indigo-600 text-white",
};

function emptyGrid(): Grid {
  return Array.from({ length: 4 }, () => Array(4).fill(0));
}

function addRandomTile(grid: Grid): Grid {
  const g = grid.map((r) => [...r]);
  const empty: [number, number][] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (g[r][c] === 0) empty.push([r, c]);
    }
  }
  if (empty.length === 0) return g;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  g[r][c] = Math.random() < 0.9 ? 2 : 4;
  return g;
}

export function slideRowLeft(row: number[]): { next: number[]; gain: number } {
  const nums = row.filter((n) => n !== 0);
  const res: number[] = [];
  let gain = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i + 1 < nums.length && nums[i] === nums[i + 1]) {
      const merged = nums[i] * 2;
      res.push(merged);
      gain += merged;
      i++;
    } else {
      res.push(nums[i]);
    }
  }
  while (res.length < 4) res.push(0);
  return { next: res, gain };
}

function rotateCW(g: Grid): Grid {
  const out = emptyGrid();
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      out[c][3 - r] = g[r][c];
    }
  }
  return out;
}

export function apply2048Move(
  grid: Grid,
  dir: "L" | "R" | "U" | "D"
): { grid: Grid; gain: number; changed: boolean } {
  let g = grid.map((r) => [...r]);
  const rotations = dir === "L" ? 0 : dir === "D" ? 1 : dir === "R" ? 2 : 3;
  for (let i = 0; i < rotations; i++) g = rotateCW(g);

  let gain = 0;
  const slid = g.map((row) => {
    const res = slideRowLeft(row);
    gain += res.gain;
    return res.next;
  });

  let out = slid;
  for (let i = 0; i < (4 - rotations) % 4; i++) out = rotateCW(out);

  const changed = out.some((row, r) => row.some((val, c) => val !== grid[r][c]));
  return { grid: out, gain, changed };
}

export function has2048Moves(g: Grid): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (g[r][c] === 0) return true;
      if (c < 3 && g[r][c] === g[r][c + 1]) return true;
      if (r < 3 && g[r][c] === g[r + 1][c]) return true;
    }
  }
  return false;
}

function initBoard(): Grid {
  return addRandomTile(addRandomTile(emptyGrid()));
}

export function Game2048() {
  const [grid, setGrid] = useState<Grid>(() => initBoard());
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [focused, setFocused] = useState(false);
  const [wonDismissed, setWonDismissed] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const saved = Number(window.localStorage.getItem("portfolio-2048-best") || "0");
    if (saved > 0) setBest(saved);
  }, []);

  const has2048 = grid.some((row) => row.some((v) => v >= 2048));
  const gameOver = !has2048Moves(grid);
  const showWin = has2048 && !wonDismissed && !gameOver;

  // Compute state cleanly outside setters so React StrictMode never double-adds score
  const move = useCallback(
    (dir: "L" | "R" | "U" | "D") => {
      if (gameOver || showWin) return;
      const res = apply2048Move(grid, dir);
      if (!res.changed) return;

      const nextGrid = addRandomTile(res.grid);
      const nextScore = score + res.gain;
      const nextBest = Math.max(best, nextScore);

      setGrid(nextGrid);
      setScore(nextScore);
      if (nextBest > best) {
        setBest(nextBest);
        window.localStorage.setItem("portfolio-2048-best", String(nextBest));
      }
    },
    [best, gameOver, grid, score, showWin]
  );

  useEffect(() => {
    if (!focused) return;
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, "L" | "R" | "U" | "D"> = {
        ArrowLeft: "L",
        ArrowRight: "R",
        ArrowUp: "U",
        ArrowDown: "D",
        a: "L",
        d: "R",
        w: "U",
        s: "D",
      };
      const dir = map[e.key];
      if (!dir) return;
      e.preventDefault();
      move(dir);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focused, move]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? "R" : "L");
    else move(dy > 0 ? "D" : "U");
  };

  const reset = () => {
    setGrid(initBoard());
    setScore(0);
    setWonDismissed(false);
  };

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
      <div
        tabIndex={0}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onClick={() => setFocused(true)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={`relative grid w-full max-w-[284px] grid-cols-4 gap-2 overflow-hidden rounded-2xl border p-2.5 outline-none transition-colors ${
          focused
            ? "border-blue-500/60 bg-paper ring-2 ring-blue-500/15"
            : "border-border-soft bg-paper"
        }`}
      >
        {grid.flatMap((row, r) =>
          row.map((val, c) => (
            <div
              key={`${r}-${c}`}
              className={`flex h-14 items-center justify-center rounded-xl text-base font-bold transition-colors ${
                TILE_COLORS[val] ?? "bg-zinc-900 text-white"
              }`}
            >
              {val > 0 ? val : ""}
            </div>
          ))
        )}

        {(gameOver || showWin) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-black/60 p-4 text-center backdrop-blur-[2px]">
            <Trophy className="h-7 w-7 text-amber-400" />
            <p className="text-base font-bold text-white">
              {showWin ? "You reached 2048!" : "Game Over"}
            </p>
            <p className="text-xs text-zinc-200">Score: {score}</p>
            <div className="flex gap-2">
              {showWin && (
                <button
                  type="button"
                  onClick={() => setWonDismissed(true)}
                  className="rounded-full border border-white/40 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Keep playing
                </button>
              )}
              <button
                type="button"
                onClick={reset}
                className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-zinc-900"
              >
                {showWin ? "New game" : "Try again"}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div>
          <p className="text-sm font-semibold text-ink">2048 Sliding Puzzle</p>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            Click the board for <strong className="text-ink">Arrow / WASD keys</strong>, swipe on mobile, or use the pad below.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl border border-border-soft bg-paper p-2.5">
            <p className="tabular-mono text-lg font-bold text-orange-600 dark:text-orange-400">
              {score}
            </p>
            <p className="text-[11px] text-ink-muted">Score</p>
          </div>
          <div className="rounded-xl border border-border-soft bg-paper p-2.5">
            <p className="tabular-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {best}
            </p>
            <p className="text-[11px] text-ink-muted">Best</p>
          </div>
        </div>

        <div className="grid w-fit grid-cols-3 gap-1.5">
          <div />
          <button type="button" onClick={() => move("U")} disabled={gameOver} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-soft bg-paper text-ink hover:border-border-strong hover:bg-card disabled:opacity-40" aria-label="Move up">
            <ArrowUp className="h-4 w-4" />
          </button>
          <div />
          <button type="button" onClick={() => move("L")} disabled={gameOver} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-soft bg-paper text-ink hover:border-border-strong hover:bg-card disabled:opacity-40" aria-label="Move left">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => move("D")} disabled={gameOver} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-soft bg-paper text-ink hover:border-border-strong hover:bg-card disabled:opacity-40" aria-label="Move down">
            <ArrowDown className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => move("R")} disabled={gameOver} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-soft bg-paper text-ink hover:border-border-strong hover:bg-card disabled:opacity-40" aria-label="Move right">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-paper px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-card"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New game
        </button>
      </div>
    </div>
  );
}
