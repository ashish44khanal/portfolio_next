"use client";

import React, { Component, useEffect, useState } from "react";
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
  const [shouldRenderWebGL, setShouldRenderWebGL] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // Check hardware/WebGL availability gently and mount after idle so FCP/LCP stay unblocked
    const checkAndMount = () => {
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl2") || canvas.getContext("webgl");
        if (gl) {
          setShouldRenderWebGL(true);
        }
      } catch {
        // Fallback silently to CSS architectural grid
      }
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(checkAndMount, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(checkAndMount, 180);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Always-ready lightweight CSS ambient aura + architectural mesh */}
      <div
        className="absolute -top-32 right-[6%] h-[34rem] w-[34rem] rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(52,211,153,0.06) 50%, transparent 75%)",
        }}
      />
      {shouldRenderWebGL ? (
        <CanvasErrorBoundary>
          <div className="absolute inset-0 opacity-85">
            <NeuralMeshCanvas />
          </div>
        </CanvasErrorBoundary>
      ) : null}
    </div>
  );
}
