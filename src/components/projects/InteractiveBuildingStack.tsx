"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Compass, Layers, Sun, X } from "lucide-react";
import { MOTION, SHOW_DEMO_TAG } from "@/lib/tokens";
import type {
  FlatStatus,
  FloorFlatItem,
  FloorLayoutRow,
  ProjectBuilding,
} from "@/types/project";

interface InteractiveBuildingStackProps {
  projectName: string;
  building?: ProjectBuilding;
  floorLayout?: FloorLayoutRow[];
  selectedFloorFilter: number | "all";
  onSelectFloor: (floorNumber: number | "all") => void;
  onInspectFlatInPlan?: (flat: FloorFlatItem) => void;
  hasSolar?: boolean;
  isDemo?: boolean;
}

function getStatusPillClasses(status: FlatStatus): string {
  switch (status) {
    case "available":
      return "bg-[#1F1C1B] text-[#DFB791] border-[#DFB791]/45";
    case "booked":
      return "bg-[#9B613B] text-[#F6EFE6] border-[#9B613B]";
    case "sold":
      return "bg-[#424041] text-[#F6EFE6]/85 border-[#424041]";
  }
}

function getStatusDotColor(status: FlatStatus): string {
  switch (status) {
    case "available":
      return "bg-[#22C55E]";
    case "booked":
      return "bg-[#F59E0B]";
    case "sold":
      return "bg-[#424041]";
  }
}

export function InteractiveBuildingStack({
  projectName,
  building,
  floorLayout,
  selectedFloorFilter,
  onSelectFloor,
  onInspectFlatInPlan,
  hasSolar,
  isDemo = true,
}: InteractiveBuildingStackProps) {
  const prefersReduced = useReducedMotion();

  const sortedFloorsDesc = floorLayout
    ? [...floorLayout].sort((a, b) => b.floorNumber - a.floorNumber)
    : [];

  const defaultFlat = sortedFloorsDesc[sortedFloorsDesc.length - 1]?.flats[0]
    ? {
        floor: sortedFloorsDesc[sortedFloorsDesc.length - 1].floor,
        floorNumber: sortedFloorsDesc[sortedFloorsDesc.length - 1].floorNumber,
        flat: sortedFloorsDesc[sortedFloorsDesc.length - 1].flats[0],
      }
    : null;

  const [inspected, setInspected] = useState<{
    floor: string;
    floorNumber: number;
    flat: FloorFlatItem;
  } | null>(defaultFlat);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  useEffect(() => {
    if (!mobileSheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileSheetOpen]);

  if (!floorLayout || floorLayout.length === 0) return null;

  const handleFloorButtonClick = (floorNum: number | "all") => {
    onSelectFloor(floorNum);
    if (floorNum !== "all") {
      const matchFloor = floorLayout.find((f) => f.floorNumber === floorNum);
      if (matchFloor && matchFloor.flats[0]) {
        setInspected({
          floor: matchFloor.floor,
          floorNumber: matchFloor.floorNumber,
          flat: matchFloor.flats[0],
        });
      }
      const targetEl = document.getElementById("availability-table");
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section
      id="building-stack"
      aria-label="Interactive Building Stack"
      className="surface-light scroll-mt-16 py-10 md:py-14 border-b border-[#424041]/12"
    >
      <div className="site-container space-y-8">
        {/* Header & Floor Selector */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#824926]">
                Elevation Diagram • Interactive Floor Stack
              </p>
              {isDemo && SHOW_DEMO_TAG && (
                <span className="rounded-[2px] border border-[#424041]/25 bg-[#EFE5D8] px-2 py-0.5 font-sans font-medium text-[13px] text-[#424041]">
                  Sample stack
                </span>
              )}
            </div>
            <h2 className="type-h2 text-[#1F1C1B]">
              {projectName}{" "}
              <span className="text-[#824926]">Building Stack</span>
            </h2>
            <p className="type-small text-[#424041]">
              Hover or tap any residence block to inspect flat number, type,
              carpet area, facing, and availability. Select a floor to jump to
              its availability table.
            </p>
          </div>

          {/* Floor Selector Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectFloor("all")}
              className={[
                "min-h-[44px] rounded-[4px] px-3.5 py-2 font-mono text-xs font-medium transition-colors",
                selectedFloorFilter === "all"
                  ? "bg-[#1F1C1B] text-[#DFB791]"
                  : "border border-[#424041]/25 bg-[#EFE5D8] text-[#1F1C1B] hover:border-[#A6623A]",
              ].join(" ")}
            >
              All Floors
            </button>
            {[...floorLayout]
              .sort((a, b) => a.floorNumber - b.floorNumber)
              .map((row) => {
                const active = selectedFloorFilter === row.floorNumber;
                return (
                  <button
                    key={row.floorNumber}
                    type="button"
                    onClick={() => handleFloorButtonClick(row.floorNumber)}
                    className={[
                      "min-h-[44px] min-w-[44px] rounded-[4px] px-3 py-2 font-mono text-xs font-medium transition-colors",
                      active
                        ? "bg-[#A6623A] text-[#F6EFE6]"
                        : "border border-[#424041]/25 bg-[#EFE5D8] text-[#1F1C1B] hover:border-[#A6623A]",
                    ].join(" ")}
                  >
                    F{row.floorNumber}
                  </button>
                );
              })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Architectural Building Elevation Diagram */}
          <div className="lg:col-span-8 rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-4 sm:p-6 space-y-4">
            {/* Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#424041]/14 pb-3 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-[#1F1C1B]">
                  <span className="h-3 w-4 rounded-[2px] border border-[#1F1C1B]/25 bg-[#DFB791]" />
                  2BHK (Tan)
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-[#1F1C1B]">
                  <span className="h-3 w-4 rounded-[2px] border border-[#1F1C1B]/25 bg-[#B98760]" />
                  3BHK (Caramel)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-sans font-medium text-[13px] text-[#424041]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                  Available
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                  Booked
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#424041]" />
                  Sold
                </span>
              </div>
            </div>

            {/* Rooftop Cap */}
            <div className="flex items-center justify-between rounded-t-[4px] border border-[#424041]/25 bg-[#1F1C1B] px-4 py-2 text-[#DFB791]">
              <span className="font-sans font-medium text-[13px]">
                Terrace Level
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[#F6EFE6]/85">
                {hasSolar && <Sun className="h-3.5 w-3.5 text-[#DFB791]" />}
                <span>
                  {building?.terraceFeatures ||
                    "Waterproofing Terrace & Overhead Tanks"}
                </span>
              </span>
            </div>

            {/* Stacked Floor Rows (animated bottom-to-top from ground) */}
            <div className="space-y-2">
              {sortedFloorsDesc.map((row, visualIdx) => {
                const groundOrderIndex = sortedFloorsDesc.length - 1 - visualIdx;
                const isFloorSelected = selectedFloorFilter === row.floorNumber;

                return (
                  <motion.div
                    key={row.floorNumber}
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      delay: prefersReduced ? 0 : groundOrderIndex * 0.07,
                      duration: MOTION.duration.base,
                      ease: MOTION.ease.outExpo,
                    }}
                    className={[
                      "grid grid-cols-12 items-stretch gap-2 rounded-[4px] border p-2 transition-colors",
                      isFloorSelected
                        ? "border-[#A6623A] bg-[#DFB791]/25 ring-1 ring-[#A6623A]"
                        : "border-[#424041]/15 bg-[#F6EFE6]",
                    ].join(" ")}
                  >
                    {/* Floor Label */}
                    <button
                      type="button"
                      onClick={() => handleFloorButtonClick(row.floorNumber)}
                      className="col-span-3 sm:col-span-2 flex flex-col justify-center rounded-[3px] border border-[#424041]/15 bg-[#EFE5D8] px-2 py-2 text-left transition-colors hover:border-[#A6623A]"
                    >
                      <span className="font-sans font-medium text-[13px] text-[#9B613B]">
                        Floor {row.floorNumber}
                      </span>
                      <span className="text-xs font-semibold text-[#1F1C1B]">
                        {row.floor}
                      </span>
                    </button>

                    {/* Flat Blocks */}
                    <div
                      className={[
                        "col-span-9 sm:col-span-10 grid gap-2",
                        row.flats.length === 3
                          ? "grid-cols-3"
                          : row.flats.length === 4
                            ? "grid-cols-2 sm:grid-cols-4"
                            : "grid-cols-2 sm:grid-cols-3",
                      ].join(" ")}
                    >
                      {row.flats.map((flat, flatIdx) => {
                        const isInspected = inspected?.flat.id === flat.id;
                        const is2Bhk = flat.type === "2BHK";

                        return (
                          <motion.button
                            key={flat.id}
                            type="button"
                            initial={
                              prefersReduced
                                ? false
                                : { opacity: 0, scale: 0.88, y: 8 }
                            }
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{
                              delay: prefersReduced
                                ? 0
                                : groundOrderIndex * 0.08 + flatIdx * 0.045,
                              duration: MOTION.duration.base,
                              ease: MOTION.ease.brickLock,
                            }}
                            whileHover={
                              prefersReduced
                                ? undefined
                                : { y: -2, scale: 1.02 }
                            }
                            onMouseEnter={() =>
                              setInspected({
                                floor: row.floor,
                                floorNumber: row.floorNumber,
                                flat,
                              })
                            }
                            onFocus={() =>
                              setInspected({
                                floor: row.floor,
                                floorNumber: row.floorNumber,
                                flat,
                              })
                            }
                            onClick={() => {
                              setInspected({
                                floor: row.floor,
                                floorNumber: row.floorNumber,
                                flat,
                              });
                              if (window.innerWidth < 1024) {
                                setMobileSheetOpen(true);
                              } else {
                                onInspectFlatInPlan?.(flat);
                              }
                            }}
                            className={[
                              "group relative flex flex-col justify-between rounded-[4px] border p-2.5 text-left transition-shadow duration-200",
                              is2Bhk
                                ? "bg-[#DFB791] text-[#1F1C1B] border-[#9B613B]/35 hover:shadow-[0_0_22px_rgba(223,183,145,0.55)]"
                                : "bg-[#B98760] text-[#1F1C1B] border-[#7A4A28]/45 hover:shadow-[0_0_22px_rgba(185,135,96,0.55)]",
                              isInspected
                                ? "ring-2 ring-[#1F1C1B] shadow-[0_0_20px_rgba(166,98,58,0.4)] -translate-y-0.5"
                                : "opacity-95 hover:opacity-100",
                            ].join(" ")}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-mono text-xs font-bold">
                                #{flat.id}
                              </span>
                              <span
                                aria-label={`Status: ${flat.status}`}
                                className={`h-2 w-2 rounded-full ${getStatusDotColor(flat.status)}`}
                              />
                            </div>
                            <div className="mt-1.5">
                              <span className="block font-sans text-xs font-semibold">
                                {flat.type}
                              </span>
                              <span className="block font-mono text-[13px] opacity-80">
                                {flat.areaSqft} sq.ft.
                              </span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Stilt Ground Base */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-[4px] border border-[#424041]/25 bg-[#2A2625] px-4 py-3 text-[13px] text-[#F6EFE6]">
              <span className="font-sans font-medium text-[#DFB791]">
                Ground / Stilt Level
              </span>
              <span className="text-[13px] text-[#F6EFE6]/82">
                {building?.parkingSlots
                  ? "Covered Stilt Bays & Entry Core"
                  : "Covered Stilt Parking & Entrance Lobby"}
              </span>
            </div>
          </div>

          {/* Right: Selected Flat Inspector Card (Desktop lg+ sticky sidebar) */}
          <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-20">
            <div className="rounded-[6px] border border-[#DFB791]/25 bg-[#1F1C1B] p-6 text-[#F6EFE6] space-y-5">
              <div className="flex items-center justify-between border-b border-[#DFB791]/18 pb-3">
                <span className="font-sans font-medium text-[13px] text-[#DFB791]">
                  Residence Inspector
                </span>
                <Layers className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
              </div>

              {inspected ? (
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-sans text-[13px] font-medium text-[#DFB791]">
                        {inspected.floor}
                      </p>
                      <h3 className="type-h2 mt-0.5 text-[#F6EFE6]">
 Flat {inspected.flat.id}
 </h3>
 </div>
 <span
 className={`rounded-[3px] border px-2.5 py-1 font-sans font-medium text-[13px] ${getStatusPillClasses(inspected.flat.status)}`}
 >
 {inspected.flat.status}
 </span>
 </div>

 <dl className="grid grid-cols-2 gap-3 rounded-[4px] border border-[#DFB791]/18 bg-[#2A2625] p-4 text-xs">
                    <div>
                      <dt className="font-sans font-medium text-[13px] text-[#DFB791]/85">
                        Configuration
                      </dt>
                      <dd className="mt-1 font-semibold text-[#F6EFE6]">
                        {inspected.flat.type}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans font-medium text-[13px] text-[#DFB791]/85">
                        Carpet Area
                      </dt>
                      <dd className="mt-1 font-mono font-semibold text-[#DFB791]">
                        {inspected.flat.areaSqft.toLocaleString("en-IN")} sq.ft.
                      </dd>
                    </div>
                    <div className="col-span-2 border-t border-[#DFB791]/12 pt-2.5 flex items-center justify-between">
                      <dt className="inline-flex items-center gap-1.5 font-sans font-medium text-[13px] text-[#DFB791]/85">
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Orientation / Facing</span>
                      </dt>
                      <dd className="font-medium text-[#F6EFE6]">
                        {inspected.flat.facing}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-2.5">
                    {onInspectFlatInPlan && (
                      <button
                        type="button"
                        onClick={() => onInspectFlatInPlan(inspected.flat)}
                        className="inline-flex w-full items-center justify-between rounded-[4px] border border-[#DFB791]/45 bg-[#2A2625] px-4 py-2.5 text-[13px] font-semibold text-[#DFB791] transition-colors hover:bg-[#DFB791] hover:text-[#1F1C1B]"
                      >
                        <span>Open {inspected.flat.type} Floor Plan</span>
                        <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        handleFloorButtonClick(inspected.floorNumber)
                      }
                      className="inline-flex w-full items-center justify-between rounded-[4px] border border-[#DFB791]/35 px-4 py-2.5 text-[13px] font-semibold text-[#DFB791] transition-colors hover:bg-[#DFB791] hover:text-[#1F1C1B]"
                    >
                      <span>View {inspected.floor} Availability</span>
                      <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a
                      href="#enquire-and-brochure"
                      onClick={() => {
                        const unitLabel = `${inspected.flat.type} (${inspected.flat.areaSqft} sq.ft.)`;
                        window.dispatchEvent(
                          new CustomEvent("bricksplay:enquire-flat", {
                            detail: {
                              unitLabel,
                              message: `I would like availability & pricing details for Flat ${inspected.flat.id} (${unitLabel}, ${inspected.flat.facing} facing) in ${projectName}.`,
                            },
                          })
                        );
                      }}
                      className="inline-flex w-full items-center justify-center rounded-[4px] bg-[#DFB791] px-4 py-2.5 text-[13px] font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                    >
                      Enquire for Flat {inspected.flat.id}
                    </a>
                  </div>
                </div>
              ) : (
                <p className="type-small text-[#F6EFE6]/70">
                  Select any flat block in the elevation stack to inspect its
                  dimensions, facing, and availability.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Touch Bottom Sheet Inspector (< lg) */}
      <AnimatePresence>
        {mobileSheetOpen && inspected && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.button
              type="button"
              aria-label="Close flat details sheet"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              onClick={() => setMobileSheetOpen(false)}
              className="absolute inset-0 bg-[#1F1C1B]/70 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Flat ${inspected.flat.id} details`}
              initial={prefersReduced ? false : { y: "100%" }}
              animate={{ y: 0 }}
              exit={prefersReduced ? undefined : { y: "100%" }}
              transition={{
                duration: prefersReduced ? 0 : 0.28,
                ease: MOTION.ease.outExpo,
              }}
              className="absolute inset-x-0 bottom-0 rounded-t-[16px] border-t border-[#DFB791]/40 bg-[#1F1C1B] p-5 pb-7 text-[#F6EFE6] shadow-2xl space-y-4"
            >
              <div className="mx-auto h-1.5 w-12 rounded-full bg-[#DFB791]/30" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-medium text-[#DFB791]">
                    {inspected.floor}
                  </p>
                  <h3 className="type-h3 mt-0.5 text-[#F6EFE6]">
                    Flat {inspected.flat.id}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-[3px] border px-2.5 py-1 font-sans font-medium text-[13px] ${getStatusPillClasses(inspected.flat.status)}`}
                  >
                    {inspected.flat.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileSheetOpen(false)}
                    aria-label="Close flat details"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#DFB791]/30 text-[#F6EFE6]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <dl className="grid grid-cols-3 gap-2.5 rounded-[4px] border border-[#DFB791]/20 bg-[#2A2625] p-3.5 text-[13px]">
                <div>
                  <dt className="text-[#DFB791]/80">Type</dt>
                  <dd className="mt-0.5 font-semibold text-[#F6EFE6]">
                    {inspected.flat.type}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#DFB791]/80">Carpet</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#DFB791]">
                    {inspected.flat.areaSqft} sq.ft.
                  </dd>
                </div>
                <div>
                  <dt className="text-[#DFB791]/80">Facing</dt>
                  <dd className="mt-0.5 font-medium text-[#F6EFE6]">
                    {inspected.flat.facing}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2.5">
                {onInspectFlatInPlan && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileSheetOpen(false);
                      onInspectFlatInPlan(inspected.flat);
                    }}
                    className="inline-flex w-full items-center justify-between rounded-[4px] bg-[#DFB791] px-4 py-3 text-[13px] font-semibold text-[#1F1C1B]"
                  >
                    <span>Open {inspected.flat.type} Floor Plan</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <a
                  href="#enquire-and-brochure"
                  onClick={() => {
                    setMobileSheetOpen(false);
                    const unitLabel = `${inspected.flat.type} (${inspected.flat.areaSqft} sq.ft.)`;
                    window.dispatchEvent(
                      new CustomEvent("bricksplay:enquire-flat", {
                        detail: {
                          unitLabel,
                          message: `I would like availability & pricing details for Flat ${inspected.flat.id} (${unitLabel}, ${inspected.flat.facing} facing) in ${projectName}.`,
                        },
                      })
                    );
                  }}
                  className="inline-flex w-full items-center justify-center rounded-[4px] border border-[#DFB791]/40 bg-[#2A2625] px-4 py-3 text-[13px] font-semibold text-[#DFB791]"
                >
                  Enquire for Flat {inspected.flat.id}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
