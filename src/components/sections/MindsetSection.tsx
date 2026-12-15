"use client";

import React from "react";
import Image from "next/image";
import { m, useReducedMotion } from "motion/react";
import { Compass, HeartHandshake, Sparkles, Trophy } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { TiltFrame } from "@/components/ui/TiltFrame";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const TRAIT_ICONS = [HeartHandshake, Sparkles, Trophy, Compass] as const;

export function MindsetSection() {
  const prefersReduced = useReducedMotion();
  const { eyebrow, headline, bio, traits } = PROFILE.personality;

  return (
    <section
      id="mindset"
      className="cv-section border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Personality & Illustrated Portrait */}
          <m.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              {eyebrow}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {bio}
            </p>

            <div className="mt-6 mx-auto max-w-[240px] sm:mx-0">
              <TiltFrame maxTilt={7}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <Image
                    src="/ask-mindset.webp"
                    alt="Illustrated sports portrait of Aashish Khanal"
                    width={320}
                    height={240}
                    sizes="240px"
                    className="h-full w-full object-cover"
                  />
                </div>
              </TiltFrame>
            </div>
          </m.div>

          {/* Right: Minimalist 2x2 Human Principles Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {traits.map((trait, idx) => {
              const Icon = TRAIT_ICONS[idx % TRAIT_ICONS.length];
              return (
                <m.div
                  key={trait.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.06, ease: "easeOut" }}
                  className="flex"
                >
                  <SpotlightCard className="flex w-full flex-col p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent-primary)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {trait.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {trait.description}
                    </p>
                  </SpotlightCard>
                </m.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
