import rawManifest from "../../images.manifest.json";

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
  alt: string;
  status: "filled" | "placeholder";
  ai_prompt: string;
}

export interface ResolvedImageSlot extends ImageManifestEntry {
  publicPath: string;
  exists: boolean;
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
  IMAGE_MANIFEST.map((entry) => [
    entry.id,
    {
      ...entry,
      publicPath: toPublicPath(entry.file_path),
      exists: entry.status === "filled",
    },
  ])
);

export function getStaticManifestSlot(
  slotId?: string
): ResolvedImageSlot | undefined {
  if (!slotId) return undefined;
  return STATIC_MAP[slotId];
}
