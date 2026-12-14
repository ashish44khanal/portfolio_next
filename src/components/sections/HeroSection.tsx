"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  ArrowDownRight,
  Check,
  Copy,
  FileDown,
  MapPin,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { HERO_METRICS, PROFILE } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroCanvasWrapper } from "@/components/canvas/HeroCanvasWrapper";
import { cn } from "@/lib/utils";

const ACCENT_MAP = {
  cyan: "text-[var(--accent-primary)]",
  emerald: "text-[var(--accent-secondary)]",
  amber: "text-[var(--accent-warm)]",
  neutral: "text-[var(--text-primary)]",
} as const;

const FEATURED_STACK = [
  "TypeScript",
  "Next.js",
  "React.js",
  "Go",
  "NestJS",
  "FastAPI",
  "PostgreSQL",
  "Redis Streams",
  "LangChain / RAG",
  "AWS",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedEmail, setCopiedEmail] = React.useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-stagger]", {
          y: 16,
          duration: 0.65,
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
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-10 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <HeroCanvasWrapper />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7">
            {/* Telemetry Eyebrow */}
            <div
              data-hero-stagger
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-secondary)] opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
              </span>
              <span className="text-[var(--text-primary)] font-medium">
                {PROFILE.currentRole}
              </span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">
                @
              </span>
              <span>{PROFILE.currentCompany}</span>
              <span aria-hidden="true" className="hidden text-[var(--text-muted)] sm:inline">
                ·
              </span>
              <span className="hidden items-center gap-1 text-[var(--text-muted)] sm:inline-flex">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            {/* Single Page H1 — never opacity:0 on SSR to guarantee instant LCP */}
            <h1
              id="hero-heading"
              tabIndex={-1}
              data-hero-stagger
              className="mt-6 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[var(--text-primary)] outline-none"
            >
              Architecting{" "}
              <span className="bg-gradient-to-r from-[var(--accent-primary)] via-[var(--text-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent">
                Full-Stack Systems
              </span>{" "}
              &amp; AI Products That Scale.
            </h1>

            <p
              data-hero-stagger
              className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {PROFILE.subheadline}
            </p>

            {/* Primary CTA Row */}
            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href="#projects"
                dataCursor="Scroll to Projects"
                className="bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-canvas)] hover:opacity-90"
              >
                <span>Explore Case Studies</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.cvPath}
                download="Aashish_Khanal_CV.pdf"
                dataCursor="Download PDF"
                className="border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <FileDown className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Download CV</span>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="Copy Email"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                    <span className="text-[var(--accent-secondary)]">Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            <div aria-live="polite" className="visually-hidden">
              {copiedEmail ? `Email address ${PROFILE.email} copied to clipboard.` : ""}
            </div>

            {/* Social Links & Core Stack Pills */}
            <div
              data-hero-stagger
              className="mt-10 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-6"
            >
              <nav aria-label="Social links" className="flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile of Aashish Khanal"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile of Aashish Khanal"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </nav>

              <span aria-hidden="true" className="hidden h-5 w-px bg-[var(--border-subtle)] sm:inline-block" />

              <ul className="flex flex-wrap gap-1.5" aria-label="Core technologies">
                {FEATURED_STACK.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Bento Telemetry & Portrait */}
          <div className="grid gap-4 lg:col-span-5">
            {/* Portrait + Identity Bento Card */}
            <SpotlightCard className="p-4 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-2)] sm:h-32 sm:w-32">
                  <Image
                    src="/profile.jpg"
                    alt="Aashish Khanal, Full Stack Software Engineer"
                    width={256}
                    height={256}
                    priority
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Engineering Profile</span>
                  </div>
                  <h2 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                    {PROFILE.name}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Owns systems from product design &amp; Next.js frontend architecture to Go / NestJS / FastAPI microservices, observability &amp; AWS FinOps.
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span>Nepali · English · Hindi</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* 2x2 Quantifiable Metrics Bento Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {HERO_METRICS.map((metric) => (
                <SpotlightCard key={metric.id} className="p-4 sm:p-5">
                  <div
                    className={cn(
                      "font-mono text-2xl font-bold tracking-tight tabular-nums sm:text-3xl",
                      ACCENT_MAP[metric.accent]
                    )}
                  >
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                    {metric.label}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--text-muted)]">
                    {metric.context}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
