"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

interface ThemeContextValue {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (next: ThemePreference) => void;
  cycleTheme: () => void;
}

const STORAGE_KEY = "color-scheme";

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveScheme(pref: ThemePreference, osDark: boolean): ResolvedTheme {
  if (pref === "system") {
    return osDark ? "dark" : "light";
  }
  return pref;
}

function applyThemeToDocument(pref: ThemePreference) {
  const metaValue = pref === "system" ? "light dark" : pref;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = metaValue;
  }
  document.documentElement.dataset.theme = pref;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("dark");
  const [osDark, setOsDark] = useState<boolean>(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    setOsDark(media.matches);

    const onMediaChange = (event: MediaQueryListEvent) => {
      setOsDark(event.matches);
    };
    media.addEventListener("change", onMediaChange);

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "light" || stored === "dark") {
        setPreferenceState(stored);
        applyThemeToDocument(stored);
      } else if (stored === "light dark") {
        setPreferenceState("system");
        applyThemeToDocument("system");
      } else {
        setPreferenceState("dark");
        applyThemeToDocument("dark");
      }
    } catch {
      applyThemeToDocument("dark");
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next: ThemePreference =
        event.newValue === "light"
          ? "light"
          : event.newValue === "light dark"
            ? "system"
            : "dark";
      setPreferenceState(next);
      applyThemeToDocument(next);
    };

    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    applyThemeToDocument(next);
    try {
      const val = next === "system" ? "light dark" : next;
      window.localStorage.setItem(STORAGE_KEY, val);
    } catch {
      // Storage blocked; theme still applies for the active session.
    }
  }, []);

  const cycleTheme = useCallback(() => {
    setPreference(preference === "dark" ? "light" : preference === "light" ? "system" : "dark");
  }, [preference, setPreference]);

  const resolved = resolveScheme(preference, osDark);

  return (
    <ThemeContext.Provider value={{ preference, resolved, setPreference, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}

const OPTIONS: { id: ThemePreference; label: string; icon: typeof Moon }[] = [
  { id: "dark", label: "Dark theme", icon: Moon },
  { id: "light", label: "High-contrast light theme", icon: Sun },
  { id: "system", label: "System theme", icon: Monitor },
];

export function ThemeToggle({ className }: { className?: string }) {
  const { preference, setPreference } = useTheme();

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5",
        className
      )}
    >
      {OPTIONS.map(({ id, label, icon: Icon }) => {
        const active = preference === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setPreference(id)}
            aria-label={label}
            aria-pressed={active}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors",
              active
                ? "bg-[var(--bg-surface-2)] text-[var(--accent-primary)] shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
