"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 450, damping: 34, mass: 0.25 });
  const smoothY = useSpring(mouseY, { stiffness: 450, damping: 34, mass: 0.25 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    updateAvailability();

    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);

    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? null);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block"
      style={{
        x: smoothX,
        y: smoothY,
      }}
    >
      {label ? (
        <div className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent-primary)]/40 bg-[var(--bg-surface)]/95 px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide text-[var(--accent-primary)] shadow-lg backdrop-blur-md whitespace-nowrap">
          {label}
        </div>
      ) : (
        <div className="-translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full border border-[var(--accent-primary)]/70 bg-[var(--accent-primary)]/20 transition-transform duration-150" />
      )}
    </motion.div>
  );
}
