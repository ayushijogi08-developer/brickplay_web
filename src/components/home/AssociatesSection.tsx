"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitHeading } from "@/components/motion/SplitTextReveal";
import { SHOW_DEMO_TAG } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

interface AssociateWordmark {
  id: string;
  name: string;
  monogram: string;
  role: string;
  location: string;
  isDemo?: boolean;
}

const ASSOCIATES: AssociateWordmark[] = [
  {
    id: "assoc-cape",
    name: "Cape Design Studio",
    monogram: "CDS",
    role: "Principal Architect",
    location: "Ramnagar, Akola",
  },
  {
    id: "assoc-pooja",
    name: "Pooja Consultants",
    monogram: "PC",
    role: "Structural Designer (Sadhwani)",
    location: "Near Railway Station, Akola",
  },
  {
    id: "assoc-vinay",
    name: "Adv. Vinay Yavalkar",
    monogram: "AVY",
    role: "Legal & Title Advisor",
    location: "Akola",
  },
  {
    id: "assoc-sbi",
    name: "State Bank of India",
    monogram: "SBI",
    role: "Approved Home Finance",
    location: "Home Loan Partner",
    isDemo: true,
  },
  {
    id: "assoc-hdfc",
    name: "HDFC Home Loans",
    monogram: "HDFC",
    role: "Approved Home Finance",
    location: "Home Loan Partner",
    isDemo: true,
  },
  {
    id: "assoc-bob",
    name: "Bank of Baroda",
    monogram: "BoB",
    role: "Approved Home Finance",
    location: "Home Loan Partner",
    isDemo: true,
  },
];

export function AssociatesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let decayTimer: number | null = null;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 36,
        ease: "none",
        repeat: -1,
      });
      tweenRef.current = tween;

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const boost = gsap.utils.clamp(1, 3.2, 1 + velocity / 500);
          const dir = self.direction === -1 ? -1 : 1;
          gsap.to(tween, {
            timeScale: boost * dir,
            duration: 0.25,
            overwrite: true,
          });

          if (decayTimer !== null) window.clearTimeout(decayTimer);
          decayTimer = window.setTimeout(() => {
            gsap.to(tween, {
              timeScale: 1,
              duration: 0.6,
              ease: "power2.out",
            });
          }, 160);
        },
      });
    }, section);

    return () => {
      if (decayTimer !== null) window.clearTimeout(decayTimer);
      tweenRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleMouseEnter = () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      tweenRef.current?.pause();
    }
  };

  const handleMouseLeave = () => {
    tweenRef.current?.resume();
  };

  const track = [...ASSOCIATES, ...ASSOCIATES];

  return (
    <section
      ref={sectionRef}
      aria-label="Design, Engineering and Banking Associates"
      className="surface-light border-y border-[#424041]/14 py-10 md:py-12 overflow-hidden"
    >
      <div className="site-container mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <SplitHeading
          as="h2"
          mode="words"
          text="Consultants & Associates"
          className="type-h3 text-[#1F1C1B]"
        />
        <p className="text-sm font-medium text-[#824926]">
          Architecture, structure, legal &amp; finance partners
        </p>
      </div>

      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative flex overflow-hidden"
      >
        <div ref={trackRef} className="flex w-max items-stretch gap-5 px-4">
          {track.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="group relative flex min-w-[270px] shrink-0 flex-col justify-between gap-4 rounded-[4px] border border-[#424041]/20 bg-[#EFE5D8] px-5 py-4 transition-colors hover:border-[#A6623A]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-wider text-[#824926]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rotate-45 bg-[#824926]"
                  />
                  {item.monogram}
                </span>
                {item.isDemo && SHOW_DEMO_TAG && (
                  <span className="rounded-[3px] border border-[#424041]/20 bg-[#F6EFE6] px-2 py-0.5 text-[13px] font-medium text-[#424041]">
                    Sample record
                  </span>
                )}
              </div>

              <div>
                <p className="font-display text-xl font-medium tracking-tight text-[#1F1C1B] transition-colors group-hover:text-[#824926]">
                  {item.name}
                </p>
                <p className="mt-1 text-[13px] font-medium text-[#824926]">
                  {item.role} • {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
