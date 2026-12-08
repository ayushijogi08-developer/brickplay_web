import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
import { ProjectsSection } from "@/components/home/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects — 2BHK & 3BHK Flats in Akola",
  description:
    "Browse completed, ongoing, and upcoming residential developments by Bricksplay Developers across Akola, including Anandam-1 and Anandam-2 on Gorakshan Road.",
  keywords: [
    "2BHK flats in Akola",
    "3BHK flats in Akola",
    "flats on Gorakshan Road Akola",
    "Anandam-2 Akola",
    "Anandam-1 Akola",
    "builders in Akola",
  ],
  openGraph: {
    title: "Projects — Bricksplay Developers, Akola",
    description:
      "Completed, ongoing, and upcoming residential buildings in Akola.",
    images: ["/brand/og-default.png"],
  },
};

export default function ProjectsIndexPage() {
  const projects = getAllProjects();

  return (
    <>
      <section className="surface-dark brick-grid-subtle pt-32 pb-16 md:pt-44 md:pb-20">
        <div className="site-container space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#DFB791]">
            Residential Portfolio — Akola, Maharashtra
          </p>
          <h1 className="type-display max-w-4xl text-[#F6EFE6]">
            Projects by Bricksplay
          </h1>
          <p className="type-body text-[#F6EFE6]/78">
            Filter across completed landmarks, active construction sites, and
            upcoming solar-ready homes across Akola.
          </p>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      <ProjectsSection projects={projects} />
    </>
  );
}
