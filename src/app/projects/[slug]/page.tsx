import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin, Sun, Compass } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { ResidenceJsonLd } from "@/components/seo/JsonLd";
import { getAllProjects, getProjectBySlug, getStatusLabel } from "@/lib/projects";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  const ogImage = project.heroImage.src || "/brand/og-default.png";
  return {
    title: `${project.name} — ${project.type}`,
    description: `${project.name} at ${project.location}. ${project.shortHighlight}`,
    keywords: [
      project.name,
      "builders in Akola",
      "2BHK flats in Akola",
      "3BHK flats in Akola",
      "flats on Gorakshan Road Akola",
    ],
    openGraph: {
      title: `${project.name} | Bricksplay Developers`,
      description: project.shortHighlight,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <ResidenceJsonLd project={project} />

      {/* 1. Dark Project Hero */}
      <section className="surface-dark brick-grid-subtle pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="site-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#DFB791] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Projects</span>
            </Link>
            <span className="rounded-[2px] border border-[#DFB791]/35 bg-[#2A2625] px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#DFB791]">
              {getStatusLabel(project.status)} • {project.progressPercent}%
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#B98760]">
                {project.type}
              </p>
              <h1 className="type-display text-[#F6EFE6]">{project.name}</h1>
              <p className="flex items-start gap-2 text-sm text-[#DFB791]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {project.location}
                  {project.roadWidth ? ` • ${project.roadWidth}` : ""}
                </span>
              </p>
              <p className="type-body text-[#F6EFE6]/82">
                {project.shortHighlight}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/contact?project=${project.slug}#enquire`}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-3 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                >
                  <span>Enquire About {project.name}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="brick-chamfer aspect-[4/3.6] w-full overflow-hidden border border-[#DFB791]/25 bg-[#2A2625]">
                <MediaFrame
                  asset={project.heroImage}
                  tone="dark"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 2. Light — Key Stats, Highlights, Units & Room Dimensions */}
      <section className="surface-light py-16 md:py-24">
        <div className="site-container space-y-16">
          {/* Metadata strip */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[4px] border border-[#424041]/18 bg-[#EFE5D8] p-5">
              <p className="font-mono text-[11px] uppercase text-[#9B613B]">
                Configuration
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#1F1C1B]">
                {project.type}
              </p>
            </div>
            <div className="rounded-[4px] border border-[#424041]/18 bg-[#EFE5D8] p-5">
              <p className="font-mono text-[11px] uppercase text-[#9B613B]">
                Possession
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#1F1C1B]">
                {project.possessionDate}
              </p>
            </div>
            <div className="rounded-[4px] border border-[#424041]/18 bg-[#EFE5D8] p-5">
              <p className="font-mono text-[11px] uppercase text-[#9B613B]">
                MahaRERA Number
              </p>
              <p className="mt-1.5 font-mono text-xs font-semibold text-[#1F1C1B]">
                {project.reraNumber}
              </p>
            </div>
            <div className="rounded-[4px] border border-[#424041]/18 bg-[#EFE5D8] p-5">
              <p className="font-mono text-[11px] uppercase text-[#9B613B]">
                Site Progress
              </p>
              <p className="mt-1.5 font-mono text-sm font-semibold text-[#1F1C1B]">
                {project.progressPercent}% Complete
              </p>
            </div>
          </div>

          {/* Architectural Highlights (if supplied, e.g. Anandam-2) */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-6">
              <h2 className="type-h2 text-[#1F1C1B]">Planning Philosophy</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {project.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-6 space-y-2"
                  >
                    <Compass className="h-5 w-5 text-[#A6623A]" aria-hidden="true" />
                    <h3 className="type-h4 text-[#1F1C1B]">{h.title}</h3>
                    <p className="type-small text-[#424041]">{h.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Unit Configurations & Room Dimensions */}
          <div className="space-y-6">
            <h2 className="type-h2 text-[#1F1C1B]">
              Unit Plans &amp; Room Dimensions
            </h2>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {project.units.map((unit) => (
                <div
                  key={unit.id}
                  className="rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-6 sm:p-8 space-y-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#424041]/15 pb-3">
                    <h3 className="type-h3 text-[#1F1C1B]">{unit.label}</h3>
                    <span className="font-mono text-xs font-semibold text-[#A6623A]">
                      Carpet: {unit.carpetAreaSqFt}
                    </span>
                  </div>
                  {unit.carpetNote && (
                    <p className="font-mono text-xs text-[#9B613B]">
                      {unit.carpetNote}
                    </p>
                  )}
                  <p className="type-small text-[#424041]">{unit.summary}</p>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-2">
                    {unit.rooms.map((r) => (
                      <li
                        key={`${unit.id}-${r.room}`}
                        className="flex items-baseline justify-between gap-2 border-b border-[#424041]/10 py-1.5 text-xs"
                      >
                        <span className="font-medium text-[#1F1C1B]">
                          {r.room}
                        </span>
                        <span className="font-mono text-[#9B613B]">
                          {r.dimensions}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Floor Plans / Gallery Media */}
          {project.gallery.length > 0 && (
            <div className="space-y-6">
              <h2 className="type-h2 text-[#1F1C1B]">
                Drawings &amp; Visuals
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {project.gallery.map((item, idx) => (
                  <figure
                    key={`${project.slug}-media-${idx}`}
                    className="overflow-hidden rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8]"
                  >
                    <div className="aspect-[4/3] w-full">
                      <MediaFrame
                        asset={item}
                        tone="light"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="h-full w-full"
                      />
                    </div>
                    {(item.caption || item.placeholderLabel) && (
                      <figcaption className="p-4 text-xs text-[#424041]">
                        {item.caption || item.placeholderLabel}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Dark — Specifications, Amenities, Consultants & Disclaimers */}
      <section className="surface-dark py-16 md:py-24">
        <div className="site-container space-y-14">
          <div className="space-y-6">
            <h2 className="type-h2 text-[#F6EFE6]">
              Amenities &amp; Highlights
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-start gap-2.5 rounded-[4px] border border-[#DFB791]/20 bg-[#2A2625] p-4 text-sm text-[#F6EFE6]/88"
                >
                  <Sun className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="type-h2 text-[#F6EFE6]">
              Technical Specifications
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {project.specs.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[4px] border border-[#DFB791]/18 bg-[#2A2625]/70 p-5 space-y-2.5"
                >
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#DFB791]">
                    {group.category}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#F6EFE6]/78">
                    {group.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {(project.consultants || project.disclaimer) && (
            <div className="rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625] p-6 md:p-8 space-y-5">
              {project.consultants && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
                  {project.consultants.architect && (
                    <div>
                      <p className="font-mono uppercase text-[#DFB791]">
                        Architect
                      </p>
                      <p className="mt-1 text-[#F6EFE6]/88">
                        {project.consultants.architect}
                      </p>
                    </div>
                  )}
                  {project.consultants.structuralDesigner && (
                    <div>
                      <p className="font-mono uppercase text-[#DFB791]">
                        Structural Designer
                      </p>
                      <p className="mt-1 text-[#F6EFE6]/88">
                        {project.consultants.structuralDesigner}
                      </p>
                    </div>
                  )}
                  {project.consultants.legalAdvisor && (
                    <div>
                      <p className="font-mono uppercase text-[#DFB791]">
                        Legal Advisor
                      </p>
                      <p className="mt-1 text-[#F6EFE6]/88">
                        {project.consultants.legalAdvisor}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {project.disclaimer && (
                <p className="border-t border-[#DFB791]/15 pt-4 text-xs leading-relaxed text-[#F6EFE6]/70">
                  {project.disclaimer}
                </p>
              )}
              {project.additionalChargesNote && (
                <p className="text-xs leading-relaxed text-[#F6EFE6]/70">
                  {project.additionalChargesNote}
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
