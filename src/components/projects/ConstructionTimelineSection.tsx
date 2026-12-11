"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Clock, Expand } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { SplitHeading } from "@/components/motion/SplitTextReveal";
import { useImageManifest } from "@/components/providers/ImageManifestProvider";
import {
  getStaticManifestSlot,
  resolveMediaSource,
} from "@/lib/imageManifest";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/projects/ImageLightbox";
import { MOTION } from "@/lib/tokens";
import type { ProjectStatus, ProjectUpdate } from "@/types/project";

gsap.registerPlugin(ScrollTrigger);

interface ConstructionTimelineSectionProps {
  projectName: string;
  status?: ProjectStatus;
  possessionDate?: string;
  progressPercent?: number;
  updates: ProjectUpdate[];
}

export function ConstructionTimelineSection({
  projectName,
  status,
  possessionDate,
  progressPercent,
  updates,
}: ConstructionTimelineSectionProps) {
  const [lightboxItems, setLightboxItems] = useState<LightboxImageItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const spineLineRef = useRef<SVGLineElement>(null);
  const manifestSlots = useImageManifest();

  const hasProgress = typeof progressPercent === "number";
  const hasUpdates = updates && updates.length > 0;

  useEffect(() => {
    if (!hasUpdates) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const container = timelineRef.current;
    const line = spineLineRef.current;
    if (!container || !line) return;

    const ctx = gsap.context(() => {
      const length = line.getTotalLength();
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });

      gsap.to(line, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top 72%",
          end: "bottom 78%",
          scrub: 0.6,
        },
      });
    }, container);

    return () => ctx.revert();
  }, [hasUpdates]);

  if (!hasProgress && !hasUpdates) return null;

  const pct = Math.max(0, Math.min(100, progressPercent ?? 0));

  const resolveUpdateSrc = (update: ProjectUpdate): string | null => {
    if (!update.image) return null;
    const slot = update.image.slotId
      ? manifestSlots[update.image.slotId] ??
      getStaticManifestSlot(update.image.slotId)
      : undefined;
    return resolveMediaSource(update.image, slot).src;
  };

  const openUpdatePhoto = (update: ProjectUpdate, resolvedSrc: string) => {
    if (!update.image) return;
    setLightboxItems([
      {
        src: resolvedSrc,
        alt: update.image.alt,
        caption: `${update.month || update.date} — ${update.title}`,
      },
    ]);
    setLightboxIndex(0);
  };

  return (
    <section
      id="construction-progress"
      className="surface-light py-5 md:py-6 border-t border-[#424041]/12"
    >
      <div className="site-container space-y-3 sm:space-y-5 lg:space-y-6">
        {/* Heading & Progress Bar */}
        <div className="grid grid-cols-1 gap-2.5 sm:gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#824926] sm:text-xs sm:tracking-[0.2em]">
              Site Transparency &amp; Monthly Logs
            </p>
            <SplitHeading
              as="h2"
              mode="words"
              text="Construction"
              accentText="Progress Timeline"
              accentClassName="text-[#824926]"
              className="font-display text-2xl leading-tight text-[#1F1C1B] sm:text-3xl lg:!text-4xl"
            />
          </div>

          {hasProgress &&
            (pct > 0 && status !== "upcoming" ? (
              <div className="lg:col-span-6 rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-3 space-y-2 sm:p-4 sm:space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-sans font-medium text-xs text-[#824926]">
                    {projectName} Overall Completion
                  </span>
                  <span className="font-display text-2xl font-medium text-[#1F1C1B]">
                    {pct}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${projectName} construction progress`}
                  className="h-3 w-full overflow-hidden rounded-[2px] bg-[#424041]/15"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: pct / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: MOTION.duration.editorial,
                      ease: MOTION.ease.outExpo,
                    }}
                    style={{ transformOrigin: "left center" }}
                    className="h-full w-full bg-gradient-to-r from-[#9B613B] via-[#A6623A] to-[#DFB791]"
                  />
                </div>
              </div>
            ) : (
              <div className="lg:col-span-6 rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-4 flex items-center justify-between gap-4">
                <span className="font-sans font-medium text-xs text-[#824926]">
                  {projectName} Schedule Status
                </span>
                <span className="rounded-[3px] bg-[#1F1C1B] px-3 py-1 font-sans font-medium text-xs font-semibold text-[#DFB791]">
                  {possessionDate?.toLowerCase().includes("planned")
                    ? "Planned"
                    : "Launching soon"}
                </span>
              </div>
            ))}
        </div>

        {/* Monthly Photo Timeline with SVG Line Drawing */}
        {hasUpdates && (
          <div ref={timelineRef} className="relative space-y-2.5 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
            {/* Animated SVG Line Drawing Spine */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-[11px] top-3 h-[calc(100%-24px)] w-4 md:hidden"
              preserveAspectRatio="none"
            >
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="100%"
                stroke="rgba(66,64,65,0.18)"
                strokeWidth="2"
              />
              <line
                ref={spineLineRef}
                x1="8"
                y1="0"
                x2="8"
                y2="100%"
                stroke="#A6623A"
                strokeWidth="2"
              />
            </svg>

            {updates.map((update, idx) => {
              const isCompleted =
                update.stage?.toLowerCase() === "completed";


              return (
                <div
                  key={update.id}
                  className="relative pl-8 md:pl-0"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-5 z-10 flex h-3.5 w-3.5 rotate-45 items-center justify-center border border-[#A6623A] bg-[#F6EFE6] md:hidden"
                  />

                  <div
                    className="h-full rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-3 space-y-2 sm:p-4 sm:space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#424041]/12 pb-2 sm:pb-3">
                      <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold text-[#824926] sm:text-xs">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{update.month || update.date}</span>
                      </span>
                      {update.stage && (
                        <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#1F1C1B] px-2 py-0.5 font-sans text-[11px] font-medium text-[#DFB791] sm:px-2.5 sm:text-[13px]">
                          {isCompleted ? (
                            <CheckCircle2
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          ) : (
                            <Clock className="h-3 w-3" aria-hidden="true" />
                          )}
                          <span>{update.stage}</span>
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 sm:space-y-2">
                      <h3 className="font-sans text-[15px] font-semibold leading-snug text-[#1F1C1B] sm:text-lg">{update.title}</h3>
                      <p className="line-clamp-3 text-[12px] leading-relaxed text-[#424041] sm:line-clamp-none sm:text-sm">
                        {update.summary}
                      </p>
                    </div>

                    {update.image && (() => {
                      const resolvedSrc = resolveUpdateSrc(update);
                      return resolvedSrc ? (
                        <button
                          type="button"
                          data-cursor="View"
                          onClick={() => openUpdatePhoto(update, resolvedSrc)}
                          className="group relative block w-full overflow-hidden rounded-[4px] border border-[#424041]/20 text-left"
                        >
                          <MediaFrame
                            slotId={update.image.slotId}
                            asset={update.image}
                            tone="light"
                            className="aspect-[21/9] w-full sm:aspect-[16/9]"
                            imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                            sizes="(max-width: 768px) 100vw, 45vw"
                          />
                          <span className="absolute right-2 top-2 inline-flex h-7 w-7 sm:right-2.5 sm:top-2.5 sm:h-8 sm:w-8 items-center justify-center rounded-[4px] bg-[#1F1C1B]/80 text-[#DFB791]">
                            <Expand className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </button>
                      ) : null;
                    })()}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ImageLightbox
        items={lightboxItems}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}