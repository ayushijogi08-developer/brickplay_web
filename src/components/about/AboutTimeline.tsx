"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Milestone {
  year: string;
  title: string;
  description: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "2016 — Foundation",
    title: "Bricksplay Developers Established in Akola",
    description:
      "Founded on Jatharpeth Road, Akola with a commitment to honest Red Andura brickwork, Vastu clarity, and transparent homeowner agreements (demo milestone).",
  },
  {
    year: "2023 — Delivered",
    title: "Anandam-1 Completed & Handed Over",
    description:
      "Delivered 12 Vastu-compliant 2BHK and 3BHK family homes in Rautwadi, Akola with granite lobbies and covered stilt parking (demo milestone).",
  },
  {
    year: "Ongoing — 90% Complete",
    title: "Anandam-2 Construction on Gorakshan Road",
    description:
      "Structure, brickwork, plastering, flooring, and plumbing completed for Vastu-compliant 2BHK (770/775 sq.ft.) and 3BHK (1,240 sq.ft.) homes — electrical fittings, furniture, and painting underway, with 10 kW common + 3–4 kW flat solar.",
  },
  {
    year: "Upcoming — Launching Soon",
    title: "Anandam-3 Announced in Nityanand Nagar",
    description:
      "Upcoming 24-home Stilt + 6 floors residential tower with twin lifts and 1st-class Red Andura brick masonry, preparing for launch (demo data).",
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

      <ol className="space-y-4">
        {MILESTONES.map((m, idx) => (
          <li
            key={`${m.year}-${idx}`}
            className="about-timeline-node relative rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]/75 px-5 py-4 md:px-6 md:py-5"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[2.1rem] top-5 h-3.5 w-3.5 rotate-45 border border-[#DFB791] bg-[#1F1C1B] sm:-left-[3.35rem]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#DFB791]">
                {m.year}
              </span>
            </div>
            <h3 className="mt-1.5 font-serif text-xl leading-snug text-[#F6EFE6] md:text-2xl">{m.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F6EFE6]/78">{m.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}