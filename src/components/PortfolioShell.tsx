"use client";

import { SiteChrome, useSiteChrome } from "@/components/layout/SiteChrome";
import { HeroSection } from "@/components/sections/HeroSection";
import { WorksSection } from "@/components/sections/WorksSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WritingPreviewSection } from "@/components/sections/WritingPreviewSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";

function HomeContent() {
  const { openResume } = useSiteChrome();
  return (
    <>
      <HeroSection onOpenResume={() => openResume()} />
      <WorksSection />
      <AboutSection />
      <WritingPreviewSection />
      <CredentialsSection />
    </>
  );
}

export function PortfolioShell() {
  return (
    <SiteChrome>
      <HomeContent />
    </SiteChrome>
  );
}
