"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { SplitHeading } from "@/components/motion/SplitTextReveal";

gsap.registerPlugin(ScrollTrigger);

const ASSOCIATES = [
  {
    slotId: "HOME-ASSOC-01",
    name: "Cape Design Studio",
    role: "Architect, Ramnagar, Akola",
  },
  {
    slotId: "HOME-ASSOC-02",
    name: "Pooja Consultants (Sadhwani)",
    role: "Structural Designer, Akola",
  },
  {
    slotId: "HOME-ASSOC-03",
    name: "Adv. Vinay Yavalkar",
    role: "Legal Advisor",
  },
  {
    slotId: "HOME-ASSOC-04",
    name: "EDIT: Partner Bank 01",
    role: "Approved Home Finance Partner",
  },
  {
    slotId: "HOME-ASSOC-05",
    name: "EDIT: Partner Bank 02",
    role: "Approved Home Finance Partner",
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
        duration: 28,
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
          const boost = gsap.utils.clamp(1, 3.8, 1 + velocity / 450);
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
      className="surface-light border-y border-[#424041]/14 py-14 md:py-16 overflow-hidden"
    >
      <div className="site-container mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <SplitHeading
          as="h2"
          mode="words"
          text="Consultants & Associates"
          className="type-h3 text-[#1F1C1B]"
        />
        <p className="font-mono text-xs text-[#9B613B]">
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
              key={`${item.name}-${idx}`}
              className="flex min-w-[270px] shrink-0 flex-col justify-between gap-3 rounded-[4px] border border-[#424041]/18 bg-[#EFE5D8] p-4"
            >
              <div className="aspect-[3/1] w-48 overflow-hidden rounded-[4px]">
                <MediaFrame
                  slotId={item.slotId}
                  compact
                  objectFit="contain"
                  sizes="192px"
                  className="h-full w-full"
                />
              </div>
              <div>
                <p className="font-display text-base font-medium text-[#1F1C1B]">
                  {item.name}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#9B613B]">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
