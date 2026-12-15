import React from "react";
import { PROFILE } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <p className="font-mono text-xs text-[var(--text-muted)]">
          {PROFILE.name} · {PROFILE.location} · © {year}
        </p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--text-secondary)]">
          <a href="#experience" className="inline-flex min-h-10 items-center hover:text-[var(--text-primary)]">
            Experience
          </a>
          <a href="#projects" className="inline-flex min-h-10 items-center hover:text-[var(--text-primary)]">
            Work
          </a>
          <a href="#craft" className="inline-flex min-h-10 items-center hover:text-[var(--text-primary)]">
            Craft
          </a>
          <a href="#mindset" className="inline-flex min-h-10 items-center hover:text-[var(--text-primary)]">
            Mindset
          </a>
          <a href="#contact" className="inline-flex min-h-10 items-center hover:text-[var(--text-primary)]">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
