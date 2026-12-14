"use client";

import React, { useEffect, useRef, useState } from "react";
import { z } from "zod";
import {
  Check,
  Copy,
  FileDown,
  Mail,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().trim().email("Enter an email address in the format you@example.com."),
  organization: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please include a short brief (at least 10 characters)."),
});

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "payload" | null>(null);
  const [liveStatus, setLiveStatus] = useState("");
  const [submittedPayload, setSubmittedPayload] = useState<z.infer<typeof contactSchema> | null>(
    null
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    // Sync aria-invalid with deferred interaction state (never premature on load)
    const controls = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "input, textarea"
    );
    controls.forEach((el) => {
      if (!el.hasAttribute("aria-invalid")) {
        el.setAttribute("aria-invalid", "false");
      }
    });
  }, []);

  const copyValue = async (value: string, key: "email" | "phone" | "payload", label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setLiveStatus(`${label} copied to clipboard.`);
      setTimeout(() => setCopiedField(null), 2400);
    } catch {
      setLiveStatus(`Clipboard unavailable. ${label}: ${value}`);
    }
  };

  const validateSingleField = (
    el: HTMLInputElement | HTMLTextAreaElement,
    announce: boolean
  ) => {
    const name = el.name as keyof z.infer<typeof contactSchema>;
    const raw = { [name]: el.value };
    const singleSchema = contactSchema.pick({ [name]: true } as Record<
      keyof z.infer<typeof contactSchema>,
      true
    >);
    const result = singleSchema.safeParse(raw);

    if (!result.success) {
      const msg = result.error.issues[0]?.message ?? "Please review this field.";
      el.setAttribute("aria-invalid", "true");
      el.classList.add("user-invalid-fallback");
      el.classList.remove("user-valid-fallback");
      const errorId = el.dataset.error;
      if (errorId) {
        const existing = (el.getAttribute("aria-describedby") || "")
          .split(/\s+/)
          .filter((id) => id && id !== errorId);
        existing.push(errorId);
        el.setAttribute("aria-describedby", existing.join(" "));
      }
      setFieldErrors((prev) => ({ ...prev, [name]: msg }));
      if (announce) setLiveStatus(msg);
      return false;
    }

    el.setAttribute("aria-invalid", "false");
    el.classList.remove("user-invalid-fallback");
    el.classList.add("user-valid-fallback");
    const errorId = el.dataset.error;
    if (errorId) {
      const remaining = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (remaining.length) el.setAttribute("aria-describedby", remaining.join(" "));
      else el.removeAttribute("aria-describedby");
    }
    setFieldErrors((prev) => {
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
    return true;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      organization: String(data.get("organization") || ""),
      message: String(data.get("message") || ""),
    };

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);

      const firstInvalidKey = Object.keys(nextErrors)[0];
      const controls = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "input[name], textarea[name]"
      );
      controls.forEach((ctrl) => {
        if (nextErrors[ctrl.name]) {
          ctrl.setAttribute("aria-invalid", "true");
          ctrl.classList.add("user-invalid-fallback");
          const errorId = ctrl.dataset.error;
          if (errorId) {
            const ids = (ctrl.getAttribute("aria-describedby") || "")
              .split(/\s+/)
              .filter((id) => id && id !== errorId);
            ids.push(errorId);
            ctrl.setAttribute("aria-describedby", ids.join(" "));
          }
        }
      });

      const firstEl = form.querySelector<HTMLElement>(`[name="${firstInvalidKey}"]`);
      firstEl?.focus();
      setLiveStatus(`Form has validation errors: ${nextErrors[firstInvalidKey]}`);
      return;
    }

    setFieldErrors({});
    setSubmittedPayload(parsed.data);
    setLiveStatus("Inquiry prepared. You can open it directly in your email client or copy it.");
  };

  const mailtoHref = submittedPayload
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${submittedPayload.name}${
          submittedPayload.organization ? ` (${submittedPayload.organization})` : ""
        }`
      )}&body=${encodeURIComponent(
        `Name: ${submittedPayload.name}\nEmail: ${submittedPayload.email}${
          submittedPayload.organization
            ? `\nOrganization: ${submittedPayload.organization}`
            : ""
        }\n\n${submittedPayload.message}`
      )}`
    : `mailto:${PROFILE.email}`;

  return (
    <section id="contact" className="cv-section py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
          04 // Connect &amp; Collaborate
        </div>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Let&apos;s Architect Your Next System
        </h2>

        <div aria-live="polite" className="visually-hidden">
          {liveStatus}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Direct Channels Card */}
          <SpotlightCard className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Direct Engineering Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Available for Lead / Senior Full-Stack Engineering, AI &amp; RAG systems architecture, and high-impact technical consulting from Kathmandu, Nepal or remotely worldwide.
              </p>

              <div className="mt-6 space-y-3">
                {/* One-click Copy Email */}
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, "email", "Email address")}
                  data-cursor="Copy Email"
                  className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-4 py-3 text-left transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Email
                      </div>
                      <div className="truncate font-mono text-xs font-medium text-[var(--text-primary)]">
                        {PROFILE.email}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--accent-primary)]">
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                        <span className="text-[var(--accent-secondary)]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>

                {/* One-click Copy Phone */}
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phone, "phone", "Phone number")}
                  data-cursor="Copy Phone"
                  className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-4 py-3 text-left transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Phone
                      </div>
                      <div className="truncate font-mono text-xs font-medium text-[var(--text-primary)]">
                        {PROFILE.phone}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--accent-primary)]">
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                        <span className="text-[var(--accent-secondary)]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <MagneticButton
                href={PROFILE.cvPath}
                download="Aashish_Khanal_CV.pdf"
                className="w-full justify-center bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg-canvas)] hover:opacity-90"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download Full Resume (PDF)</span>
              </MagneticButton>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Right Interactive Inquiry Form */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Send a Project or Role Brief
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Validate your inquiry and launch a pre-filled dispatch directly to {PROFILE.email}.
            </p>

            {submittedPayload ? (
              <div className="mt-6 space-y-4 rounded-xl border border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary)]/8 p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Brief Ready for Dispatch</span>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  Thank you, <strong className="text-[var(--text-primary)]">{submittedPayload.name}</strong>. Your formatted brief is ready—send it via your default mail client or copy it in one click.
                </p>
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 font-mono text-xs text-[var(--text-secondary)] whitespace-pre-wrap">
                  {`From: ${submittedPayload.name} <${submittedPayload.email}>${
                    submittedPayload.organization
                      ? `\nOrganization: ${submittedPayload.organization}`
                      : ""
                  }\n\n${submittedPayload.message}`}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--bg-canvas)] hover:opacity-90"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      copyValue(
                        `Name: ${submittedPayload.name}\nEmail: ${submittedPayload.email}\nOrganization: ${submittedPayload.organization || "-"}\n\n${submittedPayload.message}`,
                        "payload",
                        "Inquiry brief"
                      )
                    }
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copiedField === "payload" ? "Copied Brief" : "Copy Brief"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedPayload(null);
                      formRef.current?.reset();
                    }}
                    className="inline-flex min-h-11 items-center rounded-full px-4 py-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="contact-form-heading"
                className="mt-6 space-y-5"
              >
                <span id="contact-form-heading" className="visually-hidden">
                  Contact Aashish Khanal
                </span>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--text-primary)]"
                    >
                      Full Name <span aria-hidden="true" className="text-[var(--accent-primary)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      data-error="contact-name-error"
                      onBlur={(e) => {
                        if (e.currentTarget.value.length > 0) {
                          validateSingleField(e.currentTarget, true);
                        }
                      }}
                      onInput={(e) => {
                        if (e.currentTarget.getAttribute("aria-invalid") === "true") {
                          validateSingleField(e.currentTarget, false);
                        }
                      }}
                      className="field-control mt-1.5 min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] sm:text-sm"
                      placeholder="Jane Doe"
                    />
                    <p
                      id="contact-name-error"
                      className="field-error mt-1.5 items-center gap-1.5 text-xs text-[var(--accent-danger)]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{fieldErrors.name || "Please enter your name (at least 2 characters)."}</span>
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--text-primary)]"
                    >
                      Work Email <span aria-hidden="true" className="text-[var(--accent-primary)]">*</span>
                    </label>
                    <span id="contact-email-hint" className="mt-0.5 block text-[11px] text-[var(--text-muted)]">
                      Format: you@company.com
                    </span>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      aria-describedby="contact-email-hint"
                      data-error="contact-email-error"
                      onBlur={(e) => {
                        if (e.currentTarget.value.length > 0) {
                          validateSingleField(e.currentTarget, true);
                        }
                      }}
                      onInput={(e) => {
                        if (e.currentTarget.getAttribute("aria-invalid") === "true") {
                          validateSingleField(e.currentTarget, false);
                        }
                      }}
                      className="field-control mt-1 min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] sm:text-sm"
                      placeholder="you@company.com"
                    />
                    <p
                      id="contact-email-error"
                      className="field-error mt-1.5 items-center gap-1.5 text-xs text-[var(--accent-danger)]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{fieldErrors.email || "Enter an email address in the format you@example.com."}</span>
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-medium text-[var(--text-primary)]"
                  >
                    Company / Team (Optional)
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    className="mt-1.5 min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] sm:text-sm"
                    placeholder="Engineering team or company name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--text-primary)]"
                  >
                    Project or Role Context <span aria-hidden="true" className="text-[var(--accent-primary)]">*</span>
                  </label>
                  <span id="contact-msg-hint" className="mt-0.5 block text-[11px] text-[var(--text-muted)]">
                    Share timeline, architecture goals, or role details (min. 10 characters).
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    rows={4}
                    aria-describedby="contact-msg-hint"
                    data-error="contact-message-error"
                    onBlur={(e) => {
                      if (e.currentTarget.value.length > 0) {
                        validateSingleField(e.currentTarget, true);
                      }
                    }}
                    onInput={(e) => {
                      if (e.currentTarget.getAttribute("aria-invalid") === "true") {
                        validateSingleField(e.currentTarget, false);
                      }
                    }}
                    className="field-control mt-1 min-h-28 w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] sm:text-sm"
                    placeholder="Tell me about the system, product, or team..."
                  />
                  <p
                    id="contact-message-error"
                    className="field-error mt-1.5 items-center gap-1.5 text-xs text-[var(--accent-danger)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{fieldErrors.message || "Please include at least 10 characters."}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    Direct target: {PROFILE.email}
                  </span>
                  <MagneticButton
                    type="submit"
                    className="bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-canvas)] hover:opacity-90"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Inquiry</span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
