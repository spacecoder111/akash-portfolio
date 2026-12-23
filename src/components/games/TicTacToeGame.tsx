"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

export type Cell = "X" | "O" | null;

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkTTTWinner(board: Cell[]): { winner: Cell; line: number[] | null } {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return { winner: null, line: null };
}

function minimax(board: Cell[], isMax: boolean, depth: number): number {
  const { winner } = checkTTTWinner(board);
  if (winner === "O") return 10 - depth;
  if (winner === "X") return depth - 10;
  if (board.every(Boolean)) return 0;

  if (isMax) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = "O";
        best = Math.max(best, minimax(board, false, depth + 1));
        board[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = "X";
        best = Math.min(best, minimax(board, true, depth + 1));
        board[i] = null;
      }
    }
    return best;
  }
}

export function bestTTTAiMove(board: Cell[]): number {
  let bestScore = -Infinity;
  let move = -1;
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = "O";
      const score = minimax(board, false, 0);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

export function TicTacToeGame() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [scores, setScores] = useState({ wins: 0, draws: 0, losses: 0 });
  const [aiThinking, setAiThinking] = useState(false);
  const timerRef = useRef<number | null>(null);

  const cancelAi = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setAiThinking(false);
  };

  useEffect(() => () => cancelAi(), []);

  const { winner, line } = checkTTTWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const handlePlay = (idx: number) => {
    if (board[idx] || winner || isDraw || aiThinking) return;
    const next = [...board];
    next[idx] = "X";
    setBoard(next);

    const res = checkTTTWinner(next);
    if (res.winner === "X") {
      setScores((s) => ({ ...s, wins: s.wins + 1 }));
      return;
    }
    if (next.every(Boolean)) {
      setScores((s) => ({ ...s, draws: s.draws + 1 }));
      return;
    }

    setAiThinking(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      const aiIdx = bestTTTAiMove(next);
      if (aiIdx >= 0) {
        const afterAi = [...next];
        afterAi[aiIdx] = "O";
        setBoard(afterAi);
        const aiRes = checkTTTWinner(afterAi);
        if (aiRes.winner === "O") {
          setScores((s) => ({ ...s, losses: s.losses + 1 }));
        } else if (afterAi.every(Boolean)) {
          setScores((s) => ({ ...s, draws: s.draws + 1 }));
        }
      }
      setAiThinking(false);
    }, 220);
  };

  const reset = () => {
    cancelAi();
    setBoard(Array(9).fill(null));
  };

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="grid w-full max-w-[264px] grid-cols-3 gap-2">
        {board.map((cell, idx) => {
          const isWin = line?.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              disabled={Boolean(cell || winner || isDraw)}
              onClick={() => handlePlay(idx)}
              className={`flex h-20 items-center justify-center rounded-xl border text-3xl font-bold transition-all active:scale-95 ${
                isWin
                  ? "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : cell === "X"
                  ? "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : cell === "O"
                  ? "border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400"
                  : "border-border-soft bg-paper hover:border-border-strong hover:bg-card"
              }`}
              aria-label={`Cell ${idx + 1}`}
            >
              {cell}
            </button>
          );
        })}
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div>
          <p className="text-sm font-semibold text-ink">Tic-Tac-Toe vs Minimax AI</p>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            Unbeatable depth-first Minimax opponent. Against optimal play, the best possible outcome is a draw.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-border-soft bg-paper p-2.5">
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{scores.wins}</p>
            <p className="text-[11px] text-ink-muted">You</p>
          </div>
          <div className="rounded-xl border border-border-soft bg-paper p-2.5">
            <p className="text-lg font-bold text-ink">{scores.draws}</p>
            <p className="text-[11px] text-ink-muted">Draw</p>
          </div>
          <div className="rounded-xl border border-border-soft bg-paper p-2.5">
            <p className="text-lg font-bold text-orange-600 dark:text-orange-400">{scores.losses}</p>
            <p className="text-[11px] text-ink-muted">AI</p>
          </div>
        </div>

        <p
          className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
            winner === "X"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : winner === "O"
              ? "border-orange-500/40 bg-orange-500/10 text-orange-700 dark:text-orange-300"
              : isDraw
              ? "border-border-strong bg-paper text-ink"
              : "border-border-soft bg-paper text-ink"
          }`}
        >
          {winner === "X"
            ? "You won!"
            : winner === "O"
            ? "AI wins — try again."
            : isDraw
            ? "Clean draw!"
            : aiThinking
            ? "AI thinking..."
            : "Your turn (X)"}
        </p>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-paper px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-card"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New round
        </button>
      </div>
    </div>
  );
}
