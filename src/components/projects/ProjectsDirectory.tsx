"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sun,
  X,
} from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { TiltCard } from "@/components/motion/TiltCard";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import {
  getCarpetAreasSummary,
  getProgressBadgeLabel,
  getProjectCategoryType,
  getProjectLocality,
} from "@/lib/projects";
import { useLocale } from "@/components/providers/LocaleProvider";
import { MOTION } from "@/lib/tokens";
import type { Project, ProjectStatus } from "@/types/project";

interface ProjectsDirectoryProps {
  projects: Project[];
}

type StatusFilter = "all" | ProjectStatus;

const STATUS_TABS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "upcoming", label: "Upcoming" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
];

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const { t } = useLocale();
  const prefersReduced = useReducedMotion();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [bhkFilter, setBhkFilter] = useState<string>("all");
  const [floorsFilter, setFloorsFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const statusCounts = useMemo(() => {
    const counts: Record<StatusFilter, number> = {
      all: projects.length,
      upcoming: 0,
      ongoing: 0,
      completed: 0,
    };
    for (const p of projects) {
      counts[p.status] += 1;
    }
    return counts;
  }, [projects]);

  const bhkOptions = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      if (p.unitMix) {
        for (const mix of p.unitMix) set.add(mix.type);
      } else {
        for (const u of p.units) {
          if (u.type) set.add(u.type);
        }
      }
    }
    return Array.from(set).sort();
  }, [projects]);

  const floorsOptions = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      if (p.building?.floors) set.add(p.building.floors);
    }
    return Array.from(set);
  }, [projects]);

  const locationOptions = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      set.add(getProjectLocality(p));
    }
    return Array.from(set);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      if (statusFilter !== "all" && project.status !== statusFilter) {
        return false;
      }
      if (bhkFilter !== "all") {
        const hasBhk =
          project.unitMix?.some((m) => m.type === bhkFilter) ||
          project.units.some(
            (u) =>
              u.type === bhkFilter ||
              u.label.toUpperCase().includes(bhkFilter)
          );
        if (!hasBhk) return false;
      }
      if (floorsFilter !== "all" && project.building?.floors !== floorsFilter) {
        return false;
      }
      if (
        locationFilter !== "all" &&
        getProjectLocality(project) !== locationFilter
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          project.name,
          project.location,
          getProjectLocality(project),
          project.type,
          getProjectCategoryType(project),
          project.building?.floors ?? "",
          ...(project.factChips ?? []),
          project.shortHighlight,
          project.reraNumber,
          ...project.amenities,
          ...project.units.map((u) => `${u.label} ${u.carpetAreaSqFt}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [projects, statusFilter, bhkFilter, floorsFilter, locationFilter, searchQuery]);

  const hasActiveFilters =
    statusFilter !== "all" ||
    bhkFilter !== "all" ||
    floorsFilter !== "all" ||
    locationFilter !== "all" ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setStatusFilter("all");
    setBhkFilter("all");
    setFloorsFilter("all");
    setLocationFilter("all");
    setSearchQuery("");
  };

  return (
    <>
      {/* Hero Band */}
      <section className="surface-dark brick-grid-subtle pt-28 pb-12 md:pt-34 md:pb-16">
        <div className="site-container space-y-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-xs text-[#DFB791]/80"
          >
            <Link
              href="/"
              className="link-underline-draw inline-flex min-h-[44px] items-center px-1 hover:text-[#DFB791] transition-colors"
            >
              Home
            </Link>
            <span className="text-[#DFB791]/40">/</span>
            <span className="text-[#F6EFE6]">Projects</span>
          </nav>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="space-y-4 max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#DFB791]">
                Bricksplay Developers Portfolio • Akola, Maharashtra
              </p>
              <SplitHeading
                as="h1"
                mode="chars"
                immediate
                text="Our"
                accentText="Projects"
                className="type-display text-[#F6EFE6]"
              />
              <FadeUpText immediate delay={0.14}>
                <p className="type-body text-[#F6EFE6]/78">
                  Explore completed landmarks, active developments, and upcoming
                  solar-ready residences across Akola — every listing powered
                  directly by our verified project registry.
                </p>
              </FadeUpText>
            </div>

            {/* Project Count Readout */}
            <div className="shrink-0 rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]/85 p-5 sm:min-w-[260px]">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-sans font-medium text-[13px] text-[#B98760]">
                  Total Developments
                </span>
                <span className="font-mono text-[13px] text-[#DFB791]">
                  Akola
                </span>
              </div>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-display text-5xl font-medium text-[#DFB791]">
                  {String(projects.length).padStart(2, "0")}
                </span>
                <span className="text-xs text-[#F6EFE6]/75">
                  {statusCounts.upcoming} Upcoming • {statusCounts.ongoing}{" "}
                  Ongoing • {statusCounts.completed} Completed
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* Filter & Directory Band */}
      <section className="surface-light py-12 md:py-16">
        <div className="site-container space-y-10">
          {/* Controls Panel */}
          <div className="rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-5 sm:p-6 space-y-5">
            {/* Top Row: Status Pills + Search */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Status Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter projects by status"
                className="flex flex-wrap items-center gap-2"
              >
                {STATUS_TABS.map((tab) => {
                  const active = statusFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStatusFilter(tab.value)}
                      className={[
                        "relative inline-flex min-h-[44px] items-center gap-2 rounded-[4px] px-3.5 py-2 text-xs font-semibold transition-colors",
                        active
                          ? "text-[#F6EFE6]"
                          : "border border-[#424041]/20 bg-[#F6EFE6] text-[#1F1C1B] hover:border-[#A6623A]",
                      ].join(" ")}
                    >
                      {active && (
                        <motion.span
                          layoutId="projects-status-pill"
                          transition={{
                            duration: MOTION.duration.base,
                            ease: MOTION.ease.outExpo,
                          }}
                          className="absolute inset-0 rounded-[4px] bg-[#1F1C1B]"
                        />
                      )}
                      <span className="relative z-10">
                        {tab.value === "all" ? t.status.all : t.status[tab.value]}
                      </span>
                      <span
                        className={[
                          "relative z-10 rounded-[2px] px-1.5 py-0.5 font-mono text-[13px]",
                          active
                            ? "bg-[#DFB791]/20 text-[#DFB791]"
                            : "bg-[#424041]/10 text-[#424041]",
                        ].join(" ")}
                      >
                        {statusCounts[tab.value]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Box */}
              <div className="relative w-full lg:max-w-sm">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B613B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, locality, 2BHK, solar..."
                  aria-label="Search projects"
                  className="w-full rounded-[4px] border border-[#424041]/25 bg-[#F6EFE6] py-2.5 pl-9 pr-9 text-sm text-[#1F1C1B] placeholder:text-[#424041]/85 focus:border-[#A6623A] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-[2px] p-1 text-[#424041]/85 hover:text-[#1F1C1B]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Second Row: Type & Location Dropdowns + Active Count */}
            <div className="flex flex-col gap-3 border-t border-[#424041]/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#824926]">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Refine</span>
                </div>

                {/* BHK Type Filter */}
                <label className="inline-flex items-center gap-2 text-xs">
                  <span className="sr-only">Filter by BHK type</span>
                  <select
                    value={bhkFilter}
                    onChange={(e) => setBhkFilter(e.target.value)}
                    aria-label="Filter by BHK type"
                    className="rounded-[4px] border border-[#424041]/22 bg-[#F6EFE6] px-3 py-2 text-xs font-medium text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
                  >
                    <option value="all">All BHK Types</option>
                    {bhkOptions.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Floors Filter */}
                <label className="inline-flex items-center gap-2 text-xs">
                  <span className="sr-only">Filter by floors</span>
                  <select
                    value={floorsFilter}
                    onChange={(e) => setFloorsFilter(e.target.value)}
                    aria-label="Filter by floors"
                    className="rounded-[4px] border border-[#424041]/22 bg-[#F6EFE6] px-3 py-2 text-xs font-medium text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
                  >
                    <option value="all">All Floors</option>
                    {floorsOptions.map((fl) => (
                      <option key={fl} value={fl}>
                        {fl}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Location Filter */}
                <label className="inline-flex items-center gap-2 text-xs">
                  <span className="sr-only">Filter by location</span>
                  <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    aria-label="Filter by location"
                    className="rounded-[4px] border border-[#424041]/22 bg-[#F6EFE6] px-3 py-2 text-xs font-medium text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
                  >
                    <option value="all">All Locations</option>
                    {locationOptions.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </label>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#824926]/40 px-2.5 py-1.5 font-sans text-[13px] font-semibold text-[#824926] transition-colors hover:bg-[#824926] hover:text-[#F6EFE6]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <p className="font-mono text-xs text-[#424041]/80" aria-live="polite">
                Showing{" "}
                <span className="font-semibold text-[#1F1C1B]">
                  {filteredProjects.length}
                </span>{" "}
                of {projects.length} projects
              </p>
            </div>
          </div>

          {/* Animated Grid or Friendly Empty State */}
          <LayoutGroup>
            {filteredProjects.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <motion.article
                      layout
                      key={project.slug}
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -8 }}
                      transition={{
                        duration: MOTION.duration.base,
                        ease: MOTION.ease.outExpo,
                      }}
                      className="h-full"
                    >
                      <TiltCard
                        cursorLabel="View"
                        className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] transition-colors duration-300 hover:border-[#A6623A]"
                      >
                        {/* Thumbnail */}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="relative block aspect-[16/10] w-full overflow-hidden bg-[#2A2625]"
                        >
                          <motion.div
                            layoutId={`project-media-${project.slug}`}
                            className="h-full w-full"
                          >
                            <MediaFrame
                              asset={project.heroImage}
                              tone="light"
                              className="h-full w-full"
                              imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                          </motion.div>

                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1F1C1B]/55 to-transparent"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1F1C1B]/65 to-transparent"
                          />

                          {/* Status Badge Overlay */}
                          <div className="absolute left-3.5 top-3.5 z-10 flex items-center gap-2">
                            <StatusBadge status={project.status} />
                            {project.solar?.enabled && (
                              <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#DFB791]/30 bg-[#1F1C1B]/88 px-2.5 py-1 text-[13px] font-medium text-[#DFB791] backdrop-blur-sm">
                                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Solar</span>
                              </span>
                            )}
                          </div>

                          <div className="absolute bottom-3 left-3.5 z-10 rounded-[3px] border border-[#DFB791]/30 bg-[#1F1C1B]/88 px-2.5 py-1 text-[13px] font-medium text-[#F6EFE6] backdrop-blur-sm">
                            {getProgressBadgeLabel(project)}
                          </div>
                        </Link>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#824926]">
                                <Building2 className="h-4 w-4" aria-hidden="true" />
                                {getProjectCategoryType(project)}
                              </span>
                              {project.roadWidth && (
                                <span className="text-[13px] font-medium text-[#424041]">
                                  {project.roadWidth}
                                </span>
                              )}
                            </div>

                            <motion.h2
                              layoutId={`project-title-${project.slug}`}
                              className="type-h3 text-[#1F1C1B] transition-colors group-hover:text-[#824926]"
                            >
                              <Link href={`/projects/${project.slug}`}>
                                {project.name}
                              </Link>
                            </motion.h2>

                            <p className="flex items-start gap-1.5 text-sm font-medium text-[#424041]">
                              <MapPin
                                className="mt-1 h-4 w-4 shrink-0 text-[#824926]"
                                aria-hidden="true"
                              />
                              <span>{project.location}</span>
                            </p>

                            <p className="type-small text-[#424041] line-clamp-2">
                              {project.shortHighlight}
                            </p>

                            {project.factChips && project.factChips.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {project.factChips.map((chip, chipIdx) => (
                                  <motion.span
                                    key={`${project.slug}-dir-${chip}`}
                                    initial={
                                      prefersReduced
                                        ? false
                                        : { opacity: 0, y: 8 }
                                    }
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.25 }}
                                    transition={{
                                      delay: prefersReduced
                                        ? 0
                                        : chipIdx * 0.045,
                                      duration: MOTION.duration.fast,
                                      ease: MOTION.ease.outExpo,
                                    }}
                                    className="rounded-[4px] border border-[#424041]/20 bg-[#F6EFE6] px-2.5 py-1 text-[13px] font-medium text-[#1F1C1B]"
                                  >
                                    {chip}
                                  </motion.span>
                                ))}
                              </div>
                            )}

                            {/* Construction Progress Bar on Ongoing Projects */}
                            {project.status === "ongoing" &&
                              typeof (
                                project.timeline?.progressPercent ??
                                project.progressPercent
                              ) === "number" && (
                                <div className="space-y-1.5 rounded-[4px] border border-[#A6623A]/25 bg-[#F6EFE6] p-3">
                                  <div className="flex items-center justify-between text-[13px] font-semibold">
                                    <span className="text-[#424041]">
                                      Site Progress
                                    </span>
                                    <span className="text-[#824926]">
                                      {project.timeline?.progressPercent ??
                                        project.progressPercent}
                                      % Complete
                                    </span>
                                  </div>
                                  <div
                                    role="progressbar"
                                    aria-valuenow={
                                      project.timeline?.progressPercent ??
                                      project.progressPercent
                                    }
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-label={`${project.name} construction progress`}
                                    className="h-2 w-full overflow-hidden rounded-full bg-[#424041]/15"
                                  >
                                    <div
                                      className="h-full rounded-full bg-gradient-to-r from-[#A6623A] to-[#DFB791]"
                                      style={{
                                        width: `${Math.max(
                                          0,
                                          Math.min(
                                            100,
                                            project.timeline?.progressPercent ??
                                              project.progressPercent ??
                                              0
                                          )
                                        )}%`,
                                      }}
                                    />
                                  </div>
                                </div>
                              )}
                          </div>

                          <div className="mt-6 space-y-4 border-t border-[#424041]/15 pt-4">
                            <div className="flex items-baseline justify-between gap-2 text-[13px]">
                              <span className="font-medium text-[#824926]">
                                Carpet Area
                              </span>
                              <span className="text-right font-semibold text-[#1F1C1B]">
                                {getCarpetAreasSummary(project)}
                              </span>
                            </div>

                            <Link
                              href={`/projects/${project.slug}`}
                              className="inline-flex w-full items-center justify-between rounded-[4px] bg-[#1F1C1B] px-4 py-2.5 text-sm font-semibold text-[#F6EFE6] transition-colors group-hover:bg-[#A6623A]"
                            >
                              <span>View Project Details</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              /* Friendly Empty State */
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: MOTION.duration.base,
                  ease: MOTION.ease.outExpo,
                }}
                className="rounded-[6px] border border-dashed border-[#9B613B]/45 bg-[#EFE5D8] px-6 py-16 text-center"
              >
                <div className="mx-auto max-w-md space-y-5">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-[4px] border border-[#9B613B]/30 bg-[#F6EFE6] text-[#A6623A]">
                    <Search className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="type-h3 text-[#1F1C1B]">
                      No matching developments found
                    </h2>
                    <p className="type-small text-[#424041]">
                      We couldn&apos;t find a Bricksplay project matching your
                      current filter combination
                      {searchQuery ? ` for “${searchQuery}”` : ""}. Try clearing
                      your filters or explore our flagship Anandam-2 launch.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center gap-2 rounded-[4px] bg-[#1F1C1B] px-5 py-2.5 text-xs font-semibold text-[#DFB791] transition-colors hover:bg-[#424041]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset all filters</span>
                    </button>
                    <Link
                      href="/projects/anandam-2"
                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#424041]/25 px-4 py-2.5 text-xs font-semibold text-[#1F1C1B] transition-colors hover:border-[#A6623A] hover:text-[#A6623A]"
                    >
                      <span>Explore Anandam-2</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </LayoutGroup>
        </div>
      </section>
    </>
  );
}
