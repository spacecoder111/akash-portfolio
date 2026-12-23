"use client";

import { useEffect, useState } from "react";
import { Check, Send } from "lucide-react";
import { timeAgo } from "@/lib/utils";

interface GuestbookItem {
  id: string;
  author: string;
  role: string | null;
  tag: string;
  message: string;
  createdAt: string;
}

export function GuestbookSection({
  totalVisitors,
  resumeDownloads,
}: {
  totalVisitors: number;
  aiQueries: number;
  resumeDownloads: number;
}) {
  const [entries, setEntries] = useState<GuestbookItem[]>([]);
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/guestbook")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.entries)) setEntries(d.entries);
      })
      .catch(() => undefined);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;
    setSubmitting(true);
    setFeedback(null);

    const tempId = `opt-${Date.now()}`;
    setEntries((prev) => [
      {
        id: tempId,
        author: author.trim(),
        role: role.trim() || null,
        tag: "Note",
        message: message.trim(),
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, role, tag: "Note", message, website }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not post note.");
      if (data.moderated) {
        setEntries((prev) => prev.filter((item) => item.id !== tempId));
        setFeedback({ type: "ok", text: data.message });
      } else if (data.entry) {
        setEntries((prev) => prev.map((item) => (item.id === tempId ? data.entry : item)));
        setFeedback({ type: "ok", text: "Thanks for signing the guestbook." });
      }
      setAuthor("");
      setRole("");
      setMessage("");
    } catch (err) {
      setEntries((prev) => prev.filter((item) => item.id !== tempId));
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Something went wrong.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="guestbook" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl">
            Guestbook
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Leave feedback, a quick hello, or a note on any project.
          </p>
        </div>
        <p className="text-xs text-ink-muted">
          {totalVisitors} visits · {resumeDownloads} resume downloads
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="bento-card space-y-3.5 self-start rounded-2xl p-5 lg:col-span-5"
        >
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-secondary">Name</label>
              <input
                required
                minLength={2}
                maxLength={48}
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-border-soft bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:bg-card focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-secondary">Role</label>
              <input
                maxLength={56}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-lg border border-border-soft bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:bg-card focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-ink-secondary">Note</label>
            <textarea
              required
              minLength={6}
              maxLength={260}
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a short note..."
              className="w-full resize-none rounded-lg border border-border-soft bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:bg-card focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-medium text-card transition-opacity hover:opacity-88 disabled:opacity-50"
          >
            {submitting ? "Posting..." : "Post note"}
            <Send className="h-3.5 w-3.5" />
          </button>

          {feedback && (
            <p className={`flex items-center gap-1.5 text-xs ${feedback.type === "ok" ? "text-ink-secondary" : "text-red-600"}`}>
              {feedback.type === "ok" && <Check className="h-3.5 w-3.5 text-online" />}
              {feedback.text}
            </p>
          )}
        </form>

        <div className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
          {entries.length === 0 ? (
            <p className="bento-card col-span-2 rounded-2xl p-8 text-center text-sm text-ink-muted">
              No notes yet.
            </p>
          ) : (
            entries.map((entry) => (
              <article key={entry.id} className="bento-card rounded-2xl p-4">
                <p className="text-sm leading-relaxed text-ink">“{entry.message}”</p>
                <div className="mt-3 flex items-end justify-between gap-2 border-t border-border-soft pt-2.5">
                  <div>
                    <p className="text-xs font-semibold text-ink">{entry.author}</p>
                    {entry.role && <p className="text-[11px] text-ink-muted">{entry.role}</p>}
                  </div>
                  <span className="text-[11px] text-ink-muted">{timeAgo(entry.createdAt)}</span>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
