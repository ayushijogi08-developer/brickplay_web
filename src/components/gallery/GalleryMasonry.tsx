"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { BlueprintRevealFrame } from "@/components/motion/BlueprintRevealFrame";
import { MediaFrame } from "@/components/shared/MediaFrame";
import type { MediaAsset } from "@/types/project";
import { MOTION } from "@/lib/tokens";

export type GalleryCategory =
  | "Exteriors"
  | "Interiors"
  | "Site Progress"
  | "Architectural Details"
  | "Blueprints & 3D"
  | "Documents";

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
  "Site Progress",
  "Architectural Details",
  "Blueprints & 3D",
  "Documents",
];

const GALLERY_ITEMS: GalleryEntry[] = [
  // Anandam-2 Real Brochure Assets (Zero Sample Badge)
  {
    id: "g-anandam2-ext",
    slotId: "PROJ-A2-HERO",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Exteriors",
    aspect: "aspect-[4/3.6]",
    asset: {
      slotId: "PROJ-A2-HERO",
      src: "/images/projects/anandam-2/building.webp",
      alt: "Anandam-2 full front facade architectural render at Gorakshan Road, Akola",
      caption: "Anandam-2 — Full front facade, stilt level & entrance compound",
      placeholderLabel: "Anandam-2 full exterior render",
    },
  },
  {
    id: "g-anandam2-iso",
    slotId: "PROJ-A2-ISOMETRIC",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Blueprints & 3D",
    aspect: "aspect-[16/11]",
    asset: {
      slotId: "PROJ-A2-ISOMETRIC",
      src: "/images/projects/anandam-2/isometric.webp",
      alt: "Anandam-2 3D isometric apartment interior planning",
      caption: "Anandam-2 — 3D isometric Vastu-compliant interior plate",
      placeholderLabel: "Anandam-2 3D isometric floor plate",
    },
  },
  {
    id: "g-anandam2-upper",
    slotId: "GAL-EXT-UPPER",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Exteriors",
    aspect: "aspect-[3/2]",
    asset: {
      slotId: "GAL-EXT-UPPER",
      src: "/images/projects/anandam-2/facade-upper.webp",
      alt: "Anandam-2 upper floors with recessed balconies and brick bands",
      caption: "Anandam-2 — Upper residential floors & terracotta facade rhythm",
      placeholderLabel: "Anandam-2 upper floors elevation",
    },
  },
  {
    id: "g-anandam2-plan",
    slotId: "PROJ-A2-FLOORPLAN",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Blueprints & 3D",
    aspect: "aspect-[4/5]",
    asset: {
      slotId: "PROJ-A2-FLOORPLAN",
      src: "/images/projects/anandam-2/floorplan.webp",
      alt: "Anandam-2 typical 2BHK and 3BHK floor plan extracted at 300 dpi",
      caption: "Anandam-2 — Typical Floor Plan (2BHK 770/775 & 3BHK 1,240 sq.ft.)",
      placeholderLabel: "Anandam-2 typical floor plan",
    },
  },
  {
    id: "g-anandam2-detail",
    slotId: "GAL-DETAIL-BALCONY",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Architectural Details",
    aspect: "aspect-[4/3]",
    asset: {
      slotId: "GAL-DETAIL-BALCONY",
      src: "/images/projects/anandam-2/detail-balcony-brick.webp",
      alt: "Close-up of Anandam-2 glass balcony railing, wood soffit, and brick band",
      caption: "Material Detail — Glass balcony railing, timber soffit & brick masonry",
      placeholderLabel: "Anandam-2 glass balcony and brick detail",
    },
  },
  {
    id: "g-anandam2-side",
    slotId: "GAL-EXT-SIDE",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Exteriors",
    aspect: "aspect-[3/4]",
    asset: {
      slotId: "GAL-EXT-SIDE",
      src: "/images/projects/anandam-2/facade-side.webp",
      alt: "Anandam-2 angled side facade showing vertical brick piers and balconies",
      caption: "Anandam-2 — Side elevation, cantilevered balconies & window rhythm",
      placeholderLabel: "Anandam-2 side facade view",
    },
  },
  {
    id: "g-anandam2-gate",
    slotId: "GAL-DETAIL-GATE",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Architectural Details",
    aspect: "aspect-[16/9]",
    asset: {
      slotId: "GAL-DETAIL-GATE",
      src: "/images/projects/anandam-2/entrance-gate.webp",
      alt: "Anandam-2 sliding entrance gate, stone cladding, and planter landscaping",
      caption: "Compound & Approach — Timber-slat sliding gate, planters & stilt entry",
      placeholderLabel: "Anandam-2 entrance gate and landscaping",
    },
  },
  {
    id: "g-anandam2-specs",
    slotId: "GAL-DOC-SPECS",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Documents",
    aspect: "aspect-[4/5]",
    asset: {
      slotId: "GAL-DOC-SPECS",
      src: "/images/projects/anandam-2/specifications.webp",
      alt: "Official Anandam-2 brochure specifications sheet",
      caption: "Official Brochure — Material & Construction Specifications Sheet",
      placeholderLabel: "Anandam-2 specifications document",
    },
  },
  // Curated Stand-In Photography (Exteriors, Interiors, Site Progress — Tagged "Sample photo")
  {
    id: "g-anandam1-hero",
    slotId: "PROJ-A1-HERO",
    projectName: "Anandam-1",
    projectSlug: "anandam-1",
    category: "Exteriors",
    aspect: "aspect-[5/4]",
    asset: {
      slotId: "PROJ-A1-HERO",
      src: "/images/projects/anandam-1/exterior.webp",
      realSrc: "/images/projects/anandam-1/exterior.webp",
      sampleSrc: "/images/stock/exteriors/anandam-1-exterior.webp",
      isStandIn: false,
      alt: "Anandam-1 completed residential and commercial building front elevation in Rautwadi, Akola",
      caption: "Anandam-1 — Completed front elevation & rooftop solar, Rautwadi",
      placeholderLabel: "Anandam-1 completed residential apartment building",
    },
  },
  {
    id: "g-anandam1-angle",
    slotId: "GAL-DEL-01",
    projectName: "Anandam-1",
    projectSlug: "anandam-1",
    category: "Exteriors",
    aspect: "aspect-[4/3]",
    asset: {
      slotId: "GAL-DEL-01",
      src: "/images/gallery/anandam-1-facade.webp",
      realSrc: "/images/gallery/anandam-1-facade.webp",
      sampleSrc: "/images/stock/exteriors/anandam-1-terracotta.webp",
      isStandIn: false,
      alt: "Anandam-1 angled perspective showing red brick exterior bands, side elevation, and rooftop solar array",
      caption: "Anandam-1 — Completed angled facade & side elevation",
      placeholderLabel: "Anandam-1 completed angled facade",
    },
  },
  {
    id: "g-anandam2-living",
    slotId: "GAL-INT-01",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Interiors",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "GAL-INT-01",
      src: null,
      realSrc: "/images/projects/anandam-2/interior-living.webp",
      sampleSrc: "/images/stock/interiors/living-room.webp",
      isStandIn: true,
      alt: "Sample interior photo: sunlit living room with vitrified flooring and balcony daylight",
      caption: "Sample Interior Reference — Airy Living & Dining Hall",
      placeholderLabel: "Sample finished living room interior",
    },
  },
  {
    id: "g-anandam2-kitchen",
    slotId: "GAL-INT-02",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Interiors",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "GAL-INT-02",
      src: null,
      realSrc: "/images/projects/anandam-2/interior-kitchen.webp",
      sampleSrc: "/images/stock/interiors/kitchen-granite.webp",
      isStandIn: true,
      alt: "Sample interior photo: granite kitchen platform and warm cabinetry",
      caption: "Sample Interior Reference — Granite Kitchen Platform",
      placeholderLabel: "Sample granite kitchen interior",
    },
  },
  {
    id: "g-anandam2-bedroom",
    slotId: "GAL-INT-03",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Interiors",
    aspect: "aspect-[4/3]",
    asset: {
      slotId: "GAL-INT-03",
      src: null,
      realSrc: "/images/projects/anandam-2/interior-bedroom.webp",
      sampleSrc: "/images/stock/interiors/bedroom-sunlit.webp",
      isStandIn: true,
      alt: "Sample interior photo: cross-ventilated sunlit bedroom",
      caption: "Sample Interior Reference — Sunlit Master Bedroom",
      placeholderLabel: "Sample sunlit master bedroom interior",
    },
  },
  {
    id: "g-anandam1-stair",
    slotId: "GAL-DEL-02",
    projectName: "Anandam-1",
    projectSlug: "anandam-1",
    category: "Interiors",
    aspect: "aspect-[3/4]",
    asset: {
      slotId: "GAL-DEL-02",
      src: null,
      realSrc: "/images/gallery/anandam-1-lobby.webp",
      sampleSrc: "/images/stock/interiors/staircase-lobby.webp",
      isStandIn: true,
      alt: "Sample photo: stone staircase treads and steel handrail in common lobby core",
      caption: "Anandam-1 — Common Staircase & Granite Tread Reference",
      placeholderLabel: "Common staircase and lobby reference",
    },
  },
  {
    id: "g-a2-excavation",
    slotId: "PROJ-A2-UPD-01",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Site Progress",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "PROJ-A2-UPD-01",
      src: null,
      realSrc: "/images/projects/anandam-2/update-01.webp",
      sampleSrc: "/images/stock/construction/excavation-foundation.webp",
      isStandIn: true,
      alt: "Sample construction photo: excavation and RCC column foundation work",
      caption: "Stage 01 Reference — Excavation & Heavy Footing Foundation",
      placeholderLabel: "Excavation and foundation stage",
    },
  },
  {
    id: "g-a2-rcc",
    slotId: "PROJ-A2-UPD-02",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Site Progress",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "PROJ-A2-UPD-02",
      src: null,
      realSrc: "/images/projects/anandam-2/update-02.webp",
      sampleSrc: "/images/stock/construction/rcc-frame-columns.webp",
      isStandIn: true,
      alt: "Sample construction photo: RCC columns and floor slab formwork",
      caption: "Stage 02 Reference — RCC Frame & Stilt Columns Progress",
      placeholderLabel: "RCC columns and formwork stage",
    },
  },
  {
    id: "g-a2-brick",
    slotId: "PROJ-A2-UPD-03",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Site Progress",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "PROJ-A2-UPD-03",
      src: null,
      realSrc: "/images/projects/anandam-2/update-03.webp",
      sampleSrc: "/images/stock/construction/brickwork-masonry.webp",
      isStandIn: true,
      alt: "Sample construction photo: Red clay brick wall masonry craft",
      caption: "Stage 03 Reference — 1st-Class Red Andura Brick Masonry",
      placeholderLabel: "Red Andura brickwork stage",
    },
  },
  {
    id: "g-a2-plaster",
    slotId: "PROJ-A2-UPD-04",
    projectName: "Anandam-2",
    projectSlug: "anandam-2",
    category: "Site Progress",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "PROJ-A2-UPD-04",
      src: null,
      realSrc: "/images/projects/anandam-2/update-04.webp",
      sampleSrc: "/images/stock/construction/plastering-trowel.webp",
      isStandIn: true,
      alt: "Sample construction photo: cement plastering trowel application on brickwork",
      caption: "Stage 04 Reference — Double-Coat Sand-Cement Plastering",
      placeholderLabel: "Plastering stage reference",
    },
  },
  {
    id: "g-a3-ext",
    slotId: "PROJ-A3-HERO",
    projectName: "Anandam-3",
    projectSlug: "anandam-3",
    category: "Exteriors",
    aspect: "aspect-[3/4]",
    asset: {
      slotId: "PROJ-A3-HERO",
      src: null,
      realSrc: "/images/projects/anandam-3/exterior.webp",
      sampleSrc: "/images/stock/exteriors/anandam-3-exterior.webp",
      isStandIn: true,
      alt: "Sample photo: modern white and timber multi-storey residential apartment building",
      caption: "Anandam-3 — Upcoming Modern Tower Aesthetic Reference",
      placeholderLabel: "Anandam-3 upcoming exterior reference",
    },
  },
  {
    id: "g-a3-balcony",
    slotId: "GAL-SITE-01",
    projectName: "Anandam-3",
    projectSlug: "anandam-3",
    category: "Architectural Details",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "GAL-SITE-01",
      src: null,
      realSrc: "/images/gallery/anandam-3-balconies.webp",
      sampleSrc: "/images/stock/exteriors/anandam-3-balconies.webp",
      isStandIn: true,
      alt: "Sample photo: modern glass-railed balconies across residential facade",
      caption: "Anandam-3 — Planned Glass-Railed Balcony Rhythm",
      placeholderLabel: "Anandam-3 glass balcony rhythm",
    },
  },
  {
    id: "g-a4-plot",
    slotId: "PROJ-A4-HERO",
    projectName: "Anandam-4",
    projectSlug: "anandam-4",
    category: "Exteriors",
    aspect: "aspect-[16/10]",
    asset: {
      slotId: "PROJ-A4-HERO",
      src: null,
      realSrc: "/images/projects/anandam-4/plot.webp",
      sampleSrc: "/images/stock/exteriors/anandam-4-plot.webp",
      isStandIn: true,
      alt: "Sample photo: graded residential site plot with aggregate base and perimeter wall",
      caption: "Anandam-4 — Site Preparation & Boundary Study (Civil Lines)",
      placeholderLabel: "Anandam-4 prepared site parcel",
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
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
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
                  "min-h-[40px] rounded-full px-4 py-2 text-[13px] font-semibold transition-colors",
                  active
                    ? "bg-[#1F1C1B] text-[#DFB791]"
                    : "border border-[#424041]/25 text-[#424041] hover:border-[#824926] hover:text-[#1F1C1B]",
                ].join(" ")}
              >
                <span>{cat}</span>
                <span className="ml-1.5 text-[13px] opacity-85">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Uniform Grid — equal card sizes, aligned rows */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => {
              const isFlat =
                item.category === "Documents" ||
                item.category === "Blueprints & 3D";
              const prefix = `${item.projectName} — `;
              const rawCaption =
                item.asset.caption || item.asset.placeholderLabel;
              const caption = rawCaption.startsWith(prefix)
                ? rawCaption.slice(prefix.length)
                : rawCaption;
              const imageClass = [
                "transition-transform duration-700 ease-out group-hover:scale-105",
                isFlat ? "p-2" : "",
              ].join(" ");

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: MOTION.duration.base,
                    ease: MOTION.ease.outExpo,
                  }}
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="View"
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] text-left transition-[border-color,box-shadow] hover:border-[#A6623A] hover:shadow-[0_10px_30px_-18px_rgba(31,28,27,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#824926]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6EFE6]">
                    {item.category === "Blueprints & 3D" ? (
                      <BlueprintRevealFrame className="h-full w-full">
                        <MediaFrame
                          slotId={item.slotId}
                          asset={item.asset}
                          tone="light"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="h-full w-full"
                          imageClassName={imageClass}
                          objectFit={isFlat ? "contain" : "cover"}
                        />
                      </BlueprintRevealFrame>
                    ) : (
                      <MediaFrame
                        slotId={item.slotId}
                        asset={item.asset}
                        tone="light"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="h-full w-full"
                        imageClassName={imageClass}
                        objectFit={isFlat ? "contain" : "cover"}
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1F1C1B]/45 to-transparent"
                    />
                    <span className="absolute left-3 top-3 z-10 rounded-[3px] border border-[#DFB791]/30 bg-[#1F1C1B]/88 px-2.5 py-0.5 text-xs font-medium text-[#DFB791]">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-1 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#824926]">
                      {item.projectName}
                    </p>
                    <p className="line-clamp-2 text-sm font-medium leading-snug text-[#1F1C1B]">
                      {caption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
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
                className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/30 text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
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
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/30 text-[#F6EFE6]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next photo"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/30 text-[#F6EFE6]"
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