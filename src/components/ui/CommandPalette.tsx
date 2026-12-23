"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, Eye, Mail, Moon, Search, Sparkles, Sun, X } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { useTheme } from "@/components/layout/ThemeProvider";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenAsk: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenAsk,
  onOpenContact,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 40);
    else setQuery("");
  }, [open]);

  const scrollTo = (selector: string) => {
    onClose();
    window.setTimeout(() => {
      const el = document.querySelector(selector);
      if (!el) return;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: { offset?: number }) => void } }).__lenis;
      if (lenis) lenis.scrollTo(el, { offset: -72 });
      else el.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const actions = useMemo(
    () => [
      { id: "theme", label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode", meta: "Theme", icon: theme === "dark" ? Sun : Moon, run: () => { toggleTheme(); onClose(); } },
      { id: "resume", label: "View Resume", meta: "Preview", icon: Eye, run: () => { onClose(); onOpenResume(); } },
      { id: "ask", label: "Ask AI about my resume & projects", meta: "Chat", icon: Sparkles, run: () => { onClose(); onOpenAsk(); } },
      { id: "contact", label: "Send a message", meta: "Contact", icon: Mail, run: () => { onClose(); onOpenContact(); } },
      { id: "email", label: copied ? "Email copied" : `Copy ${PROFILE.email}`, meta: "Copy", icon: copied ? Check : Copy, run: copyEmail },
      ...PROJECTS.map((p) => ({
        id: `p-${p.slug}`,
        label: p.title,
        meta: p.category,
        icon: ArrowRight,
        run: () => scrollTo(`#project-${p.slug}`),
      })),
      { id: "sec-resume", label: "Education & Certifications", meta: "Section", icon: ArrowRight, run: () => scrollTo("#resume") },
      { id: "sec-skills", label: "Technical Skills", meta: "Section", icon: ArrowRight, run: () => scrollTo("#skills") },
      { id: "sec-play", label: "Play Mind Games (Chess, 2048, Memory)", meta: "Games", icon: ArrowRight, run: () => scrollTo("#play") },
      { id: "sec-guestbook", label: "Guestbook", meta: "Section", icon: ArrowRight, run: () => scrollTo("#guestbook") },
    ],
    [copied, onClose, onOpenAsk, onOpenContact, onOpenResume, theme, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => a.label.toLowerCase().includes(q) || a.meta.toLowerCase().includes(q));
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 px-4 pt-[14vh] backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
        >
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border-soft bg-card shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border-soft px-4 py-3">
              <Search className="h-4 w-4 text-ink-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, theme, or action..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button type="button" onClick={onClose} className="rounded-full p-1 text-ink-muted hover:bg-paper hover:text-ink" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[320px] overflow-y-auto p-1.5">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-ink-muted">No matching items.</p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors hover:bg-paper"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-3.5 w-3.5 text-ink-muted" />
                        <span className="text-sm text-ink">{item.label}</span>
                      </div>
                      <span className="text-[11px] text-ink-muted">{item.meta}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
