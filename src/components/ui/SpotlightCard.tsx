"use client";

import React, { useRef, useCallback, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "var(--spotlight-glow)",
  tilt = false,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [canTilt, setCanTilt] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 28, mass: 0.4 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!tilt) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    setCanTilt(!reduced && fine);
  }, [tilt]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "mouse") return;
      const el = ref.current;
      if (!el) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const relX = clientX - rect.left;
        const relY = clientY - rect.top;
        el.style.setProperty("--spot-x", `${relX}px`);
        el.style.setProperty("--spot-y", `${relY}px`);

        if (canTilt && rect.width > 0 && rect.height > 0) {
          const px = relX / rect.width;
          const py = relY / rect.height;
          rawRotateY.set((px - 0.5) * 4.5);
          rawRotateX.set((0.5 - py) * 4.5);
        }
      });
    },
    [canTilt, rawRotateX, rawRotateY]
  );

  const handlePointerLeave = useCallback(() => {
    if (canTilt) {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }
  }, [canTilt, rawRotateX, rawRotateY]);

  return (
    <div style={canTilt ? { perspective: "1100px" } : undefined} className="h-full w-full">
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(
          "bento-surface group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-300 hover:border-[var(--border-strong)]",
          className
        )}
        style={
          {
            "--spot-color": spotlightColor,
            ...(canTilt
              ? {
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
              : {}),
          } as React.CSSProperties
        }
        {...(props as Record<string, unknown>)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(460px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spot-color), transparent 70%)",
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}
