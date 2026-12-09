import rawManifest from "../../images.manifest.json";
import type { MediaAsset } from "@/types/project";

export interface ImageManifestEntry {
  id: string;
  page: string;
  section: string;
  description: string;
  aspect_ratio: string;
  recommended_size: string;
  width: number;
  height: number;
  file_path: string;
  realSrc?: string;
  sampleSrc?: string;
  demoSrc?: string;
  sourceUrl?: string;
  photographer?: string;
  license?: string;
  alt: string;
  status: "filled" | "placeholder" | "standin";
  isDemo?: boolean;
  isStandIn?: boolean;
  ai_prompt: string;
}

export interface ResolvedImageSlot extends ImageManifestEntry {
  publicPath: string;
  realPublicPath: string;
  samplePublicPath: string | null;
  demoPublicPath: string | null;
  exists: boolean;
  realExists: boolean;
  sampleExists: boolean;
  demoExists: boolean;
  activeKind: "real" | "sample" | "demo" | "missing";
}

export const IMAGE_MANIFEST = rawManifest as ImageManifestEntry[];

/**
 * Warm charcoal + tan SVG blur placeholder encoded as data URI
 * for smooth next/image loading across all slots.
 */
export const WARM_BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 12"><rect width="16" height="12" fill="#2A2625"/><rect x="2" y="2" width="12" height="8" fill="#B98760" fill-opacity="0.18"/></svg>'
  );

export function toPublicPath(filePath: string): string {
  return filePath.replace(/^\/?public(?=\/)/, "");
}

const STATIC_MAP: Record<string, ResolvedImageSlot> = Object.fromEntries(
  IMAGE_MANIFEST.map((entry) => {
    const realPublicPath = toPublicPath(entry.realSrc || entry.file_path);
    const samplePublicPath = entry.sampleSrc ? toPublicPath(entry.sampleSrc) : null;
    const demoPublicPath = entry.demoSrc ? toPublicPath(entry.demoSrc) : null;
    const realExists = entry.status === "filled";
    const sampleExists = Boolean(samplePublicPath);
    const demoExists = Boolean(demoPublicPath);

    return [
      entry.id,
      {
        ...entry,
        publicPath: realExists
          ? realPublicPath
          : samplePublicPath || demoPublicPath || realPublicPath,
        realPublicPath,
        samplePublicPath,
        demoPublicPath,
        exists: realExists || sampleExists || demoExists,
        realExists,
        sampleExists,
        demoExists,
        activeKind: realExists
          ? "real"
          : sampleExists
            ? "sample"
            : demoExists
              ? "demo"
              : "missing",
      },
    ];
  })
);

export function getStaticManifestSlot(
  slotId?: string
): ResolvedImageSlot | undefined {
  if (!slotId) return undefined;
  return STATIC_MAP[slotId];
}

/**
 * Resolves an image asset with trivial real-photo drop-in replacement:
 * 1. If a real file exists at `realSrc` on disk, always use it (not stand-in).
 * 2. Else if `asset.src` is explicitly provided: respects `asset.isStandIn`.
 * 3. Else if `manifestSlot.samplePublicPath` exists on disk, use it with `isStandIn: true`.
 * 4. Else fallback to `asset.sampleSrc`.
 */
export function resolveMediaSource(
  asset?: MediaAsset,
  manifestSlot?: ResolvedImageSlot
): { src: string | null; isDemo: boolean; isStandIn: boolean } {
  if (manifestSlot?.realExists) {
    return {
      src: manifestSlot.realPublicPath,
      isDemo: false,
      isStandIn: false,
    };
  }
  if (asset?.src) {
    const stockHeuristic = asset.src.startsWith("/images/stock/");
    return {
      src: asset.src,
      isDemo: false,
      isStandIn: Boolean(asset.isStandIn ?? stockHeuristic),
    };
  }
  if (manifestSlot?.sampleExists && manifestSlot.samplePublicPath) {
    return {
      src: manifestSlot.samplePublicPath,
      isDemo: false,
      isStandIn: true,
    };
  }
  if (asset?.sampleSrc) {
    return {
      src: asset.sampleSrc,
      isDemo: false,
      isStandIn: true,
    };
  }
  if (manifestSlot?.demoExists && manifestSlot.demoPublicPath) {
    return {
      src: manifestSlot.demoPublicPath,
      isDemo: true,
      isStandIn: false,
    };
  }
  if (asset?.demoSrc) {
    return {
      src: asset.demoSrc,
      isDemo: true,
      isStandIn: false,
    };
  }
  return {
    src: null,
    isDemo: false,
    isStandIn: Boolean(asset?.isStandIn || manifestSlot?.isStandIn),
  };
}
