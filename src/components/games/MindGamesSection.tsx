"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const ChessGame = dynamic(
  () => import("./ChessGame").then((m) => m.ChessGame),
  { ssr: false, loading: () => <GameSkeleton label="Loading Chess…" /> }
);
const Game2048 = dynamic(
  () => import("./Game2048").then((m) => m.Game2048),
  { ssr: false, loading: () => <GameSkeleton label="Loading 2048…" /> }
);
const MemoryGame = dynamic(
  () => import("./MemoryGame").then((m) => m.MemoryGame),
  { ssr: false, loading: () => <GameSkeleton label="Loading Memory…" /> }
);
const TicTacToeGame = dynamic(
  () => import("./TicTacToeGame").then((m) => m.TicTacToeGame),
  { ssr: false, loading: () => <GameSkeleton label="Loading Tic-Tac-Toe…" /> }
);

function GameSkeleton({ label }: { label: string }) {
  return (
    <div className="flex h-64 items-center justify-center rounded-md border border-line bg-paper font-tech text-xs text-ink-muted">
      {label}
    </div>
  );
}

const GAMES = [
  { id: "chess", label: "Chess vs AI" },
  { id: "2048", label: "2048" },
  { id: "memory", label: "Memory Match" },
  { id: "ttt", label: "Tic-Tac-Toe" },
] as const;

type GameId = (typeof GAMES)[number]["id"];

export function MindGamesSection() {
  const [active, setActive] = useState<GameId>("chess");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-line pb-4">
        {GAMES.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActive(g.id)}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
              active === g.id
                ? "bg-ink text-paper"
                : "border border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-line bg-surface p-5 sm:p-8">
        {active === "chess" && <ChessGame />}
        {active === "2048" && <Game2048 />}
        {active === "memory" && <MemoryGame />}
        {active === "ttt" && <TicTacToeGame />}
      </div>
    </div>
  );
}
