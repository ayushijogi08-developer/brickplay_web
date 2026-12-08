"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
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
  getProjectCategoryType,
  getProjectLocality,
} from "@/lib/projects";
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
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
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

  const typeOptions = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      set.add(getProjectCategoryType(p));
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
      if (
        typeFilter !== "all" &&
        getProjectCategoryType(project) !== typeFilter
      ) {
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
  }, [projects, statusFilter, typeFilter, locationFilter, searchQuery]);

  const hasActiveFilters =
    statusFilter !== "all" ||
    typeFilter !== "all" ||
    locationFilter !== "all" ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setStatusFilter("all");
    setTypeFilter("all");
    setLocationFilter("all");
    setSearchQuery("");
  };

  return (
    <>
      {/* Hero Band */}
      <section className="surface-dark brick-grid-subtle pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="site-container space-y-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-xs text-[#DFB791]/80"
          >
            <Link
              href="/"
              className="link-underline-draw hover:text-[#DFB791] transition-colors"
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
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#B98760]">
                  Total Developments
                </span>
                <span className="font-mono text-[11px] text-[#DFB791]">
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
      <section className="surface-light py-14 md:py-20">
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
                        "relative inline-flex items-center gap-2 rounded-[4px] px-3.5 py-2 text-xs font-semibold transition-colors",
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
                      <span className="relative z-10">{tab.label}</span>
                      <span
                        className={[
                          "relative z-10 rounded-[2px] px-1.5 py-0.5 font-mono text-[10px]",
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
                  className="w-full rounded-[4px] border border-[#424041]/25 bg-[#F6EFE6] py-2.5 pl-9 pr-9 text-sm text-[#1F1C1B] placeholder:text-[#424041]/55 focus:border-[#A6623A] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-[2px] p-1 text-[#424041]/70 hover:text-[#1F1C1B]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Second Row: Type & Location Dropdowns + Active Count */}
            <div className="flex flex-col gap-3 border-t border-[#424041]/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#9B613B]">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Refine</span>
                </div>

                {/* Type Filter */}
                <label className="inline-flex items-center gap-2 text-xs">
                  <span className="sr-only">Filter by property type</span>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    aria-label="Filter by type"
                    className="rounded-[4px] border border-[#424041]/22 bg-[#F6EFE6] px-3 py-2 text-xs font-medium text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
                  >
                    <option value="all">All Types</option>
                    {typeOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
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
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#A6623A]/35 px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#A6623A] transition-colors hover:bg-[#A6623A] hover:text-[#F6EFE6]"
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
                        className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] transition-colors duration-300 hover:border-[#A6623A]"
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

                          {/* Status Badge Overlay */}
                          <div className="absolute left-3.5 top-3.5 z-10 flex items-center gap-2">
                            <StatusBadge status={project.status} />
                            {project.solar?.enabled && (
                              <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#1F1C1B]/88 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#DFB791] backdrop-blur-sm">
                                <Sun className="h-3 w-3" aria-hidden="true" />
                                <span>Solar</span>
                              </span>
                            )}
                          </div>

                          {typeof project.progressPercent === "number" && (
                            <div className="absolute bottom-3 right-3 z-10 rounded-[2px] bg-[#1F1C1B]/85 px-2 py-0.5 font-mono text-[11px] text-[#DFB791] backdrop-blur-sm">
                              {project.progressPercent}% Progress
                            </div>
                          )}
                        </Link>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#9B613B]">
                                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                                {getProjectCategoryType(project)}
                              </span>
                              {project.roadWidth && (
                                <span className="font-mono text-[11px] text-[#424041]/75">
                                  {project.roadWidth}
                                </span>
                              )}
                            </div>

                            <motion.h2
                              layoutId={`project-title-${project.slug}`}
                              className="type-h3 text-[#1F1C1B] transition-colors group-hover:text-[#A6623A]"
                            >
                              <Link href={`/projects/${project.slug}`}>
                                {project.name}
                              </Link>
                            </motion.h2>

                            <p className="flex items-start gap-1.5 text-xs text-[#424041]/85">
                              <MapPin
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A6623A]"
                                aria-hidden="true"
                              />
                              <span>{project.location}</span>
                            </p>

                            <p className="type-small text-[#424041] line-clamp-3">
                              {project.shortHighlight}
                            </p>
                          </div>

                          <div className="mt-6 space-y-4 border-t border-[#424041]/14 pt-4">
                            <div className="flex items-baseline justify-between gap-2 text-xs">
                              <span className="font-mono uppercase tracking-wider text-[#9B613B]">
                                Carpet Area
                              </span>
                              <span className="text-right font-mono font-medium text-[#1F1C1B]">
                                {getCarpetAreasSummary(project)}
                              </span>
                            </div>

                            <Link
                              href={`/projects/${project.slug}`}
                              className="inline-flex w-full items-center justify-between rounded-[4px] bg-[#1F1C1B] px-4 py-2.5 text-xs font-semibold text-[#F6EFE6] transition-colors group-hover:bg-[#A6623A]"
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
