"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Command, Menu, X, FileDown } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { ThemeToggle } from "./ThemeProvider";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Work" },
  { href: "#craft", label: "Craft" },
  { href: "#mindset", label: "Mindset" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl">
      <a
        href="#hero-heading"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-lg border border-[var(--accent-primary)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] shadow-lg"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3 rounded-full py-0.5 pr-2 transition-opacity hover:opacity-85"
        >
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-2)]">
            <Image
              src="/pp.png"
              alt={PROFILE.name}
              width={32}
              height={32}
              sizes="32px"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              {PROFILE.name}
            </span>
            <span className="truncate font-mono text-[11px] text-[var(--text-muted)]">
              {PROFILE.currentRole}
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation command palette"
            aria-keyshortcuts="Meta+K Control+K"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <kbd className="text-[11px] text-[var(--text-muted)]">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-panel"
        hidden={!mobileOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 md:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <ThemeToggle />
          <a
            href={PROFILE.cvPath}
            download="Aashish_Khanal_CV.pdf"
            onClick={() => setMobileOpen(false)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>
    </header>
  );
}
