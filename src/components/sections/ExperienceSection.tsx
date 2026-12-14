"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Calendar, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { EXPERIENCES } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_BADGE: Record<string, string> = {
  architecture: "border-[var(--accent-primary)]/35 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]",
  finops: "border-[var(--accent-warm)]/35 bg-[var(--accent-warm)]/10 text-[var(--accent-warm)]",
  frontend: "border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]",
  ai: "border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]",
  leadership: "border-[var(--border-strong)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)]",
};

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (railRef.current) {
          gsap.fromTo(
            railRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 72%",
                end: "bottom 75%",
                scrub: 0.4,
              },
            }
          );
        }

        gsap.from("[data-exp-card]", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="cv-section border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              01 // Career Trajectory
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Experience &amp; Architectural Impact
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            5+ years spanning full-stack product delivery, distributed event-driven microservices, enterprise AI interfaces, and cloud cost optimization.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-[var(--border-subtle)] sm:left-3.5"
          />
          {/* Scroll-driven active rail */}
          <div
            ref={railRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px origin-top bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-warm)] sm:left-3.5"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp) => {
              const isExpanded = expandedId === exp.id;
              return (
                <article
                  key={exp.id}
                  data-exp-card
                  className="relative"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-6 -left-[1.375rem] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:-left-[1.9375rem]",
                      exp.status === "current"
                        ? "border-[var(--accent-secondary)] bg-[var(--bg-canvas)] shadow-[0_0_12px_rgba(52,211,153,0.5)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-surface)]"
                    )}
                  >
                    {exp.status === "current" ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
                    ) : null}
                  </span>

                  <SpotlightCard className="p-5 sm:p-7">
                    <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-4 md:flex-row md:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                          <span
                            className={cn(
                              "rounded-full border px-2.5 py-0.5",
                              exp.status === "current"
                                ? "border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                            )}
                          >
                            {exp.status === "current" ? "Active Role" : exp.domain}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            {exp.period}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                          {exp.role}
                        </h3>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--text-secondary)]">
                          <Building2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                          {exp.companyUrl ? (
                            <a
                              href={exp.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)]"
                            >
                              <span>{exp.company}</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="font-medium text-[var(--text-primary)]">
                              {exp.company}
                            </span>
                          )}
                          <span aria-hidden="true" className="text-[var(--text-muted)]">
                            ·
                          </span>
                          <span className="text-xs text-[var(--text-muted)]">{exp.location}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? "" : exp.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`exp-details-${exp.id}`}
                        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <span>{isExpanded ? "Collapse" : `View ${exp.highlights.length} Highlights`}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {exp.summary}
                    </p>

                    {/* Expandable Highlights */}
                    <div
                      id={`exp-details-${exp.id}`}
                      hidden={!isExpanded}
                      className="mt-5 space-y-3"
                    >
                      <ul className="space-y-2.5">
                        {exp.highlights.map((item) => (
                          <li
                            key={item.text}
                            className="flex flex-col gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                          >
                            <span className="text-sm leading-relaxed text-[var(--text-secondary)]">
                              {item.text}
                            </span>
                            {item.metric ? (
                              <span
                                className={cn(
                                  "inline-flex shrink-0 items-center self-start rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap",
                                  CATEGORY_BADGE[item.category]
                                )}
                              >
                                {item.metric}
                              </span>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Stack Pills */}
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`Technologies used at ${exp.company}`}>
                      {exp.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-2)]/80 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
