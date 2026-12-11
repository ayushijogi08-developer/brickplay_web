"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFineDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFineDesktop || prefersReduced) return;

    const rafId = window.requestAnimationFrame(() => setEnabled(true));
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // GPU transform-only quickTo setters (x, y)
    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out" });

    let initialized = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      if (!initialized) {
        initialized = true;
        gsap.set([dot, ring], { opacity: 1 });
      }

      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest<HTMLElement>("[data-cursor]");
      let nextLabel = cursorZone?.dataset.cursor || null;

      if (!nextLabel) {
        const externalLink = target?.closest<HTMLAnchorElement>(
          'a[target="_blank"]'
        );
        if (externalLink) {
          nextLabel = "Open";
        }
      }

      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);
    const onPointerLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.15 });
    };
    const onPointerEnter = () => {
      if (initialized) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.15 });
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("mouseenter", onPointerEnter);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("mouseenter", onPointerEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <>
      {/* Outer Trailing Ring (grows & displays View / Drag / Play / Open) */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={[
          "pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 opacity-0 rounded-full flex items-center justify-center transition-[transform,background-color,border-color] duration-200 ease-out",
          hasLabel
            ? "h-14 w-14 border border-[#DFB791]/85 bg-[#1F1C1B]/90 text-[#DFB791] shadow-lg backdrop-blur-sm scale-100"
            : "h-9 w-9 border border-[#DFB791]/55 bg-transparent scale-100",
          pressed ? "scale-90" : "",
        ].join(" ")}
      >
        {label && (
          <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.18em]">
            {label}
          </span>
        )}
      </div>

      {/* Inner Crisp Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={[
          "pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 opacity-0 h-2 w-2 rounded-full bg-[#DFB791] transition-transform duration-150",
          hasLabel ? "scale-0" : pressed ? "scale-150" : "scale-100",
        ].join(" ")}
      />
    </>
  );
}
