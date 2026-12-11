"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { SplitHeading } from "@/components/motion/SplitTextReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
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
      src: "/images/home/why-brickwork.webp",
      alt: "Stacked 1st-class Red Andura clay bricks on site",
      placeholderLabel: "1st class Red Andura clay bricks",
      isStandIn: false,
    },
  },
  {
    word: "VASTU",
    title: "Vastu-compliant planning",
    description:
      "Floor plates oriented for morning daylight, cross-ventilation, and calm room proportions.",
    media: {
      slotId: "HOME-WHY-02",
      src: "/images/projects/anandam-2/isometric.webp",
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
      src: "/images/projects/anandam-2/facade-upper.webp",
      alt: "Anandam-2 upper residential elevation and roofline",
      placeholderLabel: "Anandam-2 Upper Elevation & Roofline",
    },
  },
  {
    word: "CLARITY",
    title: "Transparent specifications",
    description:
      "Documented material standards from structure to electrical fittings plus vetted legal title.",
    media: {
      slotId: "HOME-WHY-04",
      src: null,
      realSrc: "/images/home/why-clarity.jpg",
      sampleSrc: "/images/stock/office/architectural-drawings.webp",
      alt: "Official Anandam-2 architectural floor plan and technical specification drawings",
      placeholderLabel: "Architectural floor plan and specification drawings",
      isStandIn: true,
    },
  },
  {
    word: "STRUCTURE",
    title: "Timely delivery",
    description:
      "Disciplined slab-by-slab RCC execution supervised with Pooja Consultants structural checks.",
    media: {
      slotId: "HOME-WHY-05",
      src: null,
      realSrc: "/images/home/why-delivery.jpg",
      sampleSrc: "/images/stock/construction/rcc-frame-columns.webp",
      alt: "Reinforced concrete columns, beams, and slab formwork on construction site",
      placeholderLabel: "RCC columns and beams superstructure under clear sky",
      isStandIn: true,
    },
  },
  {
    word: "CARE",
    title: "Handover & local support",
    description:
      "Smooth key handover, registered paperwork, and direct team support at Jatharpeth Road, Akola.",
    media: {
      slotId: "HOME-WHY-06",
      src: null,
      realSrc: "/images/home/why-care.jpg",
      sampleSrc: "/images/stock/office/plans-hardhat-keys.webp",
      alt: "Home keys, hard hat, and architectural floor plan sheets",
      placeholderLabel: "Apartment handover keys and measured floor plans",
      isStandIn: true,
    },
  },
];

export function WhyBricksplaySection() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let active = true;
    const mm = gsap.matchMedia();
    document.fonts?.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    mm.add(
      "(hover: hover) and (pointer: fine) and (min-width: 900px)",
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

    return () => {
      active = false;
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Why Bricksplay"
      className="surface-light relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-20 md:py-24 min-[900px]:h-[100svh] min-[900px]:pb-6 min-[900px]:pt-20"
    >
      <div className="site-container mb-8 min-[900px]:mb-3 shrink-0 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <SplitHeading
            as="h2"
            mode="words"
            text={t.home.whyHeading}
            className="type-h1 text-[#1F1C1B]"
          />
        </div>
        <p className="font-mono text-[13px] uppercase tracking-wider text-[#824926]">
          {t.home.whyHint}
        </p>
      </div>

      {/* Horizontal Track (Pinned scrub on >= 900px desktop mouse, native snap swipe under 900px) */}
      <div
        data-cursor="Drag"
        className="overflow-x-auto min-[900px]:overflow-visible px-5 sm:px-8 lg:px-[var(--space-gutter)] pb-4 min-[900px]:pb-0 snap-x snap-mandatory min-[900px]:snap-none min-[900px]:min-h-0 min-[900px]:flex-1"
      >
        <div ref={trackRef} className="flex w-max gap-5 sm:gap-6 lg:gap-8 min-[900px]:h-full">
          {STRENGTHS.map((item, idx) => (
            <article
              key={item.word}
              className="why-skew-card snap-start flex w-[84vw] max-w-[360px] shrink-0 flex-col justify-between rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-5 sm:w-[68vw] sm:max-w-[420px] sm:p-6 min-[900px]:w-[540px] min-[900px]:h-full lg:p-7"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[13px] font-semibold text-[#824926]">
                  <span>0{idx + 1}</span>
                  <span>Bricksplay Standard</span>
                </div>

                {/* Huge outlined word */}
                <p
                  aria-hidden="true"
                  className="font-display text-4xl font-semibold tracking-tight text-transparent sm:text-5xl select-none"
                  style={{ WebkitTextStroke: "1.3px #1F1C1B" }}
                >
                  {item.word}
                </p>

                <h3 className="type-h3 text-[#1F1C1B]">{item.title}</h3>
                <p className="type-small text-[#424041]">{item.description}</p>
              </div>

              <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#424041]/15 min-[900px]:mt-3 min-[900px]:aspect-auto min-[900px]:min-h-[240px] min-[900px]:flex-[2]">
                <MediaFrame
                  asset={item.media}
                  tone="light"
                  sizes="540px"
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
