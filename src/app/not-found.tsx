import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center px-6 py-24">
      <p className="font-tech text-xs text-accent">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">
        Page not found.
      </h1>
      <p className="mt-3 text-base text-ink-secondary">
        That route doesn&apos;t exist. Head back to explore my projects and engineering notes.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        Back home
      </Link>
    </main>
  );
}
