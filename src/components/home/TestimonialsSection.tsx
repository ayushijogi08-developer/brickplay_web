"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { SplitHeading } from "@/components/motion/SplitTextReveal";
import { MOTION } from "@/lib/tokens";

interface TestimonialItem {
  id: string;
  initials: string;
  quote: string;
  author: string;
  residence: string;
  isDemo?: boolean;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    initials: "RD",
    quote:
      "Morning light fills our living hall and kitchen naturally. The brickwork, window seals, and lobby finish at Anandam-1 have held up beautifully.",
    author: "Rajesh & Sunita Deshmukh",
    residence: "Homeowners, Anandam-1, Akola",
    isDemo: true,
  },
  {
    id: "t2",
    initials: "PK",
    quote:
      "Every paper and bank query was explained clearly before booking. Ravi Patil walked us through the floor plan and site progress at every stage.",
    author: "Prashant Kulkarni",
    residence: "Homebuyer, Bricksplay Developers",
    isDemo: true,
  },
  {
    id: "t3",
    initials: "VJ",
    quote:
      "We chose Bricksplay for their Vastu layout and solar foresight. Knowing common lift and lobby costs are offset by rooftop solar gives real peace of mind.",
    author: "Dr. Vivek Joshi",
    residence: "Resident Family, Akola",
    isDemo: true,
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[index];

  return (
    <section
      aria-label="Homeowner Testimonials"
      className="surface-dark flex h-[100svh] flex-col justify-center pb-[88px] pt-20 lg:h-auto lg:min-h-[100svh] lg:py-24"
    >
      <div className="site-container flex min-h-0 flex-1 flex-col gap-4 py-2 sm:gap-6 lg:grid lg:flex-none lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-0">
        {/* Draggable Quote Carousel */}
        <div data-cursor="Drag" className="shrink-0 space-y-3 sm:space-y-5 lg:col-span-7 lg:space-y-8">
          <div className="flex items-center justify-between border-b border-[#DFB791]/18 pb-3 lg:pb-4">
            <SplitHeading
              as="h2"
              mode="words"
              text="Voices from Residents"
              className="font-mono text-[13px] uppercase tracking-widest text-[#DFB791]"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6] sm:h-11 sm:w-11 transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6] sm:h-11 sm:w-11 transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="min-h-[218px] overflow-hidden sm:min-h-[250px] lg:min-h-0">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) next();
                  else if (info.offset.x > 50) prev();
                }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{
                  duration: MOTION.duration.base,
                  ease: MOTION.ease.outExpo,
                }}
                className="cursor-grab select-none space-y-4 active:cursor-grabbing sm:space-y-6"
              >
                <p className="font-display text-[19px] leading-snug text-[#F6EFE6] min-[400px]:text-xl sm:text-3xl md:text-4xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <footer className="flex items-center gap-3 pt-1 sm:gap-4 sm:pt-2">
                  <div
                    className="relative flex h-12 w-12 shrink-0 sm:h-16 sm:w-16 items-center justify-center overflow-hidden rounded-[6px] border border-[#DFB791]/40 bg-gradient-to-br from-[#342F2D] via-[#262220] to-[#1A1716] font-display text-lg font-semibold tracking-wider text-[#DFB791] shadow-inner"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 20% 20%, rgba(223,183,145,0.16), transparent 60%), repeating-linear-gradient(45deg, rgba(223,183,145,0.06) 0 1px, transparent 1px 10px)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1.5 rounded-[3px] border border-[#DFB791]/18"
                    />
                    <span className="relative z-10">{current.initials}</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#DFB791] sm:text-base">
                      {current.author}
                    </p>
                    <p className="text-xs text-[#F6EFE6]/82 sm:text-[13px]">
                      {current.residence}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="-mt-1 flex items-center gap-1">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className="inline-flex min-h-[40px] min-w-[44px] items-center justify-center rounded-[4px]"
              >
                <span
                  aria-hidden="true"
                  className={[
                    "h-2 rounded-[2px] transition-all",
                    idx === index ? "w-8 bg-[#DFB791]" : "w-3 bg-[#DFB791]/30",
                  ].join(" ")}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Official Specifications Document Card */}
        <div className="min-h-[120px] flex-1 lg:col-span-5 lg:flex-none">
          <Link
            href="/projects/anandam-2#enquire-and-brochure"
            data-cursor="View"
            className="brick-chamfer group relative block h-full w-full overflow-hidden lg:aspect-[4/3] lg:h-auto border border-[#DFB791]/25 bg-[#2A2625] transition-colors hover:border-[#DFB791]/60"
          >
            <MediaFrame
              slotId="PROJ-A2-SPECS"
              asset={{
                slotId: "PROJ-A2-SPECS",
                src: "/images/projects/anandam-2/specifications.webp",
                alt: "Official Anandam-2 material specifications brochure document",
                placeholderLabel: "Official Anandam-2 material specifications brochure document",
              }}
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="h-full w-full"
              imageClassName="object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 bg-gradient-to-t from-[#1F1C1B] via-[#1F1C1B]/85 to-transparent px-4 py-3.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#DFB791]">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Brochure Specifications Sheet</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}