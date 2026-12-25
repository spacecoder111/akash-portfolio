"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { useDialogA11y } from "@/lib/useDialogA11y";

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenAsk: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/playground", label: "Playground" },
];

export function Navbar({
  onOpenCommand,
  onOpenAsk,
  onOpenContact,
  onOpenResume,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  useDialogA11y(mobileOpen, () => setMobileOpen(false), mobileDrawerRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors ${
          scrolled
            ? "border-b border-line bg-paper/92 backdrop-blur-md"
            : "border-b border-transparent bg-paper"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent"
          >
            Akash Kumar
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              Résumé
            </button>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs text-ink-secondary transition-colors hover:border-line-strong hover:text-ink lg:inline-flex"
              aria-label="Search site"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="font-tech text-[11px]">⌘K</span>
            </button>

            <button
              type="button"
              onClick={onOpenAsk}
              className="hidden rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:inline-flex"
            >
              Ask AI
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="hidden rounded-md bg-accent px-3.5 py-2 text-xs font-medium text-paper transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Contact
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink md:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/45 backdrop-blur-[2px] md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-72 max-w-[85vw] flex-col border-l border-line bg-surface p-6 outline-none"
          >
            <div className="flex items-center justify-between border-b border-line pb-4">
              <span className="text-sm font-semibold text-ink">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink-secondary hover:text-ink"
                aria-label="Close navigation menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile primary">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-surface-sub"
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="rounded-md px-3 py-2.5 text-left text-base font-medium text-ink transition-colors hover:bg-surface-sub"
              >
                Résumé
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAsk();
                }}
                className="rounded-md px-3 py-2.5 text-left text-base font-medium text-ink transition-colors hover:bg-surface-sub"
              >
                Ask AI
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="rounded-md px-3 py-2.5 text-left text-base font-medium text-ink transition-colors hover:bg-surface-sub"
              >
                Quick search
              </button>
            </nav>

            <div className="mt-auto border-t border-line pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="w-full rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-paper"
              >
                Contact Akash
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
