import type { Metadata } from "next";
import { GalleryMasonry } from "@/components/gallery/GalleryMasonry";

export const metadata: Metadata = {
  title: "Gallery — Architecture, Floor Plates & Residences",
  description:
    "Browse exterior renders, 3D isometric interiors, floor plans, site progress, and delivered homes by Bricksplay Developers in Akola.",
  keywords: ["2BHK floor plan Akola", "3BHK flats in Akola", "Bricksplay gallery"],
  openGraph: {
    title: "Architectural Gallery | Bricksplay Developers",
    description: "Exteriors, interiors, site progress, and delivered homes in Akola.",
    images: ["/brand/og-default.png"],
  },
};

export default function GalleryPage() {
  return (
    <>
      <section className="surface-dark brick-grid-subtle pt-28 pb-12 md:pt-32 md:pb-14">
        <div className="site-container space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#DFB791]">
            Visual Archive — Akola
          </p>
          <h1 className="type-display max-w-4xl text-[#F6EFE6]">
            Architectural Gallery
          </h1>
          <p className="type-body text-[#F6EFE6]/78">
            Filter across exteriors, interiors, active site progress, and
            delivered homes. Click any frame to inspect in full screen with
            keyboard or swipe navigation.
          </p>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      <section className="surface-light py-12 md:py-16">
        <div className="site-container">
          <GalleryMasonry />
        </div>
      </section>
    </>
  );
}
