"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { ArrowDownRight, Check, Copy, FileDown } from "lucide-react";
import { HERO_METRICS, PROFILE } from "@/lib/data";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltFrame } from "@/components/ui/TiltFrame";
import { HeroCanvasWrapper } from "@/components/canvas/HeroCanvasWrapper";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function HeroSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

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
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-14 pb-16 sm:pt-20 sm:pb-20"
    >
      <HeroCanvasWrapper />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Intro — CSS compositor-only entrance, visible on frame 1 for optimal LCP */}
          <div className="lg:col-span-8">
            <div className="inline-flex max-w-full items-start gap-2 font-mono text-[11px] text-[var(--text-secondary)] sm:items-center sm:text-xs">
              <span className="relative mt-1 flex h-2 w-2 shrink-0 sm:mt-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-secondary)] opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
              </span>
              <span className="min-w-0 leading-relaxed">
                {PROFILE.currentRole} · {PROFILE.currentCompany} · {PROFILE.location}
              </span>
            </div>

            <h1
              id="hero-heading"
              tabIndex={-1}
              className="mt-5 font-display text-[clamp(1.95rem,5.2vw,4.15rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] outline-none sm:leading-[1.06]"
            >
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PROFILE.subheadline}
            </p>

            {/* Minimalist Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
                className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-2 text-left font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedEmail ? (
                    <m.span
                      key="copied"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5 text-[var(--accent-secondary)]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied email</span>
                    </m.span>
                  ) : (
                    <m.span
                      key="copy"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </m.span>
                  )}
                </AnimatePresence>
              </button>

              <nav aria-label="Social links" className="flex items-center gap-2 sm:pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile of Aashish Khanal"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile of Aashish Khanal"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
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
            <div className="hero-float mx-auto max-w-[210px] sm:max-w-[260px] lg:ml-auto lg:mr-0">
              <TiltFrame maxTilt={9}>
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl">
                  <Image
                    src="/profile.jpg"
                    alt="Aashish Khanal, Full Stack Software Engineer"
                    width={260}
                    height={260}
                    sizes="(max-width: 1024px) 260px, 260px"
                    priority
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </TiltFrame>
            </div>
          </div>
        </div>

        {/* Minimalist 4-Metric Architectural Strip */}
        <dl className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[var(--border-subtle)] pt-8 sm:mt-14 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[var(--border-subtle)]">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="sm:px-6 sm:first:pl-0 sm:last:pr-0"
            >
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {metric.label}
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-bold tracking-tight tabular-nums text-[var(--text-primary)] sm:text-3xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
