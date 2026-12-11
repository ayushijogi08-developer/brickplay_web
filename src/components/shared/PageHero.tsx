import type { ReactNode } from "react";
import Link from "next/link";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";

interface PageHeroProps {
    /** Last item of the breadcrumb, e.g. "Updates" */
    crumb: string;
    /** Small mono line above the title */
    eyebrow: string;
    /** Optional second part of the eyebrow, hidden on phones */
    eyebrowSuffix?: string;
    /** First part of the heading (white) */
    title: string;
    /** Second part of the heading (gold accent) */
    accent: string;
    /** Intro text under the heading */
    description: ReactNode;
    /** Optional block on the right side (desktop) / below the text (phone) */
    aside?: ReactNode;
    /** Optional full-width content below the heading (e.g. action cards) */
    children?: ReactNode;
}

/**
 * One hero for every inner page. It is a copy of the Projects page hero
 * (same background glows, breadcrumb, eyebrow line, heading size + gold accent,
 * text colours and spacing) so all pages look identical at the top.
 * Also renders the brick divider that sits under the hero.
 */
export function PageHero({
    crumb,
    eyebrow,
    eyebrowSuffix,
    title,
    accent,
    description,
    aside,
    children,
}: PageHeroProps) {
    return (
        <>
            <section className="surface-dark brick-grid-subtle relative min-h-[26rem] overflow-hidden pb-8 pt-24 md:min-h-[34rem] md:pb-20 md:pt-36">
                {/* ambient glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#A6623A]/20 blur-[140px]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#DFB791]/10 blur-[140px]"
                />

                <div className="site-container relative">
                    {/* Breadcrumb */}
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-2 flex items-center gap-2 font-mono text-xs text-[#DFB791]/80 md:mb-14"
                    >
                        <Link
                            href="/"
                            className="link-underline-draw inline-flex min-h-[44px] items-center transition-colors hover:text-[#DFB791]"
                        >
                            Home
                        </Link>
                        <span className="text-[#DFB791]/40">/</span>
                        <span className="text-[#F6EFE6]">{crumb}</span>
                    </nav>

                    <div
                        className={[
                            "grid items-end gap-6 md:gap-12",
                            aside ? "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16" : "",
                        ].join(" ")}
                    >
                        <div className="space-y-3 md:space-y-6">
                            <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#DFB791] sm:gap-3 sm:text-xs sm:tracking-[0.24em]">
                                <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[#DFB791]/60 sm:w-10" />
                                {eyebrow}
                                {eyebrowSuffix && (
                                    <>
                                        <span className="hidden text-[#DFB791]/40 sm:inline">•</span>
                                        <span className="hidden sm:inline">{eyebrowSuffix}</span>
                                    </>
                                )}
                            </p>

                            <SplitHeading
                                as="h1"
                                mode="chars"
                                immediate
                                text={title}
                                accentText={accent}
                                className="type-display text-[#F6EFE6]"
                            />

                            <FadeUpText immediate delay={0.14}>
                                <div className="space-y-4 text-sm leading-relaxed text-[#F6EFE6]/70 sm:text-base md:text-lg">
                                    {description}
                                </div>
                            </FadeUpText>
                        </div>

                        {aside && <div className="relative lg:w-full lg:justify-self-end">{aside}</div>}
                    </div>

                    {children && <div className="mt-8 md:mt-12">{children}</div>}
                </div>
            </section>

            <div className="brick-strip-divider" aria-hidden="true" />
        </>
    );
}