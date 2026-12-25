"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Copy,
  FileText,
  Gamepad2,
  Mail,
  MessageSquare,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { JOURNAL_POSTS, PROFILE, PROJECTS } from "@/data/portfolio";
import { useTheme } from "@/components/layout/ThemeProvider";
import { useDialogA11y } from "@/lib/useDialogA11y";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenAsk: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenAsk,
  onOpenContact,
  onOpenResume,
}: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  useDialogA11y(open, onClose, panelRef);

  const items = useMemo<CommandItem[]>(() => {
    const go = (href: string) => {
      onClose();
      router.push(href);
    };

    return [
      ...PROJECTS.map((p) => ({
        id: `project-${p.slug}`,
        group: "Case Studies",
        label: p.title,
        hint: p.category,
        icon: <ArrowRight className="h-4 w-4 text-accent" />,
        action: () => go(`/projects/${p.slug}`),
      })),
      ...JOURNAL_POSTS.map((post) => ({
        id: `writing-${post.slug}`,
        group: "Engineering Journal",
        label: post.title,
        hint: post.readTime,
        icon: <BookOpen className="h-4 w-4 text-ink-muted" />,
        action: () => go(`/writing/${post.slug}`),
      })),
      {
        id: "nav-playground",
        group: "Pages",
        label: "Playground (Games)",
        hint: "Chess, 2048, Memory, Tic-Tac-Toe",
        icon: <Gamepad2 className="h-4 w-4 text-ink-muted" />,
        action: () => go("/playground"),
      },
      {
        id: "nav-about",
        group: "Pages",
        label: "About Akash",
        hint: "Story & skills",
        icon: <ArrowRight className="h-4 w-4 text-ink-muted" />,
        action: () => go("/#about"),
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "View Résumé",
        hint: "AI, SDE, Java Backend PDFs",
        icon: <FileText className="h-4 w-4 text-accent" />,
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "act-ask",
        group: "Actions",
        label: "Ask AI Assistant / Match a role",
        hint: "Grounded portfolio search",
        icon: <MessageSquare className="h-4 w-4 text-accent" />,
        action: () => {
          onClose();
          onOpenAsk();
        },
      },
      {
        id: "act-contact",
        group: "Actions",
        label: "Contact Akash",
        hint: "Email, WhatsApp, form",
        icon: <Mail className="h-4 w-4 text-ink-muted" />,
        action: () => {
          onClose();
          onOpenContact();
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: PROFILE.email,
        icon: <Copy className="h-4 w-4 text-ink-muted" />,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          onClose();
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4 text-ink-muted" />
          ) : (
            <Moon className="h-4 w-4 text-ink-muted" />
          ),
        action: () => {
          toggleTheme();
          onClose();
        },
      },
    ];
  }, [onClose, onOpenAsk, onOpenContact, onOpenResume, router, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  if (!open) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      filtered[activeIdx].action();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center bg-black/45 px-4 pt-[14vh] backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Quick search"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="w-full max-w-lg overflow-hidden rounded-lg border border-line-strong bg-surface shadow-xl outline-none"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search className="h-4 w-4 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, note, or action…"
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <kbd className="rounded border border-line bg-paper px-1.5 py-0.5 font-tech text-[10px] text-ink-muted">
            ESC
          </kbd>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-ink-muted">
              No matches for &ldquo;{query}&rdquo;
            </p>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={item.action}
                  className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left transition-colors ${
                    selected ? "bg-surface-sub text-ink" : "text-ink-secondary hover:bg-surface-sub/60"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    {item.icon}
                    <span className="truncate text-sm font-medium text-ink">
                      {item.label}
                    </span>
                  </span>
                  {item.hint && (
                    <span className="hidden shrink-0 truncate font-tech text-[11px] text-ink-muted sm:inline">
                      {item.hint}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
