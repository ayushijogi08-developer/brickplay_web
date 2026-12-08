"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TrustStat {
  id: string;
  target: number;
  suffix: string;
  label: string;
  editNote: string;
}

const TRUST_STATS: TrustStat[] = [
  {
    id: "projects",
    target: 4,
    suffix: "+",
    label: "Projects Delivered",
    editNote: "EDIT: confirm delivered project count",
  },
  {
    id: "families",
    target: 85,
    suffix: "+",
    label: "Families Settled",
    editNote: "EDIT: confirm total families settled",
  },
  {
    id: "years",
    target: 10,
    suffix: "+",
    label: "Years of Experience",
    editNote: "EDIT: confirm founding year & experience",
  },
  {
    id: "sqft",
    target: 120000,
    suffix: "+",
    label: "Sq.Ft. Built",
    editNote: "EDIT: confirm cumulative built-up sq.ft.",
  },
];

export function TrustNumbersSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>(".trust-counter");
      counters.forEach((el) => {
        const endVal = Number(el.dataset.target || "0");
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: endVal,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val).toLocaleString("en-IN")}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Company Track Record"
      className="surface-light border-b border-[#424041]/12 py-14 md:py-20"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#424041]/15">
          {TRUST_STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <div className="space-y-2">
                <p
                  className="trust-counter font-display text-5xl font-medium tracking-tight text-[#1F1C1B] md:text-6xl"
                  data-target={stat.target}
                  data-suffix={stat.suffix}
                >
                  {stat.target.toLocaleString("en-IN")}
                  {stat.suffix}
                </p>
                <p className="text-base font-semibold text-[#424041]">
                  {stat.label}
                </p>
              </div>
              <p className="mt-3 font-mono text-[11px] text-[#A6623A]">
                {stat.editNote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
