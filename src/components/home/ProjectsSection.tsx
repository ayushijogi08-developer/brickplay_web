"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { TiltCard } from "@/components/motion/TiltCard";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import { StatusBadge } from "@/components/projects/StatusBadge";
import type { Project, ProjectStatus } from "@/types/project";
import { MOTION } from "@/lib/tokens";

type FilterValue = "all" | ProjectStatus;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "upcoming", label: "Upcoming" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
];

function TiltProjectCard({
  project,
  featured = false,
  className = "",
}: {
  project: Project;
  featured?: boolean;
  className?: string;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: MOTION.duration.base, ease: MOTION.ease.outExpo }}
      className={className}
    >
      <TiltCard cursorLabel="View" className="h-full">
        <Link
          href={`/projects/${project.slug}`}
          className={[
            "group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] transition-colors hover:border-[#A6623A]",
            featured ? "lg:grid lg:grid-cols-12" : "",
          ].join(" ")}
        >
          {/* Image container with shared-element transition + reveal wipe */}
          <motion.div
            layoutId={`project-media-${project.slug}`}
            className={[
              "relative overflow-hidden bg-[#2A2625]",
              featured
                ? "aspect-[16/11] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
                : "aspect-[16/11]",
            ].join(" ")}
          >
            <RevealFrame variant="wipe" parallax className="h-full w-full">
              <MediaFrame
                asset={project.heroImage}
                tone="dark"
                sizes={
                  featured
                    ? "(max-width: 1024px) 100vw, 58vw"
                    : "(max-width: 768px) 100vw, 45vw"
                }
                className="h-full w-full"
                imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </RevealFrame>
            <div className="absolute left-4 top-4 z-10">
              <StatusBadge status={project.status} />
            </div>
          </motion.div>

          {/* Content */}
          <div
            className={[
              "flex flex-1 flex-col justify-between p-6 md:p-8",
              featured ? "lg:col-span-5 lg:p-10" : "",
            ].join(" ")}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#9B613B]">
                <span>{project.type}</span>
                <span>{project.progressPercent ?? 0}%</span>
              </div>

              <motion.h3
                layoutId={`project-title-${project.slug}`}
                className={[
                  "text-[#1F1C1B] transition-colors group-hover:text-[#A6623A]",
                  featured ? "type-h2" : "type-h3",
                ].join(" ")}
              >
                {project.name}
              </motion.h3>

              <p className="flex items-start gap-1.5 text-xs font-medium text-[#424041]/85">
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A6623A]"
                  aria-hidden="true"
                />
                <span>{project.location}</span>
              </p>

              <p className="type-small text-[#424041] line-clamp-2 pt-1">
                {project.shortHighlight}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#424041]/15 pt-4 text-xs font-semibold text-[#1F1C1B]">
              <span className="link-underline-draw font-mono uppercase tracking-wider text-[#A6623A]">
                View Project
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[#A6623A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.status === filter);
  }, [filter, projects]);

  const getGridSpan = (index: number, total: number) => {
    if (index === 0) return "lg:col-span-12";
    if (total === 2) return "lg:col-span-12";
    if (index === 1) return "lg:col-span-7";
    if (index === 2) return "lg:col-span-5";
    if (index === 3) return "lg:col-span-5";
    if (index === 4) return "lg:col-span-7";
    return "lg:col-span-12";
  };

  return (
    <section id="projects" className="surface-light py-24 md:py-32">
      <div className="site-container space-y-12">
        {/* Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#424041]/18 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <SplitHeading
              as="h2"
              mode="words"
              text="Our Developments"
              className="type-h1 text-[#1F1C1B]"
            />
            <FadeUpText delay={0.1}>
              <p className="type-body text-[#424041]">
                Completed homes, active sites, and upcoming residences across
                Akola—each planned from first principles.
              </p>
            </FadeUpText>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="flex flex-wrap gap-2"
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
                    "relative rounded-[4px] px-4 py-2 text-xs font-semibold transition-colors",
                    active
                      ? "text-[#DFB791]"
                      : "border border-[#424041]/25 bg-transparent text-[#424041] hover:border-[#A6623A] hover:text-[#1F1C1B]",
                  ].join(" ")}
                >
                  {active && (
                    <motion.span
                      layoutId="home-projects-filter-pill"
                      transition={{
                        duration: MOTION.duration.base,
                        ease: MOTION.ease.outExpo,
                      }}
                      className="absolute inset-0 rounded-[4px] bg-[#1F1C1B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span className="relative z-10 ml-1.5 font-mono text-[10px] opacity-75">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Varied Editorial Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <TiltProjectCard
                key={project.slug}
                project={project}
                featured={index === 0}
                className={getGridSpan(index, filtered.length)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="flex justify-end pt-2">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A6623A]"
          >
            <span className="link-underline-draw">
              Open full projects directory
            </span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
