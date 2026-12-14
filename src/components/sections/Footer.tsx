import React from "react";
import { PROFILE } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {PROFILE.name}{" "}
            <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
              · {PROFILE.title}
            </span>
          </p>
          <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
            {PROFILE.location} · Built with Next.js, TypeScript, Tailwind CSS &amp; Three.js · © {year}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--text-secondary)]">
          <a href="#top" className="hover:text-[var(--text-primary)]">
            Top
          </a>
          <a href="#experience" className="hover:text-[var(--text-primary)]">
            Experience
          </a>
          <a href="#projects" className="hover:text-[var(--text-primary)]">
            Projects
          </a>
          <a href="#arsenal" className="hover:text-[var(--text-primary)]">
            Arsenal
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)]"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
