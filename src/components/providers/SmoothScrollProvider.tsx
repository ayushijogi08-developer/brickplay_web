"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFineDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    // Disable Lenis on touch/mobile devices or reduced-motion so mid-range phones
    // stay on native 60fps compositor scrolling.
    if (prefersReduced || !isFineDesktop) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Route change cleanup: kill orphaned ScrollTriggers, reset scroll top, and refresh
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    // Kill any leftover non-global triggers before refreshing new route triggers
    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.vars.trigger !== document.documentElement) {
        trigger.kill();
      }
    });

    if (!window.location.hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 220);

    return () => window.clearTimeout(refreshTimer);
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
