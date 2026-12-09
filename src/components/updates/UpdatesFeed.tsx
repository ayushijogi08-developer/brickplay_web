"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { useImageManifest } from "@/components/providers/ImageManifestProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import { getStaticManifestSlot, resolveMediaSource } from "@/lib/imageManifest";
import { getProgressBadgeLabel, getStatusLabel } from "@/lib/projects";
import type { Project, ProjectStatus } from "@/types/project";
import { MOTION } from "@/lib/tokens";

const STATUS_GROUPS: {
  status: ProjectStatus;
  heading: string;
  description: string;
}[] = [
  {
    status: "ongoing",
    heading: "Ongoing Developments",
    description: "Active construction sites with stage-by-stage progress updates.",
  },
  {
    status: "upcoming",
    heading: "Upcoming Developments",
    description: "Launching soon and planned projects preparing for mobilization.",
  },
  {
    status: "completed",
    heading: "Completed Landmarks",
    description: "Delivered family residences and archival handover logs.",
  },
];

export function UpdatesFeed({ projects }: { projects: Project[] }) {
  const { t } = useLocale();
  const [selectedStatus, setSelectedStatus] = useState<"all" | ProjectStatus>("all");
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const manifestSlots = useImageManifest();

  const visibleProjects = useMemo(() => {
    return projects.filter((p) => {
      if (selectedStatus !== "all" && p.status !== selectedStatus) return false;
      if (selectedSlug !== "all" && p.slug !== selectedSlug) return false;
      return true;
    });
  }, [projects, selectedStatus, selectedSlug]);

  const groupedSections = useMemo(() => {
    return STATUS_GROUPS.map((group) => ({
      ...group,
      items: visibleProjects.filter((p) => p.status === group.status),
    })).filter((group) => group.items.length > 0);
  }, [visibleProjects]);

  return (
    <div className="space-y-10">
      {/* Status + Project Filter Controls */}
      <div className="space-y-4 border-b border-[#424041]/18 pb-6">
        <div
          role="tablist"
          aria-label="Filter updates by development status"
          className="flex flex-wrap items-center gap-2"
        >
          {(["all", "ongoing", "upcoming", "completed"] as const).map((st) => {
            const active = selectedStatus === st;
            const count =
              st === "all"
                ? projects.length
                : projects.filter((p) => p.status === st).length;
            return (
              <button
                key={st}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={[
                  "min-h-[44px] rounded-[4px] px-3.5 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "bg-[#824926] text-[#F6EFE6]"
                    : "border border-[#424041]/25 bg-[#EFE5D8] text-[#1F1C1B] hover:border-[#824926]",
                ].join(" ")}
              >
                {t.status[st]} ({count})
              </button>
            );
          })}
        </div>

        <div
          role="tablist"
          aria-label="Filter updates by project"
          className="flex flex-wrap gap-2"
        >
          <button
            role="tab"
            aria-selected={selectedSlug === "all"}
            type="button"
            onClick={() => setSelectedSlug("all")}
            className={[
              "min-h-[44px] rounded-[4px] px-4 py-2 text-xs font-semibold transition-colors",
              selectedSlug === "all"
                ? "bg-[#1F1C1B] text-[#DFB791]"
                : "border border-[#424041]/25 text-[#424041] hover:border-[#824926] hover:text-[#1F1C1B]",
            ].join(" ")}
          >
            All Projects ({projects.length})
          </button>

          {projects.map((p) => {
            const active = selectedSlug === p.slug;
            return (
              <button
                key={p.slug}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedSlug(p.slug)}
                className={[
                  "min-h-[44px] rounded-[4px] px-4 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "bg-[#1F1C1B] text-[#DFB791]"
                    : "border border-[#424041]/25 text-[#424041] hover:border-[#824926] hover:text-[#1F1C1B]",
                ].join(" ")}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Filter State */}
      {groupedSections.length === 0 && (
        <div className="rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-8 text-center space-y-3">
          <p className="type-h3 text-[#1F1C1B]">
            No site updates match this combination.
          </p>
          <p className="type-small text-[#424041]">
            Reset status or project filters to view all development logs.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedStatus("all");
              setSelectedSlug("all");
            }}
            className="rounded-[4px] bg-[#1F1C1B] px-5 py-2.5 text-xs font-semibold text-[#DFB791]"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Timeline Grouped by Status -> Project -> Stage/Month */}
      <motion.div layout className="space-y-16">
        <AnimatePresence mode="popLayout">
          {groupedSections.map((group) => (
            <motion.div
              key={group.status}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: MOTION.duration.base,
                ease: MOTION.ease.outExpo,
              }}
              className="space-y-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#424041]/18 pb-3">
                <div>
                  <p className="font-mono text-[13px] uppercase tracking-widest text-[#824926]">
                    {getStatusLabel(group.status)} ({group.items.length})
                  </p>
                  <h2 className="type-h2 text-[#1F1C1B]">{group.heading}</h2>
                </div>
                <p className="font-sans text-[13px] font-medium text-[#424041]">
                  {group.description}
                </p>
              </div>

              <div className="space-y-10">
                {group.items.map((project) => {
                  const updates =
                    project.timeline?.updates &&
                    project.timeline.updates.length > 0
                      ? project.timeline.updates
                      : project.updates;

                  return (
                    <section
                      key={project.slug}
                      aria-label={`${project.name} updates`}
                      className="rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-6 md:p-8 space-y-8"
                    >
                      {/* Project Group Header */}
                      <div className="flex flex-col justify-between gap-4 border-b border-[#424041]/15 pb-6 md:flex-row md:items-end">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="rounded-[2px] bg-[#1F1C1B] px-2.5 py-0.5 font-sans text-[13px] font-semibold tracking-wide text-[#DFB791]">
                              {getStatusLabel(project.status)}
                            </span>
                            <span className="font-sans text-[13px] font-medium text-[#824926]">
                              {getProgressBadgeLabel(project)}
                            </span>
                          </div>
                          <h3 className="type-h2 text-[#1F1C1B]">
                            {project.name}
                          </h3>
                          <p className="font-sans text-[13px] text-[#424041]">
                            {project.location}
                          </p>
                        </div>

                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-sans font-semibold text-xs text-[#824926] hover:underline"
                        >
                          <span>Project Details</span>
                          <ArrowUpRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>

                      {/* Stage & Monthly Updates Timeline inside Project */}
                      <ol className="relative space-y-8 border-l-2 border-[#9B613B]/30 pl-6 sm:pl-8">
                        {updates.map((upd) => (
                          <li key={upd.id} className="relative space-y-4">
                            <span
                              aria-hidden="true"
                              className="absolute -left-[1.95rem] top-1.5 h-3 w-3 rotate-45 border border-[#A6623A] bg-[#F6EFE6] sm:-left-[2.45rem]"
                            />
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="rounded-[2px] border border-[#824926]/40 bg-[#F6EFE6] px-2.5 py-0.5 font-mono text-xs font-medium text-[#824926]">
                                {upd.date}
                              </span>
                              {upd.stage && (
                                <span className="font-sans font-medium text-xs text-[#424041]">
                                  Stage: {upd.stage}
                                </span>
                              )}
                            </div>

                            <div className="space-y-1.5">
                              <h4 className="type-h3 text-[#1F1C1B]">
                                {upd.title}
                              </h4>
                              <p className="type-body text-[#424041]">
                                {upd.summary}
                              </p>
                            </div>

                            {/* Real Photo Set for Update (only renders slots with real photographs) */}
                            {(() => {
                              const updResolved = upd.image
                                ? resolveMediaSource(
                                    upd.image,
                                    upd.image.slotId
                                      ? manifestSlots[upd.image.slotId] ??
                                        getStaticManifestSlot(upd.image.slotId)
                                      : undefined
                                  ).src
                                : null;
                              const realGallery = project.gallery.filter((m) =>
                                Boolean(
                                  resolveMediaSource(
                                    m,
                                    m.slotId
                                      ? manifestSlots[m.slotId] ??
                                        getStaticManifestSlot(m.slotId)
                                      : undefined
                                  ).src
                                )
                              );
                              const shownGallery = realGallery.slice(
                                0,
                                updResolved ? 2 : 3
                              );
                              if (!updResolved && shownGallery.length === 0) {
                                return null;
                              }
                              return (
                                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                                  {upd.image && updResolved && (
                                    <div className="overflow-hidden rounded-[4px] border border-[#424041]/15 sm:col-span-2 lg:col-span-1">
                                      <div className="aspect-[16/10] w-full">
                                        <MediaFrame
                                          slotId={upd.image.slotId}
                                          asset={upd.image}
                                          tone="light"
                                          sizes="(max-width: 768px) 100vw, 33vw"
                                          className="h-full w-full"
                                        />
                                      </div>
                                    </div>
                                  )}
                                  {shownGallery.map((media, idx) => (
                                    <div
                                      key={`${upd.id}-photo-${idx}`}
                                      className="overflow-hidden rounded-[4px] border border-[#424041]/15"
                                    >
                                      <div className="aspect-[16/10] w-full">
                                        <MediaFrame
                                          slotId={media.slotId}
                                          asset={media}
                                          tone="light"
                                          sizes="(max-width: 768px) 100vw, 33vw"
                                          className="h-full w-full"
                                        />
                                      </div>
                                      {media.caption && (
                                        <p className="border-t border-[#424041]/10 bg-[#F6EFE6] px-3 py-2 font-mono text-[13px] text-[#424041]">
                                          {media.caption}
                                        </p>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              );
                            })()}
                          </li>
                        ))}
                      </ol>
                    </section>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
