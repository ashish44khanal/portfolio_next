"use client";

import React, { useState } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { GraduationCap, Globe2, Sparkles } from "lucide-react";
import { PROFILE, SKILL_CATEGORIES, STACK_FILTERS } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [activeSkillInfo, setActiveSkillInfo] = useState<{
    name: string;
    context: string;
  } | null>(null);

  const currentFilter =
    STACK_FILTERS.find((f) => f.id === selectedFilter) ?? STACK_FILTERS[0];
  const hasFilter = currentFilter.id !== "all";
  const highlightedSet = new Set(currentFilter.skillRefs);

  return (
    <section
      id="arsenal"
      className="cv-section border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              03 // Technical Arsenal
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Interactive Capability Matrix
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Select a production system below to trace which languages, frameworks, AI tools, and AWS primitives powered its delivery—or inspect any skill for real-world context.
            </p>
          </div>
        </div>

        {/* System Context Filter Bar */}
        <div
          role="group"
          aria-label="Highlight skills by production system"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {STACK_FILTERS.map((filter) => {
            const active = filter.id === selectedFilter;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedFilter(filter.id)}
                className={cn(
                  "min-h-10 rounded-full border px-4 py-1.5 font-mono text-xs transition-all",
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Active Skill Context Inspector Readout (works smoothly on both touch & keyboard) */}
        <div
          aria-live="polite"
          className="mt-4 flex min-h-11 items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-4 py-2.5 font-mono text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
          {activeSkillInfo ? (
            <span>
              <strong className="text-[var(--text-primary)]">{activeSkillInfo.name}:</strong>{" "}
              <span className="text-[var(--text-secondary)]">{activeSkillInfo.context}</span>
            </span>
          ) : (
            <span className="text-[var(--text-muted)]">
              Hover or tap any capability badge below to inspect where it is applied in production.
            </span>
          )}
        </div>

        {/* 6-Card Bento Matrix */}
        <Tooltip.Provider delayDuration={150}>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category) => (
              <SpotlightCard key={category.id} className="flex flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                    {category.code}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {category.items.length} skills
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => {
                    const isHighlighted = !hasFilter || highlightedSet.has(skill.name);
                    return (
                      <li key={skill.name}>
                        <Tooltip.Root>
                          <Tooltip.Trigger asChild>
                            <button
                              type="button"
                              onClick={() => setActiveSkillInfo(skill)}
                              onMouseEnter={() => setActiveSkillInfo(skill)}
                              onFocus={() => setActiveSkillInfo(skill)}
                              className={cn(
                                "min-h-8 rounded-lg border px-2.5 py-1 text-left font-mono text-[11px] transition-all",
                                hasFilter && isHighlighted
                                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 text-[var(--text-primary)] shadow-xs"
                                  : isHighlighted
                                    ? "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                                    : "border-[var(--border-subtle)]/50 bg-[var(--bg-canvas)]/40 text-[var(--text-muted)] opacity-40"
                              )}
                            >
                              {skill.name}
                            </button>
                          </Tooltip.Trigger>
                          <Tooltip.Portal>
                            <Tooltip.Content
                              sideOffset={6}
                              className="z-50 max-w-xs rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-primary)] shadow-xl"
                            >
                              {skill.context}
                              <Tooltip.Arrow className="fill-[var(--border-strong)]" />
                            </Tooltip.Content>
                          </Tooltip.Portal>
                        </Tooltip.Root>
                      </li>
                    );
                  })}
                </ul>
              </SpotlightCard>
            ))}
          </div>
        </Tooltip.Provider>

        {/* Education & Spoken Languages Bento Row */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <SpotlightCard className="p-6 lg:col-span-8">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education</span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {PROFILE.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/65 p-4"
                >
                  <div className="font-mono text-xs text-[var(--text-muted)]">
                    {edu.period}
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6 lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span>Languages</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {PROFILE.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/65 px-4 py-2.5 text-sm"
                >
                  <span className="font-medium text-[var(--text-primary)]">
                    {lang.name}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {lang.level}
                  </span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
