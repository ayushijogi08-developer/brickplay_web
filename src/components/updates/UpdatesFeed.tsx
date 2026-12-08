"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import type { Project } from "@/types/project";
import { getStatusLabel } from "@/lib/projects";
import { MOTION } from "@/lib/tokens";

export function UpdatesFeed({ projects }: { projects: Project[] }) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  const visibleProjects = useMemo(() => {
    if (selectedSlug === "all") return projects;
    return projects.filter((p) => p.slug === selectedSlug);
  }, [projects, selectedSlug]);

  return (
    <div className="space-y-12">
      {/* Project Filter Strip */}
      <div
        role="tablist"
        aria-label="Filter updates by project"
        className="flex flex-wrap gap-2 border-b border-[#424041]/18 pb-6"
      >
        <button
          role="tab"
          aria-selected={selectedSlug === "all"}
          type="button"
          onClick={() => setSelectedSlug("all")}
          className={[
            "rounded-[4px] px-4 py-2 text-xs font-semibold transition-colors",
            selectedSlug === "all"
              ? "bg-[#1F1C1B] text-[#DFB791]"
              : "border border-[#424041]/25 text-[#424041] hover:border-[#A6623A] hover:text-[#1F1C1B]",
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
                "rounded-[4px] px-4 py-2 text-xs font-semibold transition-colors",
                active
                  ? "bg-[#1F1C1B] text-[#DFB791]"
                  : "border border-[#424041]/25 text-[#424041] hover:border-[#A6623A] hover:text-[#1F1C1B]",
              ].join(" ")}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Timeline Grouped by Project & Month */}
      <motion.div layout className="space-y-14">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.section
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: MOTION.duration.base,
                ease: MOTION.ease.outExpo,
              }}
              aria-label={`${project.name} updates`}
              className="rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-6 md:p-8 space-y-8"
            >
              {/* Project Group Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#424041]/15 pb-6 md:flex-row md:items-end">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-[2px] bg-[#1F1C1B] px-2.5 py-0.5 font-mono text-[11px] uppercase text-[#DFB791]">
                      {getStatusLabel(project.status)}
                    </span>
                    <span className="font-mono text-xs text-[#9B613B]">
                      {project.progressPercent}% Complete
                    </span>
                  </div>
                  <h2 className="type-h2 text-[#1F1C1B]">{project.name}</h2>
                  <p className="font-mono text-xs text-[#424041]/80">
                    {project.location}
                  </p>
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#A6623A] hover:underline"
                >
                  <span>Project Details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Monthly Updates Timeline inside Project */}
              <ol className="relative space-y-8 border-l-2 border-[#9B613B]/30 pl-6 sm:pl-8">
                {project.updates.map((upd) => (
                  <li key={upd.id} className="relative space-y-4">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[1.95rem] top-1.5 h-3 w-3 rotate-45 border border-[#A6623A] bg-[#F6EFE6] sm:-left-[2.45rem]"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-[2px] border border-[#9B613B]/35 bg-[#F6EFE6] px-2.5 py-0.5 font-mono text-xs font-medium text-[#9B613B]">
                        {upd.date}
                      </span>
                      {upd.stage && (
                        <span className="font-mono text-xs uppercase tracking-wider text-[#424041]">
                          Stage: {upd.stage}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="type-h3 text-[#1F1C1B]">{upd.title}</h3>
                      <p className="type-body text-[#424041]">{upd.summary}</p>
                    </div>

                    {/* Photo Set for Update */}
                    <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                      {upd.image && (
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
                      {project.gallery.slice(0, upd.image ? 2 : 3).map((media, idx) => (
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
                            <p className="border-t border-[#424041]/10 bg-[#F6EFE6] px-3 py-2 font-mono text-[11px] text-[#424041]">
                              {media.caption}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </motion.section>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
