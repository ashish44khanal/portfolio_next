"use client";

import React, { useEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { X, ArrowUpRight, CheckCircle2, GitBranch, Cpu } from "lucide-react";
import { ProjectItem } from "@/lib/data";
import { attachDialogLightDismiss, cn } from "@/lib/utils";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const LAYER_STYLES = {
  client: "border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]",
  gateway: "border-[var(--accent-warm)]/40 bg-[var(--accent-warm)]/10 text-[var(--accent-warm)]",
  worker: "border-[var(--border-strong)] bg-[var(--bg-surface-2)] text-[var(--text-primary)]",
  ai: "border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]",
  data: "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]",
} as const;

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      setSelectedNodeId(project.pipeline[0]?.id ?? null);
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    const detach = attachDialogLightDismiss(dialog);

    return () => {
      dialog.removeEventListener("close", handleClose);
      detach();
    };
  }, [onClose]);

  const activeNode =
    project?.pipeline.find((n) => n.id === selectedNodeId) ?? project?.pipeline[0];

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={project ? "project-modal-title" : undefined}
      aria-label={project ? undefined : "Case study details"}
      className="w-full max-w-3xl rounded-2xl p-0 shadow-2xl"
    >
      {project ? (
        <div className="flex max-h-[88dvh] flex-col sm:max-h-[85dvh]">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-4 py-4 sm:px-6 sm:py-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--accent-primary)]">
                <span>{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--text-muted)]">{project.role}</span>
              </div>
              <h1
                id="project-modal-title"
                className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                {project.title}
              </h1>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {project.subtitle}
              </p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close case study dialog"
              className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="space-y-5 overflow-y-auto px-4 py-5 sm:space-y-6 sm:px-6 sm:py-6">
            {/* Impact Callout */}
            <div className="rounded-xl border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary)]/8 p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-secondary)]">
                Verified Impact
              </div>
              <div className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
                {project.impactMetric}
              </div>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {project.impactDetail}
              </p>
            </div>

            {/* Problem & Solution */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  01 // Engineering Challenge
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                  02 // System Solution
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Interactive System Pipeline */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)]">
                  <Cpu className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Interactive Architecture Flow</span>
                </h2>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Select a node to inspect
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                {project.architectureSummary}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2 min-[440px]:grid-cols-2 md:grid-cols-4">
                {project.pipeline.map((node, index) => {
                  const active = activeNode?.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      aria-pressed={active}
                      className={cn(
                        "relative flex flex-col items-start rounded-xl border p-3 text-left transition-colors",
                        active
                          ? "border-transparent bg-[var(--bg-surface-2)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                      )}
                    >
                      {active ? (
                        <m.span
                          layoutId="pipeline-active-outline"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-xl border border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]/40"
                        />
                      ) : null}
                      <span
                        className={cn(
                          "relative z-10 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase",
                          LAYER_STYLES[node.layer]
                        )}
                      >
                        0{index + 1} · {node.layer}
                      </span>
                      <span className="relative z-10 mt-2 text-xs font-semibold text-[var(--text-primary)]">
                        {node.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeNode ? (
                <div className="mt-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
                  <span className="text-[var(--accent-primary)]">{activeNode.label}:</span>{" "}
                  {activeNode.detail}
                </div>
              ) : null}
            </div>

            {/* Key Deliverables */}
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                03 // Architectural & Delivery Highlights
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Pills */}
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                04 // Technologies Deployed
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-4 py-3.5 sm:px-6 sm:py-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/10 px-4 py-2 text-xs font-medium text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)]/20"
                >
                  <span>{project.liveLabel ?? "Platform Details"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-2)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <GitBranch className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>
                  {project.githubLabel
                    ? `View Open-Source ${project.githubLabel}`
                    : "Explore GitHub Repositories"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-10 items-center rounded-full bg-[var(--text-primary)] px-5 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
            >
              Done Reading
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
