"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Milestone {
  year: string;
  title: string;
  description: string;
  isEdit?: boolean;
}

const MILESTONES: Milestone[] = [
  {
    year: "EDIT: Founding Year",
    title: "Bricksplay Developers Established in Akola",
    description:
      "EDIT: Add founding story, initial vision, and first residential land acquisition in Akola.",
    isEdit: true,
  },
  {
    year: "EDIT: Milestone Year",
    title: "Anandam-1 Completed & Handed Over",
    description:
      "Delivered residential homes in Akola. EDIT: Add total families settled and key completion details.",
    isEdit: true,
  },
  {
    year: "EDIT: Milestone Year",
    title: "Ongoing Residential Development",
    description:
      "EDIT: Add active site name, locality in Akola, and current structural progress.",
    isEdit: true,
  },
  {
    year: "2026 — Upcoming",
    title: "Anandam-2 Announced on Gorakshan Road",
    description:
      "Launched pre-launch plans for Vastu-compliant 2BHK (775 sq.ft.) and 3BHK (1240 sq.ft.) homes—the first in Akola with 10 kW solar for common areas and 3–4 kW for individual flats.",
    isEdit: false,
  },
];

export function AboutTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const line = lineRef.current;
      if (line) {
        const len = line.getTotalLength();
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(line, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 68%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        });
      }

      const items = gsap.utils.toArray<HTMLElement>(".about-timeline-node");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.3, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-14">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-3 h-[calc(100%-24px)] w-4 sm:left-4"
        preserveAspectRatio="none"
      >
        <line
          x1="8"
          y1="0"
          x2="8"
          y2="100%"
          stroke="rgba(223,183,145,0.18)"
          strokeWidth="2"
        />
        <line
          ref={lineRef}
          x1="8"
          y1="0"
          x2="8"
          y2="100%"
          stroke="#DFB791"
          strokeWidth="2"
        />
      </svg>

      <ol className="space-y-8">
        {MILESTONES.map((m, idx) => (
          <li
            key={`${m.year}-${idx}`}
            className="about-timeline-node relative rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]/75 p-6 md:p-7"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[2.1rem] top-7 h-3.5 w-3.5 rotate-45 border border-[#DFB791] bg-[#1F1C1B] sm:-left-[3.35rem]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#DFB791]">
                {m.year}
              </span>
              {m.isEdit && (
                <span className="rounded-[2px] border border-[#B98760]/40 px-2 py-0.5 font-mono text-[10px] text-[#B98760]">
                  EDIT PLACEHOLDER
                </span>
              )}
            </div>
            <h3 className="mt-2 type-h3 text-[#F6EFE6]">{m.title}</h3>
            <p className="mt-2 type-small text-[#F6EFE6]/78">{m.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
