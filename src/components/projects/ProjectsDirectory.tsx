"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  Layers,
  MapPin,
  RotateCcw,
  Ruler,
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

/* ---------- Small reusable pieces ---------- */

interface FilterSelectProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  allLabel: string;
  options: string[];
}

function FilterSelect({
  label,
  value,
  onChange,
  allLabel,
  options,
}: FilterSelectProps) {
  const active = value !== "all";
  return (
    <label className="relative flex w-full min-w-0 lg:inline-flex lg:w-auto">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className={[
          "h-10 w-full min-w-0 cursor-pointer appearance-none truncate rounded-full border pl-3 pr-7 text-xs font-semibold lg:h-11 lg:w-auto lg:pl-4 lg:pr-10 lg:text-[13px] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6623A]/40",
          active
            ? "border-[#A6623A] bg-[#A6623A]/10 text-[#824926]"
            : "border-[#424041]/15 bg-white/70 text-[#1F1C1B] hover:border-[#A6623A]/60 hover:bg-white",
        ].join(" ")}
      >
        <option value="all">{allLabel}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className={[
          "pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 lg:right-3.5 lg:h-4 lg:w-4 -translate-y-1/2",
          active ? "text-[#824926]" : "text-[#424041]/70",
        ].join(" ")}
      />
    </label>
  );
}

function HeroStat({
  value,
  label,
  dotClass,
}: {
  value: number;
  label: string;
  dotClass: string;
}) {
  return (
    <div className="flex flex-col gap-1 px-3 first:pl-0 last:pr-0 sm:gap-1.5 sm:px-5">
      <span className="font-display text-2xl font-medium leading-none text-[#F6EFE6] sm:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="inline-flex items-center gap-1.5 text-xs text-[#F6EFE6]/65 sm:gap-2 sm:text-[13px]">
        <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
        {label}
      </span>
    </div>
  );
}

/* ---------- Main ---------- */

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const { t } = useLocale();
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
      {/* ================= HERO ================= */}
      <section className="surface-dark brick-grid-subtle relative overflow-hidden pb-8 pt-24 md:pb-20 md:pt-36">
        {/* ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#A6623A]/20 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#DFB791]/10 blur-[140px]"
        />

        <div className="site-container relative">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex items-center gap-2 font-mono text-xs text-[#DFB791]/80 md:mb-14"
          >
            <Link
              href="/"
              className="link-underline-draw inline-flex min-h-[44px] items-center transition-colors hover:text-[#DFB791]"
            >
              Home
            </Link>
            <span className="text-[#DFB791]/40">/</span>
            <span className="text-[#F6EFE6]">Projects</span>
          </nav>

          <div className="grid items-end gap-6 md:gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
            <div className="space-y-3 md:space-y-6">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#DFB791] sm:gap-3 sm:text-xs sm:tracking-[0.24em]">
                <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[#DFB791]/60 sm:w-10" />
                Bricksplay Developers Portfolio
                <span className="hidden text-[#DFB791]/40 sm:inline">•</span>
                <span className="hidden sm:inline">Akola, Maharashtra</span>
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
                <p className="text-sm leading-relaxed text-[#F6EFE6]/70 sm:text-base md:text-lg">
                  Explore completed landmarks, active developments, and upcoming
                  solar-ready residences across Akola — every listing powered
                  directly by our verified project registry.
                </p>
              </FadeUpText>
            </div>

            {/* Stats card */}
            <div className="relative lg:justify-self-end lg:w-full lg:max-w-[28rem]">
              <div className="relative overflow-hidden rounded-2xl border border-[#DFB791]/20 bg-gradient-to-br from-[#2E2927] to-[#1F1C1B] p-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DFB791]/60 to-transparent"
                />
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B98760]">
                    Total Developments
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB791]/25 px-3 py-1 font-mono text-[11px] text-[#DFB791]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    Akola
                  </span>
                </div>

                <div className="mt-3 flex items-end gap-3 sm:mt-5 sm:gap-4">
                  <span className="font-display text-5xl font-medium leading-[0.85] text-[#DFB791] sm:text-8xl">
                    {String(projects.length).padStart(2, "0")}
                  </span>
                  <span className="pb-0.5 text-xs leading-snug sm:pb-1 sm:text-sm text-[#F6EFE6]/60">
                    verified
                    <br />
                    residences
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 divide-x divide-[#DFB791]/15 border-t border-[#DFB791]/15 pt-4 sm:mt-6 sm:pt-5">
                  <HeroStat
                    value={statusCounts.upcoming}
                    label="Upcoming"
                    dotClass="bg-[#DFB791]"
                  />
                  <HeroStat
                    value={statusCounts.ongoing}
                    label="Ongoing"
                    dotClass="bg-[#A6623A] animate-pulse"
                  />
                  <HeroStat
                    value={statusCounts.completed}
                    label="Completed"
                    dotClass="bg-emerald-400/80"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* ================= DIRECTORY ================= */}
      <section className="surface-light relative pb-20 pt-6 md:pb-28 md:pt-14">
        <div className="site-container space-y-6 md:space-y-10">
          {/* Controls Panel */}
          <div className="rounded-2xl border border-[#424041]/10 bg-gradient-to-b from-white/80 to-[#F1E8DB] p-3 shadow-[0_20px_50px_-30px_rgba(66,40,20,0.35)] sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
              {/* Status Tabs */}
              <div
                role="tablist"
                aria-label="Filter projects by status"
                className="grid grid-cols-4 gap-1 rounded-full bg-[#424041]/[0.06] p-1 lg:flex lg:flex-wrap lg:items-center lg:gap-1.5 lg:p-1.5"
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
                        "relative inline-flex min-h-[36px] min-w-0 items-center justify-center gap-1 rounded-full px-1 text-[11px] font-semibold sm:text-xs lg:min-h-[40px] lg:gap-2 lg:px-4 lg:text-[13px] transition-colors duration-300",
                        active
                          ? "text-[#F6EFE6]"
                          : "text-[#1F1C1B]/75 hover:text-[#1F1C1B]",
                      ].join(" ")}
                    >
                      {active && (
                        <motion.span
                          layoutId="projects-status-pill"
                          transition={{
                            duration: MOTION.duration.base,
                            ease: MOTION.ease.outExpo,
                          }}
                          className="absolute inset-0 rounded-full bg-[#1F1C1B] shadow-[0_8px_20px_-8px_rgba(31,28,27,0.6)]"
                        />
                      )}
                      <span className="relative z-10 truncate">
                        {tab.value === "all" ? t.status.all : t.status[tab.value]}
                      </span>
                      <span
                        className={[
                          "relative z-10 inline-flex min-w-[16px] justify-center rounded-full px-1 py-0.5 font-mono text-[10px] leading-none lg:min-w-[22px] lg:px-1.5 lg:text-[11px]",
                          active
                            ? "bg-[#DFB791]/25 text-[#DFB791]"
                            : "bg-[#424041]/10 text-[#424041]",
                        ].join(" ")}
                      >
                        {statusCounts[tab.value]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search */}
              <div className="relative w-full lg:max-w-sm">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B613B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  suppressHydrationWarning
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, locality, 2BHK, solar..."
                  aria-label="Search projects"
                  className="h-11 w-full rounded-full border border-[#424041]/15 bg-white/80 pl-11 pr-10 text-sm text-[#1F1C1B] shadow-inner shadow-black/[0.02] transition-all placeholder:text-[#424041]/60 focus:border-[#A6623A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#A6623A]/10 [&::-webkit-search-cancel-button]:appearance-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#424041]/10 text-[#424041] transition-colors hover:bg-[#424041]/20"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-2.5 border-t border-[#424041]/10 pt-3 lg:mt-4 lg:gap-3 lg:pt-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="grid grid-cols-3 gap-1.5 lg:flex lg:flex-wrap lg:items-center lg:gap-2.5">
                <div className="mr-1 hidden items-center lg:inline-flex gap-2 text-sm font-semibold text-[#824926]">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span>Refine</span>
                </div>

                <FilterSelect
                  label="Filter by BHK type"
                  value={bhkFilter}
                  onChange={setBhkFilter}
                  allLabel="All BHK"
                  options={bhkOptions}
                />
                <FilterSelect
                  label="Filter by floors"
                  value={floorsFilter}
                  onChange={setFloorsFilter}
                  allLabel="All Floors"
                  options={floorsOptions}
                />
                <FilterSelect
                  label="Filter by location"
                  value={locationFilter}
                  onChange={setLocationFilter}
                  allLabel="All Areas"
                  options={locationOptions}
                />

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="col-span-3 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#824926]/30 px-4 lg:h-11 text-[13px] font-semibold text-[#824926] transition-colors hover:bg-[#824926] hover:text-[#F6EFE6]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <p
                className="font-mono text-xs text-[#424041]/75"
                aria-live="polite"
              >
                Showing{" "}
                <span className="mx-0.5 rounded-full bg-[#1F1C1B] px-2 py-0.5 font-semibold text-[#DFB791]">
                  {filteredProjects.length}
                </span>{" "}
                of {projects.length} projects
              </p>
            </div>
          </div>

          {/* Grid / Empty state */}
          <LayoutGroup>
            {filteredProjects.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => {
                    const progress =
                      project.timeline?.progressPercent ??
                      project.progressPercent;
                    const hasProgress =
                      project.status === "ongoing" &&
                      typeof progress === "number";

                    return (
                      <motion.article
                        layout
                        key={project.slug}
                        initial={{ opacity: 0, scale: 0.96, y: 16 }}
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
                          className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#424041]/10 bg-white shadow-[0_16px_36px_-24px_rgba(66,40,20,0.4)] transition-all duration-500 hover:border-[#A6623A]/50 hover:shadow-[0_32px_60px_-28px_rgba(166,98,58,0.5)]"
                        >
                          {/* Thumbnail */}
                          <Link
                            href={`/projects/${project.slug}`}
                            aria-label={`View ${project.name}`}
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
                                imageClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                              />
                            </motion.div>

                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#1F1C1B]/60 to-transparent"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1F1C1B]/75 to-transparent"
                            />

                            <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
                              <StatusBadge
                                status={project.status}
                                className="!rounded-full"
                              />
                              {project.solar?.enabled && (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB791]/30 bg-[#1F1C1B]/80 px-3 py-1 text-[13px] font-medium text-[#DFB791] backdrop-blur-md">
                                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Solar</span>
                                </span>
                              )}
                            </div>

                            <div className="absolute inset-x-3 bottom-3 z-10 flex items-end justify-between gap-3">
                              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-[#F6EFE6] backdrop-blur-md">
                                {getProgressBadgeLabel(project)}
                              </span>
                              <span
                                aria-hidden="true"
                                className="inline-flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-[#DFB791] text-[#1F1C1B] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                              >
                                <ArrowUpRight className="h-5 w-5" />
                              </span>
                            </div>
                          </Link>

                          {/* Body */}
                          <div className="flex flex-1 flex-col p-4">
                            <div className="flex items-center justify-between gap-3">
                              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#824926]">
                                <Building2 className="h-4 w-4" aria-hidden="true" />
                                {getProjectCategoryType(project)}
                              </span>
                              {project.roadWidth && (
                                <span className="shrink-0 rounded-full bg-[#424041]/[0.07] px-2.5 py-1 text-xs font-medium text-[#424041]">
                                  {project.roadWidth}
                                </span>
                              )}
                            </div>

                            <motion.h2
                              layoutId={`project-title-${project.slug}`}
                              className="mt-2 font-serif text-2xl leading-tight tracking-tight text-[#1F1C1B] transition-colors group-hover:text-[#824926]"
                            >
                              <Link href={`/projects/${project.slug}`}>
                                {project.name}
                              </Link>
                            </motion.h2>

                            <p className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-[#424041]">
                              <MapPin
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#A6623A]"
                                aria-hidden="true"
                              />
                              <span className="line-clamp-1">{project.location}</span>
                            </p>

                            <p className="mt-2 text-[13px] leading-relaxed text-[#424041]/90 line-clamp-2">
                              {project.shortHighlight}
                            </p>

                            {project.factChips && project.factChips.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {project.factChips.map((chip) => (
                                  <span
                                    key={`${project.slug}-dir-${chip}`}
                                    className="rounded-full border border-[#A6623A]/20 bg-[#F6EFE6] px-2.5 py-0.5 text-xs font-medium text-[#5A3820]"
                                  >
                                    {chip}
                                  </span>
                                ))}
                              </div>
                            )}

                            {hasProgress && (
                              <div className="mt-3 space-y-1.5 rounded-lg border border-[#A6623A]/20 bg-[#F6EFE6] px-3 py-2">
                                <div className="flex items-center justify-between text-[13px] font-semibold">
                                  <span className="inline-flex items-center gap-1.5 text-[#424041]">
                                    <Layers className="h-3.5 w-3.5 text-[#A6623A]" aria-hidden="true" />
                                    Site Progress
                                  </span>
                                  <span className="text-[#824926]">
                                    {progress}% Complete
                                  </span>
                                </div>
                                <div
                                  role="progressbar"
                                  aria-valuenow={progress}
                                  aria-valuemin={0}
                                  aria-valuemax={100}
                                  aria-label={`${project.name} construction progress`}
                                  className="h-2 w-full overflow-hidden rounded-full bg-[#424041]/12"
                                >
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#A6623A] to-[#DFB791]"
                                    style={{
                                      width: `${Math.max(0, Math.min(100, progress ?? 0))}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            )}

                            <div className="mt-auto pt-4">
                              <div className="space-y-3 border-t border-[#424041]/10 pt-3">
                                <div className="flex items-center gap-2.5">
                                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#A6623A]/10 text-[#A6623A]">
                                    <Ruler className="h-4 w-4" aria-hidden="true" />
                                  </span>
                                  <div className="flex flex-col">
                                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#824926]">
                                      Carpet Area
                                    </span>
                                    <span className="text-[13px] font-semibold text-[#1F1C1B]">
                                      {getCarpetAreasSummary(project)}
                                    </span>
                                  </div>
                                </div>

                                <Link
                                  href={`/projects/${project.slug}`}
                                  className="inline-flex w-full items-center justify-between rounded-full bg-[#1F1C1B] py-2 pl-4 pr-2 text-[13px] font-semibold text-[#F6EFE6] transition-colors duration-300 group-hover:bg-[#A6623A] after:absolute after:inset-0 after:z-20 after:content-['']"
                                >
                                  <span>View Project Details</span>
                                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#DFB791] text-[#1F1C1B]">
                                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </TiltCard>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: MOTION.duration.base,
                  ease: MOTION.ease.outExpo,
                }}
                className="rounded-2xl border border-dashed border-[#9B613B]/40 bg-white/60 px-6 py-20 text-center"
              >
                <div className="mx-auto max-w-md space-y-5">
                  <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#9B613B]/25 bg-[#F6EFE6] text-[#A6623A]">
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
                      className="inline-flex items-center gap-2 rounded-full bg-[#1F1C1B] px-6 py-3 text-xs font-semibold text-[#DFB791] transition-colors hover:bg-[#424041]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset all filters</span>
                    </button>
                    <Link
                      href="/projects/anandam-2"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#424041]/25 px-5 py-3 text-xs font-semibold text-[#1F1C1B] transition-colors hover:border-[#A6623A] hover:text-[#A6623A]"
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