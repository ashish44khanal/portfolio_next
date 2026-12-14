"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Command, Menu, X, ArrowUpRight, FileDown } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { ThemeToggle } from "./ThemeProvider";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#arsenal", label: "Arsenal" },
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

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-full py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-2)]">
            <Image
              src="/pp.png"
              alt={PROFILE.name}
              width={36}
              height={36}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              {PROFILE.name}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]"
              />
              <span>{PROFILE.brand}</span>
            </span>
          </div>
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-1.5 py-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation command palette"
            aria-keyshortcuts="Meta+K Control+K"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span className="hidden sm:inline">Navigate</span>
            <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
              ⌘K
            </kbd>
          </button>

          <a
            href="#contact"
            className="hidden lg:inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-1.5 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
          >
            <span>Hire / Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {/* Mobile Nav Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-panel"
        hidden={!mobileOpen}
        className={cn(
          "border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 md:hidden"
        )}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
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
