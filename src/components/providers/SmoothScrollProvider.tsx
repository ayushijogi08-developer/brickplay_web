"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const SCROLL_KEY_PREFIX = "bp_scroll_y_";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathRef = useRef(pathname);
  const currentPathRef = useRef(pathname);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    currentPathRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const onPopState = () => {
      isPopStateRef.current = true;
    };
    window.addEventListener("popstate", onPopState);

    let saveTimer: number | null = null;
    const saveCurrentScroll = () => {
      try {
        window.sessionStorage.setItem(
          `${SCROLL_KEY_PREFIX}${currentPathRef.current}`,
          String(Math.round(window.scrollY))
        );
      } catch {
        // Ignore if sessionStorage is restricted
      }
    };

    const onScroll = () => {
      if (saveTimer !== null) window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(saveCurrentScroll, 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", saveCurrentScroll);

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", saveCurrentScroll);
      if (saveTimer !== null) window.clearTimeout(saveTimer);
    };
  }, []);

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
    let refreshTimer: number | undefined;
    const ro = new ResizeObserver(() => {
      lenis.resize();
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);
    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);
    window.addEventListener("load", onRefresh);

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      window.clearTimeout(refreshTimer);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      window.removeEventListener("load", onRefresh);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Route change cleanup: kill orphaned ScrollTriggers, restore back-nav scroll Y or reset to top
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    ScrollTrigger.getAll().forEach((trigger) => {
      const t = trigger.vars.trigger;
      if (
        t instanceof Element &&
        t !== document.documentElement &&
        !t.isConnected
      ) {
        trigger.kill();
      }
    });

    const scrollToY = (y: number) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(y, { immediate: true });
      } else {
        window.scrollTo(0, y);
      }
    };

    const wasPopState = isPopStateRef.current;
    isPopStateRef.current = false;

    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      const hashTimer = window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "auto", block: "start" });
        }
      }, 90);
      return () => window.clearTimeout(hashTimer);
    }

    if (wasPopState) {
      let savedY = 0;
      try {
        const raw = window.sessionStorage.getItem(`${SCROLL_KEY_PREFIX}${pathname}`);
        if (raw) savedY = Math.max(0, Number.parseInt(raw, 10) || 0);
      } catch {
        savedY = 0;
      }

      const restoreRaf = window.requestAnimationFrame(() => scrollToY(savedY));
      const restoreLate = window.setTimeout(() => {
        scrollToY(savedY);
        ScrollTrigger.refresh();
      }, 180);

      return () => {
        window.cancelAnimationFrame(restoreRaf);
        window.clearTimeout(restoreLate);
      };
    }

    scrollToY(0);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 220);

    return () => window.clearTimeout(refreshTimer);
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
