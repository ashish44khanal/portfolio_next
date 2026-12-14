"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { ProjectItem } from "@/lib/data";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export function PortfolioShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          <div className="relative min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)]">
            {/* Ambient Architectural Grid & Subtle Film Grain */}
            <div
              aria-hidden="true"
              className="editorial-grid pointer-events-none fixed inset-0 z-0 opacity-60"
            />
            <div
              aria-hidden="true"
              className="noise-overlay pointer-events-none fixed inset-0 z-0"
            />

            <CustomCursor />

            <div className="relative z-10 flex min-h-dvh flex-col">
              <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />

              <main id="main-content" className="flex-1">
                <HeroSection />
                <ExperienceSection />
                <ProjectsSection onSelectProject={setSelectedProject} />
                <SkillsSection />
                <ContactSection />
              </main>

              <Footer />
            </div>

            <CommandPalette
              open={paletteOpen}
              onClose={() => setPaletteOpen(false)}
              onSelectProject={setSelectedProject}
            />

            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          </div>
        </SmoothScroll>
      </MotionConfig>
    </ThemeProvider>
  );
}
