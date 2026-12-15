"use client";

import React, { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { motion, useReducedMotion } from "motion/react";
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
  const [activeTab, setActiveTab] = useState<string>("all");
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    activeTab === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section
      id="projects"
      className="cv-section border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                02 // Selected Work
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Featured Case Studies
              </h2>
            </div>

            <Tabs.List
              aria-label="Filter projects by domain"
              className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
            >
              {CATEGORIES.map((cat) => (
                <Tabs.Trigger
                  key={cat.id}
                  value={cat.id}
                  className={cn(
                    "min-h-8 rounded-full px-3.5 py-1 font-mono text-xs transition-colors",
                    "data-[state=active]:bg-[var(--text-primary)] data-[state=active]:text-[var(--bg-canvas)] data-[state=active]:font-semibold",
                    "data-[state=inactive]:text-[var(--text-secondary)] data-[state=inactive]:hover:text-[var(--text-primary)]"
                  )}
                >
                  {cat.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </div>

          <Tabs.Content value={activeTab} className="mt-8 focus:outline-none">
            <div className="grid gap-5 md:grid-cols-2">
              {filteredProjects.map((project, index) => {
                const spanFull = filteredProjects.length % 2 === 1 && index === 0;
                return (
                  <motion.article
                    key={project.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.42,
                      delay: Math.min(index * 0.05, 0.25),
                      ease: "easeOut",
                    }}
                    className={cn("flex", spanFull && "md:col-span-2")}
                  >
                    <SpotlightCard tilt className="flex w-full flex-col justify-between p-6">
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

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                        <span className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                          {project.technologies.slice(0, 4).join(" · ")}
                        </span>

                        <div className="flex shrink-0 items-center gap-3">
                          {project.githubLabel ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-9 items-center gap-1 font-mono text-xs text-[var(--accent-primary)] transition-opacity hover:opacity-80"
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
                              className="inline-flex min-h-9 items-center gap-1 font-mono text-xs text-[var(--accent-primary)] transition-opacity hover:opacity-80"
                            >
                              <span>{project.liveLabel ?? "Details"}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : null}

                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex min-h-9 items-center gap-1 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.article>
                );
              })}
            </div>

            <motion.div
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
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-primary)] transition-opacity hover:opacity-80"
              >
                <span>Explore GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </section>
  );
}
