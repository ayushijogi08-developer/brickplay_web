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
  sublabel: string;
  isDemo?: boolean;
}

const TRUST_STATS: TrustStat[] = [
  {
    id: "projects",
    target: 4,
    suffix: "+",
    label: "Projects Delivered & Planned",
    sublabel: "Across Akola residential neighborhoods",
    isDemo: true,
  },
  {
    id: "families",
    target: 85,
    suffix: "+",
    label: "Families Settled",
    sublabel: "Homeowners across delivered buildings",
    isDemo: true,
  },
  {
    id: "years",
    target: 10,
    suffix: "+",
    label: "Years in Akola",
    sublabel: "Disciplined local civil engineering",
    isDemo: true,
  },
  {
    id: "sqft",
    target: 120000,
    suffix: "+",
    label: "Sq.Ft. Built & Underway",
    sublabel: "Vastu-planned residential spaces",
    isDemo: true,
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
      className="surface-light border-b border-[#424041]/12 py-4 md:py-5"
    >
      <div className="site-container">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#424041]/15">
          {TRUST_STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between lg:px-5 first:lg:pl-0 last:lg:pr-0"
            >
              <div className="space-y-1">
                <p
                  className="trust-counter font-display text-2xl font-medium tracking-tight text-[#1F1C1B] sm:text-3xl md:text-4xl"
                  data-target={stat.target}
                  data-suffix={stat.suffix}
                >
                  {stat.target.toLocaleString("en-IN")}
                  {stat.suffix}
                </p>
                <p className="text-sm font-semibold leading-snug text-[#424041] sm:text-[15px]">
                  {stat.label}
                </p>
              </div>
              <p className="mt-1 font-sans text-xs font-medium leading-snug text-[#824926] sm:text-[13px]">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
