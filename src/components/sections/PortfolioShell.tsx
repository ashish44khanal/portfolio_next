"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { ProjectItem } from "@/lib/data";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Navbar } from "@/components/ui/Navbar";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { MindsetSection } from "@/components/sections/MindsetSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

const CommandPalette = dynamic(
  () => import("@/components/ui/CommandPalette").then((mod) => mod.CommandPalette),
  { ssr: false }
);
const ProjectModal = dynamic(
  () => import("@/components/ui/ProjectModal").then((mod) => mod.ProjectModal),
  { ssr: false }
);

export function PortfolioShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalLoaded, setModalLoaded] = useState(false);

  const openPalette = () => {
    setPaletteLoaded(true);
    setPaletteOpen(true);
  };

  const openProjectModal = (project: ProjectItem) => {
    setModalLoaded(true);
    setSelectedProject(project);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteLoaded(true);
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <SmoothScroll>
            <div className="relative min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)]">
              <div
                aria-hidden="true"
                className="editorial-grid pointer-events-none fixed inset-0 z-0 opacity-40"
              />

              <div className="relative z-10 flex min-h-dvh flex-col">
                <ScrollProgressBar />
                <Navbar onOpenCommandPalette={openPalette} />

                <main id="main-content" className="flex-1">
                  <HeroSection />
                  <ExperienceSection />
                  <ProjectsSection onSelectProject={openProjectModal} />
                  <SkillsSection />
                  <MindsetSection />
                  <ContactSection />
                </main>

                <Footer />
              </div>

              {paletteLoaded ? (
                <CommandPalette
                  open={paletteOpen}
                  onClose={() => setPaletteOpen(false)}
                  onSelectProject={openProjectModal}
                />
              ) : null}

              {modalLoaded ? (
                <ProjectModal
                  project={selectedProject}
                  onClose={() => setSelectedProject(null)}
                />
              ) : null}
            </div>
          </SmoothScroll>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
