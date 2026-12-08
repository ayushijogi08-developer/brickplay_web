import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  Car,
  Check,
  Compass,
  FileCheck2,
  MapPin,
  Maximize2,
  PartyPopper,
  ShieldCheck,
  Sparkles,
  Sun,
  Video,
  Wifi,
  Wind,
  Zap,
  Droplets,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TiltCard } from "@/components/motion/TiltCard";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { SplitHeading } from "@/components/motion/SplitTextReveal";
import {
  SharedProjectMedia,
  SharedProjectTitle,
} from "@/components/projects/SharedProjectElement";
import { FloorPlansSection } from "@/components/projects/FloorPlansSection";
import { SpecificationsAccordion } from "@/components/projects/SpecificationsAccordion";
import { SolarSavingsCalculator } from "@/components/projects/SolarSavingsCalculator";
import { ProjectGallerySection } from "@/components/projects/ProjectGallerySection";
import { ConstructionTimelineSection } from "@/components/projects/ConstructionTimelineSection";
import { LocationSection } from "@/components/projects/LocationSection";
import { GatedBrochureAndEnquiry } from "@/components/projects/GatedBrochureAndEnquiry";
import {
  getCarpetAreasSummary,
  getOtherProjects,
  getProjectCategoryType,
  siteConfig,
} from "@/lib/projects";
import type { Project } from "@/types/project";

interface ProjectDetailTemplateProps {
  project: Project;
}

function getAmenityIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes("solar")) return Sun;
  if (lower.includes("parking") || lower.includes("car")) return Car;
  if (lower.includes("cctv") || lower.includes("security")) return Video;
  if (lower.includes("borewell") || lower.includes("water")) return Droplets;
  if (lower.includes("terrace") || lower.includes("celebration"))
    return PartyPopper;
  if (lower.includes("elevator") || lower.includes("lift")) return Zap;
  if (lower.includes("lan") || lower.includes("wi-fi") || lower.includes("dish"))
    return Wifi;
  if (lower.includes("vastu")) return Compass;
  if (lower.includes("light") || lower.includes("ventilation")) return Wind;
  if (lower.includes("railing") || lower.includes("ac")) return ShieldCheck;
  return Check;
}

export function ProjectDetailTemplate({ project }: ProjectDetailTemplateProps) {
  const otherProjects = getOtherProjects(project.slug, 3);
  const carpetSummary = getCarpetAreasSummary(project);

  const storyParagraphs =
    project.overviewStory && project.overviewStory.length > 0
      ? project.overviewStory
      : project.shortHighlight
        ? [project.shortHighlight]
        : [];

  const hasConsultants = Boolean(
    project.consultants &&
      (project.consultants.architect ||
        project.consultants.structuralDesigner ||
        project.consultants.legalAdvisor)
  );

  const hasOverview = storyParagraphs.length > 0 || hasConsultants;
  const hasAmenities = project.amenities && project.amenities.length > 0;
  const hasHighlights = project.highlights && project.highlights.length > 0;
  const hasAmenitiesOrHighlights = hasAmenities || hasHighlights;
  const hasLegalNotes = Boolean(
    project.disclaimer || project.additionalChargesNote
  );

  return (
    <>
      {/* 1. HERO + QUICK-FACTS BAR */}
      <section className="surface-dark brick-grid-subtle pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="site-container space-y-10">
          {/* Top Brand & Breadcrumb Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFB791]/15 pb-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#DFB791]/80"
            >
              <Link
                href="/"
                className="link-underline-draw hover:text-[#DFB791] transition-colors"
              >
                Home
              </Link>
              <span className="text-[#DFB791]/40">/</span>
              <Link
                href="/projects"
                className="link-underline-draw hover:text-[#DFB791] transition-colors"
              >
                Projects
              </Link>
              <span className="text-[#DFB791]/40">/</span>
              <span className="text-[#F6EFE6]">{project.name}</span>
            </nav>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-xs text-[#F6EFE6]/70">
                <BrandLogo variant="mark-light" className="h-5 w-5" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#DFB791]/85">
                  A Unit by {siteConfig.company.displayName}
                </span>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DFB791]/30 px-3 py-1.5 font-mono text-xs text-[#DFB791] transition-colors hover:border-[#DFB791] hover:bg-[#DFB791] hover:text-[#1F1C1B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Projects</span>
              </Link>
            </div>
          </div>

          {/* Split Hero Content & Render */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={project.status} />
                {project.roadWidth && (
                  <span className="rounded-[2px] border border-[#DFB791]/30 bg-[#2A2625] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#DFB791]">
                    {project.roadWidth}
                  </span>
                )}
                {project.solar?.enabled && (
                  <span className="inline-flex items-center gap-1 rounded-[2px] border border-[#DFB791]/30 bg-[#2A2625] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#DFB791]">
                    <Sun className="h-3 w-3" aria-hidden="true" />
                    <span>Solar Ready</span>
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <SharedProjectTitle
                  slug={project.slug}
                  className="type-display text-[#F6EFE6]"
                >
                  {project.name}
                </SharedProjectTitle>
                <p className="type-body text-[#F6EFE6]/82">
                  {project.shortHighlight}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticButton>
                  <a
                    href="#enquire-and-brochure"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-3 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                  >
                    <span>
                      {project.brochure
                        ? "Download Brochure & Enquire"
                        : `Enquire About ${project.name}`}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </MagneticButton>

                {(project.units.length > 0 || project.floorPlanImage) && (
                  <a
                    href="#floor-plans"
                    className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/35 px-5 py-3 text-sm font-semibold text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
                  >
                    <span>View Floor Plans</span>
                  </a>
                )}
              </div>
            </div>

            {/* Hero Render with Shared-Element Transition + Slow Parallax */}
            <div className="lg:col-span-6">
              <SharedProjectMedia
                slug={project.slug}
                className="brick-chamfer relative aspect-[4/3.6] w-full overflow-hidden border border-[#DFB791]/25 bg-[#2A2625]"
              >
                <RevealFrame variant="scale" parallax className="h-full w-full">
                  <MediaFrame
                    asset={project.heroImage}
                    tone="dark"
                    priority
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </RevealFrame>
                {project.heroImage.caption && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#1F1C1B]/90 via-[#1F1C1B]/45 to-transparent px-5 py-4">
                    <p className="font-mono text-xs text-[#DFB791]">
                      {project.heroImage.caption}
                    </p>
                  </div>
                )}
              </SharedProjectMedia>
            </div>
          </div>

          {/* Quick-Facts Bar */}
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[#DFB791]/20 bg-[#DFB791]/18 sm:grid-cols-2 lg:grid-cols-5">
            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#B98760]">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>Location</span>
              </p>
              <p className="text-xs font-medium leading-relaxed text-[#F6EFE6]">
                {project.location}
              </p>
            </div>

            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#B98760]">
                <Building2 className="h-3 w-3" aria-hidden="true" />
                <span>Configuration</span>
              </p>
              <p className="text-xs font-medium leading-relaxed text-[#F6EFE6]">
                {project.type}
              </p>
            </div>

            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#B98760]">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Carpet Areas</span>
              </p>
              <p className="font-mono text-xs font-medium leading-relaxed text-[#DFB791]">
                {carpetSummary}
              </p>
            </div>

            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#B98760]">
                <Calendar className="h-3 w-3" aria-hidden="true" />
                <span>Possession</span>
              </p>
              <p className="text-xs font-medium leading-relaxed text-[#F6EFE6]">
                {project.possessionDate}
              </p>
            </div>

            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1 sm:col-span-2 lg:col-span-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#B98760]">
                <FileCheck2 className="h-3 w-3" aria-hidden="true" />
                <span>MahaRERA</span>
              </p>
              <p className="font-mono text-xs font-medium leading-relaxed text-[#F6EFE6]">
                {project.reraNumber}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 2. OVERVIEW WITH SHORT STORY (hidden if no data) */}
      {hasOverview && (
        <section id="overview" className="surface-light py-16 md:py-24">
          <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9B613B]">
                  Architectural Narrative
                </p>
                <SplitHeading
                  as="h2"
                  mode="words"
                  text="About"
                  accentText={project.name}
                  accentClassName="text-[#A6623A]"
                  className="type-h2 text-[#1F1C1B]"
                />
              </div>

              <div className="space-y-4">
                {storyParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="type-body text-[#424041] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Project Team / Consultants Card (auto-hidden if absent) */}
            {hasConsultants && project.consultants && (
              <div className="lg:col-span-5">
                <div className="rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-6 sm:p-7 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#424041]/14 pb-3">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#9B613B]">
                      Project Consultants
                    </p>
                    <BrandLogo variant="mark-dark" className="h-6 w-6" />
                  </div>

                  <dl className="space-y-4 text-sm">
                    {project.consultants.architect && (
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9B613B]">
                          Architect
                        </dt>
                        <dd className="mt-1 font-medium text-[#1F1C1B]">
                          {project.consultants.architect}
                        </dd>
                      </div>
                    )}
                    {project.consultants.structuralDesigner && (
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9B613B]">
                          Structural Designer
                        </dt>
                        <dd className="mt-1 font-medium text-[#1F1C1B]">
                          {project.consultants.structuralDesigner}
                        </dd>
                      </div>
                    )}
                    {project.consultants.legalAdvisor && (
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9B613B]">
                          Legal Advisor
                        </dt>
                        <dd className="mt-1 font-medium text-[#1F1C1B]">
                          {project.consultants.legalAdvisor}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. FLOOR PLANS + ROOM TABLE + 3D ISOMETRIC (auto-hidden if empty) */}
      <FloorPlansSection
        projectName={project.name}
        units={project.units}
        floorPlanImage={project.floorPlanImage}
        isometricImage={project.isometricImage}
        floorPlanMeta={project.floorPlanMeta}
      />

      {/* 4. SPECIFICATIONS ACCORDION (auto-hidden if empty) */}
      <SpecificationsAccordion specs={project.specs} />

      {/* 5. AMENITIES & HIGHLIGHTS VISUAL GRID (auto-hidden if empty) */}
      {hasAmenitiesOrHighlights && (
        <section
          id="amenities"
          className="surface-dark py-16 md:py-24 border-t border-[#DFB791]/12"
        >
          <div className="site-container space-y-12">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DFB791]">
                Thoughtful Everyday Living
              </p>
              <SplitHeading
                as="h2"
                mode="words"
                text="Amenities &"
                accentText="Key Highlights"
                className="type-h2 text-[#F6EFE6]"
              />
            </div>

            {/* Design Highlights Pillars */}
            {hasHighlights && project.highlights && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {project.highlights.map((hl, idx) => (
                  <div
                    key={hl.title}
                    className="rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625] p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#B98760]">
                        0{idx + 1}
                      </span>
                      <Sparkles
                        className="h-4 w-4 text-[#DFB791]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="type-h4 text-[#DFB791]">{hl.title}</h3>
                    <p className="type-small text-[#F6EFE6]/78 leading-relaxed">
                      {hl.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Amenities Visual Grid */}
            {hasAmenities && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {project.amenities.map((amenity) => {
                  const Icon = getAmenityIcon(amenity);
                  return (
                    <div
                      key={amenity}
                      className="flex flex-col justify-between gap-4 rounded-[6px] border border-[#DFB791]/18 bg-[#2A2625]/70 p-5 transition-colors hover:border-[#DFB791]/50"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#1F1C1B] text-[#DFB791]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="text-sm font-medium leading-snug text-[#F6EFE6]">
                        {amenity}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Visual Amenity Frames (Anandam-2 rooftop solar & stilt parking) */}
            {project.slug === "anandam-2" && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 pt-2">
                <div className="overflow-hidden rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]">
                  <MediaFrame
                    slotId="PROJ-A2-AMEN-SOLAR"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="aspect-[4/3] w-full"
                  />
                  <p className="border-t border-[#DFB791]/12 px-4 py-3 text-xs text-[#F6EFE6]/80">
                    10 kW Common Solar Array &amp; Terrace Celebration Hall
                  </p>
                </div>
                <div className="overflow-hidden rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]">
                  <MediaFrame
                    slotId="PROJ-A2-AMEN-PARKING"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="aspect-[4/3] w-full"
                  />
                  <p className="border-t border-[#DFB791]/12 px-4 py-3 text-xs text-[#F6EFE6]/80">
                    Covered Stilt Car &amp; 2W Parking with Entrance Gate
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. LOCATION: MAP EMBED & LANDMARKS (auto-hidden if absent) */}
      <LocationSection
        projectName={project.name}
        roadWidth={project.roadWidth}
        locationDetails={project.locationDetails}
      />

      {/* 7. GALLERY: MASONRY + LIGHTBOX (auto-hidden if empty) */}
      <ProjectGallerySection
        projectName={project.name}
        gallery={project.gallery}
      />

      {/* 8. CONSTRUCTION PROGRESS TIMELINE (auto-hidden if empty) */}
      <ConstructionTimelineSection
        projectName={project.name}
        progressPercent={project.progressPercent}
        updates={project.updates}
      />

      {/* 9. SOLAR SAVINGS CALCULATOR (shown ONLY for projects with solar) */}
      <SolarSavingsCalculator
        projectName={project.name}
        solar={project.solar}
      />

      {/* 10. GATED BROCHURE DOWNLOAD + PER-PROJECT ENQUIRY FORM */}
      <GatedBrochureAndEnquiry
        projectSlug={project.slug}
        projectName={project.name}
        units={project.units}
        brochure={project.brochure}
      />

      {/* Project Disclaimers (if present) */}
      {hasLegalNotes && (
        <section className="surface-dark border-t border-[#DFB791]/12 py-8">
          <div className="site-container space-y-2 text-xs leading-relaxed text-[#F6EFE6]/60">
            {project.disclaimer && <p>{project.disclaimer}</p>}
            {project.additionalChargesNote && (
              <p>{project.additionalChargesNote}</p>
            )}
          </div>
        </section>
      )}

      {/* 11. OTHER PROJECTS ROW */}
      {otherProjects.length > 0 && (
        <section className="surface-light py-16 md:py-20 border-t border-[#424041]/12">
          <div className="site-container space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9B613B]">
                  Continue Exploring
                </p>
                <SplitHeading
                  as="h2"
                  mode="words"
                  text="Other"
                  accentText="Projects"
                  accentClassName="text-[#A6623A]"
                  className="type-h2 text-[#1F1C1B]"
                />
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 self-start rounded-[4px] border border-[#424041]/25 px-4 py-2.5 text-xs font-semibold text-[#1F1C1B] transition-colors hover:border-[#A6623A] hover:text-[#A6623A]"
              >
                <span>View All Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {otherProjects.map((other) => (
                <TiltCard key={other.slug} cursorLabel="View" className="h-full">
                  <Link
                    href={`/projects/${other.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] transition-colors hover:border-[#A6623A]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2A2625]">
                      <MediaFrame
                        asset={other.heroImage}
                        tone="light"
                        className="h-full w-full"
                        imageClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute left-3 top-3 z-10">
                        <StatusBadge status={other.status} />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                      <div className="space-y-2">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#9B613B]">
                          {getProjectCategoryType(other)}
                        </p>
                        <h3 className="type-h4 text-[#1F1C1B] transition-colors group-hover:text-[#A6623A]">
                          {other.name}
                        </h3>
                        <p className="text-xs text-[#424041]/80">
                          {other.location}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#424041]/14 pt-3 font-mono text-xs text-[#A6623A]">
                        <span className="link-underline-draw">
                          Explore Project
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
