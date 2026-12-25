"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { FooterSection } from "@/components/sections/FooterSection";
import type { ResumeVariant } from "@/data/resumes";

const CommandPalette = dynamic(
  () => import("@/components/ui/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);
const AskTwinDrawer = dynamic(
  () => import("@/components/ui/AskTwinDrawer").then((m) => m.AskTwinDrawer),
  { ssr: false }
);
const ContactDrawer = dynamic(
  () => import("@/components/ui/ContactDrawer").then((m) => m.ContactDrawer),
  { ssr: false }
);
const ResumeModal = dynamic(
  () => import("@/components/ui/ResumeModal").then((m) => m.ResumeModal),
  { ssr: false }
);

interface SiteChromeContextValue {
  openCommand: () => void;
  openAsk: () => void;
  openContact: () => void;
  openResume: (variant?: ResumeVariant["id"]) => void;
}

const SiteChromeContext = createContext<SiteChromeContextValue>({
  openCommand: () => {},
  openAsk: () => {},
  openContact: () => {},
  openResume: () => {},
});

export function useSiteChrome() {
  return useContext(SiteChromeContext);
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeVariant, setResumeVariant] = useState<ResumeVariant["id"]>("ai");

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const openAsk = useCallback(() => setAskOpen(true), []);
  const openContact = useCallback(() => setContactOpen(true), []);
  const openResume = useCallback((variant?: ResumeVariant["id"]) => {
    if (variant) setResumeVariant(variant);
    setResumeOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SiteChromeContext.Provider
      value={{ openCommand, openAsk, openContact, openResume }}
    >
      <div className="min-h-screen bg-paper text-ink">
        <Navbar
          onOpenCommand={openCommand}
          onOpenAsk={openAsk}
          onOpenContact={openContact}
          onOpenResume={() => openResume()}
        />

        <main id="main-content">{children}</main>

        <FooterSection
          onOpenContact={openContact}
          onOpenResume={() => openResume()}
          onOpenAsk={openAsk}
        />

        {commandOpen && (
          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onOpenAsk={openAsk}
            onOpenContact={openContact}
            onOpenResume={() => openResume()}
          />
        )}

        {askOpen && (
          <AskTwinDrawer
            open={askOpen}
            onClose={() => setAskOpen(false)}
            onOpenResumeVariant={(variant) => openResume(variant)}
          />
        )}

        {contactOpen && (
          <ContactDrawer
            open={contactOpen}
            onClose={() => setContactOpen(false)}
          />
        )}

        {resumeOpen && (
          <ResumeModal
            open={resumeOpen}
            onClose={() => setResumeOpen(false)}
            initialVariant={resumeVariant}
          />
        )}
      </div>
    </SiteChromeContext.Provider>
  );
}
