"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { MOTION } from "@/lib/tokens";

export interface FilterTabItem {
    value: string;
    label: string;
    count?: number;
}

interface FilterTabsProps {
    items: FilterTabItem[];
    value: string;
    onChange: (value: string) => void;
    ariaLabel: string;
    /** Must be unique per tabs group on the page (drives the sliding pill) */
    layoutId: string;
}

/**
 * Shared filter tabs. Visual copy of the Projects page status tabs so every
 * page (Projects, Updates, Gallery) looks identical: same track, same dark
 * sliding pill, same text colours, same count badge, same sizes.
 */
export function FilterTabs({
    items,
    value,
    onChange,
    ariaLabel,
    layoutId,
}: FilterTabsProps) {
    return (
        <div
            role="tablist"
            aria-label={ariaLabel}
            className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-[#424041]/[0.06] p-1 [scrollbar-width:none] lg:gap-1.5 lg:p-1.5 [&::-webkit-scrollbar]:hidden"
        >
            {items.map((tab) => {
                const active = value === tab.value;
                return (
                    <button
                        key={tab.value}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(tab.value)}
                        className={[
                            "relative inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full px-3 text-[11px] font-semibold outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#A6623A] sm:text-xs lg:min-h-[40px] lg:gap-2 lg:px-4 lg:text-[13px]",
                            active
                                ? "text-[#F6EFE6]"
                                : "text-[#1F1C1B]/75 hover:text-[#1F1C1B]",
                        ].join(" ")}
                    >
                        {active && (
                            <motion.span
                                layoutId={layoutId}
                                transition={{
                                    duration: MOTION.duration.base,
                                    ease: MOTION.ease.outExpo,
                                }}
                                className="absolute inset-0 rounded-full bg-[#1F1C1B] shadow-[0_8px_20px_-8px_rgba(31,28,27,0.6)]"
                            />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                        {typeof tab.count === "number" && (
                            <span
                                className={[
                                    "relative z-10 inline-flex min-w-[16px] justify-center rounded-full px-1 py-0.5 font-mono text-[10px] leading-none lg:min-w-[22px] lg:px-1.5 lg:text-[11px]",
                                    active
                                        ? "bg-[#DFB791]/25 text-[#DFB791]"
                                        : "bg-[#424041]/10 text-[#424041]",
                                ].join(" ")}
                            >
                                {tab.count}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}

/** Same card that wraps the tabs on the Projects page */
export function FilterPanel({ children }: { children: ReactNode }) {
    return (
        <div className="space-y-3 rounded-2xl border border-[#424041]/10 bg-gradient-to-b from-white/80 to-[#F1E8DB] p-3 shadow-[0_20px_50px_-30px_rgba(66,40,20,0.35)] sm:p-5">
            {children}
        </div>
    );
}