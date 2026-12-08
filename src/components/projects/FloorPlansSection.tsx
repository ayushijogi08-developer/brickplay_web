"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Compass, Layers, Maximize2, Ruler, ZoomIn } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { useImageSlot } from "@/components/providers/ImageManifestProvider";
import { WARM_BLUR_DATA_URL } from "@/lib/imageManifest";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/projects/ImageLightbox";
import { MOTION } from "@/lib/tokens";
import type {
  MediaAsset,
  ProjectFloorPlanMeta,
  ProjectUnit,
} from "@/types/project";

interface FloorPlansSectionProps {
  projectName: string;
  units: ProjectUnit[];
  floorPlanImage?: MediaAsset;
  isometricImage?: MediaAsset;
  floorPlanMeta?: ProjectFloorPlanMeta;
}

export function FloorPlansSection({
  projectName,
  units,
  floorPlanImage,
  isometricImage,
  floorPlanMeta,
}: FloorPlansSectionProps) {
  const [activeUnitId, setActiveUnitId] = useState<string>(units[0]?.id ?? "");
  const [lightboxItems, setLightboxItems] = useState<LightboxImageItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isometricRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const floorPlanSlot = useImageSlot(floorPlanImage?.slotId);
  const isometricSlot = useImageSlot(isometricImage?.slotId);

  const floorPlanSrc =
    floorPlanImage?.src ||
    (floorPlanSlot?.exists ? floorPlanSlot.publicPath : null);
  const isometricSrc =
    isometricImage?.src ||
    (isometricSlot?.exists ? isometricSlot.publicPath : null);

  const { scrollYProgress } = useScroll({
    target: isometricRef,
    offset: ["start end", "end start"],
  });

  const isoScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReduced ? [1, 1, 1] : [1, 1.1, 1.18]
  );

  const hasContent =
    units.length > 0 || Boolean(floorPlanImage) || Boolean(isometricImage);

  if (!hasContent) return null;

  const activeUnit =
    units.find((u) => u.id === activeUnitId) ?? units[0] ?? null;

  const openSingleLightbox = (asset: MediaAsset, resolvedSrc: string | null) => {
    if (!resolvedSrc) return;
    setLightboxItems([
      {
        src: resolvedSrc,
        alt: asset.alt,
        caption: asset.caption || asset.placeholderLabel,
      },
    ]);
    setLightboxIndex(0);
  };

  return (
    <section
      id="floor-plans"
      className="surface-dark py-16 md:py-24 border-t border-[#DFB791]/12"
    >
      <div className="site-container space-y-12">
        {/* Section Heading + Unit Toggle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DFB791]">
              Spatial Architecture &amp; Carpet Plans
            </p>
            <h2 className="type-h2 text-[#F6EFE6]">
              Floor Plans &amp;{" "}
              <span className="text-[#DFB791]">Room Dimensions</span>
            </h2>
            {floorPlanMeta?.wingNote && (
              <p className="type-small text-[#F6EFE6]/72">
                {floorPlanMeta.wingNote}
              </p>
            )}
          </div>

          {units.length > 0 && (
            <div
              role="tablist"
              aria-label="Select apartment configuration"
              className="inline-flex flex-wrap gap-2 rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625] p-1.5"
            >
              {units.map((unit) => {
                const isActive = activeUnit?.id === unit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveUnitId(unit.id)}
                    className={[
                      "relative rounded-[4px] px-4 py-2 text-xs font-semibold transition-colors",
                      isActive
                        ? "text-[#1F1C1B]"
                        : "text-[#F6EFE6]/80 hover:text-[#DFB791]",
                    ].join(" ")}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="floorplan-unit-pill"
                        transition={{
                          duration: MOTION.duration.base,
                          ease: MOTION.ease.outExpo,
                        }}
                        className="absolute inset-0 rounded-[4px] bg-[#DFB791]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span>{unit.label}</span>
                      <span
                        className={[
                          "font-mono text-[11px]",
                          isActive ? "text-[#1F1C1B]/75" : "text-[#B98760]",
                        ].join(" ")}
                      >
                        {unit.carpetAreaSqFt}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Unit Dimension Table + Floor Plan Image */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Animated Room-by-Room Dimension Table */}
          {activeUnit && (
            <div
              className={
                floorPlanImage
                  ? "lg:col-span-6 space-y-5"
                  : "lg:col-span-12 space-y-5"
              }
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeUnit.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: MOTION.duration.base,
                    ease: MOTION.ease.outExpo,
                  }}
                  className="rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]/90 p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#DFB791]/15 pb-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#B98760]">
                        Selected Configuration
                      </p>
                      <h3 className="type-h3 mt-1 text-[#F6EFE6]">
                        {activeUnit.label}
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DFB791] px-3 py-1 font-mono text-xs font-semibold text-[#1F1C1B]">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Carpet: {activeUnit.carpetAreaSqFt}</span>
                      </span>
                      {activeUnit.carpetNote && (
                        <p className="mt-1.5 font-mono text-[11px] text-[#DFB791]/75">
                          {activeUnit.carpetNote}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="type-small text-[#F6EFE6]/78">
                    {activeUnit.summary}
                  </p>

                  {/* Room-by-room animated table */}
                  <div className="overflow-hidden rounded-[4px] border border-[#DFB791]/15">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#DFB791]/15 bg-[#1F1C1B]/70 font-mono text-[11px] uppercase tracking-wider text-[#B98760]">
                          <th className="px-4 py-2.5">Room / Space</th>
                          <th className="px-4 py-2.5 text-right">
                            Dimensions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DFB791]/10">
                        {activeUnit.rooms.map((room, idx) => (
                          <motion.tr
                            key={`${activeUnit.id}-${room.room}`}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: Math.min(idx * 0.03, 0.3),
                              duration: 0.28,
                              ease: MOTION.ease.outExpo,
                            }}
                            className="transition-colors hover:bg-[#1F1C1B]/45"
                          >
                            <td className="px-4 py-2.5">
                              <span className="font-medium text-[#F6EFE6]">
                                {room.room}
                              </span>
                              {room.note && (
                                <span className="mt-0.5 block text-[11px] text-[#F6EFE6]/55">
                                  {room.note}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono text-[#DFB791] whitespace-nowrap">
                              {room.dimensions}
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Optional Floor Plate Meta */}
                  {floorPlanMeta && (
                    <div className="grid grid-cols-1 gap-3 border-t border-[#DFB791]/15 pt-4 sm:grid-cols-2">
                      {floorPlanMeta.commonLobby && (
                        <div className="flex items-start gap-2 text-xs">
                          <Ruler
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B98760]"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block font-mono text-[10px] uppercase text-[#B98760]">
                              Common Lobby
                            </span>
                            <span className="font-mono text-[#F6EFE6]/85">
                              {floorPlanMeta.commonLobby}
                            </span>
                          </div>
                        </div>
                      )}
                      {floorPlanMeta.liftSize && (
                        <div className="flex items-start gap-2 text-xs">
                          <Layers
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B98760]"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block font-mono text-[10px] uppercase text-[#B98760]">
                              Elevator Shaft
                            </span>
                            <span className="font-mono text-[#F6EFE6]/85">
                              {floorPlanMeta.liftSize}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* Right: Floor Plan Image with Zoom Lightbox */}
          {floorPlanImage && (
            <div
              className={
                activeUnit ? "lg:col-span-6 space-y-3" : "lg:col-span-12 space-y-3"
              }
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs uppercase tracking-wider text-[#DFB791]">
                  Typical Floor Plan
                </p>
                {floorPlanMeta?.roadOrientation && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F6EFE6]/70">
                    <Compass className="h-3.5 w-3.5 text-[#B98760]" aria-hidden="true" />
                    <span>{floorPlanMeta.roadOrientation}</span>
                  </span>
                )}
              </div>

              {floorPlanSrc ? (
                <button
                  type="button"
                  onClick={() => openSingleLightbox(floorPlanImage, floorPlanSrc)}
                  aria-label={`Open ${projectName} typical floor plan in zoom lightbox`}
                  className="group relative block w-full overflow-hidden rounded-[6px] border border-[#DFB791]/25 bg-[#F6EFE6] text-left transition-colors hover:border-[#DFB791]"
                >
                  <div className="relative aspect-[4/4.8] w-full">
                    <Image
                      src={floorPlanSrc}
                      alt={floorPlanImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      placeholder="blur"
                      blurDataURL={WARM_BLUR_DATA_URL}
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[#424041]/15 bg-[#EFE5D8] px-4 py-3 text-xs text-[#1F1C1B]">
                    <span className="truncate font-medium">
                      {floorPlanImage.caption || floorPlanImage.alt}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-[#1F1C1B] px-2.5 py-1 font-mono text-[11px] text-[#DFB791]">
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zoom Plan</span>
                    </span>
                  </div>
                </button>
              ) : (
                <MediaFrame
                  slotId={floorPlanImage.slotId}
                  asset={floorPlanImage}
                  tone="dark"
                  className="aspect-[4/3] w-full rounded-[6px]"
                />
              )}
            </div>
          )}
        </div>

        {/* 3D Isometric View with Scroll-Linked Slow Zoom */}
        {isometricImage && (
          <div className="space-y-4 border-t border-[#DFB791]/15 pt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B98760]">
                  3D Spatial Perspective
                </p>
                <h3 className="type-h3 text-[#F6EFE6]">
                  3D Isometric Floor Plate View
                </h3>
              </div>
              {isometricSrc && (
                <button
                  type="button"
                  onClick={() => openSingleLightbox(isometricImage, isometricSrc)}
                  className="inline-flex items-center gap-2 self-start rounded-[4px] border border-[#DFB791]/30 px-3.5 py-2 font-mono text-xs text-[#DFB791] transition-colors hover:bg-[#DFB791] hover:text-[#1F1C1B]"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect 3D Isometric</span>
                </button>
              )}
            </div>

            <div
              ref={isometricRef}
              className="overflow-hidden rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]"
            >
              {isometricSrc ? (
                <button
                  type="button"
                  onClick={() => openSingleLightbox(isometricImage, isometricSrc)}
                  aria-label="Inspect 3D isometric view in lightbox"
                  className="relative block aspect-[16/10] w-full overflow-hidden text-left cursor-zoom-in"
                >
                  <motion.div
                    style={{ scale: isoScale }}
                    className="relative h-full w-full will-change-transform"
                  >
                    <Image
                      src={isometricSrc}
                      alt={isometricImage.alt}
                      fill
                      sizes="(max-width: 1280px) 100vw, 1280px"
                      placeholder="blur"
                      blurDataURL={WARM_BLUR_DATA_URL}
                      className="object-cover object-center"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F1C1B]/85 via-[#1F1C1B]/30 to-transparent px-5 py-4">
                    <p className="font-mono text-xs text-[#DFB791]">
                      {isometricImage.caption || isometricImage.alt}
                    </p>
                  </div>
                </button>
              ) : (
                <MediaFrame
                  slotId={isometricImage.slotId}
                  asset={isometricImage}
                  tone="dark"
                  className="aspect-[16/9] w-full"
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <ImageLightbox
        items={lightboxItems}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
