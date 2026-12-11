import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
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
      <PageHero
        crumb="Gallery"
        eyebrow="Visual Archive"
        eyebrowSuffix="Akola, Maharashtra"
        title="Architectural"
        accent="Gallery"
        description={
          <p>
            Filter across exteriors, interiors, active site progress, and
            delivered homes. Click any frame to inspect in full screen with
            keyboard or swipe navigation.
          </p>
        }
      />

      <section className="surface-light py-8 md:py-10">
        <div className="site-container">
          <GalleryMasonry />
        </div>
      </section>
    </>
  );
}