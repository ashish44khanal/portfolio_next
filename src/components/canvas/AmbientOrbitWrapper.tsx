"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const AmbientOrbitCanvas = dynamic(() => import("./AmbientOrbitCanvas"), {
  ssr: false,
  loading: () => null,
});

class OrbitErrorBoundary extends Component<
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

export function AmbientOrbitWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    if (
      reduced ||
      nav.connection?.saveData ||
      (nav.deviceMemory && nav.deviceMemory < 2) ||
      !containerRef.current
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          try {
            const c = document.createElement("canvas");
            if (c.getContext("webgl2") || c.getContext("webgl")) {
              setHasLoaded(true);
            }
          } catch {
            // Silent fallback
          }
        }
      },
      { rootMargin: "140px", threshold: 0.05 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden opacity-55 lg:w-1/2"
    >
      {hasLoaded ? (
        <OrbitErrorBoundary>
          <AmbientOrbitCanvas active={inView} />
        </OrbitErrorBoundary>
      ) : null}
    </div>
  );
}
