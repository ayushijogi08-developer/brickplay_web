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
      <section className="surface-dark brick-grid-subtle pt-28 pb-12 md:pt-32 md:pb-14">
        <div className="site-container space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#DFB791]">
            Statutory Registry — Maharashtra
          </p>
          <h1 className="type-display max-w-4xl text-[#F6EFE6]">
            MahaRERA &amp; Legal Disclosures
          </h1>
          <p className="type-body text-[#F6EFE6]/78">
            Dedicated public fields for MahaRERA registration numbers across all
            Bricksplay Developers projects. No numbers are fabricated.
          </p>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      <section className="surface-light py-12 md:py-16">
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
