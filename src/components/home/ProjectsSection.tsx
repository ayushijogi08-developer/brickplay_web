"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { TiltCard } from "@/components/motion/TiltCard";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { getProgressBadgeLabel } from "@/lib/projects";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { Project, ProjectStatus } from "@/types/project";
import { MOTION } from "@/lib/tokens";

type FilterValue = "all" | ProjectStatus;

const FILTERS: { value: FilterValue }[] = [
  { value: "all" },
  { value: "ongoing" },
  { value: "upcoming" },
  { value: "completed" },
];

function TiltProjectCard({ project }: { project: Project }) {
  const { t } = useLocale();
  const chips = project.factChips ?? [project.type];
  const prefersReduced = useReducedMotion();
  const progressValue =
    project.timeline?.progressPercent ?? project.progressPercent;
  const showProgressBar =
    project.status === "ongoing" && typeof progressValue === "number";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: MOTION.duration.base, ease: MOTION.ease.outExpo }}
      className="h-full w-[84%] shrink-0 snap-start sm:w-[60%] md:w-auto"
    >
      <TiltCard cursorLabel="View" className="h-full">
        <Link
          href={`/projects/${project.slug}`}
          className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#424041]/12 bg-[#EFE5D8] shadow-[0_14px_34px_-26px_rgba(31,28,27,0.5)] transition-all duration-300 hover:border-[#A6623A]/60 hover:shadow-[0_24px_48px_-24px_rgba(31,28,27,0.55)]"
        >
          {/* 16:9 Image fills frame cleanly with edge scrims behind overlay badges */}
          <motion.div
            layoutId={`project-media-${project.slug}`}
            className="relative aspect-[16/10] w-full overflow-hidden bg-[#2A2625]"
          >
            <RevealFrame variant="wipe" parallax className="h-full w-full">
              <MediaFrame
                slotId={project.heroImage.slotId}
                asset={project.heroImage}
                tone="light"
                sizes="(max-width: 768px) 100vw, 48vw"
                className="h-full w-full"
                imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </RevealFrame>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1F1C1B]/55 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1F1C1B]/65 to-transparent"
            />
            <div className="absolute left-3.5 top-3.5 z-10">
              <StatusBadge status={project.status} />
            </div>
            <span className="absolute bottom-3 left-3.5 z-10 rounded-[3px] border border-[#DFB791]/30 bg-[#1F1C1B]/85 px-2.5 py-1 text-[13px] font-medium text-[#F6EFE6] backdrop-blur-sm">
              {getProgressBadgeLabel(project)}
            </span>
          </motion.div>

          {/* Compact Equal Card Content */}
          <div className="flex flex-1 flex-col justify-between gap-3 p-4 md:p-5">
            <div className="space-y-2">
              <motion.h3
                layoutId={`project-title-${project.slug}`}
                className="font-serif text-xl text-[#1F1C1B] md:text-2xl transition-colors group-hover:text-[#824926]"
              >
                {project.name}
              </motion.h3>

              <p className="flex items-start gap-1.5 text-sm font-medium text-[#424041]">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#824926]"
                  aria-hidden="true"
                />
                <span>{project.locality || project.location}</span>
              </p>

              {/* Fact Chips Row (Staggered Reveal, >= 13px) */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {chips.slice(0, 3).map((chip, chipIdx) => (
                  <motion.span
                    key={`${project.slug}-${chip}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      delay: prefersReduced ? 0 : chipIdx * 0.045,
                      duration: MOTION.duration.fast,
                      ease: MOTION.ease.outExpo,
                    }}
                    className="rounded-full bg-[#F6EFE6] px-2.5 py-0.5 text-xs md:px-3 md:py-1 md:text-[13px] font-medium text-[#424041] ring-1 ring-inset ring-[#424041]/10"
                  >
                    {chip}
                  </motion.span>
                ))}
              </div>

              {/* Construction Progress Bar on Ongoing Developments (Anandam-2) */}
              {showProgressBar && (
                <div className="space-y-1.5 pt-1.5">
                  <div className="flex items-center justify-between gap-3 whitespace-nowrap text-[13px] font-semibold">
                    <span className="text-[#424041]">{t.home.ongoingProgressLabel}</span>
                    <span className="text-[#824926]">{progressValue}% {t.home.completeLabel}</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={progressValue}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${project.name} construction progress ${progressValue} percent`}
                    className="h-2 w-full overflow-hidden rounded-full bg-[#424041]/15"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#A6623A] to-[#DFB791]"
                      style={{ width: `${Math.max(0, Math.min(100, progressValue))}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#424041]/12 pt-3 text-sm font-semibold text-[#1F1C1B]">
              <span className="link-underline-draw text-[#824926]">
                {t.common.viewProject}
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[#824926] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.article>
  );
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const { t } = useLocale();
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.status === filter);
  }, [filter, projects]);

  return (
    <section
      id="projects"
      className="surface-light py-12 md:py-16 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
    >
      <div className="site-container space-y-5">
        {/* Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#424041]/18 pb-4 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <SplitHeading
              as="h2"
              mode="words"
              text={t.home.projectsHeading}
              className="text-3xl font-serif leading-tight text-[#1F1C1B] md:text-5xl"
            />
            <FadeUpText delay={0.1}>
              <p className="max-w-xl text-sm text-[#424041] md:text-base">
                {t.home.projectsSubcopy}
              </p>
            </FadeUpText>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="flex gap-1 overflow-x-auto rounded-full border border-[#424041]/15 bg-[#EFE5D8] p-1 [scrollbar-width:none] lg:inline-flex [&::-webkit-scrollbar]:hidden"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.value;
              const count =
                tab.value === "all"
                  ? projects.length
                  : projects.filter((p) => p.status === tab.value).length;

              return (
                <button
                  key={tab.value}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.value)}
                  className={[
                    "relative inline-flex h-9 flex-1 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-3 text-[13px] font-semibold transition-colors",
                    active
                      ? "text-[#DFB791]"
                      : "text-[#424041] hover:text-[#824926]",
                  ].join(" ")}
                >
                  {active && (
                    <motion.span
                      layoutId="home-projects-filter-pill"
                      transition={{
                        duration: MOTION.duration.base,
                        ease: MOTION.ease.outExpo,
                      }}
                      className="absolute inset-0 rounded-full bg-[#1F1C1B]"
                    />
                  )}
                  <span className="relative z-10">{t.status[tab.value]}</span>
                  <span className="relative z-10 ml-1 text-xs tabular-nums opacity-70">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact 4-Col Desktop / 2-Col Tablet / 1-Col Mobile Grid */}
        <p className="text-xs text-[#424041]/70 md:hidden">Swipe to see more</p>
        <motion.div
          layout
          className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <TiltProjectCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="flex md:justify-end">
          <Link
            href="/projects"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[4px] border border-[#424041]/25 text-sm font-semibold text-[#1F1C1B] transition-colors hover:border-[#824926] md:h-auto md:w-auto md:border-0 md:text-[#824926]"
          >
            <span>View all projects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}