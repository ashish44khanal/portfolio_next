"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

interface TiltFrameProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltFrame({
  children,
  className,
  maxTilt = 8,
}: TiltFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.4 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.4 });

  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${sheenX}% ${sheenY}%, rgba(56, 189, 248, 0.16), transparent 70%)`;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    setCanTilt(!reduced && fine);
  }, []);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 2 * maxTilt);
    rawRotateX.set((0.5 - py) * 2 * maxTilt);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const onPointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  return (
    <div style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={
          canTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className={cn("group relative", className)}
      >
        {children}
        {canTilt ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: sheenBg }}
          />
        ) : null}
      </motion.div>
    </div>
  );
}
