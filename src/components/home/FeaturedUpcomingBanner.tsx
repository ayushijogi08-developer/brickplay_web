"use client";

import Link from "next/link";
import { ArrowUpRight, Sun, Compass } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { getProgressBadgeLabel } from "@/lib/projects";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { Project } from "@/types/project";

export function FeaturedUpcomingBanner({ project }: { project?: Project }) {
  const { t } = useLocale();
  if (!project) return null;

  const reraDisplay =
    project.compliance?.reraNumber?.trim() ||
    project.reraNumber?.trim() ||
    t.projectFacts.reraPlaceholder;
  const progressLabel = getProgressBadgeLabel(project);
  const eyebrowText =
    project.status === "ongoing"
      ? t.home.featuredEyebrow
      : project.status === "completed"
        ? "Delivered Residential Landmark"
        : "Featured Upcoming Launch";

  return (
    <section
      aria-label={eyebrowText}
      className="surface-dark relative flex items-center overflow-hidden border-y border-[#DFB791]/18 lg:min-h-[100svh]"
    >
      <div className="site-container flex items-center py-10 md:py-20">
        <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Render Column */}
          <div className="lg:col-span-6">
            <RevealFrame
              variant="brick-clip"
              parallax
              className="brick-chamfer aspect-[16/10] max-h-[62vh] w-full lg:aspect-[4/3] border border-[#DFB791]/25 bg-[#2A2625]"
            >
              <MediaFrame
                slotId="HOME-FEATURED-01"
                asset={{
                  ...project.heroImage,
                  slotId: "HOME-FEATURED-01",
                  src: "/images/projects/anandam-2/facade-side.webp",
                  alt: "Anandam-2 angled side facade showing terracotta brick strips and recessed balconies",
                }}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1F1C1B]/60 to-transparent"
              />
              <div className="absolute left-3 top-3 z-10 flex items-center gap-2 sm:left-5 sm:top-5">
                <StatusBadge status={project.status} />
                <span className="rounded-[3px] border border-[#DFB791]/35 bg-[#1F1C1B]/90 px-3 py-1 text-[13px] font-semibold text-[#DFB791] backdrop-blur-sm">
                  {progressLabel}
                </span>
              </div>
            </RevealFrame>
          </div>

          {/* Info Column */}
          <div className="space-y-5 lg:col-span-6 lg:space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#DFB791]">
                {eyebrowText}
              </p>
              <SplitHeading
                as="h2"
                mode="chars"
                text={project.name}
                className="type-h1 text-[#F6EFE6]"
              />
              <FadeUpText delay={0.1}>
                <p className="font-display text-lg leading-snug text-[#DFB791] md:text-2xl">
                  {t.home.featuredSubtitle}
                </p>
              </FadeUpText>
            </div>

            <FadeUpText
              delay={0.16}
              className="grid grid-cols-1 gap-3.5 rounded-[6px] bg-[#F6EFE6]/[0.04] p-4 ring-1 ring-[#DFB791]/15 sm:grid-cols-2 sm:gap-4 sm:p-5"
            >
              <div className="flex items-start gap-3">
                <Sun
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB791]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[15px] font-semibold text-[#F6EFE6]">
                    {t.home.featuredSolarTitle}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-snug text-[#F6EFE6]/75 sm:text-sm">
                    {t.home.featuredSolarBody}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Compass
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB791]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[15px] font-semibold text-[#F6EFE6]">
                    {t.home.featuredCarpetTitle}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-snug text-[#F6EFE6]/75 sm:text-sm">
                    {t.home.featuredCarpetBody}
                  </p>
                </div>
              </div>
            </FadeUpText>

            <FadeUpText delay={0.22} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <MagneticButton className="w-full sm:w-auto">
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="View"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] px-5 text-sm sm:w-auto font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                >
                  <span>{t.home.featuredCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>
              <span className="text-center text-xs text-[#F6EFE6]/60 sm:text-left sm:text-[13px]">
                {reraDisplay}
              </span>
            </FadeUpText>
          </div>
        </div>
      </div>
    </section>
  );
}