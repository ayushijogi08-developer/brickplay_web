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
      className="surface-dark relative flex min-h-[100svh] items-center overflow-hidden border-y border-[#DFB791]/18"
    >
      <div className="site-container py-20 md:py-24 flex items-center">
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
              <div className="absolute left-5 top-5 z-10 flex items-center gap-2">
                <StatusBadge status={project.status} />
                <span className="rounded-[3px] border border-[#DFB791]/35 bg-[#1F1C1B]/90 px-3 py-1 text-[13px] font-semibold text-[#DFB791] backdrop-blur-sm">
                  {progressLabel}
                </span>
              </div>
            </RevealFrame>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-[13px] uppercase tracking-widest text-[#DFB791]">
                {eyebrowText}
              </p>
              <SplitHeading
                as="h2"
                mode="chars"
                text={project.name}
                className="type-h1 text-[#F6EFE6]"
              />
              <FadeUpText delay={0.1}>
                <p className="font-display text-xl text-[#DFB791] md:text-2xl">
                  {t.home.featuredSubtitle}
                </p>
              </FadeUpText>
            </div>

            <FadeUpText
              delay={0.16}
              className="grid grid-cols-1 gap-4 border-y border-[#DFB791]/20 py-5 sm:grid-cols-2"
            >
              <div className="flex items-start gap-3">
                <Sun
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB791]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-base font-semibold text-[#F6EFE6]">
                    {t.home.featuredSolarTitle}
                  </p>
                  <p className="text-sm text-[#F6EFE6]/82">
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
                  <p className="text-base font-semibold text-[#F6EFE6]">
                    {t.home.featuredCarpetTitle}
                  </p>
                  <p className="text-sm text-[#F6EFE6]/82">
                    {t.home.featuredCarpetBody}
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
                  <span>{t.home.featuredCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>
              <span className="text-[13px] font-medium text-[#F6EFE6]/85">
                {reraDisplay}
              </span>
            </FadeUpText>
          </div>
        </div>
      </div>
    </section>
  );
}
