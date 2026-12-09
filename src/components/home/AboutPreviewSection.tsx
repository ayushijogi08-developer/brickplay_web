"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import { useLocale } from "@/components/providers/LocaleProvider";

export function AboutPreviewSection() {
  const { t } = useLocale();
  return (
    <section className="surface-dark py-12 md:py-16">
      <div className="site-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Narrative + Vision / Mission */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-4">
            <SplitHeading
              as="h2"
              mode="words"
              text={t.home.aboutHeading1}
              accentText={t.home.aboutHeading2}
              className="type-h1 text-[#F6EFE6]"
            />
            <FadeUpText delay={0.1}>
              <p className="type-body text-[#F6EFE6]/85">
                {t.home.aboutBody}
              </p>
            </FadeUpText>
          </div>

          <FadeUpText
            delay={0.18}
            className="grid grid-cols-1 gap-6 border-y border-[#DFB791]/18 py-5 sm:grid-cols-2"
          >
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-[#DFB791]">
                {t.home.visionTitle}
              </p>
              <p className="type-small text-[#F6EFE6]/85">
                {t.home.visionBody}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-[#DFB791]">
                {t.home.missionTitle}
              </p>
              <p className="type-small text-[#F6EFE6]/85">
                {t.home.missionBody}
              </p>
            </div>
          </FadeUpText>

          <FadeUpText delay={0.24}>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#DFB791] transition-colors hover:text-[#F6EFE6]"
            >
              <span className="link-underline-draw pb-0.5">
                {t.common.knowMore}
              </span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </FadeUpText>
        </div>

        {/* Right Column: 3-Image Collage (Studio/Finished, Blueprint, Site Masonry Craft) with Brick Clip-Path Reveals */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 items-end gap-4">
            {/* Completed-style Building */}
            <div className="col-span-7 space-y-2">
              <RevealFrame
                variant="brick-clip"
                parallax
                className="brick-chamfer aspect-[10/9] w-full border border-[#DFB791]/25"
              >
                <MediaFrame
                  slotId="HOME-ABOUT-01"
                  tone="dark"
                  sizes="(max-width: 1024px) 58vw, 28vw"
                  className="h-full w-full"
                  asset={{
                    slotId: "HOME-ABOUT-01",
                    src: null,
                    realSrc: "/images/home/about-preview.jpg",
                    sampleSrc: "/images/stock/exteriors/anandam-1-exterior.webp",
                    alt: "Delivered mid-rise residential building surrounded by trees",
                    caption: "Delivered Standards",
                    placeholderLabel: "Completed residential apartment building exterior",
                    isStandIn: true,
                  }}
                />
              </RevealFrame>
              <p className="text-[13px] font-medium text-[#DFB791]">
                01 • Delivered Residences
              </p>
            </div>

            {/* Blueprint Floor Plate */}
            <div className="col-span-5 space-y-2">
              <RevealFrame
                variant="brick-clip"
                className="brick-chamfer aspect-[5/6] w-full border border-[#DFB791]/25"
              >
                <MediaFrame
                  slotId="PROJ-A2-FLOORPLAN"
                  tone="dark"
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="h-full w-full"
                  asset={{
                    slotId: "PROJ-A2-FLOORPLAN",
                    src: "/images/projects/anandam-2/floorplan.webp",
                    alt: "Vastu-compliant residential blueprint floor plan",
                    caption: "Measured Blueprint",
                    placeholderLabel: "Measured architectural blueprint",
                  }}
                />
              </RevealFrame>
              <p className="text-[13px] font-medium text-[#DFB791]">
                02 • Vastu Floor Plan
              </p>
            </div>

            {/* Red Brick Masonry Craft */}
            <div className="col-span-11 col-start-2 space-y-2">
              <RevealFrame
                variant="brick-clip"
                parallax
                className="brick-chamfer aspect-[16/9] w-full border border-[#DFB791]/25"
              >
                <MediaFrame
                  slotId="HOME-WHY-01"
                  tone="dark"
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="h-full w-full"
                  asset={{
                    slotId: "HOME-WHY-01",
                    src: null,
                    realSrc: "/images/home/why-materials.jpg",
                    sampleSrc: "/images/stock/construction/brickwork-masonry.webp",
                    alt: "Red clay brick laying with mortar and masonry trowel on site",
                    caption: "Brick & Mortar Execution",
                    placeholderLabel: "Active red brick masonry execution on site",
                    isStandIn: true,
                  }}
                />
              </RevealFrame>
              <p className="text-[13px] font-medium text-[#DFB791]">
                03 • 1st-Class Red Brick Craft
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
