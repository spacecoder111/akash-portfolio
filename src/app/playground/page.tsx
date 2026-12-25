import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { MindGamesSection } from "@/components/games/MindGamesSection";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Four small browser games (Chess, 2048, Memory Match, Tic-Tac-Toe) kept separately from the main portfolio.",
  alternates: { canonical: "/playground" },
};

export default function PlaygroundPage() {
  return (
    <SiteChrome>
      <section className="mx-auto max-w-[960px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>

        <header className="mt-8 pb-8">
          <p className="font-tech text-xs text-accent">Playground</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
            Small algorithmic games.
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-secondary">
            Kept off the main recruiter flow. Each game loads on demand so the portfolio stays fast.
          </p>
        </header>

        <MindGamesSection />
      </section>
    </SiteChrome>
  );
}
