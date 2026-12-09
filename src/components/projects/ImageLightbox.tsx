"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { WARM_BLUR_DATA_URL } from "@/lib/imageManifest";
import { MOTION } from "@/lib/tokens";

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  items: LightboxImageItem[];
  initialIndex: number | null;
  onClose: () => void;
}

function LightboxDialog({
  items,
  initialIndex,
  onClose,
}: {
  items: LightboxImageItem[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);
  const [zoom, setZoom] = useState<number>(1);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && items.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % items.length);
        setZoom(1);
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
        setZoom(1);
      } else if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(2.75, +(z + 0.35).toFixed(2)));
      } else if (e.key === "-") {
        setZoom((z) => Math.max(1, +(z - 0.35).toFixed(2)));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [items.length, onClose]);

  const activeItem = items[currentIndex];
  if (!activeItem) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
    setZoom(1);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    setZoom(1);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.alt}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: MOTION.duration.fast }}
      className="fixed inset-0 z-50 flex flex-col bg-[#1F1C1B]/95 backdrop-blur-md text-[#F6EFE6]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#DFB791]/18 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <p className="truncate font-mono text-xs text-[#DFB791]">
            {items.length > 1 ? `${currentIndex + 1} / ${items.length} — ` : ""}
            {activeItem.caption || activeItem.alt}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.max(1, +(z - 0.35).toFixed(2)))
            }
            disabled={zoom <= 1}
            aria-label="Zoom out"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6] transition-colors hover:border-[#DFB791] disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-[3.2rem] text-center font-mono text-xs text-[#DFB791]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.min(2.75, +(z + 0.35).toFixed(2)))
            }
            disabled={zoom >= 2.75}
            aria-label="Zoom in"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6] transition-colors hover:border-[#DFB791] disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6] transition-colors hover:border-[#DFB791]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="ml-2 inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#DFB791] text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Image Stage */}
      <div
        className="relative flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="fixed left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/35 bg-[#1F1C1B]/85 text-[#DFB791] backdrop-blur-sm transition-colors hover:bg-[#DFB791] hover:text-[#1F1C1B] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="fixed right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/35 bg-[#1F1C1B]/85 text-[#DFB791] backdrop-blur-sm transition-colors hover:bg-[#DFB791] hover:text-[#1F1C1B] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <motion.div
          key={`${activeItem.src}-${currentIndex}`}
          drag={zoom === 1 && items.length > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          onDragEnd={(_, info) => {
            if (zoom !== 1 || items.length <= 1) return;
            if (info.offset.x < -55) handleNext();
            else if (info.offset.x > 55) handlePrev();
          }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: zoom }}
          transition={{ duration: 0.25, ease: MOTION.ease.outExpo }}
          style={{ transformOrigin: "center center" }}
          onClick={() => setZoom((z) => (z === 1 ? 1.7 : 1))}
          title={
            zoom === 1
              ? "Click to zoom in or swipe left/right"
              : "Click to reset zoom"
          }
          className="relative h-[72vh] w-full max-w-5xl cursor-zoom-in touch-pan-y"
        >
          <Image
            src={activeItem.src}
            alt={activeItem.alt}
            fill
            sizes="95vw"
            unoptimized={activeItem.src.toLowerCase().endsWith(".svg")}
            placeholder={
              activeItem.src.toLowerCase().endsWith(".svg") ? "empty" : "blur"
            }
            blurDataURL={
              activeItem.src.toLowerCase().endsWith(".svg")
                ? undefined
                : WARM_BLUR_DATA_URL
            }
            className="object-contain select-none"
            priority
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ImageLightbox({
  items,
  initialIndex,
  onClose,
}: ImageLightboxProps) {
  const isOpen = initialIndex !== null && items.length > 0;

  return (
    <AnimatePresence>
      {isOpen && initialIndex !== null && (
        <LightboxDialog
          key={initialIndex}
          items={items}
          initialIndex={initialIndex}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
