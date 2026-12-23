"use client";

import { useState } from "react";
import { Crown, Grid3x3, Hash, Brain } from "lucide-react";
import { ChessGame } from "./ChessGame";
import { Game2048 } from "./Game2048";
import { MemoryGame } from "./MemoryGame";
import { TicTacToeGame } from "./TicTacToeGame";

type GameId = "chess" | "2048" | "memory" | "tictactoe";

const GAMES: { id: GameId; label: string; icon: React.ComponentType<{ className?: string }>; color: string }[] = [
  { id: "chess", label: "Chess", icon: Crown, color: "text-emerald-600 dark:text-emerald-400" },
  { id: "2048", label: "2048", icon: Hash, color: "text-orange-600 dark:text-orange-400" },
  { id: "memory", label: "Memory", icon: Brain, color: "text-blue-600 dark:text-blue-400" },
  { id: "tictactoe", label: "Tic-Tac-Toe", icon: Grid3x3, color: "text-teal-600 dark:text-teal-400" },
];

export function MindGamesSection() {
  const [active, setActive] = useState<GameId>("chess");

  return (
    <section id="play" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="bento-card overflow-hidden rounded-2xl">
        <div
          className="h-[3px] w-full bg-gradient-to-r from-emerald-500 via-blue-500 to-orange-500"
          aria-hidden="true"
        />

        {/* Header + Game Switcher */}
        <div className="flex flex-col justify-between gap-4 border-b border-border-soft bg-paper/60 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.025em] text-ink sm:text-2xl">
              Mind Games
            </h2>
            <p className="text-xs text-ink-secondary">
              Take a quick break — challenge the AI at Chess, 2048, Memory, or Tic-Tac-Toe.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-border-soft bg-card p-1">
            {GAMES.map((g) => {
              const Icon = g.icon;
              const isActive = active === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActive(g.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-ink text-card shadow-xs"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? "" : g.color}`} />
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 sm:p-7">
          {active === "chess" && <ChessGame />}
          {active === "2048" && <Game2048 />}
          {active === "memory" && <MemoryGame />}
          {active === "tictactoe" && <TicTacToeGame />}
        </div>
      </div>
    </section>
  );
}
