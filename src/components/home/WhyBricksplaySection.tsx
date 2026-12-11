"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { SplitHeading } from "@/components/motion/SplitTextReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { MediaAsset } from "@/types/project";

gsap.registerPlugin(ScrollTrigger);

// Stops iOS/Android address-bar show/hide from re-triggering a pinned layout
ScrollTrigger.config({ ignoreMobileResize: true });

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
  // "pin"    → desktop: GSAP pins the section, scroll drives the cards sideways
  // "sticky" → phones/tablets: same effect built with CSS position:sticky
  //            (GSAP pinning breaks on mobile when the address bar resizes)
  // "native" → reduced motion: plain sideways swipe
  const [mode, setMode] = useState<"pin" | "sticky" | "native">("pin");
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => setMode("native"));
      return () => window.cancelAnimationFrame(id);
    }

    let active = true;
    const mm = gsap.matchMedia();
    document.fonts?.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    // ── Desktop: GSAP pin + skew ──
    mm.add("(min-width: 900px)", () => {
      // NOTE: no setState here — re-rendering while GSAP has wrapped the
      // section in its pin-spacer makes React crash (insertBefore error).
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const cards = gsap.utils.toArray<HTMLElement>(".why-skew-card", track);
      const setSkew = gsap.quickTo(cards, "skewX", { duration: 0.25, ease: "power3.out" });
      let resetTimer: number | null = null;
      const clampSkew = gsap.utils.clamp(-5, 5);
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setSkew(clampSkew(-(self.getVelocity() / 420)));
            if (resetTimer !== null) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => setSkew(0), 110);
          },
          onLeave: () => setSkew(0),
          onLeaveBack: () => setSkew(0),
        },
      });

      return () => {
        if (resetTimer !== null) window.clearTimeout(resetTimer);
      };
    });

    // ── Mobile: CSS sticky + scroll-driven translate ──
    mm.add("(max-width: 899px)", () => {
      setMode("sticky");
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      let dist = 0;
      let raf: number | null = null;
      let lastWidth = window.innerWidth;

      const measure = () => {
        // extra 20px so the last card clears the screen edge
        dist = Math.max(0, track.scrollWidth - window.innerWidth + 20);
        setDistance(dist);
        // section height changed → let other scroll animations re-measure
        window.requestAnimationFrame(() => ScrollTrigger.refresh());
      };

      const update = () => {
        raf = null;
        if (!dist) return;
        const top = section.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, -top / dist));
        track.style.transform = `translate3d(${-progress * dist}px,0,0)`;
      };

      const onScroll = () => {
        if (raf === null) raf = window.requestAnimationFrame(update);
      };
      // Only re-measure when the WIDTH changes (ignore address-bar height jumps)
      const onResize = () => {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        measure();
        update();
      };

      measure();
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });

      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        if (raf !== null) window.cancelAnimationFrame(raf);
        track.style.transform = "";
        setMode("pin");
        setDistance(0);
      };
    });

    return () => {
      active = false;
      mm.revert();
    };
  }, []);

  const isSticky = mode === "sticky";
  const isNative = mode === "native";

  return (
    // Stable wrapper: GSAP's pin-spacer lives inside this div,
    // so React never has to insert nodes next to it.
    <div className="relative">
      <section
        ref={sectionRef}
        aria-label="Why Bricksplay"
        // In sticky mode the section is taller than the screen by exactly the
        // sideways distance, so scrolling down moves the cards across.
        style={isSticky ? { height: `calc(100svh + ${distance}px)` } : undefined}
        className={[
          "surface-light relative",
          isNative ? "py-12" : "",
          mode === "pin" ? "min-[900px]:h-[100svh]" : "",
        ].join(" ")}
      >
        <div
          className={[
            "flex flex-col overflow-hidden",
            isSticky ? "sticky top-0 h-[100svh] justify-center pb-[84px] pt-[7.5rem]" : "",
            mode === "pin" ? "h-full min-[900px]:justify-center min-[900px]:pb-6 min-[900px]:pt-20" : "",
          ].join(" ")}
        >
          <div className="site-container mb-3 flex shrink-0 items-end justify-between gap-4 min-[900px]:mb-3">
            <SplitHeading
              as="h2"
              mode="words"
              text={t.home.whyHeading}
              className="type-h1 text-[#1F1C1B]"
            />
            <p className="shrink-0 pb-1 text-[13px] font-medium text-[#824926]">
              <span className="min-[900px]:hidden">Scroll to explore</span>
              <span className="hidden min-[900px]:inline">{t.home.whyHint}</span>
            </p>
          </div>

          <div
            data-cursor="Drag"
            className={[
              "min-h-0 px-5 sm:px-8 min-[900px]:flex-1 lg:px-[var(--space-gutter)]",
              isNative
                ? "overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                : "overflow-visible",
            ].join(" ")}
          >
            <div
              ref={trackRef}
              className="flex w-max items-stretch gap-3 min-[900px]:h-full will-change-transform sm:gap-6 lg:gap-8"
            >
              {STRENGTHS.map((item, idx) => (
                <article
                  key={item.word}
                  className="why-skew-card flex w-[max(240px,min(82vw,360px,calc(100svh-430px)))] min-[900px]:h-full shrink-0 snap-start flex-col overflow-hidden rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-4 sm:w-[60vw] sm:max-w-[400px] sm:p-6 min-[900px]:w-[540px] min-[900px]:max-w-none min-[900px]:justify-between lg:p-7"
                >
                  <div className="shrink-0 space-y-1.5 min-[900px]:space-y-3">
                    <div className="flex items-center justify-between text-[13px] font-semibold text-[#824926]">
                      <span>
                        {idx + 1} / {STRENGTHS.length}
                      </span>
                      <span>Bricksplay standard</span>
                    </div>
                    <p
                      aria-hidden="true"
                      className="select-none font-display text-3xl font-semibold tracking-tight text-transparent sm:text-5xl"
                      style={{ WebkitTextStroke: "1.2px #1F1C1B" }}
                    >
                      {item.word}
                    </p>
                    <h3 className="type-h3 text-[#1F1C1B]">{item.title}</h3>
                    <p className="text-sm leading-snug text-[#424041]">{item.description}</p>
                  </div>

                  {/* Square image on phones; fills remaining height on desktop */}
                  <div className="relative mt-3 aspect-square w-full shrink-0 overflow-hidden min-[900px]:aspect-auto rounded-[4px] border border-[#424041]/15 min-[900px]:min-h-[240px] min-[900px]:flex-[2]">
                    <MediaFrame
                      asset={item.media}
                      tone="light"
                      sizes="(max-width: 900px) 80vw, 540px"
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}