"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { SplitHeading } from "@/components/motion/SplitTextReveal";
import { MOTION } from "@/lib/tokens";

interface TestimonialItem {
  id: string;
  slotId: string;
  quote: string;
  author: string;
  residence: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    slotId: "HOME-TESTI-01",
    quote:
      "EDIT: Add genuine quote from an Anandam-1 homeowner about natural light, build quality, and timely handover.",
    author: "EDIT: Homeowner Name",
    residence: "Resident, Anandam-1, Akola",
  },
  {
    id: "t2",
    slotId: "HOME-TESTI-02",
    quote:
      "EDIT: Add second resident or early-buyer testimonial regarding transparent paperwork and Ravi Patil's guidance.",
    author: "EDIT: Family Name",
    residence: "Homebuyer, Bricksplay Developers",
  },
  {
    id: "t3",
    slotId: "HOME-TESTI-03",
    quote:
      "EDIT: Add third testimonial highlighting Vastu planning and long-term construction reliability.",
    author: "EDIT: Homeowner Name",
    residence: "Resident, Akola",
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
      className="surface-dark py-20 md:py-28"
    >
      <div className="site-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        {/* Draggable Quote Carousel */}
        <div data-cursor="Drag" className="lg:col-span-7 space-y-8">
          <div className="flex items-center justify-between border-b border-[#DFB791]/18 pb-4">
            <SplitHeading
              as="h2"
              mode="words"
              text="Voices from Residents"
              className="font-mono text-xs uppercase tracking-widest text-[#B98760]"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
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
                className="cursor-grab active:cursor-grabbing space-y-6 select-none"
              >
                <p className="font-display text-2xl leading-snug text-[#F6EFE6] sm:text-3xl md:text-4xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <footer className="flex items-center gap-4 pt-2">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[6px]">
                    <MediaFrame
                      slotId={current.slotId}
                      compact
                      sizes="80px"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#DFB791]">
                      {current.author}
                    </p>
                    <p className="font-mono text-xs text-[#F6EFE6]/65">
                      {current.residence}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className={[
                  "h-1.5 rounded-[2px] transition-all",
                  idx === index ? "w-8 bg-[#DFB791]" : "w-3 bg-[#DFB791]/25",
                ].join(" ")}
              />
            ))}
          </div>
        </div>

        {/* Dedicated Video Testimonial Poster Frame */}
        <div className="lg:col-span-5">
          <div
            data-cursor="Play"
            className="brick-chamfer group relative aspect-[4/3] w-full overflow-hidden border border-[#DFB791]/25 bg-[#2A2625] transition-colors hover:border-[#DFB791]/60"
          >
            <MediaFrame
              slotId="HOME-TESTI-VIDEO"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="h-full w-full"
            />
            <div className="pointer-events-none absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#DFB791]/55 bg-[#1F1C1B]/85 text-[#DFB791] backdrop-blur-sm transition-transform group-hover:scale-105">
              <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
