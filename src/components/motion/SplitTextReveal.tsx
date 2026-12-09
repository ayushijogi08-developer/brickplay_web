"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  mode?: "words" | "chars";
  accentText?: string;
  accentClassName?: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/**
 * Splits heading text into overflow-hidden masked spans (words or chars)
 * and animates via transform + opacity only. Preserves full accessible text
 * via aria-label on the heading element.
 */
export function SplitHeading({
  text,
  as: Tag = "h2",
  mode = "words",
  accentText,
  accentClassName = "text-[#DFB791]",
  className = "",
  immediate = false,
  delay = 0,
}: SplitHeadingProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>(".split-unit", el);
      if (targets.length === 0) return;

      const animProps: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: mode === "chars" ? 0.65 : 0.78,
        stagger: mode === "chars" ? 0.018 : 0.055,
        ease: "expo.out",
        delay,
      };

      if (!immediate) {
        animProps.scrollTrigger = {
          trigger: el,
          start: "top 86%",
          once: true,
        };
      }

      gsap.fromTo(
        targets,
        { yPercent: 108, opacity: 0 },
        animProps
      );
    }, el);

    return () => ctx.revert();
  }, [immediate, delay, mode, text, accentText]);

  const fullText = accentText ? `${text} ${accentText}` : text;
  const hasIndicScript = /[\u0900-\u097F]/.test(fullText);
  const splitByChar = mode === "chars" && !hasIndicScript;

  const renderSegment = (segment: string, isAccent = false) => {
    const words = segment.trim().split(/\s+/);
    return words.map((word, wIdx) => (
      <span
        key={`${isAccent ? "acc" : "main"}-w-${wIdx}`}
        className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0"
      >
        {splitByChar ? (
          word.split("").map((char, cIdx) => (
            <span
              key={`${wIdx}-${cIdx}`}
              className="inline-block overflow-hidden align-bottom py-[0.04em]"
            >
              <span
                className={`split-unit inline-block ${
                  isAccent ? accentClassName : ""
                }`}
              >
                {char}
              </span>
            </span>
          ))
        ) : (
          <span className="inline-block overflow-hidden align-bottom py-[0.05em]">
            <span
              className={`split-unit inline-block ${
                isAccent ? accentClassName : ""
              }`}
            >
              {word}
            </span>
          </span>
        )}
      </span>
    ));
  };

  return (
    <Tag ref={rootRef} aria-label={fullText} className={className}>
      <span aria-hidden="true">
        {renderSegment(text, false)}
        {accentText ? (
          <>
            {" "}
            {renderSegment(accentText, true)}
          </>
        ) : null}
      </span>
    </Tag>
  );
}

interface FadeUpTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function FadeUpText({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: FadeUpTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const vars: gsap.TweenVars = {
        y: 0,
        opacity: 1,
        duration: 0.72,
        ease: "power3.out",
        delay,
      };
      if (!immediate) {
        vars.scrollTrigger = {
          trigger: el,
          start: "top 88%",
          once: true,
        };
      }
      gsap.fromTo(el, { y: 20, opacity: 0 }, vars);
    }, el);

    return () => ctx.revert();
  }, [delay, immediate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
