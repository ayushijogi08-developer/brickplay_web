import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
import { ProjectsDirectory } from "@/components/projects/ProjectsDirectory";

export const metadata: Metadata = {
  title: "Projects — 2BHK & 3BHK Flats in Akola",
  description:
    "Browse completed, ongoing, and upcoming residential developments by Bricksplay Developers across Akola, including Anandam-1, Anandam-2, Anandam-3, and Anandam-4.",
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

  return <ProjectsDirectory projects={projects} />;
}
