"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useImageSlot } from "@/components/providers/ImageManifestProvider";
import { resolveMediaSource, WARM_BLUR_DATA_URL } from "@/lib/imageManifest";
import { SHOW_SAMPLE_TAG } from "@/lib/tokens";
import type { MediaAsset } from "@/types/project";

interface MediaFrameProps {
  asset?: MediaAsset;
  slotId?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "dark" | "light";
  compact?: boolean;
  objectFit?: "cover" | "contain";
}

/**
 * Manifest-aware image & architectural media component.
 *
 * - Checks `asset.src` first, then resolves `slotId` (or `asset.slotId`) from the
 *   live filesystem manifest so dropping a file at the listed path renders it
 *   automatically with zero code changes.
 * - Shows a discreet "Sample photo" corner tag when `isStandIn` is true and
 *   `NEXT_PUBLIC_SHOW_SAMPLE_TAG` is enabled.
 * - Technical "IMAGE TO ADD" / slot ID diagnostics appear only when `?devmode=1`
 *   is present in the URL.
 */
export function MediaFrame({
  asset,
  slotId,
  className = "",
  imageClassName = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  compact = false,
  objectFit = "cover",
}: MediaFrameProps) {
  const effectiveSlotId = slotId ?? asset?.slotId;
  const manifestSlot = useImageSlot(effectiveSlotId);
  const [fallbackToJpg, setFallbackToJpg] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [devMode, setDevMode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("devmode") !== "1") return;
    const rafId = window.requestAnimationFrame(() => setDevMode(true));
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const resolved = !imgError
    ? resolveMediaSource(asset, manifestSlot)
    : {
        src: null,
        isDemo: false,
        isStandIn: Boolean(asset?.isStandIn || manifestSlot?.isStandIn),
      };

  const primarySrc = resolved.src;
  const resolvedSrc =
    primarySrc && fallbackToJpg && /\.webp$/i.test(primarySrc)
      ? primarySrc.replace(/\.webp$/i, ".jpg")
      : primarySrc;
  const resolvedAlt = asset?.alt || manifestSlot?.alt || "Bricksplay Developers visual";
  const resolvedDescription =
    manifestSlot?.description ||
    asset?.placeholderLabel ||
    "Architectural photograph";
  const resolvedId = effectiveSlotId || "MEDIA-SLOT";
  const resolvedSize =
    asset?.recommendedSize || manifestSlot?.recommended_size || "1200x800";
  const resolvedAspect =
    asset?.aspectRatio || manifestSlot?.aspect_ratio || "3:2";
  const isStandIn = resolved.isStandIn;
  const isSvg = Boolean(resolvedSrc && resolvedSrc.toLowerCase().endsWith(".svg"));

  const sampleTag =
    isStandIn && SHOW_SAMPLE_TAG ? (
      <span className="pointer-events-none print:hidden select-none absolute bottom-2 right-2 z-10 rounded-[2px] bg-[#1F1C1B]/60 px-2 py-0.5 text-[11px] font-medium leading-tight text-[#F6EFE6]/90">
        Sample photo
      </span>
    ) : null;

  if (resolvedSrc) {
    return (
      <div className={`relative overflow-hidden bg-[#2A2625] ${className}`}>
        <Image
          src={resolvedSrc}
          alt={resolvedAlt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          unoptimized={isSvg}
          placeholder={isSvg ? "empty" : "blur"}
          blurDataURL={isSvg ? undefined : WARM_BLUR_DATA_URL}
          onError={() => {
            if (!fallbackToJpg && resolvedSrc.toLowerCase().endsWith(".webp")) {
              setFallbackToJpg(true);
            } else {
              setImgError(true);
            }
          }}
          className={[
            objectFit === "contain" ? "object-contain" : "object-cover",
            imageClassName,
          ].join(" ")}
        />
        {sampleTag}
        {devMode && (
          <span className="pointer-events-none absolute right-2.5 top-2.5 z-10 rounded-[3px] border border-[#DFB791]/50 bg-[#1F1C1B]/90 px-2 py-0.5 text-[13px] font-medium text-[#DFB791]">
            {resolvedId}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={devMode ? `${resolvedId}: ${resolvedDescription}` : resolvedAlt}
      className={[
        "relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2C2725] via-[#252120] to-[#1F1C1B] text-[#F6EFE6] border border-[#DFB791]/20 text-center",
        compact ? "p-2.5" : "p-5 sm:p-6",
        className,
      ].join(" ")}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[4px] border border-[#DFB791]/10"
      />

      {devMode ? (
        <div
          className={[
            "relative z-10 flex flex-col items-center",
            compact ? "gap-1 max-w-full" : "gap-2 max-w-sm",
          ].join(" ")}
        >
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span
              className={[
                "rounded-[2px] bg-[#DFB791] font-mono font-semibold uppercase tracking-widest text-[#1F1C1B]",
                compact ? "px-1.5 py-0.5 text-[13px]" : "px-2 py-0.5 text-[13px]",
              ].join(" ")}
            >
              IMAGE TO ADD
            </span>
            <span
              className={[
                "rounded-[2px] border border-[#DFB791]/45 bg-[#1F1C1B]/80 font-sans font-medium font-medium text-[#DFB791]",
                compact ? "px-1.5 py-0.5 text-[13px]" : "px-2 py-0.5 text-[13px]",
              ].join(" ")}
            >
              {resolvedId}
            </span>
          </div>

          <p
            className={[
              "font-sans font-medium text-[#F6EFE6]/92 leading-snug",
              compact ? "text-[13px] line-clamp-1" : "text-xs line-clamp-2",
            ].join(" ")}
          >
            {resolvedDescription}
          </p>

          <p
            className={[
              "font-mono text-[#DFB791]/80",
              compact ? "text-[13px]" : "text-[13px]",
            ].join(" ")}
          >
            {resolvedSize} px • {resolvedAspect}
          </p>
        </div>
      ) : (
        <div className="relative z-10 flex max-w-xs flex-col items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rotate-45 border border-[#DFB791]/55 bg-[#DFB791]/20"
          />
          {!compact && (
            <p className="font-display text-sm text-[#F6EFE6]/80 line-clamp-2">
              {asset?.caption || resolvedAlt}
            </p>
          )}
        </div>
      )}

      {sampleTag}
    </div>
  );
}
