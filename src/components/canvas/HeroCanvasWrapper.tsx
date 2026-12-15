"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const NeuralMeshCanvas = dynamic(() => import("./NeuralMeshCanvas"), {
  ssr: false,
  loading: () => null,
});

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function HeroCanvasWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRenderWebGL, setShouldRenderWebGL] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    if (reduced || nav.connection?.saveData || (nav.deviceMemory && nav.deviceMemory < 2)) {
      return;
    }

    let mounted = false;
    const mountWebGL = () => {
      if (mounted) return;
      mounted = true;
      try {
        const canvas = document.createElement("canvas");
        if (canvas.getContext("webgl2") || canvas.getContext("webgl")) {
          setShouldRenderWebGL(true);
        }
      } catch {
        // Silent CSS fallback
      }
      cleanup();
    };

    const events = ["pointermove", "pointerdown", "scroll", "touchstart", "keydown"] as const;
    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, mountWebGL));
      clearTimeout(fallbackTimer);
    };

    events.forEach((ev) =>
      window.addEventListener(ev, mountWebGL, { once: true, passive: true })
    );

    // Mount smoothly after TTI quiet window if user hasn't interacted yet
    const fallbackTimer = setTimeout(() => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(mountWebGL, { timeout: 1000 });
      } else {
        mountWebGL();
      }
    }, 5500);

    return cleanup;
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Zero-JS immediate ambient depth */}
      <div
        className="absolute -top-24 right-[8%] h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(52,211,153,0.06) 55%, transparent 75%)",
        }}
      />
      {shouldRenderWebGL ? (
        <CanvasErrorBoundary>
          <div className="absolute inset-0 opacity-75">
            <NeuralMeshCanvas active={inView} />
          </div>
        </CanvasErrorBoundary>
      ) : null}
    </div>
  );
}
