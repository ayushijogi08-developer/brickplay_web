import fs from "node:fs";
import path from "node:path";
import {
  IMAGE_MANIFEST,
  toPublicPath,
  type ResolvedImageSlot,
} from "@/lib/imageManifest";

/**
 * Server-side manifest resolver that inspects the live filesystem under /public
 * so dropping a real file at any listed file_path immediately replaces its
 * placeholder frame with zero code changes.
 */
export function getResolvedManifestMap(): Record<string, ResolvedImageSlot> {
  const publicRoot = path.join(process.cwd(), "public");
  const map: Record<string, ResolvedImageSlot> = {};

  for (const entry of IMAGE_MANIFEST) {
    const publicRel = toPublicPath(entry.file_path).replace(/^\/+/, "");
    const diskPath = path.join(/*turbopackIgnore: true*/ publicRoot, publicRel);
    const exists = fs.existsSync(diskPath);

    map[entry.id] = {
      ...entry,
      publicPath: toPublicPath(entry.file_path),
      exists,
    };
  }

  return map;
}
