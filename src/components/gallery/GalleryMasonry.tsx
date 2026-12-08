"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import type { MediaAsset } from "@/types/project";
import { MOTION } from "@/lib/tokens";

export type GalleryCategory =
  | "Exteriors"
  | "Interiors"
  | "Site progress"
  | "Delivered homes";

interface GalleryEntry {
  id: string;
  slotId: string;
  projectName: string;
  projectSlug: string;
  category: GalleryCategory;
  aspect: string;
  asset: MediaAsset;
}

const CATEGORIES: ("All" | GalleryCategory)[] = [
  "All",
  "Exteriors",
  "Interiors",
  "Site progress",
  "Delivered homes",
];

const GALLERY_ITEMS: GalleryEntry[] = [
  {
    id: "g-anandam2-ext",
    slotId: "GAL-EXT-01",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Exteriors",
    aspect: "aspect-[4/4.3]",
    asset: {
      slotId: "GAL-EXT-01",
      src: "/images/projects/anandam-2/building.jpg",
      alt: "Anandam-2 exterior elevation at Gorakshan Road, Akola",
      caption: "Anandam-2 — Front elevation & brick cladding study",
      placeholderLabel: "Anandam-2 exterior elevation at Gorakshan Road, Akola",
    },
  },
  {
    id: "g-anandam2-iso",
    slotId: "GAL-INT-01",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Interiors",
    aspect: "aspect-[16/11]",
    asset: {
      slotId: "GAL-INT-01",
      src: "/images/projects/anandam-2/isometric.jpg",
      alt: "Anandam-2 3D isometric apartment interior planning",
      caption: "Anandam-2 — 3D isometric Vastu-compliant interior plate",
      placeholderLabel: "Anandam-2 3D isometric apartment interior planning",
    },
  },
  {
    id: "g-anandam1-deliv",
    slotId: "GAL-DEL-01",
    projectName: "Anandam-1",
    projectSlug: "anandam-1",
    category: "Delivered homes",
    aspect: "aspect-[3/4]",
    asset: {
      slotId: "GAL-DEL-01",
      src: null,
      alt: "Anandam-1 delivered residential building in Akola",
      caption: "Anandam-1 — Completed residential facade",
      placeholderLabel: "Anandam-1 delivered residential apartment facade in Akola",
    },
  },
  {
    id: "g-anandam2-plan",
    slotId: "GAL-INT-02",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Interiors",
    aspect: "aspect-[4/5]",
    asset: {
      slotId: "GAL-INT-02",
      src: "/images/projects/anandam-2/floorplan.jpg",
      alt: "Anandam-2 typical 2BHK and 3BHK floor plan",
      caption: "Anandam-2 — Typical Floor Plan (2BHK 775 & 3BHK 1240 sq.ft.)",
      placeholderLabel: "Anandam-2 typical 2BHK and 3BHK floor plan",
    },
  },
  {
    id: "g-ongoing-site1",
    slotId: "GAL-SITE-01",
    projectName: "EDIT: Ongoing Project",
    projectSlug: "ongoing-project-tbd",
    category: "Site progress",
    aspect: "aspect-[16/11]",
    asset: {
      slotId: "GAL-SITE-01",
      src: null,
      alt: "Active slab and RCC framework site progress",
      caption: "Ongoing Project — RCC frame & slab construction stage",
      placeholderLabel: "Active RCC frame and slab construction progress view",
    },
  },
  {
    id: "g-anandam1-lobby",
    slotId: "GAL-DEL-02",
    projectName: "Anandam-1",
    projectSlug: "anandam-1",
    category: "Delivered homes",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "GAL-DEL-02",
      src: null,
      alt: "Anandam-1 entrance lobby and vitrified finish",
      caption: "Anandam-1 — Ground lobby & granite lift frame",
      placeholderLabel: "Delivered entrance lobby with aesthetic tiles and granite lift frame",
    },
  },
  {
    id: "g-craft-brick",
    slotId: "GAL-SITE-02",
    projectName: "Bricksplay Standard",
    projectSlug: "anandam-2",
    category: "Site progress",
    aspect: "aspect-[4/4.4]",
    asset: {
      slotId: "GAL-SITE-02",
      src: null,
      alt: "Red Andura brick masonry on site",
      caption: "Material Craft — 1st class Red Andura brick masonry",
      placeholderLabel: "1st-class Red Andura brick masonry craft on site",
    },
  },
  {
    id: "g-upcoming-ext",
    slotId: "GAL-EXT-02",
    projectName: "EDIT: Upcoming Project",
    projectSlug: "upcoming-project-placeholder-4",
    category: "Exteriors",
    aspect: "aspect-[16/11]",
    asset: {
      slotId: "GAL-EXT-02",
      src: null,
      alt: "Upcoming Bricksplay exterior perspective",
      caption: "Future Pipeline — Architectural elevation study",
      placeholderLabel: "Upcoming residential project exterior architectural perspective",
    },
  },
  {
    id: "g-interior-sample",
    slotId: "GAL-INT-03",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Interiors",
    aspect: "aspect-[4/3]",
    asset: {
      slotId: "GAL-INT-03",
      src: null,
      alt: "Sample living hall and French balcony daylighting",
      caption: "Living & Dining — French full-height balcony daylight study",
      placeholderLabel: "Sample living room & French balcony daylighting interior view",
    },
  },
  {
    id: "g-ext-corner",
    slotId: "GAL-EXT-03",
    projectName: "EDIT: Completed Project 3",
    projectSlug: "completed-project-placeholder-6",
    category: "Exteriors",
    aspect: "aspect-[4/3]",
    asset: {
      slotId: "GAL-EXT-03",
      src: null,
      alt: "Corner street elevation with warm compound lighting",
      caption: "Corner Elevation — Warm dusk brick piers & compound lighting",
      placeholderLabel: "Corner street elevation with warm compound lighting at dusk",
    },
  },
  {
    id: "g-site-terrace",
    slotId: "GAL-SITE-03",
    projectName: "Bricksplay Standard",
    projectSlug: "ongoing-project-tbd",
    category: "Site progress",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "GAL-SITE-03",
      src: null,
      alt: "Terrace waterproofing brickbat and slab curing detail",
      caption: "Terrace Craft — Waterproofing brickbat & curing inspection",
      placeholderLabel: "Waterproofing brickbat & terrace slab curing detail",
    },
  },
  {
    id: "g-del-stair",
    slotId: "GAL-DEL-03",
    projectName: "EDIT: Completed Project 2",
    projectSlug: "completed-project-placeholder-5",
    category: "Delivered homes",
    aspect: "aspect-[4/3]",
    asset: {
      slotId: "GAL-DEL-03",
      src: null,
      alt: "Delivered building staircase with granite treads",
      caption: "Common Stairwell — Granite treads & glossy vitrified risers",
      placeholderLabel: "Delivered staircase with granite treads and glossy vitrified risers",
    },
  },
];

export function GalleryMasonry() {
  const [category, setCategory] = useState<"All" | GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = useMemo(() => {
    if (category === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  const close = useCallback(() => setActiveIndex(null), []);

  const prev = useCallback(() => {
    setActiveIndex((idx) => {
      if (idx === null) return null;
      return (idx - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const next = useCallback(() => {
    setActiveIndex((idx) => {
      if (idx === null) return null;
      return (idx + 1) % items.length;
    });
  }, [items.length]);

  // Keyboard navigation + body scroll lock for Lightbox
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div className="space-y-10">
        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap gap-2 border-b border-[#424041]/18 pb-6"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const count =
              cat === "All"
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === cat).length;

            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setActiveIndex(null);
                  setCategory(cat);
                }}
                className={[
                  "rounded-[4px] px-4 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "bg-[#1F1C1B] text-[#DFB791]"
                    : "border border-[#424041]/25 text-[#424041] hover:border-[#A6623A] hover:text-[#1F1C1B]",
                ].join(" ")}
              >
                <span>{cat}</span>
                <span className="ml-1.5 font-mono text-[10px] opacity-75">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Masonry Columns */}
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION.duration.base,
                ease: MOTION.ease.outExpo,
              }}
              onClick={() => setActiveIndex(idx)}
              data-cursor="View"
              className="group block w-full break-inside-avoid overflow-hidden rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] text-left transition-colors hover:border-[#A6623A]"
            >
              <div className={`relative w-full overflow-hidden ${item.aspect}`}>
                <MediaFrame
                  slotId={item.slotId}
                  asset={item.asset}
                  tone="light"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full"
                  imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 z-10 rounded-[2px] bg-[#1F1C1B]/88 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#DFB791]">
                  {item.category}
                </span>
              </div>
              <div className="p-4 space-y-1">
                <p className="font-mono text-[11px] text-[#9B613B]">
                  {item.projectName}
                </p>
                <p className="text-sm font-medium text-[#1F1C1B]">
                  {item.asset.caption || item.asset.placeholderLabel}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Screen Keyboard + Swipe Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.asset.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1F1C1B]/96 p-4 backdrop-blur-md sm:p-8"
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between gap-4 text-[#F6EFE6]">
              <div className="font-mono text-xs text-[#DFB791]">
                <span>
                  {(activeIndex ?? 0) + 1} / {items.length}
                </span>
                <span className="mx-2 text-[#DFB791]/40">•</span>
                <span>{activeItem.category}</span>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox (Escape)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#DFB791]/30 text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Swipeable Stage */}
            <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo (Left Arrow)"
                className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={activeItem.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) next();
                  else if (info.offset.x > 60) prev();
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: MOTION.duration.fast,
                  ease: MOTION.ease.outExpo,
                }}
                className="relative mx-auto flex h-[62vh] w-full max-w-4xl cursor-grab items-center justify-center active:cursor-grabbing sm:px-6"
              >
                <MediaFrame
                  slotId={activeItem.slotId}
                  asset={activeItem.asset}
                  objectFit="contain"
                  sizes="90vw"
                  className="h-full w-full rounded-[6px] border border-[#DFB791]/20 bg-[#141211]"
                />
              </motion.div>

              <button
                type="button"
                onClick={next}
                aria-label="Next photo (Right Arrow)"
                className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Lightbox Footer */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-[#DFB791]/18 pt-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#B98760]">
                  {activeItem.projectName}
                </p>
                <p className="text-sm text-[#F6EFE6]">
                  {activeItem.asset.caption || activeItem.asset.placeholderLabel}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 sm:hidden">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#DFB791]/30 text-[#F6EFE6]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#DFB791]/30 text-[#F6EFE6]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <Link
                  href={`/projects/${activeItem.projectSlug}`}
                  onClick={close}
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DFB791] px-4 py-2 text-xs font-semibold text-[#1F1C1B] hover:bg-[#B98760]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
