"use client";

import { useEffect, useState } from "react";
import { Command, Moon, Sparkles, Sun } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useTheme } from "@/components/layout/ThemeProvider";

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenAsk: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#resume", label: "Credentials" },
  { href: "#skills", label: "Skills" },
  { href: "#play", label: "Play" },
  { href: "#guestbook", label: "Guestbook" },
];

export function Navbar({
  onOpenCommand,
  onOpenAsk,
  onOpenContact,
  onOpenResume,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: { offset?: number }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -72 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "border-b border-border-soft bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex items-center gap-2.5 text-left"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 via-indigo-600 to-orange-500 text-xs font-bold text-white shadow-sm transition-transform group-hover:scale-105">
            AK
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink">
            {PROFILE.fullName}
          </span>
        </button>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => scrollTo(item.href)}
              className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="text-sm font-medium text-ink-secondary transition-colors hover:text-link"
          >
            Resume
          </button>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border-soft bg-card text-ink-secondary shadow-xs transition-all hover:border-border-strong hover:text-ink"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-blue-600" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAsk}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-card px-3 py-1.5 text-xs font-medium text-ink shadow-xs transition-all hover:border-blue-400/60 hover:text-link"
          >
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-1 rounded-full border border-border-soft bg-card px-2.5 py-1.5 text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink sm:inline-flex"
            aria-label="Quick search"
            title="Quick jump (Ctrl/Cmd + K)"
          >
            <Command className="h-3 w-3" />
            <span className="tabular-mono text-[10px]">K</span>
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="sheen-btn fancy-link rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            Hire me
          </button>
        </div>
      </div>
    </header>
  );
}
