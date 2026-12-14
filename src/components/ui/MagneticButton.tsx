"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
  dataCursor?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className,
  href,
  target,
  rel,
  download,
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
  dataCursor,
  strength = 0.24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canMagnet, setCanMagnet] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.35 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    setCanMagnet(!reduced && fine);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canMagnet || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-8, Math.min(8, dx)));
    rawY.set(Math.max(-8, Math.min(8, dy)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const sharedClasses = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
    className
  );

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={canMagnet ? { x, y } : undefined}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          aria-label={ariaLabel}
          data-cursor={dataCursor}
          onClick={onClick}
          className={sharedClasses}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          data-cursor={dataCursor}
          onClick={onClick}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
