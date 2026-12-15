"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowDownRight, Check, Copy, FileDown } from "lucide-react";
import { HERO_METRICS, PROFILE } from "@/lib/data";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltFrame } from "@/components/ui/TiltFrame";
import { HeroCanvasWrapper } from "@/components/canvas/HeroCanvasWrapper";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

function AnimatedMetricValue({ value }: { value: string }) {
  const prefersReduced = useReducedMotion();
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : null;
  const [count, setCount] = useState<number>(target ?? 0);

  useEffect(() => {
    if (prefersReduced || target === null) return;
    let frame = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [prefersReduced, target]);

  if (!match || prefersReduced) {
    return <>{value}</>;
  }

  return (
    <>
      {match[1]}
      {count}
      {match[3]}
    </>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-stagger]", {
          y: 16,
          duration: 0.68,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-14 pb-16 sm:pt-20 sm:pb-20"
    >
      <HeroCanvasWrapper />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Intro */}
          <div className="lg:col-span-8">
            <div
              data-hero-stagger
              className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-secondary)] opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
              </span>
              <span>
                {PROFILE.currentRole} · {PROFILE.currentCompany} · {PROFILE.location}
              </span>
            </div>

            <h1
              id="hero-heading"
              tabIndex={-1}
              data-hero-stagger
              className="mt-5 font-display text-[clamp(2.4rem,5vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] outline-none"
            >
              {PROFILE.headline}
            </h1>

            <p
              data-hero-stagger
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {PROFILE.subheadline}
            </p>

            {/* Minimalist Action Row */}
            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                href="#projects"
                className="bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-canvas)] hover:opacity-90"
              >
                <span>Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.cvPath}
                download="Aashish_Khanal_CV.pdf"
                className="border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <FileDown className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Download CV</span>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedEmail ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5 text-[var(--accent-secondary)]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied email</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <nav aria-label="Social links" className="flex items-center gap-1.5 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile of Aashish Khanal"
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile of Aashish Khanal"
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </nav>
            </div>

            <div aria-live="polite" className="visually-hidden">
              {copiedEmail ? `Email address ${PROFILE.email} copied to clipboard.` : ""}
            </div>
          </div>

          {/* Interactive 3D Perspective Portrait Frame */}
          <div className="lg:col-span-4">
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
              transition={
                prefersReduced
                  ? undefined
                  : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
              }
              className="mx-auto max-w-[260px] lg:ml-auto"
            >
              <TiltFrame maxTilt={9}>
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl">
                  <Image
                    src="/profile.jpg"
                    alt="Aashish Khanal, Full Stack Software Engineer"
                    width={400}
                    height={400}
                    priority
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </TiltFrame>
            </motion.div>
          </div>
        </div>

        {/* Minimalist 4-Metric Architectural Strip with Animated Counters */}
        <dl className="mt-14 grid grid-cols-2 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HERO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: "easeOut" }}
              className={idx > 0 ? "pt-4 sm:pt-0 sm:pl-6" : "pb-4 sm:pb-0 sm:pr-6"}
            >
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {metric.label}
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-bold tracking-tight tabular-nums text-[var(--text-primary)] sm:text-3xl">
                <AnimatedMetricValue value={metric.value} />
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
