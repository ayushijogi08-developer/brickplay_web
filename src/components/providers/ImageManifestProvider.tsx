"use client";

import { createContext, useContext } from "react";
import {
  getStaticManifestSlot,
  type ResolvedImageSlot,
} from "@/lib/imageManifest";

const ImageManifestContext = createContext<
  Record<string, ResolvedImageSlot>
>({});

export function ImageManifestProvider({
  initialSlots,
  children,
}: {
  initialSlots: Record<string, ResolvedImageSlot>;
  children: React.ReactNode;
}) {
  return (
    <ImageManifestContext.Provider value={initialSlots}>
      {children}
    </ImageManifestContext.Provider>
  );
}

export function useImageManifest() {
  return useContext(ImageManifestContext);
}

export function useImageSlot(slotId?: string): ResolvedImageSlot | undefined {
  const slots = useContext(ImageManifestContext);
  if (!slotId) return undefined;
  return slots[slotId] ?? getStaticManifestSlot(slotId);
}
