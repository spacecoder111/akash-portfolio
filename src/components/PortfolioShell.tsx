"use client";

import { useEffect, useState, useCallback } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { WorksSection } from "@/components/sections/WorksSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { MindGamesSection } from "@/components/games/MindGamesSection";
import { GuestbookSection } from "@/components/sections/GuestbookSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { AskTwinDrawer } from "@/components/ui/AskTwinDrawer";
import { ContactDrawer } from "@/components/ui/ContactDrawer";
import { ResumeModal } from "@/components/ui/ResumeModal";

interface MetricsPayload {
  resumeDownloads: number;
  totalVisitors: number;
  aiQueries: number;
  projects: Record<string, { views: number; blueprints: number }>;
}

export function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const [metrics, setMetrics] = useState<MetricsPayload>({
    resumeDownloads: 148,
    totalVisitors: 1420,
    aiQueries: 312,
    projects: {},
  });

  useEffect(() => {
    fetch("/api/metrics")
      .then((r) => r.json())
      .then((data) => {
        if (typeof data?.resumeDownloads === "number") setMetrics(data);
      })
      .catch(() => undefined);

    if (typeof window !== "undefined" && !sessionStorage.getItem("portfolio_visited")) {
      sessionStorage.setItem("portfolio_visited", "1");
      fetch("/api/metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "VISIT" }),
      })
        .then((r) => r.json())
        .then((d) => {
          if (typeof d?.totalVisitors === "number") {
            setMetrics((prev) => ({ ...prev, totalVisitors: d.totalVisitors }));
          }
        })
        .catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setAskOpen(false);
        setContactOpen(false);
        setResumeOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleTrackEvent = useCallback(
    (type: "PROJECT_VIEW" | "BLUEPRINT_VIEW", slug: string) => {
      fetch("/api/metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, slug }),
      })
        .then((r) => r.json())
        .then((d) => {
          if (typeof d?.views === "number") {
            setMetrics((prev) => ({
              ...prev,
              projects: {
                ...prev.projects,
                [slug]: { views: d.views, blueprints: d.blueprints },
              },
            }));
          }
        })
        .catch(() => undefined);
    },
    []
  );

  return (
    <div className="min-h-screen text-ink">
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenAsk={() => setAskOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={() => setContactOpen(true)}
        />

        <WorksSection
          projectStats={metrics.projects}
          onTrackEvent={handleTrackEvent}
        />

        <ResumeSection />

        <MindGamesSection />

        <GuestbookSection
          totalVisitors={metrics.totalVisitors}
          aiQueries={metrics.aiQueries}
          resumeDownloads={metrics.resumeDownloads}
        />
      </main>

      <FooterSection
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenAsk={() => setAskOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <AskTwinDrawer open={askOpen} onClose={() => setAskOpen(false)} />
      <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
