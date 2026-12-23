"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Eye,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { TiltCard } from "@/components/ui/TiltCard";

const StudioPrismCard = dynamic(
  () => import("@/components/3d/StudioPrismCard").then((m) => m.StudioPrismCard),
  { ssr: false }
);

const STAT_ACCENTS = [
  "text-blue-600 dark:text-blue-400",
  "text-emerald-600 dark:text-emerald-400",
  "text-orange-600 dark:text-orange-400",
  "text-teal-600 dark:text-teal-400",
];

const WHATSAPP_URL = `https://wa.me/919142524773?text=${encodeURIComponent(
  "Hi Akash, I saw your portfolio and would love to connect!"
)}`;

export function HeroSection({
  onOpenResume,
  onOpenContact,
}: {
  onOpenResume: () => void;
  onOpenContact: () => void;
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 pb-8 pt-7 sm:px-6 sm:pt-10">
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Left Primary Intro Card */}
        <TiltCard
          maxTilt={1.6}
          glowColor="rgba(37, 99, 235, 0.09)"
          className="rounded-2xl lg:col-span-7"
          innerClassName="flex flex-col justify-between p-6 sm:p-8"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>{PROFILE.statusLabel}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-[44px] sm:leading-[1.06]">
              {PROFILE.fullName}
            </h1>
            <p className="mt-2 bg-gradient-to-r from-blue-600 via-teal-600 to-orange-500 bg-clip-text text-base font-semibold text-transparent dark:from-blue-400 dark:via-teal-400 dark:to-orange-400">
              {PROFILE.role}
            </p>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.68] text-ink-secondary">
              {PROFILE.bio}
            </p>
          </div>

          <div className="mt-7 space-y-4">
            {/* Primary Interactive CTA Row: Hire me + View Resume + Copy Email */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenContact}
                className="sheen-btn fancy-link rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:shadow-md hover:shadow-emerald-500/25"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                Hire me
                <ArrowUpRight className="fancy-link-arrow h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="sheen-btn fancy-link rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:shadow-md hover:shadow-blue-500/25"
              >
                <Eye className="h-3.5 w-3.5" />
                View Resume
              </button>

              <button
                type="button"
                onClick={copyEmail}
                className="fancy-link rounded-full border border-border-soft bg-paper px-3.5 py-2.5 text-xs font-medium text-ink hover:border-blue-400/60"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-ink-muted" />
                )}
                <span>{copiedEmail ? "Copied!" : PROFILE.email}</span>
              </button>
            </div>

            {/* Direct Colorful Social & Contact Channels */}
            <div className="flex flex-wrap items-center gap-2 border-t border-border-soft pt-4 text-xs font-medium">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="fancy-link rounded-full border border-[#16A34A]/30 bg-[#16A34A]/10 px-3 py-1.5 text-[#15803D] hover:bg-[#16A34A] hover:text-white dark:text-[#4ade80] dark:hover:bg-[#16A34A] dark:hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="fancy-link rounded-full border border-[#0A66C2]/25 bg-[#0A66C2]/10 px-3 py-1.5 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white dark:border-[#3898FF]/30 dark:bg-[#3898FF]/12 dark:text-[#60a5fa] dark:hover:bg-[#0A66C2] dark:hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="fancy-link rounded-full border border-border-strong bg-paper px-3 py-1.5 text-ink hover:bg-ink hover:text-card"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="fancy-link rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1.5 text-orange-700 hover:bg-orange-600 hover:text-white dark:border-orange-400/30 dark:text-orange-300 dark:hover:bg-orange-600 dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                Email
              </a>

              <a
                href={`tel:${PROFILE.phone.replace(/-/g, "")}`}
                className="fancy-link rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 tabular-mono text-[11px] text-emerald-700 hover:bg-emerald-600 hover:text-white dark:border-emerald-400/30 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
              >
                <Phone className="h-3 w-3" />
                {PROFILE.phone}
              </a>
            </div>
          </div>
        </TiltCard>

        {/* Right Split Bento Column */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <StudioPrismCard />

          <TiltCard
            maxTilt={1.8}
            glowColor="rgba(16, 185, 129, 0.1)"
            className="flex-1 rounded-2xl"
            innerClassName="grid grid-cols-2 divide-x divide-y divide-border-soft"
          >
            {PROFILE.stats.map((s, idx) => (
              <div key={s.label} className="flex flex-col justify-center p-4 sm:p-5">
                <p className={`text-2xl font-bold tracking-[-0.03em] ${STAT_ACCENTS[idx % STAT_ACCENTS.length]}`}>
                  {s.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-ink-secondary">{s.label}</p>
              </div>
            ))}
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
