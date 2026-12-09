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

  const [openCategories, setOpenCategories] = useState<string[]>(() =>
    groupedSpecs.length > 0 ? [groupedSpecs[0].category] : []
  );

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
      className="surface-light py-12 md:py-16 border-t border-[#424041]/12"
    >
      <div className="site-container space-y-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#824926]">
              Materials &amp; Engineering Standards
            </p>
            <h2 className="type-h2 text-[#1F1C1B]">
              Technical <span className="text-[#824926]">Specifications</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="min-h-[44px] self-start rounded-[4px] border border-[#424041]/25 bg-[#EFE5D8] px-4 py-2 font-mono text-xs font-medium text-[#1F1C1B] transition-colors hover:border-[#824926] hover:text-[#824926]"
          >
            {allExpanded ? "Collapse All" : "Expand All"}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start">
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
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-[#1F1C1B] text-[#DFB791]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="type-h4 text-[#1F1C1B]">
                        {group.category}
                      </h3>
                      <p className="font-sans text-[13px] font-medium text-[#824926]">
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
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#424041]/20 text-[#1F1C1B]"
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
                      <ul className="space-y-2.5 border-t border-[#424041]/14 bg-[#F6EFE6] px-5 py-4 text-sm text-[#424041]">
                        {group.items.map((item, idx) => (
                          <li
                            key={`${group.category}-${idx}`}
                            className="flex items-start gap-2.5 leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#A6623A]"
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
