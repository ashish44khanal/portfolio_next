"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Copy, FileDown, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { AmbientOrbitWrapper } from "@/components/canvas/AmbientOrbitWrapper";

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [liveStatus, setLiveStatus] = useState("");

  const copyValue = async (value: string, key: "email" | "phone", label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setLiveStatus(`${label} copied to clipboard.`);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setLiveStatus(`Clipboard unavailable. ${label}: ${value}`);
    }
  };

  return (
    <section id="contact" className="cv-section relative overflow-hidden py-16 sm:py-24">
      <AmbientOrbitWrapper />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div aria-live="polite" className="visually-hidden">
          {liveStatus}
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid gap-10 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-7">
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              05 // Contact
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Let&apos;s work together.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Available for Senior Full-Stack &amp; AI Engineering roles and architectural consulting from Kathmandu, Nepal.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="bg-[var(--text-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--bg-canvas)] hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.cvPath}
                download="Aashish_Khanal_CV.pdf"
                className="border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <FileDown className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Download CV</span>
              </MagneticButton>
            </div>
          </div>

          <div className="space-y-3 md:col-span-5">
            <button
              type="button"
              onClick={() => copyValue(PROFILE.email, "email", "Email address")}
              className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-3 text-left backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span className="truncate font-mono text-xs text-[var(--text-primary)]">
                  {PROFILE.email}
                </span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                {copiedField === "email" ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--accent-secondary)]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => copyValue(PROFILE.phone, "phone", "Phone number")}
              className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-3 text-left backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span className="truncate font-mono text-xs text-[var(--text-primary)]">
                  {PROFILE.phone}
                </span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                {copiedField === "phone" ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--accent-secondary)]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-2 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-2 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
