"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { FilterPanel, FilterTabs } from "@/components/shared/FilterTabs";
import { useImageManifest } from "@/components/providers/ImageManifestProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import { getStaticManifestSlot, resolveMediaSource } from "@/lib/imageManifest";
import { getProgressBadgeLabel, getStatusLabel } from "@/lib/projects";
import type { MediaAsset, Project, ProjectStatus } from "@/types/project";
import { MOTION } from "@/lib/tokens";

const STATUS_GROUPS: {
  status: ProjectStatus;
  heading: string;
  description: string;
}[] = [
    {
      status: "ongoing",
      heading: "Ongoing developments",
      description: "Active sites with stage-by-stage progress.",
    },
    {
      status: "upcoming",
      heading: "Upcoming developments",
      description: "Launching soon and preparing for mobilisation.",
    },
    {
      status: "completed",
      heading: "Completed landmarks",
      description: "Delivered residences and handover records.",
    },
  ];

/** Hide scrollbars on horizontal scrollers while keeping them scrollable */
const NO_SCROLLBAR = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

export function UpdatesFeed({ projects }: { projects: Project[] }) {
  const { t } = useLocale();
  const [selectedStatus, setSelectedStatus] = useState<"all" | ProjectStatus>("all");
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const manifestSlots = useImageManifest();

  const resolveSrc = (m: MediaAsset) =>
    resolveMediaSource(
      m,
      m.slotId ? manifestSlots[m.slotId] ?? getStaticManifestSlot(m.slotId) : undefined
    ).src;

  // Project chips only show projects that match the chosen status
  const projectOptions = useMemo(
    () =>
      selectedStatus === "all"
        ? projects
        : projects.filter((p) => p.status === selectedStatus),
    [projects, selectedStatus]
  );

  const visibleProjects = useMemo(
    () =>
      projects.filter((p) => {
        if (selectedStatus !== "all" && p.status !== selectedStatus) return false;
        if (selectedSlug !== "all" && p.slug !== selectedSlug) return false;
        return true;
      }),
    [projects, selectedStatus, selectedSlug]
  );

  const groupedSections = useMemo(
    () =>
      STATUS_GROUPS.map((group) => ({
        ...group,
        items: visibleProjects.filter((p) => p.status === group.status),
      })).filter((group) => group.items.length > 0),
    [visibleProjects]
  );

  const changeStatus = (st: "all" | ProjectStatus) => {
    setSelectedStatus(st);
    // Clear a project choice that no longer fits the new status
    if (st !== "all" && selectedSlug !== "all") {
      const p = projects.find((x) => x.slug === selectedSlug);
      if (p && p.status !== st) setSelectedSlug("all");
    }
  };

  const resetFilters = () => {
    setSelectedStatus("all");
    setSelectedSlug("all");
  };

  return (
    <div className="space-y-8 md:space-y-12">
      {/* ───────── Filters (same look as Projects / Gallery) ───────── */}
      <FilterPanel>
        <FilterTabs
          ariaLabel="Filter by status"
          layoutId="updates-status-pill"
          value={selectedStatus}
          onChange={(v) => changeStatus(v as "all" | ProjectStatus)}
          items={(["all", "ongoing", "upcoming", "completed"] as const).map((st) => ({
            value: st,
            label: t.status[st],
            count:
              st === "all"
                ? projects.length
                : projects.filter((p) => p.status === st).length,
          }))}
        />
        <FilterTabs
          ariaLabel="Filter by project"
          layoutId="updates-project-pill"
          value={selectedSlug}
          onChange={setSelectedSlug}
          items={[
            { value: "all", label: "All projects" },
            ...projectOptions.map((p) => ({ value: p.slug, label: p.name })),
          ]}
        />
      </FilterPanel>

      {/* ───────── Empty state ───────── */}
      {groupedSections.length === 0 && (
        <div className="space-y-3 rounded-[6px] border border-dashed border-[#424041]/25 p-8 text-center">
          <p className="font-serif text-xl text-[#1F1C1B]">No updates for this filter</p>
          <p className="text-sm text-[#424041]">Choose another project or status, or show everything.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-[4px] bg-[#1F1C1B] px-5 py-2.5 text-sm font-semibold text-[#DFB791]"
          >
            Show all updates
          </button>
        </div>
      )}

      {/* ───────── Feed ───────── */}
      <AnimatePresence mode="popLayout" initial={false}>
        {groupedSections.map((group) => (
          <motion.div
            key={group.status}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION.duration.base, ease: MOTION.ease.outExpo }}
            className="space-y-5"
          >
            <header>
              <h2 className="font-serif text-2xl text-[#1F1C1B] md:text-3xl">
                {group.heading}{" "}
                <span className="align-middle font-sans text-sm font-medium text-[#824926]">
                  ({group.items.length})
                </span>
              </h2>
              <p className="mt-1 text-sm text-[#424041]">{group.description}</p>
            </header>

            <div className="space-y-6">
              {group.items.map((project) => {
                const updates =
                  project.timeline?.updates && project.timeline.updates.length > 0
                    ? project.timeline.updates
                    : project.updates;

                const realGallery =
                  project.status === "ongoing"
                    ? []
                    : project.gallery.filter((m) => Boolean(resolveSrc(m)));

                return (
                  <section
                    key={project.slug}
                    aria-label={`${project.name} updates`}
                    className="overflow-hidden rounded-[8px] border border-[#424041]/12 bg-[#EFE5D8]"
                  >
                    {/* Project header */}
                    <div className="flex items-start justify-between gap-3 border-b border-[#424041]/12 p-4 md:p-6">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-[3px] bg-[#1F1C1B] px-2 py-0.5 text-xs font-semibold text-[#DFB791]">
                            {getStatusLabel(project.status)}
                          </span>
                          <span className="text-xs font-medium text-[#824926]">
                            {getProgressBadgeLabel(project)}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-serif text-xl text-[#1F1C1B] md:text-2xl">
                          {project.name}
                        </h3>
                        <p className="mt-0.5 flex items-start gap-1 text-[13px] text-[#424041]">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A6623A]" aria-hidden="true" />
                          {project.location}
                        </p>
                      </div>
                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`View ${project.name}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-[4px] border border-[#424041]/20 px-2.5 py-1.5 text-xs font-semibold text-[#824926] transition-colors hover:border-[#824926] outline-none focus-visible:ring-2 focus-visible:ring-[#A6623A]"
                      >
                        <span className="hidden sm:inline">View project</span>
                        <span className="sm:hidden">View</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* Timeline */}
                    <ol className="relative px-4 py-5 md:px-6 md:py-6">
                      {/* the rail */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-6 left-[1.4rem] top-7 w-px bg-[#9B613B]/30 md:left-[1.9rem]"
                      />
                      {updates.map((upd, i) => {
                        const ownImg = upd.image && resolveSrc(upd.image) ? upd.image : null;
                        const photos = [
                          ...(ownImg ? [ownImg] : []),
                          ...realGallery.slice(0, ownImg ? 2 : 3),
                        ];
                        const isCurrent = upd.date?.toLowerCase().includes("current");

                        return (
                          <li key={upd.id} className={["relative pl-7 md:pl-9", i > 0 ? "mt-6 border-t border-[#424041]/10 pt-6" : ""].join(" ")}>
                            <span
                              aria-hidden="true"
                              className={[
                                "absolute left-[0.1rem] h-2.5 w-2.5 rotate-45 border md:left-[0.6rem]",
                                i > 0 ? "top-[1.85rem]" : "top-[0.35rem]",
                                isCurrent ? "border-[#A6623A] bg-[#A6623A]" : "border-[#A6623A] bg-[#EFE5D8]",
                              ].join(" ")}
                            />

                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                              <time className="font-semibold text-[#824926]">{upd.date}</time>
                              {upd.stage && (
                                <span className="rounded-full bg-[#424041]/8 px-2 py-0.5 font-medium text-[#424041]">
                                  {upd.stage}
                                </span>
                              )}
                            </div>

                            <h4 className="mt-1.5 font-serif text-lg leading-snug text-[#1F1C1B] md:text-xl">
                              {upd.title}
                            </h4>
                            <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-[#424041]">
                              {upd.summary}
                            </p>

                            {/* Photos: one image = compact banner; several = swipeable strip */}
                            {photos.length === 1 && (
                              <figure className="mt-3 max-w-xl">
                                <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] bg-[#2A2625]">
                                  <MediaFrame
                                    slotId={photos[0].slotId}
                                    asset={photos[0]}
                                    tone="light"
                                    sizes="(max-width: 768px) 90vw, 560px"
                                    className="absolute inset-0 h-full w-full"
                                  />
                                </div>
                                {(photos[0].caption || photos[0].alt) && (
                                  <figcaption className="mt-1.5 line-clamp-1 text-xs text-[#424041]/80">
                                    {photos[0].caption || photos[0].alt}
                                  </figcaption>
                                )}
                              </figure>
                            )}

                            {photos.length > 1 && (
                              <div
                                className={`-mr-4 mt-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pr-4 md:mr-0 md:grid md:grid-cols-3 md:pr-0 ${NO_SCROLLBAR}`}
                              >
                                {photos.map((media, idx) => (
                                  <figure key={`${upd.id}-photo-${idx}`} className="w-[72%] shrink-0 snap-start md:w-auto">
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#2A2625]">
                                      <MediaFrame
                                        slotId={media.slotId}
                                        asset={media}
                                        tone="light"
                                        sizes="(max-width: 768px) 70vw, 30vw"
                                        className="absolute inset-0 h-full w-full"
                                      />
                                    </div>
                                    <figcaption className="mt-1.5 line-clamp-1 text-xs text-[#424041]/80">
                                      {media.caption || media.alt || upd.title}
                                    </figcaption>
                                  </figure>
                                ))}
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                );
              })}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}