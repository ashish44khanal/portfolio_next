"use client";

import React, { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PROFILE, SKILL_CATEGORIES, STACK_FILTERS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const prefersReduced = useReducedMotion();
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
      id="craft"
      className="cv-section border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              03 // Engineering Craft
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Craft &amp; Technical Stack
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter stack by project or role"
            className="flex flex-wrap gap-2"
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
                    "relative min-h-9 rounded-full px-3.5 py-1 font-mono text-[11px] transition-colors",
                    active
                      ? "font-semibold text-[var(--accent-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {active ? (
                    <m.span
                      layoutId="craft-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-[var(--accent-primary)] bg-[var(--accent-primary)]/12"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-[var(--border-subtle)]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimalist 2x2 Typographic Capability Grid */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <m.div
              key={category.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.06 }}
              className="border-t border-[var(--border-subtle)] pt-5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {category.title}
                </h3>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {category.code}
                </span>
              </div>

              <ul className="mt-3.5 flex flex-wrap gap-2">
                {category.items.map((skill) => {
                  const isHighlighted = !hasFilter || highlightedSet.has(skill.name);
                  const isFocused = activeSkillInfo?.name === skill.name;
                  return (
                    <li key={skill.name} className="min-w-0 max-w-full">
                      <button
                        type="button"
                        onClick={() => setActiveSkillInfo(skill)}
                        onMouseEnter={() => setActiveSkillInfo(skill)}
                        onFocus={() => setActiveSkillInfo(skill)}
                        className={cn(
                          "min-h-8 max-w-full whitespace-normal break-words rounded-md border px-2.5 py-1.5 text-left font-mono text-xs transition-colors duration-200",
                          isFocused
                            ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 text-[var(--text-primary)]"
                            : hasFilter && isHighlighted
                              ? "border-[var(--accent-primary)]/60 bg-[var(--bg-surface)] text-[var(--text-primary)]"
                              : isHighlighted
                                ? "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                                : "border-[var(--border-subtle)]/40 bg-transparent text-[var(--text-muted)]"
                        )}
                      >
                        {skill.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </m.div>
          ))}
        </div>

        {/* Quiet Single-Line Context Note */}
        <div
          aria-live="polite"
          className="mt-6 min-h-6 font-mono text-xs text-[var(--text-muted)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {activeSkillInfo ? (
              <m.span
                key={activeSkillInfo.name}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.16 }}
                className="inline-block"
              >
                <span className="text-[var(--accent-primary)]">{activeSkillInfo.name}</span>
                <span aria-hidden="true"> — </span>
                <span className="text-[var(--text-secondary)]">{activeSkillInfo.context}</span>
              </m.span>
            ) : (
              <m.span
                key="default"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.16 }}
              >
                Select any capability tag to see where it is applied.
              </m.span>
            )}
          </AnimatePresence>
        </div>

        {/* Minimalist Education & Languages Footer Row */}
        <div className="mt-10 grid gap-6 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2 md:grid-cols-3">
          {PROFILE.education.map((edu) => (
            <div key={edu.degree}>
              <div className="font-mono text-[11px] text-[var(--text-muted)]">
                {edu.period}
              </div>
              <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {edu.degree}
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {edu.institution}
              </div>
            </div>
          ))}

          <div>
            <div className="font-mono text-[11px] text-[var(--text-muted)]">
              Languages
            </div>
            <div className="mt-1 text-sm text-[var(--text-primary)]">
              {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
