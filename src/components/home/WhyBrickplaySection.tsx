"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { SplitHeading } from "@/components/motion/SplitTextReveal";
import type { MediaAsset } from "@/types/project";

gsap.registerPlugin(ScrollTrigger);

interface StrengthPanel {
  word: string;
  title: string;
  description: string;
  media: MediaAsset;
}

const STRENGTHS: StrengthPanel[] = [
  {
    word: "QUALITY",
    title: "Quality materials",
    description:
      "1st class Red Andura bricks, Kanahan sand double coat plaster, and Jaquar-grade fittings.",
    media: {
      slotId: "HOME-WHY-01",
      src: null,
      alt: "Red Andura brick and masonry finish",
      placeholderLabel: "Macro material study of 1st-class Red Andura brick course, plaster finish, and granite trim",
    },
  },
  {
    word: "VASTU",
    title: "Vastu-compliant planning",
    description:
      "Floor plates oriented for morning daylight, cross-ventilation, and calm room proportions.",
    media: {
      slotId: "HOME-WHY-02",
      src: "/images/projects/anandam-2/isometric.jpg",
      alt: "Vastu-compliant 3D isometric floor plate",
      placeholderLabel: "3D Isometric Floor Plate",
    },
  },
  {
    word: "SOLAR",
    title: "Solar-first approach",
    description:
      "10 kW common-area solar plus 3–4 kW flat solar provisions—built for lower monthly bills.",
    media: {
      slotId: "HOME-WHY-03",
      src: "/images/projects/anandam-2/building.jpg",
      alt: "Solar-forward residential elevation in Akola",
      placeholderLabel: "Anandam-2 Solar-Ready Elevation",
    },
  },
  {
    word: "CLARITY",
    title: "Transparent legal process",
    description:
      "Vetted title documentation with Adv. Vinay Yavalkar and clear statutory disclosures.",
    media: {
      slotId: "HOME-WHY-04",
      src: "/images/projects/anandam-2/floorplan.jpg",
      alt: "Measured typical floor plan with dimensions",
      placeholderLabel: "Measured Typical Floor Plan",
    },
  },
  {
    word: "TIMELY",
    title: "Timely delivery",
    description:
      "Disciplined slab-by-slab engineering supervised with Pooja Consultants structural checks.",
    media: {
      slotId: "HOME-WHY-05",
      src: null,
      alt: "Active construction site milestone",
      placeholderLabel: "Clean residential RCC slab and formwork stage under warm morning sky",
    },
  },
  {
    word: "CARE",
    title: "After-sales care",
    description:
      "Accessible local team at Jatharpeth Road, Rautwadi for smooth handover and support.",
    media: {
      slotId: "HOME-WHY-06",
      src: null,
      alt: "Homeowner handover and support",
      placeholderLabel: "Completed entrance lobby with warm vitrified flooring, granite lift frame, and brass keys",
    },
  },
];

export function WhyBrickplaySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
      () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const cards = gsap.utils.toArray<HTMLElement>(".why-skew-card", track);
        const setSkew = gsap.quickTo(cards, "skewX", {
          duration: 0.25,
          ease: "power3.out",
        });

        let resetTimer: number | null = null;
        const clampSkew = gsap.utils.clamp(-5, 5);

        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 96);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const vel = self.getVelocity();
              const skew = clampSkew(-(vel / 420));
              setSkew(skew);

              if (resetTimer !== null) {
                window.clearTimeout(resetTimer);
              }
              resetTimer = window.setTimeout(() => {
                setSkew(0);
              }, 110);
            },
            onLeave: () => setSkew(0),
            onLeaveBack: () => setSkew(0),
          },
        });

        return () => {
          if (resetTimer !== null) window.clearTimeout(resetTimer);
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Why Brickplay"
      className="surface-light relative overflow-hidden py-20 lg:py-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center"
    >
      <div className="site-container mb-8 lg:mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <SplitHeading
            as="h2"
            mode="words"
            text="Why Brickplay"
            className="type-h1 text-[#1F1C1B]"
          />
        </div>
        <p className="font-mono text-xs uppercase tracking-wider text-[#9B613B]">
          Scroll or drag across our 6 commitments →
        </p>
      </div>

      {/* Horizontal Track (Pinned scrub + velocity skew on desktop, native swipe on touch) */}
      <div
        data-cursor="Drag"
        className="overflow-x-auto lg:overflow-visible px-5 sm:px-8 lg:px-[var(--space-gutter)] pb-4 lg:pb-0 snap-x snap-mandatory lg:snap-none"
      >
        <div ref={trackRef} className="flex w-max gap-6 lg:gap-8">
          {STRENGTHS.map((item, idx) => (
            <article
              key={item.word}
              className="why-skew-card snap-start flex w-[82vw] max-w-[440px] shrink-0 flex-col justify-between rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-6 sm:w-[68vw] lg:w-[440px] lg:p-7"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs text-[#9B613B]">
                  <span>0{idx + 1}</span>
                  <span>BRICKSPLAY STANDARD</span>
                </div>

                {/* Huge outlined word */}
                <p
                  aria-hidden="true"
                  className="font-display text-5xl font-semibold tracking-tight text-transparent sm:text-6xl select-none"
                  style={{ WebkitTextStroke: "1.3px #1F1C1B" }}
                >
                  {item.word}
                </p>

                <h3 className="type-h3 text-[#1F1C1B]">{item.title}</h3>
                <p className="type-small text-[#424041]">{item.description}</p>
              </div>

              <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#424041]/15">
                <MediaFrame
                  asset={item.media}
                  tone="light"
                  sizes="440px"
                  className="h-full w-full"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
