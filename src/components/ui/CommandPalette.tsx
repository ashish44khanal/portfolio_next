"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  CornerDownLeft,
  Compass,
  Briefcase,
  Layers,
  Copy,
  FileDown,
  Sun,
  Moon,
  Monitor,
  ExternalLink,
  X,
} from "lucide-react";
import { EXPERIENCES, PROFILE, PROJECTS, ProjectItem } from "@/lib/data";
import { attachDialogLightDismiss, cn } from "@/lib/utils";
import { useTheme } from "./ThemeProvider";

interface CommandItem {
  id: string;
  group: "Sections" | "Case Studies" | "Experience" | "Actions";
  title: string;
  subtitle: string;
  keywords: string;
  icon: typeof Compass;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const { setPreference } = useTheme();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    const detachLightDismiss = attachDialogLightDismiss(dialog);

    return () => {
      dialog.removeEventListener("close", handleClose);
      detachLightDismiss();
    };
  }, [onClose]);

  const commands = useMemo<CommandItem[]>(() => {
    const jumpTo = (hash: string) => {
      onClose();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    };

    const copyText = async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        setStatusMessage(`${label} copied to clipboard.`);
      } catch {
        setStatusMessage(`Could not copy automatically. ${label}: ${value}`);
      }
    };

    return [
      {
        id: "sec-hero",
        group: "Sections",
        title: "Overview",
        subtitle: "Introduction & key impact metrics",
        keywords: "home top hero overview",
        icon: Compass,
        run: () => jumpTo("#top"),
      },
      {
        id: "sec-exp",
        group: "Sections",
        title: "Experience",
        subtitle: "Metalogic, Fusemachines Nepal, Coding Mountain, VIP Group",
        keywords: "experience work history career metalogic fusemachines",
        icon: Briefcase,
        run: () => jumpTo("#experience"),
      },
      {
        id: "sec-proj",
        group: "Sections",
        title: "Selected Work",
        subtitle: "Eyaatri, GaadiNepal, Time Magazine, Sellish, AI Studio, Upwork Scraper, E-Comm Scraper",
        keywords: "projects work case studies architecture eyaatri gaadinepal time magazine sellish ai studio upwork scraper ecomm",
        icon: Layers,
        run: () => jumpTo("#projects"),
      },
      {
        id: "sec-craft",
        group: "Sections",
        title: "Craft & Stack",
        subtitle: "Technical capabilities, education & languages",
        keywords: "craft skills stack typescript nextjs go python aws rag",
        icon: Layers,
        run: () => jumpTo("#craft"),
      },
      {
        id: "sec-mindset",
        group: "Sections",
        title: "Mindset & Personality",
        subtitle: "High ambitions, low ego, collaborative, sports-minded & tech-savvy",
        keywords: "mindset personality values humble friendly sports collaborative ambitious",
        icon: Compass,
        run: () => jumpTo("#mindset"),
      },
      {
        id: "sec-contact",
        group: "Sections",
        title: "Contact",
        subtitle: "Email, phone, resume PDF & links",
        keywords: "contact email phone hire",
        icon: Compass,
        run: () => jumpTo("#contact"),
      },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: "Case Studies" as const,
        title: project.title,
        subtitle: `${project.subtitle} · ${project.impactMetric}`,
        keywords: `${project.title} ${project.subtitle} ${project.technologies.join(" ")}`,
        icon: Layers,
        run: () => {
          onClose();
          onSelectProject(project);
        },
      })),
      ...EXPERIENCES.map((exp) => ({
        id: `exp-${exp.id}`,
        group: "Experience" as const,
        title: `${exp.role} · ${exp.company}`,
        subtitle: exp.period,
        keywords: `${exp.company} ${exp.role} ${exp.stack.join(" ")}`,
        icon: Briefcase,
        run: () => jumpTo("#experience"),
      })),
      {
        id: "act-email",
        group: "Actions",
        title: "Copy Email",
        subtitle: PROFILE.email,
        keywords: "copy email gmail contact",
        icon: Copy,
        run: () => void copyText(PROFILE.email, "Email address"),
      },
      {
        id: "act-phone",
        group: "Actions",
        title: "Copy Phone",
        subtitle: PROFILE.phone,
        keywords: "copy phone call nepal",
        icon: Copy,
        run: () => void copyText(PROFILE.phone, "Phone number"),
      },
      {
        id: "act-cv",
        group: "Actions",
        title: "Download Resume (PDF)",
        subtitle: "Aashish_Khanal_CV.pdf",
        keywords: "resume cv pdf download",
        icon: FileDown,
        run: () => {
          onClose();
          const a = document.createElement("a");
          a.href = PROFILE.cvPath;
          a.download = "Aashish_Khanal_CV.pdf";
          a.click();
        },
      },
      {
        id: "act-github",
        group: "Actions",
        title: "Open GitHub",
        subtitle: "github.com/ashish44khanal",
        keywords: "github code repositories",
        icon: ExternalLink,
        run: () => {
          onClose();
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        title: "Open LinkedIn",
        subtitle: "linkedin.com/in/aashish-khanal-44902a179",
        keywords: "linkedin profile network",
        icon: ExternalLink,
        run: () => {
          onClose();
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-theme-dark",
        group: "Actions",
        title: "Theme: Dark",
        subtitle: "Obsidian dark mode",
        keywords: "theme dark mode color",
        icon: Moon,
        run: () => {
          setPreference("dark");
          setStatusMessage("Theme switched to dark mode.");
        },
      },
      {
        id: "act-theme-light",
        group: "Actions",
        title: "Theme: High-Contrast Light",
        subtitle: "Editorial paper light mode",
        keywords: "theme light mode contrast",
        icon: Sun,
        run: () => {
          setPreference("light");
          setStatusMessage("Theme switched to light mode.");
        },
      },
      {
        id: "act-theme-system",
        group: "Actions",
        title: "Theme: System",
        subtitle: "Match OS appearance",
        keywords: "theme system os automatic",
        icon: Monitor,
        run: () => {
          setPreference("system");
          setStatusMessage("Theme synced with OS preference.");
        },
      },
    ];
  }, [onClose, onSelectProject, setPreference]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter" && document.activeElement === inputRef.current) {
      e.preventDefault();
      filtered[activeIndex]?.run();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={open ? "cmd-palette-title" : undefined}
      aria-label={open ? undefined : "Quick Navigation Command Palette"}
      onKeyDown={handleKeyDown}
      className="w-full max-w-xl rounded-2xl p-0 shadow-2xl"
    >
      {open ? (
        <>
          <h1 id="cmd-palette-title" className="visually-hidden">
            Quick Navigation Command Palette
          </h1>

          <div className="flex flex-col overflow-hidden">
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
          <label htmlFor="cmd-search-input" className="visually-hidden">
            Search sections, projects, skills, or actions
          </label>
          <input
            ref={inputRef}
            id="cmd-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or action..."
            autoFocus
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            className="min-h-9 w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div aria-live="polite" className="visually-hidden">
          {statusMessage}
        </div>
        {statusMessage ? (
          <div className="border-b border-[var(--border-subtle)] bg-[var(--accent-secondary)]/10 px-4 py-2 font-mono text-xs text-[var(--accent-secondary)]">
            {statusMessage}
          </div>
        ) : null}

        <div className="max-h-[min(56dvh,26rem)] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No matches for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                const active = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => item.run()}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                        active
                          ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]/60"
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                            active
                              ? "border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-[var(--text-primary)]">
                            {item.title}
                          </div>
                          <div className="truncate text-xs text-[var(--text-muted)]">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] sm:inline">
                          {item.group}
                        </span>
                        {active ? (
                          <CornerDownLeft
                            className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-4 py-2 font-mono text-[11px] text-[var(--text-muted)]">
          <span>↑↓ navigate · ↵ select</span>
          <span>ESC close</span>
        </div>
      </div>
        </>
      ) : null}
    </dialog>
  );
}
