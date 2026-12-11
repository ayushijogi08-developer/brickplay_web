"use client";

import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { useImageManifest } from "@/components/providers/ImageManifestProvider";
import {
  getStaticManifestSlot,
  resolveMediaSource,
} from "@/lib/imageManifest";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/projects/ImageLightbox";
import type { MediaAsset } from "@/types/project";

interface ProjectGallerySectionProps {
  projectName: string;
  gallery: MediaAsset[];
}

const MASONRY_ASPECTS = [
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[1/1]",
  "aspect-[4/4.6]",
  "aspect-[16/11]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[4/3]",
];

export function ProjectGallerySection({
  projectName,
  gallery,
}: ProjectGallerySectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const manifestSlots = useImageManifest();

  const resolvedEntries = useMemo(() => {
    return (gallery || []).map((item) => {
      const slot = item.slotId
        ? manifestSlots[item.slotId] ?? getStaticManifestSlot(item.slotId)
        : undefined;
      const { src: resolvedSrc } = resolveMediaSource(item, slot);
      return { item, resolvedSrc };
    });
  }, [gallery, manifestSlots]);

  const realItems = useMemo<LightboxImageItem[]>(() => {
    return resolvedEntries
      .filter((entry): entry is { item: MediaAsset; resolvedSrc: string } =>
        Boolean(entry.resolvedSrc)
      )
      .map((entry) => ({
        src: entry.resolvedSrc,
        alt: entry.item.alt,
        caption: entry.item.caption || entry.item.placeholderLabel,
      }));
  }, [resolvedEntries]);

  if (!gallery || gallery.length === 0 || realItems.length === 0) return null;

  const openAssetInLightbox = (src: string) => {
    const idx = realItems.findIndex((item) => item.src === src);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  return (
    <section
      id="gallery"
      className="surface-dark py-8 md:py-24 border-t border-[#DFB791]/12"
    >
      <div className="site-container space-y-4 md:space-y-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-1 md:space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFB791] sm:text-xs sm:tracking-[0.2em]">
              Visual Archive &amp; Perspectives
            </p>
            <h2 className="font-display text-2xl leading-tight text-[#F6EFE6] sm:text-3xl md:text-4xl">
              {projectName} <span className="text-[#DFB791]">Gallery</span>
            </h2>
          </div>
          {realItems.length > 0 && (
            <p className="font-mono text-[11px] text-[#B98760] sm:text-xs">
              Click any photograph to open zoom lightbox
            </p>
          )}
        </div>

        {/* Masonry Layout */}
        <div className="columns-2 gap-2 space-y-2 sm:gap-5 sm:space-y-5 lg:columns-3">
          {resolvedEntries.map(({ item, resolvedSrc }, idx) => {
            const aspectClass =
              item.aspectRatio === "4:3"
                ? "aspect-[4/3]"
                : MASONRY_ASPECTS[idx % MASONRY_ASPECTS.length];
            return (
              <figure
                key={`${item.alt}-${idx}`}
                className="break-inside-avoid overflow-hidden rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]"
              >
                {resolvedSrc ? (
                  <button
                    type="button"
                    data-cursor="View"
                    onClick={() => openAssetInLightbox(resolvedSrc)}
                    aria-label={`Open ${item.caption || item.alt} in lightbox`}
                    className="group relative block w-full overflow-hidden text-left"
                  >
                    <MediaFrame
                      slotId={item.slotId}
                      asset={item}
                      tone="dark"
                      className={`w-full ${aspectClass}`}
                      imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <span className="absolute right-1.5 top-1.5 inline-flex h-6 w-6 sm:right-3 sm:top-3 sm:h-8 sm:w-8 items-center justify-center rounded-[4px] bg-[#1F1C1B]/80 text-[#DFB791] opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                ) : (
                  <MediaFrame
                    slotId={item.slotId}
                    asset={item}
                    tone="dark"
                    className={`w-full ${aspectClass}`}
                  />
                )}

                {(item.caption || item.placeholderLabel) && (
                  <figcaption className="line-clamp-2 border-t border-[#DFB791]/12 px-2 py-1.5 text-[10px] leading-snug text-[#F6EFE6]/78 sm:line-clamp-none sm:px-4 sm:py-3 sm:text-xs sm:leading-relaxed">
                    {item.caption || item.placeholderLabel}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </div>

      <ImageLightbox
        items={realItems}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}