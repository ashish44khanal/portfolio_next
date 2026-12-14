"use client";

import React, { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowUpRight, Cpu, GitBranch, Layers } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES = [
  { id: "all", label: "All Case Studies" },
  { id: "fullstack", label: "Full-Stack & Cloud" },
  { id: "ai", label: "AI & Data Pipelines" },
  { id: "web", label: "High-Scale Web" },
] as const;

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredProjects =
    activeTab === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section
      id="projects"
      className="cv-section border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                02 // Selected Architecture
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Featured Case Studies
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Production systems owned from schema &amp; microservices design to AI pipelines and customer-facing interfaces. Inspect any card to explore its architecture flow.
              </p>
            </div>

            <Tabs.List
              aria-label="Filter projects by domain"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
            >
              {CATEGORIES.map((cat) => (
                <Tabs.Trigger
                  key={cat.id}
                  value={cat.id}
                  className={cn(
                    "min-h-9 rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors",
                    "data-[state=active]:bg-[var(--text-primary)] data-[state=active]:text-[var(--bg-canvas)] data-[state=active]:font-semibold",
                    "data-[state=inactive]:text-[var(--text-secondary)] data-[state=inactive]:hover:text-[var(--text-primary)]"
                  )}
                >
                  {cat.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </div>

          <Tabs.Content value={activeTab} className="mt-10 focus:outline-none">
            <div className="grid gap-6 md:grid-cols-2">
              {filteredProjects.map((project, index) => (
                <article key={project.id} className="flex">
                  <SpotlightCard
                    data-cursor="Inspect Architecture"
                    className="flex w-full flex-col justify-between p-6 sm:p-7"
                  >
                    <div>
                      {/* Top Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[var(--accent-primary)]">
                          0{index + 1} · {project.categoryLabel}
                        </span>
                        <span className="rounded-full border border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary)]/10 px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-secondary)]">
                          {project.impactMetric}
                        </span>
                      </div>

                      {/* Title & Role */}
                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                        {project.subtitle}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                        Role: {project.role}
                      </p>

                      {/* Problem -> Solution */}
                      <div className="mt-5 space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/65 p-4 text-xs leading-relaxed">
                        <div>
                          <span className="font-mono font-semibold text-[var(--text-muted)]">
                            PROBLEM:{" "}
                          </span>
                          <span className="text-[var(--text-secondary)]">
                            {project.problem}
                          </span>
                        </div>
                        <div className="border-t border-[var(--border-subtle)] pt-2.5">
                          <span className="font-mono font-semibold text-[var(--accent-primary)]">
                            SOLUTION:{" "}
                          </span>
                          <span className="text-[var(--text-secondary)]">
                            {project.solution}
                          </span>
                        </div>
                      </div>

                      {/* Mini System Topology Preview */}
                      <div className="mt-4">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                          <Cpu className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                          <span>System Pipeline</span>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                          {project.pipeline.map((node, i) => (
                            <div
                              key={node.id}
                              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-2)]/70 px-2.5 py-2"
                            >
                              <div className="font-mono text-[10px] text-[var(--accent-primary)]">
                                0{i + 1} · {node.layer}
                              </div>
                              <div className="mt-0.5 truncate text-[11px] font-medium text-[var(--text-primary)]">
                                {node.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Tech & Modal Trigger */}
                    <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                      <ul
                        className="flex flex-wrap gap-1.5"
                        aria-label={`${project.title} technology stack`}
                      >
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                        >
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Inspect Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub profile for ${project.title}`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                        >
                          <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                </article>
              ))}
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </section>
  );
}
