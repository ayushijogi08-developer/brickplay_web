import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { TiltCard } from "@/components/motion/TiltCard";
import { SplitHeading } from "@/components/motion/SplitTextReveal";
import { getProjectCategoryType } from "@/lib/projects";
import type { Project } from "@/types/project";

interface OtherProjectsSectionProps {
    projects: Project[];
}

/**
 * "Other Projects" row at the bottom of a project detail page.
 *
 * Mobile (< md): compact horizontal rows — thumbnail left, details right —
 * so all three projects fit in roughly one screen instead of three.
 * Desktop (md+): three equal image-led cards in a grid.
 */
export function OtherProjectsSection({ projects }: OtherProjectsSectionProps) {
    if (projects.length === 0) return null;

    return (
        <section
            aria-labelledby="other-projects-heading"
            className="surface-light border-t border-[#424041]/14 pb-28 pt-10 md:py-24"
        >
            <div className="site-container w-full">
                {/* Header: title left, "View all" right — on one line at every size */}
                <div className="mb-5 flex items-end justify-between gap-4 md:mb-8">
                    <div id="other-projects-heading">
                        <SplitHeading
                            as="h2"
                            mode="words"
                            text="Other"
                            accentText="Projects"
                            accentClassName="text-[#824926]"
                            className="type-h2 text-[#1F1C1B] lg:!text-4xl"
                        />
                        <p className="mt-1 text-sm text-[#424041] md:text-base">
                            More Bricksplay homes in Akola
                        </p>
                    </div>

                    <Link
                        href="/projects"
                        className="group inline-flex shrink-0 items-center gap-1.5 rounded-[4px] py-2 text-sm font-semibold text-[#824926] outline-none transition-colors hover:text-[#1F1C1B] focus-visible:ring-2 focus-visible:ring-[#A6623A] focus-visible:ring-offset-2 md:border md:border-[#424041]/25 md:px-4 md:py-2.5 md:text-[#1F1C1B] md:hover:border-[#824926] md:hover:text-[#824926]"
                    >
                        <span>
                            View all<span className="hidden md:inline"> projects</span>
                        </span>
                        <ArrowUpRight
                            className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                        />
                    </Link>
                </div>

                <ul className="flex flex-col gap-3 md:grid md:grid-cols-3 md:gap-5">
                    {projects.map((other) => (
                        <li key={other.slug} className="h-full">
                            <TiltCard cursorLabel="View" className="h-full">
                                <Link
                                    href={`/projects/${other.slug}`}
                                    aria-label={`${other.name}, ${other.location}`}
                                    className="group flex h-full overflow-hidden rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] outline-none transition-colors hover:border-[#A6623A] focus-visible:ring-2 focus-visible:ring-[#A6623A] focus-visible:ring-offset-2 md:flex-col"
                                >
                                    {/* Image */}
                                    <div className="relative w-[34%] max-w-[150px] shrink-0 self-stretch overflow-hidden bg-[#2A2625] md:aspect-[4/3] md:w-full md:max-w-none">
                                        <MediaFrame
                                            asset={other.heroImage}
                                            tone="light"
                                            className="absolute inset-0 h-full w-full"
                                            imageClassName="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                                            sizes="(max-width: 768px) 150px, 33vw"
                                        />
                                        {/* Badge sits on the image only on desktop */}
                                        <div className="absolute left-3 top-3 z-10 hidden md:block">
                                            <StatusBadge status={other.status} />
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="flex min-w-0 flex-1 flex-col p-3.5 md:p-5">
                                        <div className="mb-1.5 flex items-center justify-between gap-2 md:mb-2">
                                            <p className="truncate text-xs font-semibold text-[#824926] md:text-[13px]">
                                                {getProjectCategoryType(other)}
                                            </p>
                                            <StatusBadge
                                                status={other.status}
                                                className="shrink-0 !px-2 !py-0.5 !text-[11px] md:hidden"
                                            />
                                        </div>

                                        <h3 className="type-h4 leading-tight text-[#1F1C1B] transition-colors group-hover:text-[#824926]">
                                            {other.name}
                                        </h3>

                                        <p className="mt-1 flex items-start gap-1 text-[13px] leading-snug text-[#424041] md:text-sm">
                                            <MapPin className="mt-[2px] h-3.5 w-3.5 shrink-0 text-[#A6623A]" aria-hidden="true" />
                                            <span className="line-clamp-2">{other.location}</span>
                                        </p>

                                        {other.factChips && other.factChips.length > 0 && (
                                            <ul className="mt-2.5 flex flex-wrap gap-1 md:mt-3 md:gap-1.5">
                                                {other.factChips.map((chip, i) => (
                                                    <li
                                                        key={`${other.slug}-${chip}`}
                                                        className={[
                                                            "rounded-[3px] bg-[#F6EFE6] px-1.5 py-0.5 text-[11px] font-medium text-[#1F1C1B] md:px-2 md:text-xs",
                                                            // Keep mobile rows short: show the 2 most useful chips
                                                            i > 1 ? "hidden md:inline-block" : "inline-block",
                                                        ].join(" ")}
                                                    >
                                                        {chip}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {/* Footer CTA — desktop only; on mobile the whole row is the tap target */}
                                        <div className="mt-auto hidden items-center justify-between border-t border-[#424041]/15 pt-3 text-sm font-semibold text-[#824926] md:mt-5 md:flex">
                                            <span className="link-underline-draw">Explore project</span>
                                            <ArrowUpRight
                                                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </div>

                                    {/* Mobile chevron */}
                                    <div className="flex items-center pr-3 md:hidden" aria-hidden="true">
                                        <ArrowUpRight className="h-4 w-4 text-[#824926]" />
                                    </div>
                                </Link>
                            </TiltCard>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}