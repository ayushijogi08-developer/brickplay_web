"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { LogoMarkPreloaderSVG } from "@/components/brand/BrandLogo";

const STORAGE_KEY = "bp_preloader_played_v1";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadyPlayed = sessionStorage.getItem(STORAGE_KEY) === "1";

    if (prefersReduced || alreadyPlayed) {
      sessionStorage.setItem(STORAGE_KEY, "1");
      const rafId = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(rafId);
    }

    const ctx = gsap.context(() => {
      const bricks = gsap.utils.toArray<SVGRectElement>(".bp-brick");
      const frame = rootRef.current?.querySelector(".bp-frame");
      const wordmark = rootRef.current?.querySelector(".bp-wordmark");

      // Initial state: bricks offset along their local 45-degree course axis
      bricks.forEach((brick, idx) => {
        const dir = Number(brick.dataset.dir || "1");
        gsap.set(brick, {
          x: dir * (idx % 2 === 0 ? -48 : 48),
          opacity: 0,
        });
      });

      if (frame) {
        gsap.set(frame, { opacity: 0, scale: 0.92, transformOrigin: "50% 50%" });
      }
      if (wordmark) {
        gsap.set(wordmark, { opacity: 0, y: 10 });
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          sessionStorage.setItem(STORAGE_KEY, "1");
          setVisible(false);
        },
      });

      // Total runtime <= ~2.1s (under the 2.5s budget)
      if (frame) {
        tl.to(frame, { opacity: 1, scale: 1, duration: 0.32 });
      }

      tl.to(
        bricks,
        {
          x: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.08,
          ease: "power4.out",
        },
        "-=0.14"
      );

      if (wordmark) {
        tl.to(
          wordmark,
          { opacity: 1, y: 0, duration: 0.32 },
          "-=0.22"
        );
      }

      // Hold briefly when locked, then lift curtain
      tl.to(rootRef.current, {
        yPercent: -100,
        duration: 0.58,
        ease: "expo.inOut",
        delay: 0.22,
      });
    }, rootRef);

    // Safety ceiling so preloader never exceeds 2.5s even on slow main threads
    const safetyTimer = window.setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setVisible(false);
    }, 2500);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading Bricksplay Developers"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1F1C1B] text-[#F6EFE6]"
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <LogoMarkPreloaderSVG className="h-28 w-28 sm:h-32 sm:w-32" />
        <div className="bp-wordmark text-center">
          <p className="font-sans text-lg font-bold tracking-[0.22em] text-[#DFB791] sm:text-xl">
            BRICKSPLAY
          </p>
          <p className="mt-0.5 font-sans text-xs font-semibold tracking-[0.38em] text-[#F6EFE6]/90">
            DEVELOPERS
          </p>
        </div>
      </div>
    </div>
  );
}
