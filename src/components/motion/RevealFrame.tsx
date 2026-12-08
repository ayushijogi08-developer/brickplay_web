"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealFrameProps {
  children: React.ReactNode;
  variant?: "brick-clip" | "wipe" | "scale";
  parallax?: boolean;
  className?: string;
}

/**
 * Reveals imagery with clip-path wipe + inner scale-down, and optional slow
 * scroll-linked parallax inside the frame (fine-pointer desktop only).
 */
export function RevealFrame({
  children,
  variant = "wipe",
  parallax = true,
  className = "",
}: RevealFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Reveal animation (all viewports, lazy initialized below fold)
    mm.add("all", () => {
      if (variant === "brick-clip") {
        gsap.fromTo(
          outer,
          {
            clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)",
          },
          {
            clipPath:
              "polygon(22px 0%, 100% 0%, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0% 100%, 0% 22px)",
            duration: 1.0,
            ease: "expo.out",
            scrollTrigger: {
              trigger: outer,
              start: "top 84%",
              once: true,
            },
          }
        );
      } else if (variant === "wipe") {
        gsap.fromTo(
          outer,
          { clipPath: "inset(10% 0% 10% 0%)", opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: {
              trigger: outer,
              start: "top 86%",
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          outer,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: outer,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        inner,
        { scale: 1.1 },
        {
          scale: parallax ? 1.05 : 1,
          duration: 1.05,
          ease: "expo.out",
          scrollTrigger: {
            trigger: outer,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    // Slow scroll-linked inner parallax only on desktop fine-pointer devices
    if (parallax) {
      mm.add("(hover: hover) and (pointer: fine) and (min-width: 1024px)", () => {
        gsap.fromTo(
          inner,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: outer,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }

    return () => mm.revert();
  }, [variant, parallax]);

  return (
    <div ref={outerRef} className={`relative overflow-hidden ${className}`}>
      <div ref={innerRef} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
