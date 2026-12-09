import fs from "node:fs";
import path from "node:path";
import {
  IMAGE_MANIFEST,
  toPublicPath,
  type ResolvedImageSlot,
} from "@/lib/imageManifest";

/**
 * Server-side manifest resolver that inspects the live filesystem under /public.
 * If a real file exists at `realSrc` (or `file_path`), it is used automatically
 * without code changes; otherwise it falls back cleanly to `demoSrc`.
 */
export function getResolvedManifestMap(): Record<string, ResolvedImageSlot> {
  const publicRoot = path.join(process.cwd(), "public");
  const map: Record<string, ResolvedImageSlot> = {};

  for (const entry of IMAGE_MANIFEST) {
    const realPublicPath = toPublicPath(entry.realSrc || entry.file_path);
    const realRel = realPublicPath.replace(/^\/+/, "");
    const realDiskPath = path.join(/*turbopackIgnore: true*/ publicRoot, realRel);
    const realExists = fs.existsSync(realDiskPath);

    const samplePublicPath = entry.sampleSrc ? toPublicPath(entry.sampleSrc) : null;
    const sampleRel = samplePublicPath ? samplePublicPath.replace(/^\/+/, "") : null;
    const sampleDiskPath = sampleRel
      ? path.join(/*turbopackIgnore: true*/ publicRoot, sampleRel)
      : null;
    const sampleExists = sampleDiskPath ? fs.existsSync(sampleDiskPath) : false;

    const demoPublicPath = entry.demoSrc ? toPublicPath(entry.demoSrc) : null;
    const demoRel = demoPublicPath ? demoPublicPath.replace(/^\/+/, "") : null;
    const demoDiskPath = demoRel
      ? path.join(/*turbopackIgnore: true*/ publicRoot, demoRel)
      : null;
    const demoExists = demoDiskPath ? fs.existsSync(demoDiskPath) : false;

    const activeKind = realExists
      ? "real"
      : sampleExists
        ? "sample"
        : demoExists
          ? "demo"
          : "missing";
    const publicPath = realExists
      ? realPublicPath
      : sampleExists && samplePublicPath
        ? samplePublicPath
        : demoExists && demoPublicPath
          ? demoPublicPath
          : realPublicPath;

    map[entry.id] = {
      ...entry,
      publicPath,
      realPublicPath,
      samplePublicPath,
      demoPublicPath,
      exists: realExists || sampleExists || demoExists,
      realExists,
      sampleExists,
      demoExists,
      activeKind,
      isDemo: false,
      isStandIn: realExists ? false : Boolean(sampleExists || entry.isStandIn),
    };
  }

  return map;
}
