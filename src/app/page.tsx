import type { Metadata } from "next";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Bricksplay Developers — Builders in Akola | We Value Your Dreams",
  description:
    "Bricksplay Developers builds thoughtful, Vastu-compliant 2BHK and 3BHK residential apartments in Akola, Maharashtra—featuring Anandam-1 and ongoing Anandam-2 on Gorakshan Road.",
  keywords: [
    "builders in Akola",
    "2BHK flats in Akola",
    "3BHK flats in Akola",
    "flats on Gorakshan Road Akola",
    "Bricksplay Developers",
  ],
  openGraph: {
    title: "Bricksplay Developers — We Value Your Dreams | Akola",
    description:
      "Residential builder in Akola crafting Vastu-compliant, solar-ready apartments.",
    images: ["/brand/og-default.png"],
  },
};
import { HeroSection } from "@/components/home/HeroSection";
import { TrustNumbersSection } from "@/components/home/TrustNumbersSection";
import { AboutPreviewSection } from "@/components/home/AboutPreviewSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { FeaturedUpcomingBanner } from "@/components/home/FeaturedUpcomingBanner";
import { WhyBricksplaySection } from "@/components/home/WhyBricksplaySection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { UpdatesPreviewSection } from "@/components/home/UpdatesPreviewSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { AssociatesSection } from "@/components/home/AssociatesSection";
import { ContactBandSection } from "@/components/home/ContactBandSection";

export default function HomePage() {
  const projects = getAllProjects();
  const anandam2 = getProjectBySlug("anandam-2");

  return (
    <>
      {/* 1. Full-Screen Company-Led Hero */}
      <HeroSection projects={projects} />
      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 2. Trust Numbers (Animated Counters, EDIT placeholders) */}
      <TrustNumbersSection />

      {/* 3. About Preview (Asymmetric 2-Col + Brick Clip-Path Reveal) */}
      <AboutPreviewSection />
      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 4. Projects Portfolio (Largest Section, Filterable Varied Grid) */}
      <ProjectsSection projects={projects} />

      {/* 5. Featured Ongoing Project Banner (Anandam-2) */}
      <FeaturedUpcomingBanner project={anandam2} />
      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 6. Why Bricksplay (Pinned Horizontal Scroll) */}
      <WhyBricksplaySection />

      {/* 7. Our Process (5-Step SVG Line Drawing Sequence) */}
      <ProcessSection />
      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 8. Construction Updates Preview */}
      <UpdatesPreviewSection projects={projects} />

      {/* 9. Testimonials (Draggable Carousel + Video Slot) */}
      <TestimonialsSection />

      {/* 10. Associates Marquee */}
      <AssociatesSection />

      {/* 11. Contact Band ("Plan your visit" -> WhatsApp) */}
      <ContactBandSection projects={projects} />
    </>
  );
}
