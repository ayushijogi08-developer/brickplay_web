"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrickWall,
  ChevronDown,
  DoorOpen,
  Droplets,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import { MOTION } from "@/lib/tokens";
import type { SpecGroup } from "@/types/project";

interface SpecificationsAccordionProps {
  specs: SpecGroup[];
}

const CANONICAL_GROUPS = [
  "Structure",
  "Flooring",
  "Kitchen and toilets",
  "Doors and windows",
  "Electrification",
  "Key features",
] as const;

function mapToCanonicalGroup(rawCategory: string): string {
  const c = rawCategory.toLowerCase();
  if (
    c.includes("structure") ||
    c.includes("brick") ||
    c.includes("plaster") ||
    c.includes("terrace")
  ) {
    return "Structure";
  }
  if (c.includes("floor") || c.includes("til") || c.includes("paint")) {
    return "Flooring";
  }
  if (c.includes("kitchen") || c.includes("toilet") || c.includes("plumb")) {
    return "Kitchen and toilets";
  }
  if (c.includes("door") || c.includes("window") || c.includes("balcony")) {
    return "Doors and windows";
  }
  if (c.includes("electr") || c.includes("lift") || c.includes("elev")) {
    return "Electrification";
  }
  if (c.includes("key") || c.includes("feature")) {
    return "Key features";
  }
  return rawCategory;
}

function getGroupIcon(category: string) {
  const c = category.toLowerCase();
  if (c.includes("structure")) return BrickWall;
  if (c.includes("floor")) return Layers;
  if (c.includes("kitchen")) return Droplets;
  if (c.includes("door")) return DoorOpen;
  if (c.includes("electr")) return Zap;
  return Sparkles;
}

export function SpecificationsAccordion({
  specs,
}: SpecificationsAccordionProps) {
  const groupedSpecs = useMemo(() => {
    const map = new Map<string, string[]>();

    for (const group of specs) {
      const validItems = group.items.filter((i) => i.trim().length > 0);
      if (validItems.length === 0) continue;

      const target = mapToCanonicalGroup(group.category);
      const existing = map.get(target) ?? [];
      map.set(target, [...existing, ...validItems]);
    }

    const ordered: SpecGroup[] = [];
    for (const canonical of CANONICAL_GROUPS) {
      const items = map.get(canonical);
      if (items && items.length > 0) {
        ordered.push({ category: canonical, items });
        map.delete(canonical);
      }
    }
    for (const [category, items] of map.entries()) {
      ordered.push({ category, items });
    }

    return ordered;
  }, [specs]);

  const [openCategories, setOpenCategories] = useState<string[]>([]);

  if (groupedSpecs.length === 0) return null;

  const allExpanded = openCategories.length === groupedSpecs.length;

  const toggleCategory = (category: string) => {
    setOpenCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenCategories([]);
    } else {
      setOpenCategories(groupedSpecs.map((g) => g.category));
    }
  };

  return (
    <section
      id="specifications"
      className="surface-light py-8 md:py-24 border-t border-[#424041]/12"
    >
      <div className="site-container space-y-4 md:space-y-10">
        <div className="flex flex-row items-end justify-between gap-3 sm:gap-4">
          <div className="min-w-0 max-w-2xl space-y-1 md:space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#824926] sm:text-xs sm:tracking-[0.2em]">
              Materials &amp; Engineering Standards
            </p>
            <h2 className="font-display text-2xl leading-tight text-[#1F1C1B] sm:text-3xl md:text-4xl">
              Technical <span className="text-[#824926]">Specifications</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="min-h-[36px] shrink-0 whitespace-nowrap rounded-[4px] border border-[#424041]/25 bg-[#EFE5D8] px-2.5 py-1.5 font-mono text-[11px] sm:min-h-[44px] sm:px-4 sm:py-2 sm:text-xs font-medium text-[#1F1C1B] transition-colors hover:border-[#824926] hover:text-[#824926]"
          >
            {allExpanded ? "Collapse All" : "Expand All"}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:gap-4 lg:grid-cols-2 lg:items-start">
          {groupedSpecs.map((group) => {
            const isOpen = openCategories.includes(group.category);
            const Icon = getGroupIcon(group.category);
            const panelId = `spec-panel-${group.category
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}`;

            return (
              <div
                key={group.category}
                className="overflow-hidden rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] transition-colors hover:border-[#A6623A]/60"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleCategory(group.category)}
                  className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left sm:gap-4 sm:px-5 sm:py-4"
                >
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-[#1F1C1B] text-[#DFB791] sm:h-9 sm:w-9">
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    </span>
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                      <h3 className="font-sans text-[15px] font-semibold leading-snug text-[#1F1C1B] sm:text-lg">
                        {group.category}
                      </h3>
                      <p className="font-sans text-[11px] font-medium text-[#824926] sm:text-[13px]">
                        {group.items.length} specification
                        {group.items.length === 1 ? "" : "s"}
                      </p>
                    </div>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{
                      duration: MOTION.duration.fast,
                      ease: MOTION.ease.outExpo,
                    }}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border sm:h-8 sm:w-8 border-[#424041]/20 text-[#1F1C1B]"
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: MOTION.duration.base,
                        ease: MOTION.ease.outExpo,
                      }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-1.5 border-t border-[#424041]/14 bg-[#F6EFE6] px-3 py-3 text-[13px] text-[#424041] sm:space-y-2.5 sm:px-5 sm:py-4 sm:text-sm">
                        {group.items.map((item, idx) => (
                          <li
                            key={`${group.category}-${idx}`}
                            className="flex items-start gap-2 leading-snug sm:gap-2.5 sm:leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 sm:mt-2 bg-[#A6623A]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}