"use client";

import { useState } from "react";
import Image from "next/image";
import { useImageSlot } from "@/components/providers/ImageManifestProvider";
import { WARM_BLUR_DATA_URL } from "@/lib/imageManifest";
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
 * Manifest-aware image & designed placeholder component.
 *
 * - Checks `asset.src` first, then resolves `slotId` (or `asset.slotId`) from the
 *   live filesystem manifest so dropping a file at the listed path swaps the
 *   placeholder out automatically with zero code changes.
 * - Uses `next/image` with a warm blurred low-quality placeholder and automatically
 *   falls back to the designed placeholder frame if the file is missing or errors.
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
  const [imgError, setImgError] = useState(false);

  const resolvedSrc = !imgError
    ? asset?.src || (manifestSlot?.exists ? manifestSlot.publicPath : null)
    : null;

  const resolvedAlt = asset?.alt || manifestSlot?.alt || "Bricksplay Developers visual";
  const resolvedDescription =
    manifestSlot?.description ||
    asset?.placeholderLabel ||
    "Architectural photograph slot";
  const resolvedId = effectiveSlotId || "MEDIA-SLOT";
  const resolvedSize =
    asset?.recommendedSize || manifestSlot?.recommended_size || "1200x800";
  const resolvedAspect =
    asset?.aspectRatio || manifestSlot?.aspect_ratio || "3:2";

  if (resolvedSrc) {
    return (
      <div className={`relative overflow-hidden bg-[#2A2625] ${className}`}>
        <Image
          src={resolvedSrc}
          alt={resolvedAlt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={WARM_BLUR_DATA_URL}
          onError={() => setImgError(true)}
          className={[
            objectFit === "contain" ? "object-contain" : "object-cover",
            imageClassName,
          ].join(" ")}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${resolvedId}: ${resolvedDescription}`}
      className={[
        "relative flex flex-col items-center justify-center overflow-hidden bg-[#2A2625] text-[#F6EFE6] border border-[#DFB791]/25 text-center",
        compact ? "p-2.5" : "p-5 sm:p-6",
        className,
      ].join(" ")}
    >
      {/* Subtle 45-degree diagonal brick pattern from the logo motif in tan (#DFB791) */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.11]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id={`bp-diag-${resolvedId.replace(/[^a-zA-Z0-9_-]/g, "")}`}
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect
              x="4"
              y="6"
              width="52"
              height="22"
              stroke="#DFB791"
              strokeWidth="1.5"
            />
            <rect
              x="64"
              y="6"
              width="48"
              height="22"
              fill="#DFB791"
              fillOpacity="0.22"
              stroke="#DFB791"
              strokeWidth="1.5"
            />
            <rect
              x="-24"
              y="36"
              width="62"
              height="22"
              stroke="#DFB791"
              strokeWidth="1.5"
            />
            <rect
              x="46"
              y="36"
              width="66"
              height="22"
              stroke="#DFB791"
              strokeWidth="1.5"
            />
            <rect
              x="12"
              y="66"
              width="44"
              height="22"
              fill="#DFB791"
              fillOpacity="0.16"
              stroke="#DFB791"
              strokeWidth="1.5"
            />
            <rect
              x="64"
              y="66"
              width="52"
              height="22"
              stroke="#DFB791"
              strokeWidth="1.5"
            />
            <rect
              x="-16"
              y="96"
              width="74"
              height="22"
              stroke="#DFB791"
              strokeWidth="1.5"
            />
            <rect
              x="66"
              y="96"
              width="48"
              height="22"
              stroke="#DFB791"
              strokeWidth="1.5"
            />
          </pattern>
        </defs>
        <rect
          width="240"
          height="240"
          fill={`url(#bp-diag-${resolvedId.replace(/[^a-zA-Z0-9_-]/g, "")})`}
        />
      </svg>

      <div
        className={[
          "relative z-10 flex flex-col items-center",
          compact ? "gap-1 max-w-full" : "gap-2 max-w-sm",
        ].join(" ")}
      >
        {/* Label + Slot ID */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span
            className={[
              "rounded-[2px] bg-[#DFB791] font-mono font-semibold uppercase tracking-widest text-[#1F1C1B]",
              compact ? "px-1.5 py-0.5 text-[8px]" : "px-2 py-0.5 text-[10px]",
            ].join(" ")}
          >
            IMAGE TO ADD
          </span>
          <span
            className={[
              "rounded-[2px] border border-[#DFB791]/45 bg-[#1F1C1B]/80 font-mono font-medium uppercase tracking-wider text-[#DFB791]",
              compact ? "px-1.5 py-0.5 text-[8px]" : "px-2 py-0.5 text-[10px]",
            ].join(" ")}
          >
            {resolvedId}
          </span>
        </div>

        {/* One-line description */}
        <p
          className={[
            "font-sans font-medium text-[#F6EFE6]/92 leading-snug",
            compact ? "text-[10px] line-clamp-1" : "text-xs line-clamp-2",
          ].join(" ")}
        >
          {resolvedDescription}
        </p>

        {/* Recommended pixel size & aspect ratio */}
        <p
          className={[
            "font-mono text-[#DFB791]/80",
            compact ? "text-[9px]" : "text-[11px]",
          ].join(" ")}
        >
          {resolvedSize} px • {resolvedAspect}
        </p>
      </div>
    </div>
  );
}
