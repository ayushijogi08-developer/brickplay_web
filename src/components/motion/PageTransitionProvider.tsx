"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { MOTION } from "@/lib/tokens";

/**
 * Wraps the app in a shared Framer Motion LayoutGroup (enabling shared-element
 * transitions between project cards and project detail pages) and plays a fast
 * 45-degree brand-colored brick-strip wipe on route changes.
 */
export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prevPathRef = useRef<string>(pathname);
  const [wipeKey, setWipeKey] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const prev = prevPathRef.current;
    if (prev === pathname) return;
    prevPathRef.current = pathname;

    if (prefersReduced) return;

    // Allow shared-element layoutId transitions to morph cleanly between
    // project cards and project detail pages without an opaque full-screen wipe.
    const isProjectDetailTransition =
      pathname.startsWith("/projects/") || prev.startsWith("/projects/");
    if (isProjectDetailTransition) return;

    const raf = window.requestAnimationFrame(() => {
      setWipeKey((k) => (k === null ? 1 : k + 1));
    });
    const timer = window.setTimeout(() => {
      setWipeKey(null);
    }, 560);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [pathname, prefersReduced]);

  return (
    <LayoutGroup id="bricksplay-shared-layout">
      {/* Brand Brick-Strip Wipe Overlay on Route Change */}
      <AnimatePresence>
        {wipeKey !== null && !prefersReduced && (
          <motion.div
            key={`brick-wipe-${wipeKey}`}
            aria-hidden="true"
            initial={{ x: "-105%" }}
            animate={{ x: ["-105%", "0%", "105%"] }}
            transition={{
              duration: 0.54,
              times: [0, 0.42, 1],
              ease: MOTION.ease.inOutArch,
            }}
            className="pointer-events-none fixed inset-0 z-50 flex overflow-hidden"
          >
            {/* Primary Deep Charcoal architectural veil */}
            <div className="h-full flex-1 bg-[#1F1C1B]" />
            {/* 45-degree brand brick accent strips */}
            <div className="h-full w-6 bg-[#9B613B]" />
            <div className="h-full w-4 bg-[#B98760]" />
            <div className="h-full w-5 bg-[#DFB791]" />
            <div className="h-full w-3 bg-[#A6623A]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smooth route content settle */}
      <motion.div
        key={pathname}
        initial={prefersReduced ? false : { opacity: 0.92 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: MOTION.ease.outExpo }}
      >
        {children}
      </motion.div>
    </LayoutGroup>
  );
}
