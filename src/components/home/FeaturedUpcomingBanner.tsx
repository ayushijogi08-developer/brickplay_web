"use client";

import Link from "next/link";
import { ArrowUpRight, Sun, Compass } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import type { Project } from "@/types/project";

export function FeaturedUpcomingBanner({ project }: { project?: Project }) {
  if (!project) return null;

  return (
    <section
      aria-label="Featured Upcoming Project"
      className="surface-dark relative overflow-hidden border-y border-[#DFB791]/18"
    >
      <div className="site-container py-12 md:py-16 lg:min-h-[72vh] lg:max-h-[90vh] flex items-center">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Render Column */}
          <div className="lg:col-span-6">
            <RevealFrame
              variant="brick-clip"
              parallax
              className="brick-chamfer aspect-[4/3.6] max-h-[62vh] w-full border border-[#DFB791]/25 bg-[#2A2625]"
            >
              <MediaFrame
                slotId="HOME-FEATURED-01"
                asset={project.heroImage}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full"
              />
              <span className="absolute left-5 top-5 z-10 rounded-[2px] bg-[#DFB791] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1F1C1B]">
                Upcoming
              </span>
            </RevealFrame>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#B98760]">
                Featured Upcoming Launch
              </p>
              <SplitHeading
                as="h2"
                mode="chars"
                text={project.name}
                className="type-h1 text-[#F6EFE6]"
              />
              <FadeUpText delay={0.1}>
                <p className="font-display text-xl text-[#DFB791] md:text-2xl">
                  Premium 2BHK and 3BHK, Gorakshan Road, Akola
                </p>
              </FadeUpText>
            </div>

            <FadeUpText
              delay={0.16}
              className="grid grid-cols-1 gap-4 border-y border-[#DFB791]/18 py-5 sm:grid-cols-2"
            >
              <div className="flex items-start gap-3">
                <Sun
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB791]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#F6EFE6]">
                    First in Akola with 10 kW Solar
                  </p>
                  <p className="text-xs text-[#F6EFE6]/72">
                    10 kW for common areas plus 3–4 kW solar provision for
                    individual flats.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Compass
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB791]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#F6EFE6]">
                    775 &amp; 1240 sq.ft. Carpet
                  </p>
                  <p className="text-xs text-[#F6EFE6]/72">
                    Vastu-compliant floor plates on a 9 m wide road in Nityanand
                    Nagar.
                  </p>
                </div>
              </div>
            </FadeUpText>

            <FadeUpText delay={0.22} className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="View"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-3 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                >
                  <span>View Floor Plans &amp; Specs</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>
              <span className="font-mono text-xs text-[#F6EFE6]/60">
                {project.reraNumber}
              </span>
            </FadeUpText>
          </div>
        </div>
      </div>
    </section>
  );
}
