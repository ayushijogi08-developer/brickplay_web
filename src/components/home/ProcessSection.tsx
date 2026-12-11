"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import { MOTION } from "@/lib/tokens";
import type { MediaAsset } from "@/types/project";

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  step: string;
  title: string;
  detail: string;
  media: MediaAsset;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Site & legal check",
    detail:
      "Road-width verification, clear title search with Adv. Vinay Yavalkar, and statutory feasibility before breaking ground.",
    media: {
      slotId: "HOME-PROC-01",
      src: null,
      realSrc: "/images/home/process-01.jpg",
      sampleSrc: "/images/stock/exteriors/anandam-4-plot.webp",
      alt: "Graded construction site parcel with gravel base and boundary wall prior to foundation",
      placeholderLabel: "Prepared residential construction site parcel",
      isStandIn: true,
    },
  },
  {
    step: "02",
    title: "Design with architect",
    detail:
      "Vastu-aligned floor plates, daylight shafts, and terrace utility planning crafted with Cape Design Studio.",
    media: {
      slotId: "HOME-PROC-02",
      src: "/images/projects/anandam-2/floorplan.webp",
      alt: "Vastu-compliant architectural floor plate blueprint",
      placeholderLabel: "Architectural Floor Plan",
    },
  },
  {
    step: "03",
    title: "Construction with structural checks",
    detail:
      "RCC framing, Red Andura brickwork, and stage-wise reinforcement inspections overseen by Pooja Consultants.",
    media: {
      slotId: "HOME-PROC-03",
      src: null,
      realSrc: "/images/home/process-03.jpg",
      sampleSrc: "/images/stock/construction/rcc-frame-columns.webp",
      alt: "Reinforced concrete column and beam frame on site",
      placeholderLabel: "RCC columns and structural beams under construction",
      isStandIn: true,
    },
  },
  {
    step: "04",
    title: "Quality inspection",
    detail:
      "Waterproofing brickbat tests, toughened glass balcony railings, solar readiness, and finishing audits prior to possession.",
    media: {
      slotId: "HOME-PROC-04",
      src: "/images/projects/anandam-2/detail-balcony-brick.webp",
      alt: "Glass balcony railing, Red brick facade, and window frame finish",
      placeholderLabel: "Exterior Brick & Balcony Quality Audit",
    },
  },
  {
    step: "05",
    title: "Handover & registration",
    detail:
      "Transparent closing formalities, documented specifications, sale deed execution, and ongoing Akola support.",
    media: {
      slotId: "HOME-PROC-05",
      src: null,
      realSrc: "/images/home/process-05.jpg",
      sampleSrc: "/images/stock/office/plans-hardhat-keys.webp",
      alt: "Apartment keys, hard hat, and architectural plans prepared for handover",
      placeholderLabel: "Home handover keys and plans",
      isStandIn: true,
    },
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGLineElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [manual, setManual] = useState(false); // reduced-motion fallback: tap/prev/next
  const fillRef = useRef<HTMLSpanElement>(null);
  const stickyRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => setManual(true));
      return () => window.cancelAnimationFrame(id);
    }

    // The scroll-driven line/step effects belong to the desktop layout only.
    // On phones the section is a tap/swipe stepper (see mobile block below).
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const line = pathRef.current;
        if (line) {
          const length = line.getTotalLength();
          gsap.set(line, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          gsap.to(line, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          });
        }

        const nodes = gsap.utils.toArray<HTMLElement>(".process-step-card");
        nodes.forEach((node, idx) => {
          gsap.fromTo(
            node,
            { opacity: 0.38, x: -10 },
            {
              opacity: 1,
              x: 0,
              duration: 0.55,
              ease: "power3.out",
              scrollTrigger: {
                trigger: node,
                start: "top 68%",
                end: "bottom 42%",
                toggleActions: "play none none reverse",
                onEnter: () => setActiveStep(idx),
                onEnterBack: () => setActiveStep(idx),
              },
            }
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Phones/tablets: NO GSAP pin (it fights the Why Bricksplay section and
    // breaks when the mobile address bar resizes). The section is tall and its
    // content is CSS-sticky; scroll position picks the active stage.
    mm.add("(max-width: 1023px)", () => {
      const section = sectionRef.current;
      if (!section) return;
      const total = PROCESS_STEPS.length;
      let raf: number | null = null;

      const update = () => {
        raf = null;
        const rect = section.getBoundingClientRect();
        const range = rect.height - window.innerHeight;
        if (range <= 0) return;
        const progress = Math.min(1, Math.max(0, -rect.top / range));
        const idx = Math.min(total - 1, Math.floor(progress * total));
        setActiveStep((prev) => (prev === idx ? prev : idx));
        if (fillRef.current) {
          fillRef.current.style.width = `calc((100% - 2.5rem) * ${progress})`;
        }
      };
      const onScroll = () => {
        if (raf === null) raf = window.requestAnimationFrame(update);
      };

      stickyRef.current = true;
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        stickyRef.current = false;
        window.removeEventListener("scroll", onScroll);
        if (raf !== null) window.cancelAnimationFrame(raf);
      };
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, []);

  const goTo = (i: number) => {
    const idx = Math.max(0, Math.min(PROCESS_STEPS.length - 1, i));
    const section = sectionRef.current;
    if (stickyRef.current && section) {
      // sticky mode: scroll to the middle of that stage's scroll range
      const rect = section.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const y = window.scrollY + rect.top + ((idx + 0.5) / PROCESS_STEPS.length) * range;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      setActiveStep(idx);
    }
  };

  const currentStage = PROCESS_STEPS[activeStep] ?? PROCESS_STEPS[0];

  return (
    <section
      ref={sectionRef}
      aria-label="Our Construction Process"
      className={[
        "surface-dark relative lg:block lg:h-auto lg:min-h-[100svh] lg:py-24",
        // ~55% of a screen of scrolling per stage, plus one screen
        manual ? "py-14" : "h-[375svh]",
      ].join(" ")}
    >
      {/* ───────── Mobile / tablet: compact tap & swipe stepper ───────── */}
      <div
        className={[
          "site-container flex flex-col gap-3 lg:hidden",
          manual ? "" : "sticky top-0 h-[100svh] pb-[84px] pt-[7.5rem]",
        ].join(" ")}
      >
        <div className="shrink-0 space-y-2">
          <SplitHeading
            as="h2"
            mode="words"
            text="How a Bricksplay home"
            accentText="comes together."
            className="type-h1 text-[#F6EFE6]"
          />
          <p className="text-[13px] leading-snug text-[#F6EFE6]/75">
            Five disciplined stages from land due diligence to handing over
            your keys in Akola.
          </p>
        </div>

        {/* Step picker: 5 numbered buttons joined by a progress line */}
        <div
          role="tablist"
          aria-label="Construction stages"
          className="relative flex shrink-0 items-center justify-between px-1"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-5 top-1/2 h-[2px] -translate-y-1/2 bg-[#DFB791]/20"
          />
          <span
            ref={fillRef}
            aria-hidden="true"
            className="absolute left-5 top-1/2 h-[2px] -translate-y-1/2 bg-[#DFB791]"
            style={manual ? { width: `calc((100% - 2.5rem) * ${activeStep / (PROCESS_STEPS.length - 1)})` } : { width: 0 }}
          />
          {PROCESS_STEPS.map((item, idx) => {
            const done = idx <= activeStep;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={idx === activeStep}
                aria-label={`Stage ${item.step}: ${item.title}`}
                onClick={() => goTo(idx)}
                className={[
                  "relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border font-mono text-[13px] font-semibold transition-all duration-300",
                  idx === activeStep
                    ? "scale-110 border-[#DFB791] bg-[#DFB791] text-[#1F1C1B]"
                    : done
                      ? "border-[#DFB791] bg-[#2A2625] text-[#DFB791]"
                      : "border-[#DFB791]/30 bg-[#1F1C1B] text-[#F6EFE6]/60",
                ].join(" ")}
              >
                {item.step}
              </button>
            );
          })}
        </div>

        {/* Image + details: swipe left/right to change stage */}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]">
          <div className="relative min-h-[110px] w-full flex-1 overflow-hidden">
            {/* All stage images stay mounted and crossfade — no empty frame */}
            {PROCESS_STEPS.map((stage, idx) => (
              <div
                key={stage.step}
                aria-hidden={idx !== activeStep}
                className={[
                  "absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none",
                  idx === activeStep ? "opacity-100" : "opacity-0",
                ].join(" ")}
              >
                <MediaFrame
                  asset={stage.media}
                  tone="dark"
                  sizes="100vw"
                  className="h-full w-full"
                />
              </div>
            ))}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1F1C1B]/55 to-transparent"
            />
            <span className="absolute left-3 top-3 z-10 rounded-[3px] border border-[#DFB791]/30 bg-[#1F1C1B]/90 px-2.5 py-1 text-xs font-semibold text-[#DFB791] backdrop-blur-sm">
              Stage {currentStage.step} of 05
            </span>
          </div>

          <div className="shrink-0 p-4">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={currentStage.step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="min-h-[104px] space-y-1.5"
              >
                <h3 className="font-display text-lg leading-snug text-[#F6EFE6]">
                  {currentStage.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#F6EFE6]/78">
                  {currentStage.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Prev / Next (only for visitors with reduced-motion enabled) */}
        <div className={["items-center justify-between gap-3", manual ? "flex" : "hidden"].join(" ")}>
          <button
            type="button"
            onClick={() => goTo(activeStep - 1)}
            disabled={activeStep === 0}
            aria-label="Previous stage"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[4px] border border-[#DFB791]/35 text-[13px] font-semibold text-[#DFB791] transition-colors disabled:opacity-30"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </button>
          <button
            type="button"
            onClick={() => goTo(activeStep + 1)}
            disabled={activeStep === PROCESS_STEPS.length - 1}
            aria-label="Next stage"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] text-[13px] font-semibold text-[#1F1C1B] transition-colors disabled:opacity-30"
          >
            Next
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ───────── Desktop: scroll-driven layout (unchanged) ───────── */}
      <div className="site-container hidden grid-cols-1 gap-12 lg:grid lg:grid-cols-12 lg:gap-16">
        {/* Pinned Storytelling Visual Stage (Left Column) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <SplitHeading
              as="h2"
              mode="words"
              text="How a Bricksplay home"
              accentText="comes together."
              className="type-h1 text-[#F6EFE6]"
            />
            <FadeUpText delay={0.1}>
              <p className="type-body text-[#F6EFE6]/75">
                Five disciplined stages from land due diligence to handing over
                your keys in Akola.
              </p>
            </FadeUpText>
          </div>

          {/* Step-Reactive Crossfading Architectural Frame */}
          <div className="brick-chamfer overflow-hidden border border-[#DFB791]/25 bg-[#2A2625] lg:sticky lg:top-24">
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.step}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: MOTION.duration.base,
                    ease: MOTION.ease.outExpo,
                  }}
                  className="h-full w-full"
                >
                  <MediaFrame
                    asset={currentStage.media}
                    tone="dark"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1F1C1B]/55 to-transparent"
              />
              <span className="absolute left-4 top-4 z-10 rounded-[3px] border border-[#DFB791]/30 bg-[#1F1C1B]/90 px-3 py-1 text-[13px] font-semibold text-[#DFB791] backdrop-blur-sm">
                Stage {currentStage.step} of 05
              </span>
            </div>

            <div className="border-t border-[#DFB791]/18 bg-[#1F1C1B]/85 px-5 py-4">
              <p className="font-mono text-[13px] uppercase tracking-wider text-[#DFB791]">
                Active Step
              </p>
              <p className="mt-0.5 font-display text-lg text-[#F6EFE6]">
                {currentStage.title}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: SVG Line Drawing Spine + 5 Step Cards */}
        <div className="lg:col-span-7 relative pl-8 sm:pl-12">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-3 h-[calc(100%-24px)] w-4 sm:left-3"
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
              ref={pathRef}
              x1="8"
              y1="0"
              x2="8"
              y2="100%"
              stroke="#DFB791"
              strokeWidth="2"
            />
          </svg>

          <ol className="space-y-8">
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeStep;
              return (
                <li
                  key={item.step}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={[
                    "process-step-card relative rounded-[6px] border p-6 transition-colors duration-300",
                    isActive
                      ? "border-[#DFB791]/60 bg-[#2A2625]"
                      : "border-[#DFB791]/20 bg-[#2A2625]/65 hover:border-[#DFB791]/50",
                  ].join(" ")}
                >
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute -left-[2.1rem] top-7 h-3.5 w-3.5 rotate-45 border transition-colors sm:-left-[2.85rem]",
                      isActive
                        ? "border-[#DFB791] bg-[#DFB791]"
                        : "border-[#DFB791] bg-[#1F1C1B]",
                    ].join(" ")}
                  />
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="type-h3 text-[#F6EFE6]">{item.title}</h3>
                    <span className="font-mono text-sm font-medium text-[#DFB791]">
                      {item.step}
                    </span>
                  </div>
                  <p className="mt-2.5 type-small text-[#F6EFE6]/75">
                    {item.detail}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}