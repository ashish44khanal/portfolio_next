"use client";

import React, { useEffect } from "react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    const init = async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        prevent: (node) => Boolean(node.closest("dialog")),
      });

      const onLenisScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onLenisScroll);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const observer = new MutationObserver(() => {
        const hasOpenModal = Boolean(document.querySelector("dialog[open]"));
        if (hasOpenModal) lenis.stop();
        else lenis.start();
      });
      observer.observe(document.body, {
        subtree: true,
        attributes: true,
        attributeFilter: ["open"],
      });

      teardown = () => {
        observer.disconnect();
        gsap.ticker.remove(tick);
        lenis.off("scroll", onLenisScroll);
        lenis.destroy();
      };
    };

    // Defer smooth-scroll bundle load until first wheel/scroll or idle so TBT stays 0ms
    let started = false;
    const startOnce = () => {
      if (started) return;
      started = true;
      window.removeEventListener("wheel", startOnce);
      window.removeEventListener("touchstart", startOnce);
      clearTimeout(timer);
      void init();
    };

    window.addEventListener("wheel", startOnce, { once: true, passive: true });
    window.addEventListener("touchstart", startOnce, { once: true, passive: true });
    const timer = setTimeout(startOnce, 5500);

    return () => {
      cancelled = true;
      window.removeEventListener("wheel", startOnce);
      window.removeEventListener("touchstart", startOnce);
      clearTimeout(timer);
      teardown?.();
    };
  }, []);

  return <>{children}</>;
}
