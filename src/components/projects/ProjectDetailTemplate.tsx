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
import { ProjectAtAGlanceStrip } from "@/components/projects/ProjectAtAGlanceStrip";
import { ProjectSectionNav, type SectionNavItem } from "@/components/projects/ProjectSectionNav";
import { ReadMoreStory } from "@/components/projects/ReadMoreStory";
import { ProjectStackPlansAvailability } from "@/components/projects/ProjectStackPlansAvailability";
import { SpecificationsAccordion } from "@/components/projects/SpecificationsAccordion";
import { SolarSavingsCalculator } from "@/components/projects/SolarSavingsCalculator";
import { ProjectGallerySection } from "@/components/projects/ProjectGallerySection";
import { ConstructionTimelineSection } from "@/components/projects/ConstructionTimelineSection";
import { LocationSection } from "@/components/projects/LocationSection";
import { BackToTop } from "@/components/projects/BackToTop";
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

  const reraDisplay =
    project.compliance?.reraNumber?.trim() ||
    project.reraNumber?.trim() ||
    "MahaRERA number to be added";
  const priceDisplay = project.price?.trim() || "Price on request";
  const possessionDisplay =
    project.timeline?.possessionDate || project.possessionDate;
  const progressValue =
    project.timeline?.progressPercent ?? project.progressPercent;
  const projectUpdates =
    project.timeline?.updates && project.timeline.updates.length > 0
      ? project.timeline.updates
      : project.updates;
  const resolvedConsultants = {
    architect:
      project.compliance?.architect || project.consultants?.architect,
    structuralDesigner:
      project.compliance?.structuralDesigner ||
      project.consultants?.structuralDesigner,
    legalAdvisor:
      project.compliance?.legalAdvisor || project.consultants?.legalAdvisor,
  };

  const hasConsultants = Boolean(
    resolvedConsultants.architect ||
    resolvedConsultants.structuralDesigner ||
    resolvedConsultants.legalAdvisor
  );

  const hasOverview =
    storyParagraphs.length > 0 ||
    hasConsultants ||
    Boolean(project.compliance?.approvals?.length);
  const hasAmenities = project.amenities && project.amenities.length > 0;
  const hasHighlights = project.highlights && project.highlights.length > 0;
  const hasAmenitiesOrHighlights = hasAmenities || hasHighlights;
  const hasLegalNotes = Boolean(
    project.additionalChargesNote
  );

  const navItems: SectionNavItem[] = [
    ...(hasOverview ? [{ id: "overview", label: "Overview" }] : []),
    ...(project.floorPlans || project.units.length > 0 || project.floorPlanImage
      ? [{ id: "floor-plans", label: "Floor plans" }]
      : []),
    ...(project.floorLayout && project.floorLayout.length > 0
      ? [{ id: "building-stack", label: "Availability" }]
      : []),
    ...(hasAmenitiesOrHighlights
      ? [{ id: "amenities", label: "Amenities" }]
      : []),
    ...(project.specs && project.specs.length > 0
      ? [{ id: "specifications", label: "Specifications" }]
      : []),
    ...(project.locationDetails
      ? [{ id: "location", label: "Location" }]
      : []),
    ...(projectUpdates && projectUpdates.length > 0
      ? [{ id: "construction-progress", label: "Updates" }]
      : []),
    { id: "enquire-and-brochure", label: "Enquire" },
  ];

  return (
    <>
      {/* 1. HERO + QUICK-FACTS BAR */}
      <section className="surface-dark brick-grid-subtle pt-24 pb-6 md:pt-28 md:pb-8">
        <div className="site-container space-y-5 lg:space-y-6">
          {/* Top Brand & Breadcrumb Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFB791]/18 pb-2">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#DFB791]"
            >
              <Link
                href="/"
                className="link-underline-draw inline-flex min-h-[36px] items-center px-1 hover:text-[#F6EFE6] transition-colors"
              >
                Home
              </Link>
              <span className="text-[#DFB791]/50">/</span>
              <Link
                href="/projects"
                className="link-underline-draw inline-flex min-h-[36px] items-center px-1 hover:text-[#F6EFE6] transition-colors"
              >
                Projects
              </Link>
              <span className="text-[#DFB791]/50">/</span>
              <span className="text-[#F6EFE6]">{project.name}</span>
            </nav>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-[13px] text-[#F6EFE6]/85">
                <BrandLogo variant="mark-light" className="h-5 w-5" />
                <span className="font-sans text-[13px] font-semibold tracking-wide text-[#DFB791]">
                  A Unit by {siteConfig.company.displayName}
                </span>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DFB791]/35 px-3.5 py-1.5 text-[13px] font-medium text-[#DFB791] transition-colors hover:border-[#DFB791] hover:bg-[#DFB791] hover:text-[#1F1C1B]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Projects</span>
              </Link>
            </div>
          </div>

          {/* Split Hero Content & Render */}
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={project.status} />
                {project.roadWidth && (
                  <span className="rounded-[3px] border border-[#DFB791]/35 bg-[#2A2625] px-3 py-1 text-[13px] font-medium text-[#DFB791]">
                    {project.roadWidth}
                  </span>
                )}
                {project.solar?.enabled && (
                  <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#DFB791]/35 bg-[#2A2625] px-3 py-1 text-[13px] font-medium text-[#DFB791]">
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Solar Ready</span>
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <SharedProjectTitle
                  slug={project.slug}
                  className="type-display text-[#F6EFE6] lg:!text-6xl"
                >
                  {project.name}
                </SharedProjectTitle>
                {(project.identity?.tagline || project.tagline) && (
                  <p className="font-display text-lg text-[#DFB791] lg:text-xl">
                    {project.identity?.tagline || project.tagline}
                  </p>
                )}
                <p className="text-sm text-[#F6EFE6]/88 md:text-base">
                  {project.shortHighlight}
                </p>
              </div>

              {/* Hero Progress Bar for Ongoing Developments (e.g. Anandam-2) */}
              {project.status === "ongoing" &&
                typeof progressValue === "number" && (
                  <div className="space-y-2 rounded-[6px] border border-[#DFB791]/30 bg-[#2A2625] p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
                      <span className="text-[#F6EFE6]">
                        Construction Progress
                      </span>
                      <span className="text-[#DFB791]">
                        {progressValue}% Complete
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={progressValue}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${project.name} construction completion ${progressValue} percent`}
                      className="h-2.5 w-full overflow-hidden rounded-full bg-[#1F1C1B]"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#A6623A] to-[#DFB791]"
                        style={{
                          width: `${Math.max(0, Math.min(100, progressValue))}%`,
                        }}
                      />
                    </div>
                    {projectUpdates[1]?.title || projectUpdates[0]?.title ? (
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#F6EFE6]/80">
                        <span>
                          Current stage:{" "}
                          <strong className="font-medium text-[#DFB791]">
                            {
                              (
                                projectUpdates.find(
                                  (u) =>
                                    u.stage?.toLowerCase() === "in progress"
                                ) || projectUpdates[0]
                              )?.title
                            }
                          </strong>
                        </span>
                        <a
                          href="#construction-progress"
                          className="link-underline-draw font-medium text-[#DFB791]"
                        >
                          See timeline
                        </a>
                      </div>
                    ) : null}
                  </div>
                )}

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton>
                  <a
                    href="#enquire-and-brochure"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-2.5 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                  >
                    <span>
                      {project.slug === "anandam-2"
                        ? "Book a Site Visit"
                        : project.brochure
                          ? "Download Brochure & Book a Site Visit"
                          : `Book a Site Visit — ${project.name}`}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </MagneticButton>

                {(project.units.length > 0 || project.floorPlanImage) && (
                  <a
                    href="#floor-plans"
                    className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/40 px-5 py-2.5 text-sm font-semibold text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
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
                className="brick-chamfer relative aspect-[4/3.6] max-h-[calc(100svh-300px)] w-full overflow-hidden border border-[#DFB791]/25 bg-[#2A2625]"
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
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#1F1C1B]/92 via-[#1F1C1B]/50 to-transparent px-5 py-4">
                    <p className="text-[13px] font-medium text-[#F6EFE6]">
                      {project.heroImage.caption}
                    </p>
                  </div>
                )}
              </SharedProjectMedia>
            </div>
          </div>

          {/* Quick-Facts Bar (WCAG AA contrast, >= 13px labels) */}
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[#DFB791]/25 bg-[#DFB791]/20 sm:grid-cols-2 lg:grid-cols-5">
            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#DFB791]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Location</span>
              </p>
              <p className="text-sm font-medium leading-relaxed text-[#F6EFE6]">
                {project.location}
              </p>
            </div>

            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#DFB791]">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Configuration</span>
              </p>
              <p className="text-sm font-medium leading-relaxed text-[#F6EFE6]">
                {project.type}
              </p>
            </div>

            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#DFB791]">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Carpet Areas</span>
              </p>
              <p className="text-sm font-semibold leading-relaxed text-[#DFB791]">
                {carpetSummary}
              </p>
            </div>

            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#DFB791]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Possession</span>
              </p>
              <p className="text-sm font-medium leading-relaxed text-[#F6EFE6]">
                {possessionDisplay}
              </p>
            </div>

            <div className="bg-[#2A2625] p-4 sm:p-5 space-y-1.5 sm:col-span-2 lg:col-span-1">
              <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#DFB791]">
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>MahaRERA &amp; Pricing</span>
              </p>
              <p className="text-sm font-medium leading-relaxed text-[#F6EFE6]">
                {reraDisplay}
              </p>
              <p className="text-[13px] font-medium text-[#DFB791]">
                {priceDisplay}
              </p>
            </div>
          </div>

          {/* Latest Site Updates Photo Strip with Dates (Anandam-2 / Ongoing Hero) */}
          {project.status === "ongoing" && projectUpdates.length > 0 && (
            <div className="space-y-4 rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-lg font-medium text-[#F6EFE6]">
                    Latest site updates
                  </h2>
                  <span className="rounded-[3px] border border-[#DFB791]/30 bg-[#1F1C1B] px-2.5 py-0.5 text-[13px] font-medium text-[#DFB791]">
                    {projectUpdates.length} stages logged
                  </span>
                </div>
                <a
                  href="#construction-progress"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#DFB791] transition-colors hover:text-[#F6EFE6]"
                >
                  <span className="link-underline-draw">
                    View full construction timeline
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {projectUpdates.slice(0, 4).map((upd) => (
                  <a
                    key={upd.id}
                    href="#construction-progress"
                    className="group overflow-hidden rounded-[6px] border border-[#DFB791]/20 bg-[#1F1C1B] transition-colors hover:border-[#DFB791]/60"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <MediaFrame
                        slotId={upd.image?.slotId}
                        asset={upd.image}
                        tone="dark"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                        className="h-full w-full"
                        imageClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1F1C1B]/70 to-transparent"
                      />
                      <span className="absolute left-2.5 top-2.5 z-10 rounded-[3px] border border-[#DFB791]/35 bg-[#1F1C1B]/88 px-2.5 py-0.5 text-[13px] font-medium text-[#DFB791] backdrop-blur-sm">
                        {upd.date}
                      </span>
                    </div>
                    <div className="space-y-1 p-3.5">
                      <p className="text-[13px] font-medium text-[#DFB791]">
                        {upd.stage}
                      </p>
                      <p className="line-clamp-2 text-sm font-semibold leading-snug text-[#F6EFE6] transition-colors group-hover:text-[#DFB791]">
                        {upd.title}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Sticky Section Navigation */}
      <ProjectSectionNav items={navItems} />

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 2. PROJECT AT A GLANCE STRIP (Animated Counters) */}
      <ProjectAtAGlanceStrip project={project} />

      {/* 6a. OVERVIEW WITH SHORT STORY, COMPLIANCE & CONSULTANTS (hidden if no data) */}
      {hasOverview && (
        <section id="overview" className="surface-dark py-8 md:py-10 border-t border-[#DFB791]/12">
          <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DFB791]">
                  Architectural Narrative &amp; Compliance
                </p>
                <SplitHeading
                  as="h2"
                  mode="words"
                  text="About"
                  accentText={project.name}
                  className="type-h2 text-[#F6EFE6]"
                />
              </div>

              <ReadMoreStory paragraphs={storyParagraphs} />

              <div className="grid grid-cols-1 gap-4 rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625] p-5 sm:grid-cols-2">
                <div>
                  <p className="font-sans font-medium text-[13px] text-[#B98760]">
                    MahaRERA Registration
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#DFB791]">
                    {reraDisplay}
                  </p>
                </div>
                <div>
                  <p className="font-sans font-medium text-[13px] text-[#B98760]">
                    Pricing
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#F6EFE6]">
                    {priceDisplay}
                  </p>
                </div>
                {project.compliance?.approvals &&
                  project.compliance.approvals.length > 0 && (
                    <div className="sm:col-span-2 border-t border-[#DFB791]/12 pt-3">
                      <p className="font-sans font-medium text-[13px] text-[#B98760]">
                        Approvals &amp; Highlights
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {project.compliance.approvals.map((appr) => (
                          <li
                            key={appr}
                            className="rounded-[3px] border border-[#DFB791]/25 bg-[#1F1C1B] px-2.5 py-1 font-mono text-[13px] text-[#F6EFE6]/85"
                          >
                            {appr}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </div>

            {/* Project Team / Consultants Card (auto-hidden if absent) */}
            {hasConsultants && (
              <div className="lg:col-span-5">
                <div className="rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625] p-6 sm:p-7 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#DFB791]/14 pb-3">
                    <p className="font-sans font-medium text-xs text-[#DFB791]">
                      Project Consultants
                    </p>
                    <BrandLogo variant="mark-light" className="h-6 w-6" />
                  </div>

                  <dl className="space-y-4 text-sm">
                    {resolvedConsultants.architect && (
                      <div>
                        <dt className="font-sans font-medium text-[13px] text-[#B98760]">
                          Architect
                        </dt>
                        <dd className="mt-1 font-medium text-[#F6EFE6]">
                          {resolvedConsultants.architect}
                        </dd>
                      </div>
                    )}
                    {resolvedConsultants.structuralDesigner && (
                      <div>
                        <dt className="font-sans font-medium text-[13px] text-[#B98760]">
                          Structural Designer
                        </dt>
                        <dd className="mt-1 font-medium text-[#F6EFE6]">
                          {resolvedConsultants.structuralDesigner}
                        </dd>
                      </div>
                    )}
                    {resolvedConsultants.legalAdvisor && (
                      <div>
                        <dt className="font-sans font-medium text-[13px] text-[#B98760]">
                          Legal Advisor
                        </dt>
                        <dd className="mt-1 font-medium text-[#F6EFE6]">
                          {resolvedConsultants.legalAdvisor}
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

      {/* 3. INTERACTIVE BUILDING STACK, 4. UNIT CONFIGS & FLOOR PLANS, 5. AVAILABILITY TABLE */}
      <ProjectStackPlansAvailability project={project} />

      {/* 6c. AMENITIES & HIGHLIGHTS VISUAL GRID (auto-hidden if empty) */}
      {hasAmenitiesOrHighlights && (
        <section
          id="amenities"
          className="surface-dark py-5 md:py-6 border-t border-[#DFB791]/12"
        >
          <div className="site-container space-y-5 lg:space-y-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DFB791]">
                Thoughtful Everyday Living
              </p>
              <SplitHeading
                as="h2"
                mode="words"
                text="Amenities &"
                accentText="Key Highlights"
                className="type-h2 text-[#F6EFE6] lg:!text-4xl"
              />
            </div>

            {/* Design Highlights Pillars */}
            {hasHighlights && project.highlights && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {project.highlights.map((hl, idx) => (
                  <div
                    key={hl.title}
                    className="rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625] p-4 space-y-2"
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
                      className="flex flex-col justify-between gap-3 rounded-[6px] border border-[#DFB791]/18 bg-[#2A2625]/70 p-4 transition-colors hover:border-[#DFB791]/50"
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

            {/* Visual Elevation & Gate Frames (Anandam-2 real brochure crops) */}
            {project.slug === "anandam-2" && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="overflow-hidden rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]">
                  <MediaFrame
                    slotId="PROJ-A2-AMEN-SOLAR"
                    asset={{
                      slotId: "PROJ-A2-AMEN-SOLAR",
                      src: "/images/projects/anandam-2/facade-upper.webp",
                      alt: "Anandam-2 upper residential floors and roofline with recessed balconies",
                      placeholderLabel: "Anandam-2 upper floors and roofline",
                    }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="aspect-[16/9] w-full"
                  />
                  <p className="border-t border-[#DFB791]/12 px-4 py-3 text-xs text-[#F6EFE6]/80">
                    Upper Residential Floors, Recessed Balconies &amp; Solar-Ready Rooftop
                  </p>
                </div>
                <div className="overflow-hidden rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]">
                  <MediaFrame
                    slotId="PROJ-A2-AMEN-PARKING"
                    asset={{
                      slotId: "PROJ-A2-AMEN-PARKING",
                      src: "/images/projects/anandam-2/entrance-gate.webp",
                      alt: "Anandam-2 sliding entrance gate, landscaped planters, and covered stilt parking bay",
                      placeholderLabel: "Anandam-2 entrance gate and stilt bay",
                    }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="aspect-[16/9] w-full"
                  />
                  <p className="border-t border-[#DFB791]/12 px-4 py-3 text-xs text-[#F6EFE6]/80">
                    Covered Stilt Car &amp; 2W Parking with Sliding Compound Gate
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6b. SPECIFICATIONS ACCORDION (auto-hidden if empty) */}
      <SpecificationsAccordion specs={project.specs} />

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
        status={project.status}
        possessionDate={possessionDisplay}
        progressPercent={progressValue}
        updates={projectUpdates}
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
        floorPlanUnits={project.floorPlans?.units}
        brochure={project.brochure}
      />

      {/* Project Disclaimers (if present) */}
      {hasLegalNotes && (
        <section className="surface-dark border-t border-[#DFB791]/18 py-8">
          <div className="site-container space-y-2 text-[13px] leading-relaxed text-[#F6EFE6]/82">
            {project.additionalChargesNote && (
              <p>{project.additionalChargesNote}</p>
            )}
          </div>
        </section>
      )}

      {/* 11. OTHER PROJECTS ROW */}
      {otherProjects.length > 0 && (
        <section className="surface-light border-t border-[#424041]/14 py-6 lg:flex lg:min-h-[calc(100svh-120px)] lg:items-center lg:py-5">
          <div className="site-container w-full space-y-4 lg:space-y-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <p className="font-mono text-[13px] uppercase tracking-[0.18em] text-[#824926]">
                  Continue Exploring
                </p>
                <SplitHeading
                  as="h2"
                  mode="words"
                  text="Other"
                  accentText="Projects"
                  accentClassName="text-[#824926]"
                  className="type-h2 text-[#1F1C1B] lg:!text-4xl"
                />
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 self-start rounded-[4px] border border-[#424041]/25 px-4 py-2.5 text-sm font-semibold text-[#1F1C1B] transition-colors hover:border-[#824926] hover:text-[#824926]"
              >
                <span>View All Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {otherProjects.map((other) => (
                <TiltCard key={other.slug} cursorLabel="View" className="h-full">
                  <Link
                    href={`/projects/${other.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] transition-colors hover:border-[#A6623A]"
                  >
                    <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-[#2A2625]">
                      <MediaFrame
                        asset={other.heroImage}
                        tone="light"
                        className="h-full w-full"
                        imageClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1F1C1B]/55 to-transparent"
                      />
                      <div className="absolute left-3 top-3 z-10">
                        <StatusBadge status={other.status} />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                      <div className="space-y-1.5">
                        <p className="text-[13px] font-semibold text-[#824926]">
                          {getProjectCategoryType(other)}
                        </p>
                        <h3 className="type-h4 text-[#1F1C1B] transition-colors group-hover:text-[#824926]">
                          {other.name}
                        </h3>
                        <p className="text-sm text-[#424041]">
                          {other.location}
                        </p>
                        {other.factChips && other.factChips.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {other.factChips.map((chip) => (
                              <span
                                key={`${other.slug}-${chip}`}
                                className="rounded-[4px] border border-[#424041]/20 bg-[#F6EFE6] px-2 py-0.5 text-xs font-medium text-[#1F1C1B]"
                              >
                                {chip}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between border-t border-[#424041]/15 pt-2 text-sm font-semibold text-[#824926]">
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

      <BackToTop />
    </>
  );
}