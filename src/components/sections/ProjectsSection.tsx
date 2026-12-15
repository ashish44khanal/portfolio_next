"use client";

import React, { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE, PROJECTS, ProjectItem } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI & Data" },
  { id: "web", label: "Media" },
] as const;

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="cv-section border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              02 // Selected Work
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Featured Case Studies
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by domain"
            className="inline-flex max-w-full flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 sm:rounded-full"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "relative min-h-9 rounded-full px-3.5 py-1 font-mono text-xs transition-colors",
                    active
                      ? "font-semibold text-[var(--bg-canvas)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {active ? (
                    <m.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[var(--text-primary)]"
                    />
                  ) : null}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const spanFull = filteredProjects.length % 2 === 1 && index === 0;
            return (
              <m.article
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: "easeOut",
                }}
                className={cn("flex", spanFull && "md:col-span-2")}
              >
                <SpotlightCard tilt className="flex w-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        0{index + 1} · {project.categoryLabel}
                      </span>
                      <span className="font-mono text-xs font-medium text-[var(--accent-secondary)]">
                        {project.impactMetric}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.overview}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <span className="min-w-0 max-w-full flex-1 basis-40 truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {project.technologies.slice(0, 4).join(" · ")}
                    </span>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      {project.githubLabel ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.githubLabel}: ${project.title}`}
                          className="inline-flex min-h-10 items-center gap-1 font-mono text-xs text-[var(--accent-primary)] transition-opacity hover:opacity-80"
                        >
                          <span>{project.githubLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.liveLabel ?? "Live Site"}: ${project.title}`}
                          className="inline-flex min-h-10 items-center gap-1 font-mono text-xs text-[var(--accent-primary)] transition-opacity hover:opacity-80"
                        >
                          <span>{project.liveLabel ?? "Live Site"}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Case Study: ${project.title}`}
                        className="inline-flex min-h-10 items-center gap-1 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </m.article>
            );
          })}
        </div>

        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 px-6 py-4 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-[var(--text-secondary)]">
            <span className="font-medium text-[var(--text-primary)]">And many more</span>
            {" — "}production apps (SALT, MILAP, Sikkai) and open-source builds.
          </p>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-primary)] transition-opacity hover:opacity-80"
          >
            <span>Explore GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </m.div>
      </div>
    </section>
  );
}
