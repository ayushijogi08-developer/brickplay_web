import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
import { PageHero } from "@/components/shared/PageHero";
import { UpdatesFeed } from "@/components/updates/UpdatesFeed";

export const metadata: Metadata = {
  title: "Construction Updates — Site Progress in Akola",
  description:
    "Monthly site progress logs, slab milestones, and announcements across Bricksplay Developers projects in Akola.",
  keywords: ["Akola construction updates", "Anandam-2 status", "builders in Akola"],
  openGraph: {
    title: "Construction Updates | Bricksplay Developers",
    description: "Monthly progress logs across active and upcoming sites in Akola.",
    images: ["/brand/og-default.png"],
  },
};

export default function UpdatesPage() {
  const projects = getAllProjects();

  return (
    <>
      <PageHero
        crumb="Updates"
        eyebrow="Site Progress Log"
        eyebrowSuffix="Akola, Maharashtra"
        title="Construction"
        accent="Updates"
        description={
          <p>
            Follow slab-by-slab progress, architectural releases, and handover
            records across every Bricksplay development.
          </p>
        }
      />

      <section className="surface-light py-10 md:py-14">
        <div className="site-container">
          <UpdatesFeed projects={projects} />
        </div>
      </section>
    </>
  );
}