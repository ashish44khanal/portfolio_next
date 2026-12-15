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
    if (reduced) return;

    const checkAndMount = () => {
      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
        if (gl) {
          setShouldRenderWebGL(true);
        }
      } catch {
        // Silent fallback
      }
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(checkAndMount, { timeout: 450 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(checkAndMount, 150);
    return () => clearTimeout(timer);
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
      {shouldRenderWebGL ? (
        <CanvasErrorBoundary>
          <div className="absolute inset-0 opacity-70">
            <NeuralMeshCanvas active={inView} />
          </div>
        </CanvasErrorBoundary>
      ) : null}
    </div>
  );
}
