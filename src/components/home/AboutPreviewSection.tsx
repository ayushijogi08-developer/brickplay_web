"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import { useLocale } from "@/components/providers/LocaleProvider";

export function AboutPreviewSection() {
  const { t } = useLocale();
  const photos = [
    {
      label: "Delivered homes",
      sizes: "(max-width: 1024px) 33vw, 24vw",
      asset: {
        slotId: "HOME-ABOUT-01",
        src: "/images/home/about-building.webp",
        realSrc: "/images/home/about-building.webp",
        sampleSrc: "/images/stock/exteriors/anandam-1-exterior.webp",
        alt: "Anandam-1 completed apartment building in Rautwadi, Akola with red brick bands and rooftop solar",
        caption: "Delivered Standards — Anandam-1",
        placeholderLabel: "Completed Anandam-1 residential apartment building exterior",
        isStandIn: false,
      },
    },
    {
      label: "Vastu floor plans",
      sizes: "(max-width: 1024px) 33vw, 18vw",
      contain: true,
      asset: {
        slotId: "PROJ-A2-FLOORPLAN",
        src: "/images/projects/anandam-2/floorplan.webp",
        alt: "Vastu-compliant residential blueprint floor plan",
        caption: "Measured Blueprint",
        placeholderLabel: "Measured architectural blueprint",
      },
    },
    {
      label: "Red brick craft",
      sizes: "(max-width: 1024px) 33vw, 38vw",
      asset: {
        // Put your real photo at: public/images/home/brick-craft.jpg
        src: "/images/home/brick-craft.jpg",
        alt: "Skilled mason laying first-class red bricks at a Bricksplay site in Akola",
        caption: "1st-Class Red Brick Craft",
        placeholderLabel: "Real red brick masonry photo from a Bricksplay site",
        isStandIn: false,
      },
    },
  ];

  return (
    <section className="surface-dark py-12 md:py-24 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
      <div className="site-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Text */}
        <div className="space-y-5 lg:col-span-6">
          <SplitHeading
            as="h2"
            mode="words"
            text={t.home.aboutHeading1}
            accentText={t.home.aboutHeading2}
            className="type-h1 text-[#F6EFE6]"
          />
          <FadeUpText delay={0.1}>
            <p className="max-w-[60ch] text-[15px] leading-relaxed text-[#F6EFE6]/80 md:text-base">
              {t.home.aboutBody}
            </p>
          </FadeUpText>

          <FadeUpText
            delay={0.18}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {[
              [t.home.visionTitle, t.home.visionBody],
              [t.home.missionTitle, t.home.missionBody],
            ].map(([title, body]) => (
              <div key={title} className="border-l-2 border-[#A6623A] pl-3.5">
                <p className="text-sm font-semibold text-[#DFB791]">{title}</p>
                <p className="mt-1 text-sm leading-snug text-[#F6EFE6]/75">{body}</p>
              </div>
            ))}
          </FadeUpText>

          <Link
            href="/about"
            className="group hidden items-center gap-2 text-sm font-semibold text-[#DFB791] transition-colors hover:text-[#F6EFE6] lg:inline-flex"
          >
            <span className="link-underline-draw pb-0.5">{t.common.knowMore}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Photos: 3 even tiles in one row on phones; collage on desktop */}
        <div className="lg:col-span-6">
          <ul className="grid grid-cols-3 gap-2.5 lg:ml-auto lg:max-w-[460px] lg:grid-cols-12 lg:items-end lg:gap-3">
            {photos.map((ph, i) => (
              <li
                key={ph.label}
                className={[
                  "min-w-0",
                  i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : "lg:col-span-11 lg:col-start-2",
                ].join(" ")}
              >
                <RevealFrame
                  variant="brick-clip"
                  parallax={i !== 1}
                  className={[
                    "brick-chamfer w-full overflow-hidden border border-[#DFB791]/25",
                    ph.contain ? "bg-white" : "bg-[#2A2625]",
                    i === 0 ? "aspect-square lg:aspect-[4/3]" : i === 1 ? "aspect-square lg:aspect-[6/5]" : "aspect-square lg:aspect-[16/9]",
                  ].join(" ")}
                >
                  <MediaFrame
                    slotId={ph.asset.slotId}
                    tone="dark"
                    sizes={ph.sizes}
                    className="h-full w-full"
                    asset={ph.asset}
                  />
                </RevealFrame>
                <p className="mt-1.5 truncate text-xs font-medium text-[#DFB791] lg:text-[13px]">
                  {ph.label}
                </p>
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-[#DFB791]/35 text-sm font-semibold text-[#DFB791] transition-colors active:border-[#DFB791] lg:hidden"
          >
            {t.common.knowMore}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}