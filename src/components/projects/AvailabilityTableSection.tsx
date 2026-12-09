"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Filter } from "lucide-react";
import { SHOW_DEMO_TAG } from "@/lib/tokens";
import type {
  BhkType,
  FlatStatus,
  FloorFlatItem,
  FloorLayoutRow,
} from "@/types/project";

interface AvailabilityTableSectionProps {
  projectName: string;
  floorLayout?: FloorLayoutRow[];
  selectedFloorFilter: number | "all";
  onSelectFloor: (floorNumber: number | "all") => void;
  onInspectFlatInPlan?: (flat: FloorFlatItem) => void;
  isDemo?: boolean;
}

function getStatusBadgeStyle(status: FlatStatus): string {
  switch (status) {
    case "available":
      return "border-[#166534]/30 bg-[#DCFCE7] text-[#166534]";
    case "booked":
      return "border-[#92400E]/30 bg-[#FEF3C7] text-[#92400E]";
    case "sold":
      return "border-[#424041]/30 bg-[#EAE0D2] text-[#424041]";
  }
}

export function AvailabilityTableSection({
  projectName,
  floorLayout,
  selectedFloorFilter,
  onSelectFloor,
  onInspectFlatInPlan,
  isDemo = true,
}: AvailabilityTableSectionProps) {
  const [typeFilter, setTypeFilter] = useState<"all" | BhkType>("all");

  const rows = useMemo(() => {
    if (!floorLayout) return [];
    const list: {
      floor: string;
      floorNumber: number;
      id: string;
      type: BhkType;
      areaSqft: number;
      facing: string;
      status: FlatStatus;
    }[] = [];

    for (const row of floorLayout) {
      if (
        selectedFloorFilter !== "all" &&
        row.floorNumber !== selectedFloorFilter
      ) {
        continue;
      }
      for (const flat of row.flats) {
        if (typeFilter !== "all" && flat.type !== typeFilter) continue;
        list.push({
          floor: row.floor,
          floorNumber: row.floorNumber,
          ...flat,
        });
      }
    }
    return list;
  }, [floorLayout, selectedFloorFilter, typeFilter]);

  if (!floorLayout || floorLayout.length === 0) return null;

  const floorsOrdered = [...floorLayout].sort(
    (a, b) => a.floorNumber - b.floorNumber
  );

  return (
    <section
      id="availability-table"
      aria-label="Unit Availability Table"
      className="surface-light scroll-mt-16 py-10 md:py-14 border-t border-[#424041]/12"
    >
      <div className="site-container space-y-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#824926]">
                Unit Inventory
              </p>
              {isDemo && SHOW_DEMO_TAG && (
                <span className="rounded-[2px] border border-[#424041]/25 bg-[#EFE5D8] px-2 py-0.5 font-sans font-medium text-[13px] text-[#424041]">
                  Sample availability
                </span>
              )}
            </div>
            <h2 className="type-h2 text-[#1F1C1B]">
              {projectName} <span className="text-[#824926]">Availability</span>
            </h2>
          </div>

          {/* Floor + Type Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-sans font-medium text-[13px] text-[#824926]">
              <Filter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Filter:</span>
            </span>

            <select
              aria-label="Filter availability by floor"
              value={String(selectedFloorFilter)}
              onChange={(e) =>
                onSelectFloor(
                  e.target.value === "all" ? "all" : Number(e.target.value)
                )
              }
              className="rounded-[4px] border border-[#424041]/25 bg-[#EFE5D8] px-3 py-2 text-xs font-medium text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
            >
              <option value="all">All Floors ({floorLayout.length})</option>
              {floorsOrdered.map((f) => (
                <option key={f.floorNumber} value={f.floorNumber}>
                  {f.floor}
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-[4px] border border-[#424041]/22 bg-[#EFE5D8] p-1">
              {(["all", "2BHK", "3BHK"] as const).map((t) => {
                const active = typeFilter === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTypeFilter(t)}
                    className={[
                      "min-h-[44px] rounded-[3px] px-3.5 py-2 font-mono text-xs font-medium transition-colors",
                      active
                        ? "bg-[#1F1C1B] text-[#DFB791]"
                        : "text-[#424041] hover:text-[#1F1C1B]",
                    ].join(" ")}
                  >
                    {t === "all" ? "All Types" : t}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Cards Stack (< md — one flat per card) */}
        <div className="space-y-3 md:hidden">
          {rows.map((item) => (
            <div
              key={`mob-${item.id}`}
              onClick={() => onInspectFlatInPlan?.(item)}
              className="rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#424041]/14 pb-2.5">
                <div>
                  <span className="font-mono text-base font-bold text-[#1F1C1B]">
                    Flat #{item.id}
                  </span>
                  <p className="text-[13px] font-medium text-[#424041]">
                    {item.floor}
                  </p>
                </div>
                <span
                  className={`inline-block rounded-[3px] border px-2.5 py-0.5 font-sans font-semibold text-[13px] ${getStatusBadgeStyle(item.status)}`}
                >
                  {item.status}
                </span>
              </div>

              <dl className="grid grid-cols-3 gap-2 text-[13px]">
                <div>
                  <dt className="text-[#824926] font-medium">Type</dt>
                  <dd className="font-semibold text-[#1F1C1B]">{item.type}</dd>
                </div>
                <div>
                  <dt className="text-[#824926] font-medium">Carpet</dt>
                  <dd className="font-mono font-semibold text-[#1F1C1B]">
                    {item.areaSqft.toLocaleString("en-IN")} sq.ft.
                  </dd>
                </div>
                <div>
                  <dt className="text-[#824926] font-medium">Facing</dt>
                  <dd className="font-medium text-[#424041]">{item.facing}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {onInspectFlatInPlan && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspectFlatInPlan(item);
                    }}
                    className="flex-1 min-h-[44px] rounded-[4px] border border-[#424041]/25 bg-[#F6EFE6] px-3 py-2 text-[13px] font-semibold text-[#1F1C1B]"
                  >
                    View Floor Plan
                  </button>
                )}
                {item.status === "available" && (
                  <a
                    href="#enquire-and-brochure"
                    onClick={(e) => {
                      e.stopPropagation();
                      const unitLabel = `${item.type} (${item.areaSqft} sq.ft.)`;
                      window.dispatchEvent(
                        new CustomEvent("bricksplay:enquire-flat", {
                          detail: {
                            unitLabel,
                            message: `I would like availability & pricing details for Flat #${item.id} (${unitLabel}, ${item.facing} facing) in ${projectName}.`,
                          },
                        })
                      );
                    }}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1 rounded-[4px] bg-[#1F1C1B] px-3 py-2 text-[13px] font-semibold text-[#DFB791]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table (md+) */}
        <div className="hidden md:block overflow-x-auto rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8]">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#424041]/18 bg-[#1F1C1B] font-sans font-medium text-[13px] text-[#DFB791]">
                <th className="px-4 py-3">Flat No.</th>
                <th className="px-4 py-3">Floor</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Carpet Area</th>
                <th className="px-4 py-3">Facing</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#424041]/12">
              {rows.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => onInspectFlatInPlan?.(item)}
                  className={[
                    "transition-colors hover:bg-[#F6EFE6]/85",
                    onInspectFlatInPlan ? "cursor-pointer" : "",
                  ].join(" ")}
                >
                  <td className="px-4 py-3 font-mono font-semibold text-[#1F1C1B]">
                    #{item.id}
                  </td>
                  <td className="px-4 py-3 text-[#424041]">{item.floor}</td>
                  <td className="px-4 py-3 font-semibold text-[#1F1C1B]">
                    {item.type}
                  </td>
                  <td className="px-4 py-3 font-mono text-[#824926]">
                    {item.areaSqft.toLocaleString("en-IN")} sq.ft.
                  </td>
                  <td className="px-4 py-3 text-[#424041]">{item.facing}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-[3px] border px-2 py-0.5 font-sans font-semibold text-[13px] ${getStatusBadgeStyle(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center justify-end gap-3">
                      {onInspectFlatInPlan && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onInspectFlatInPlan(item);
                          }}
                          className="inline-flex min-h-[44px] items-center px-2 text-[13px] font-semibold text-[#824926] hover:underline"
                        >
                          Floor Plan
                        </button>
                      )}
                      {item.status === "available" ? (
                        <a
                          href="#enquire-and-brochure"
                          onClick={(e) => {
                            e.stopPropagation();
                            const unitLabel = `${item.type} (${item.areaSqft} sq.ft.)`;
                            window.dispatchEvent(
                              new CustomEvent("bricksplay:enquire-flat", {
                                detail: {
                                  unitLabel,
                                  message: `I would like availability & pricing details for Flat #${item.id} (${unitLabel}, ${item.facing} facing) in ${projectName}.`,
                                },
                              })
                            );
                          }}
                          className="inline-flex min-h-[44px] items-center gap-1 px-2 text-[13px] font-semibold text-[#1F1C1B] hover:text-[#824926] hover:underline"
                        >
                          <span>Enquire</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-[13px] text-[#424041]/85">—</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
