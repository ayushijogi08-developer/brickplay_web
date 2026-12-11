import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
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
      <section className="surface-dark brick-grid-subtle pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="site-container space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#DFB791]">
            Site Progress Log — Akola
          </p>
          <h1 className="font-serif text-4xl md:text-6xl leading-tight max-w-4xl text-[#F6EFE6]">
            Construction Updates
          </h1>
          <p className="type-body max-w-2xl text-[#F6EFE6]/78">
            Follow slab-by-slab progress, architectural releases, and handover
            records across every Bricksplay development.
          </p>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      <section className="surface-light py-10 md:py-14">
        <div className="site-container">
          <UpdatesFeed projects={projects} />
        </div>
      </section>
    </>
  );
}