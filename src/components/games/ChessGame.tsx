"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Trophy, Undo2 } from "lucide-react";
import {
  applyMove,
  cloneBoard,
  createInitialBoard,
  findKing,
  getGameResult,
  getLegalMoves,
  isInCheck,
  pickAiMove,
  type Board,
  type Color,
  type Move,
  type Piece,
  type PieceType,
} from "./chessEngine";

const GLYPHS: Record<Color, Record<PieceType, string>> = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" },
};

interface HistorySnapshot {
  board: Board;
  capturedByW: Piece[];
  capturedByB: Piece[];
  lastMove: Move | null;
}

export function ChessGame() {
  const [board, setBoard] = useState<Board>(() => createInitialBoard());
  const [history, setHistory] = useState<HistorySnapshot[]>([]);
  const [turn, setTurn] = useState<Color>("w");
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [lastMove, setLastMove] = useState<Move | null>(null);
  const [capturedByW, setCapturedByW] = useState<Piece[]>([]);
  const [capturedByB, setCapturedByB] = useState<Piece[]>([]);
  const [level, setLevel] = useState<"easy" | "medium">("medium");
  const [thinking, setThinking] = useState(false);

  const aiTimerRef = useRef<number | null>(null);

  const cancelAi = () => {
    if (aiTimerRef.current !== null) {
      window.clearTimeout(aiTimerRef.current);
      aiTimerRef.current = null;
    }
    setThinking(false);
  };

  useEffect(() => () => cancelAi(), []);

  const gameResult = getGameResult(board, turn);
  const inCheck = isInCheck(board, turn);
  const checkedKingPos = inCheck ? findKing(board, turn) : null;

  const wLegal = !gameResult.over && turn === "w" ? getLegalMoves(board, "w") : [];
  const selectedMoves = selected
    ? wLegal.filter((m) => m.fr === selected[0] && m.fc === selected[1])
    : [];

  const handleSquare = (r: number, c: number) => {
    if (turn !== "w" || thinking || gameResult.over) return;

    if (selected) {
      const move = selectedMoves.find((m) => m.tr === r && m.tc === c);
      if (move) {
        const snapshot: HistorySnapshot = {
          board: cloneBoard(board),
          capturedByW: [...capturedByW],
          capturedByB: [...capturedByB],
          lastMove,
        };
        const afterW = applyMove(board, move);
        const nextCapW = move.capture ? [...capturedByW, move.capture] : capturedByW;

        setHistory((h) => [...h, snapshot]);
        setCapturedByW(nextCapW);
        setBoard(afterW);
        setLastMove(move);
        setSelected(null);
        setTurn("b");

        // Check IMMEDIATELY if White just ended the game (checkmate / stalemate / insufficient)!
        const afterWhiteResult = getGameResult(afterW, "b");
        if (afterWhiteResult.over) {
          cancelAi();
          return;
        }

        // Otherwise schedule Black AI reply safely
        setThinking(true);
        aiTimerRef.current = window.setTimeout(() => {
          aiTimerRef.current = null;
          const aiMove = pickAiMove(afterW, level);
          if (!aiMove) {
            setThinking(false);
            return;
          }
          const afterB = applyMove(afterW, aiMove);
          if (aiMove.capture) {
            setCapturedByB((prev) => [...prev, aiMove.capture!]);
          }
          setBoard(afterB);
          setLastMove(aiMove);
          setTurn("w");
          setThinking(false);
        }, 280);
        return;
      }
    }

    const piece = board[r][c];
    if (piece && piece.c === "w") {
      setSelected([r, c]);
    } else {
      setSelected(null);
    }
  };

  const undo = () => {
    cancelAi();
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setBoard(prev.board);
    setCapturedByW(prev.capturedByW);
    setCapturedByB(prev.capturedByB);
    setLastMove(prev.lastMove);
    setHistory((h) => h.slice(0, -1));
    setTurn("w");
    setSelected(null);
  };

  const reset = () => {
    cancelAi();
    setBoard(createInitialBoard());
    setHistory([]);
    setTurn("w");
    setSelected(null);
    setLastMove(null);
    setCapturedByW([]);
    setCapturedByB([]);
  };

  const resultHeadline = !gameResult.over
    ? null
    : gameResult.reason === "checkmate"
    ? gameResult.winner === "w"
      ? "Checkmate — You win!"
      : "Checkmate — AI wins!"
    : gameResult.reason === "stalemate"
    ? "Stalemate — Draw"
    : "Draw — Insufficient material";

  return (
    <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-between">
      {/* 8x8 Chess Board with crisp Game Over Overlay */}
      <div className="relative w-full max-w-[368px] overflow-hidden rounded-xl border border-border-strong shadow-md">
        <div className="grid grid-cols-8">
          {board.map((row, r) =>
            row.map((piece, c) => {
              const isLight = (r + c) % 2 === 0;
              const isSel = selected?.[0] === r && selected?.[1] === c;
              const targetMove = selectedMoves.find((m) => m.tr === r && m.tc === c);
              const isKingThreat = checkedKingPos?.[0] === r && checkedKingPos?.[1] === c;
              const isLast =
                lastMove &&
                ((lastMove.fr === r && lastMove.fc === c) ||
                  (lastMove.tr === r && lastMove.tc === c));

              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleSquare(r, c)}
                  disabled={gameResult.over}
                  className={`relative flex aspect-square items-center justify-center text-[24px] leading-none transition-colors sm:text-[28px] ${
                    isKingThreat
                      ? "bg-red-500/80"
                      : isLight
                      ? isLast
                        ? "bg-amber-200 dark:bg-amber-500/35"
                        : "bg-[#f0efe9] dark:bg-[#d7d9d2]"
                      : isLast
                      ? "bg-amber-500/70 dark:bg-amber-700/70"
                      : "bg-[#5f7d68] dark:bg-[#496351]"
                  } ${isSel ? "ring-2 ring-inset ring-blue-600" : ""}`}
                  aria-label={`Square ${String.fromCharCode(97 + c)}${8 - r}`}
                >
                  {piece && (
                    <span
                      className={`select-none ${
                        piece.c === "w"
                          ? "text-white drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.85)]"
                          : "text-zinc-950 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.25)]"
                      }`}
                    >
                      {GLYPHS[piece.c][piece.t]}
                    </span>
                  )}

                  {targetMove && !piece && (
                    <span className="absolute h-2.5 w-2.5 rounded-full bg-blue-600/75" />
                  )}
                  {targetMove && piece && (
                    <span className="absolute inset-0.5 rounded-full border-2 border-red-500/85" />
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Crisp Game Over Overlay */}
        {gameResult.over && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/55 p-4 text-center backdrop-blur-[2px]"
            role="status"
            aria-live="assertive"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-zinc-900 shadow-lg">
              <Trophy className="h-5 w-5 text-emerald-600" />
            </div>
            <p className="text-lg font-bold text-white">{resultHeadline}</p>
            <p className="text-xs text-zinc-200">
              {gameResult.reason === "checkmate"
                ? "Game ended — no legal moves left."
                : "Game ended in a draw."}
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-zinc-900 shadow-md transition-transform hover:scale-105"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Play again
            </button>
          </div>
        )}
      </div>

      {/* Controls & Status */}
      <div className="w-full max-w-sm space-y-4">
        <div>
          <p className="text-sm font-semibold text-ink">Chess vs Minimax AI</p>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            You play <strong className="text-ink">White</strong>. Full legal move validation, king check highlight, checkmate, stalemate, insufficient material draw, and pawn promotion to Queen.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-ink-muted">AI level:</span>
          <div className="inline-flex rounded-full border border-border-soft bg-paper p-0.5 text-xs font-medium">
            {(["easy", "medium"] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`rounded-full px-3 py-1 capitalize transition-colors ${
                  level === lv ? "bg-ink text-card" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`rounded-xl border p-3 text-xs font-semibold ${
            gameResult.over
              ? gameResult.winner === "w"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : gameResult.winner === "b"
                ? "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300"
                : "border-border-strong bg-paper text-ink"
              : inCheck
              ? "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300"
              : "border-border-soft bg-paper text-ink"
          }`}
        >
          {resultHeadline
            ? resultHeadline
            : thinking
            ? "AI is thinking..."
            : inCheck
            ? "Check! Your king is under attack."
            : `Your turn (White) · Move #${history.length + 1}`}
        </div>

        <div className="space-y-1.5 text-xs text-ink-secondary">
          <div className="flex items-center gap-2">
            <span className="w-16 text-ink-muted">Captured:</span>
            <span className="text-base leading-none text-zinc-900 dark:text-zinc-200">
              {capturedByW.map((p) => GLYPHS[p.c][p.t]).join(" ") || "—"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-16 text-ink-muted">Lost:</span>
            <span className="text-base leading-none text-zinc-600 dark:text-zinc-400">
              {capturedByB.map((p) => GLYPHS[p.c][p.t]).join(" ") || "—"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={undo}
            disabled={history.length === 0 || thinking}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-paper px-4 py-2 text-xs font-semibold text-ink hover:bg-card disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Undo
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-card hover:bg-emerald-600 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            New game
          </button>
        </div>
      </div>
    </div>
  );
}
