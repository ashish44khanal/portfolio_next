"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { EXPERIENCES } from "@/lib/data";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [showAllMap, setShowAllMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    const setupScrollRail = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !railRef.current || !sectionRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.fromTo(
          railRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "bottom 80%",
              scrub: 0.4,
            },
          }
        );
      }, sectionRef);

      revertCtx = () => ctx.revert();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          void setupScrollRail();
        }
      },
      { rootMargin: "240px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      cancelled = true;
      observer.disconnect();
      revertCtx?.();
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              01 // Experience
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Career Timeline
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            2022 – Present · 4 Roles
          </p>
        </div>

        <div className="relative mt-10 pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-px bg-[var(--border-subtle)]"
          />
          <div
            ref={railRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-px origin-top bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)]"
          />

          <div className="divide-y divide-[var(--border-subtle)]">
            {EXPERIENCES.map((exp, idx) => {
              const showAll = Boolean(showAllMap[exp.id]);
              const featuredItems = exp.highlights.filter((h) => h.featured);
              const extraItems = exp.highlights.filter((h) => !h.featured);

              return (
                <m.article
                  key={exp.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: "easeOut" }}
                  className={`relative ${idx === 0 ? "pb-8" : "py-8"} ${idx === EXPERIENCES.length - 1 ? "pb-0" : ""}`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute ${idx === 0 ? "top-2" : "top-10"} -left-[1.375rem] h-2.5 w-2.5 rounded-full border sm:-left-[1.875rem] ${
                      exp.status === "current"
                        ? "border-[var(--accent-secondary)] bg-[var(--accent-secondary)] shadow-[0_0_10px_rgba(52,211,153,0.65)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-canvas)]"
                    }`}
                  />

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                        {exp.role}
                      </h3>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-[var(--text-secondary)]">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-9 items-center gap-1 hover:text-[var(--accent-primary)]"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <span>{exp.company}</span>
                        )}
                        <span aria-hidden="true" className="text-[var(--text-muted)]">
                          ·
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {exp.domain}
                        </span>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {featuredItems.map((item) => (
                      <li
                        key={item.text}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-[var(--text-secondary)]"
                      >
                        <span className="flex min-w-0 flex-1 basis-64 items-baseline gap-2.5">
                          <span aria-hidden="true" className="shrink-0 text-[var(--accent-primary)]">
                            —
                          </span>
                          <span>{item.text}</span>
                        </span>
                        {item.metric ? (
                          <span className="ml-5 shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-primary)] sm:ml-0">
                            {item.metric}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>

                  <AnimatePresence initial={false}>
                    {showAll && extraItems.length > 0 ? (
                      <m.ul
                        initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="mt-2 space-y-2 overflow-hidden"
                      >
                        {extraItems.map((item) => (
                          <li
                            key={item.text}
                            className="flex items-baseline gap-2.5 text-sm text-[var(--text-secondary)]"
                          >
                            <span aria-hidden="true" className="shrink-0 text-[var(--accent-primary)]">
                              —
                            </span>
                            <span>{item.text}</span>
                          </li>
                        ))}
                      </m.ul>
                    ) : null}
                  </AnimatePresence>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 max-w-full font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                      {exp.stack.join(" · ")}
                    </div>

                    {extraItems.length > 0 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setShowAllMap((prev) => ({ ...prev, [exp.id]: !showAll }))
                        }
                        aria-expanded={showAll}
                        className="inline-flex min-h-10 items-center gap-1 font-mono text-xs text-[var(--accent-primary)] hover:underline"
                      >
                        <span>
                          {showAll ? "Show less" : `+${extraItems.length} more details`}
                        </span>
                        {showAll ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    ) : null}
                  </div>
                </m.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
