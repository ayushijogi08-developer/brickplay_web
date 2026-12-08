"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";

export function AboutPreviewSection() {
  return (
    <section className="surface-dark py-20 md:py-28">
      <div className="site-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Narrative + Vision / Mission */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <SplitHeading
              as="h2"
              mode="words"
              text="Built in Akola,"
              accentText="brick by honest brick."
              className="type-h1 text-[#F6EFE6]"
            />
            <FadeUpText delay={0.1}>
              <p className="type-body text-[#F6EFE6]/80">
                Bricksplay Developers is an Akola-based residential builder
                focused on calm, livable apartment communities. EDIT: Add
                founding year and founders&apos; background story here. From
                Anandam-1 to our newest solar-ready developments, we prioritize
                daylight, Vastu clarity, and sound structural engineering over
                loud facades.
              </p>
            </FadeUpText>
          </div>

          <FadeUpText
            delay={0.18}
            className="grid grid-cols-1 gap-6 border-y border-[#DFB791]/18 py-6 sm:grid-cols-2"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#DFB791]">
                Vision
              </p>
              <p className="type-small text-[#F6EFE6]/78">
                To set a dependable benchmark for sustainable, energy-wise
                urban living across Akola.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#DFB791]">
                Mission
              </p>
              <p className="type-small text-[#F6EFE6]/78">
                Deliver transparent documentation, first-class materials, and
                homes designed around real family routines.
              </p>
            </div>
          </FadeUpText>

          <FadeUpText delay={0.24}>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#DFB791] transition-colors hover:text-[#F6EFE6]"
            >
              <span className="link-underline-draw pb-0.5">
                Know more about us
              </span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </FadeUpText>
        </div>

        {/* Right Column: Brick-shaped Clip-path Reveal Image with Slow Inner Parallax */}
        <div className="lg:col-span-6">
          <RevealFrame
            variant="brick-clip"
            parallax
            className="brick-chamfer aspect-[4/4.3] w-full border border-[#DFB791]/20"
          >
            <MediaFrame
              slotId="HOME-ABOUT-01"
              tone="dark"
              className="h-full w-full"
              asset={{
                slotId: "HOME-ABOUT-01",
                src: null,
                alt: "Bricksplay Developers Akola studio and material craftsmanship",
                placeholderLabel:
                  "Bricksplay Developers Akola studio workspace or architectural site craftsmanship scene",
              }}
            />
          </RevealFrame>
        </div>
      </div>
    </section>
  );
}
