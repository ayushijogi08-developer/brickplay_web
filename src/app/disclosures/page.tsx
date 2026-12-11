import { PageHero } from "@/components/shared/PageHero";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects, getStatusLabel, siteConfig } from "@/lib/projects";

export const metadata: Metadata = {
  title: "MahaRERA & Legal Disclosures",
  description:
    "MahaRERA registration placeholders, statutory notes, and legal disclaimers for Bricksplay Developers, Akola.",
  openGraph: {
    title: "MahaRERA & Legal Disclosures | Bricksplay Developers",
    description:
      "Statutory MahaRERA fields and legal notices for Bricksplay Developers projects in Akola.",
    images: ["/brand/og-default.png"],
  },
};

export default function DisclosuresPage() {
  const projects = getAllProjects();

  return (
    <>
      <PageHero
        crumb="Disclosures"
        eyebrow="Statutory Registry"
        eyebrowSuffix="Maharashtra"
        title="MahaRERA &"
        accent="Legal Disclosures"
        description={
          <p>
            Dedicated public fields for MahaRERA registration numbers across all
            Bricksplay Developers projects. No numbers are fabricated.
          </p>
        }
      />

      <section className="surface-light py-8 md:py-10">
        <div className="site-container space-y-8 text-[#1F1C1B]">
          <div className="rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-6 md:p-8 space-y-4">
            <h2 className="type-h3">Project MahaRERA Registry</h2>
            <div className="divide-y divide-[#424041]/15">
              {projects.map((p) => (
                <div
                  key={p.slug}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-sm text-[#1F1C1B] hover:text-[#824926]"
                    >
                      <span>{p.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <p className="text-xs text-[#424041]/85">
                      {getStatusLabel(p.status)} • {p.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#824926]">
                    {p.compliance?.reraNumber || p.reraNumber || "MahaRERA number to be added"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-6 md:p-8 space-y-2 text-xs leading-relaxed text-[#424041]">
            <h2 className="type-h4 text-[#1F1C1B]">General Legal Disclaimer</h2>
            <p>{siteConfig.company.legalDisclaimer}</p>
          </div>
        </div>
      </section>
    </>
  );
}