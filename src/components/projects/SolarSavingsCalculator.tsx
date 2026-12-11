"use client";

import { useMemo, useState } from "react";
import { Leaf, Sun, TrendingDown, Zap } from "lucide-react";
import type { ProjectSolarConfig } from "@/types/project";

interface SolarSavingsCalculatorProps {
  projectName: string;
  solar?: ProjectSolarConfig;
}

const AKOLA_MONTHLY_KWH_PER_KW = 125; // ~4.2–4.5 effective daily yield across seasons in Akola
const AVG_TARIFF_INR_PER_KWH = 8.5; // Indicative blended residential MSEDCL slab rate

export function SolarSavingsCalculator({
  projectName,
  solar,
}: SolarSavingsCalculatorProps) {
  const [selectedFlatKw, setSelectedFlatKw] = useState<number>(
    solar?.flatKwMin ?? 3
  );
  const [monthlyBillInr, setMonthlyBillInr] = useState<number>(
    solar?.defaultMonthlyBillInr ?? 4500
  );

  const metrics = useMemo(() => {
    const commonKw = solar?.commonAreaKw ?? 10;
    const flatMonthlyUnits = selectedFlatKw * AKOLA_MONTHLY_KWH_PER_KW;
    const grossFlatSavingsInr = Math.round(
      flatMonthlyUnits * AVG_TARIFF_INR_PER_KWH
    );
    const effectiveMonthlySavingsInr = Math.min(
      monthlyBillInr,
      grossFlatSavingsInr
    );
    const offsetPercent = Math.min(
      100,
      Math.round((effectiveMonthlySavingsInr / Math.max(1, monthlyBillInr)) * 100)
    );
    const annualSavingsInr = effectiveMonthlySavingsInr * 12;
    const fiveYearSavingsInr = annualSavingsInr * 5;
    const commonMonthlyUnits = commonKw * AKOLA_MONTHLY_KWH_PER_KW;
    const commonMonthlyValueInr = Math.round(
      commonMonthlyUnits * AVG_TARIFF_INR_PER_KWH
    );
    const annualCo2Kg = Math.round(flatMonthlyUnits * 12 * 0.82);

    return {
      flatMonthlyUnits,
      effectiveMonthlySavingsInr,
      offsetPercent,
      annualSavingsInr,
      fiveYearSavingsInr,
      commonMonthlyUnits,
      commonMonthlyValueInr,
      annualCo2Kg,
    };
  }, [monthlyBillInr, selectedFlatKw, solar?.commonAreaKw]);

  if (!solar || !solar.enabled) return null;

  const kwChoices =
    solar.flatKwMin === solar.flatKwMax
      ? [solar.flatKwMin]
      : [solar.flatKwMin, solar.flatKwMax];

  return (
    <section
      id="solar-calculator"
      className="surface-dark brick-grid-subtle py-5 md:py-6 border-t border-[#DFB791]/15"
    >
      <div className="site-container space-y-4 lg:space-y-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="space-y-1.5 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/35 bg-[#2A2625] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider sm:px-3 sm:py-1 sm:text-[13px] text-[#DFB791]">
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Solar Advantage • {projectName}</span>
            </span>
            <h2 className="font-display text-2xl leading-tight text-[#F6EFE6] sm:text-3xl lg:!text-4xl">
              Solar Savings <span className="text-[#DFB791]">Calculator</span>
            </h2>
            <p className="text-[12px] text-[#F6EFE6]/78 sm:text-sm md:text-base">{solar.headline}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12 lg:items-stretch">
          {/* Left Controls */}
          <div className="lg:col-span-5 rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]/90 p-3.5 space-y-3 sm:p-6 sm:space-y-4">
            <div className="space-y-2">
              <p className="font-sans font-medium text-xs text-[#DFB791]">
                1. Individual Flat Solar Capacity
              </p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {kwChoices.map((kw) => {
                  const active = selectedFlatKw === kw;
                  return (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setSelectedFlatKw(kw)}
                      className={[
                        "rounded-[4px] border px-2.5 py-1.5 text-left transition-colors sm:px-3 sm:py-2",
                        active
                          ? "border-[#DFB791] bg-[#DFB791] text-[#1F1C1B]"
                          : "border-[#DFB791]/25 bg-[#1F1C1B]/60 text-[#F6EFE6] hover:border-[#DFB791]/60",
                      ].join(" ")}
                    >
                      <span className="block font-display text-lg font-medium leading-tight sm:text-xl">
                        {kw} kW
                      </span>
                      <span
                        className={[
                          "font-mono text-[11px] sm:text-[13px]",
                          active ? "text-[#1F1C1B]/75" : "text-[#B98760]",
                        ].join(" ")}
                      >
                        {kw === 3
                          ? "Ideal for 2BHK"
                          : kw === 4
                            ? "Ideal for 3BHK"
                            : "Flat Provision"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="monthly-bill-range"
                  className="font-sans font-medium text-xs text-[#DFB791]"
                >
                  2. Current Monthly Electricity Bill
                </label>
                <span className="font-mono text-base font-semibold text-[#F6EFE6]">
                  ₹{monthlyBillInr.toLocaleString("en-IN")}/mo
                </span>
              </div>
              <input
                id="monthly-bill-range"
                type="range"
                suppressHydrationWarning
                min={1500}
                max={12000}
                step={250}
                value={monthlyBillInr}
                onChange={(e) => setMonthlyBillInr(Number(e.target.value))}
                className="w-full accent-[#DFB791] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[13px] text-[#F6EFE6]/82">
                <span>₹1,500</span>
                <span>₹6,500</span>
                <span>₹12,000</span>
              </div>
            </div>

            {/* Common Area Solar Callout */}
            <div className="rounded-[4px] border border-[#DFB791]/20 bg-[#1F1C1B]/80 p-3 space-y-1 sm:p-4">
              <div className="flex items-center gap-2 font-sans font-medium text-xs text-[#DFB791]">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{solar.commonAreaKw} kW Common-Area Plant</span>
              </div>
              <p className="text-[11px] leading-snug text-[#F6EFE6]/75 sm:text-xs sm:leading-relaxed">
                Generates ~{metrics.commonMonthlyUnits.toLocaleString("en-IN")}{" "}
                units/month (approx. ₹
                {metrics.commonMonthlyValueInr.toLocaleString("en-IN")}/month
                offset) for elevator, lobby lighting, borewell pump, and stilt
                parking.
              </p>
            </div>
          </div>

          {/* Right Results Dashboard */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]/70 p-2.5 space-y-2.5 sm:p-5 sm:space-y-4">
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <div className="rounded-[4px] border border-[#DFB791]/20 bg-[#1F1C1B]/75 p-2.5 space-y-0.5 sm:p-5 sm:space-y-1">
                <span className="inline-flex items-center gap-1 font-sans text-[11px] font-medium text-[#B98760] sm:gap-1.5 sm:text-[13px]">
                  <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Est. Monthly Savings</span>
                </span>
                <p className="font-display text-2xl font-medium text-[#DFB791] sm:text-3xl">
                  ₹{metrics.effectiveMonthlySavingsInr.toLocaleString("en-IN")}
                </p>
                <p className="font-mono text-[10px] leading-snug text-[#F6EFE6]/70 sm:text-xs">
                  Up to {metrics.offsetPercent}% of your monthly bill
                </p>
              </div>

              <div className="rounded-[4px] border border-[#DFB791]/20 bg-[#1F1C1B]/75 p-2.5 space-y-0.5 sm:p-5 sm:space-y-1">
                <span className="inline-flex items-center gap-1 font-sans text-[11px] font-medium text-[#B98760] sm:gap-1.5 sm:text-[13px]">
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Est. 5-Year Savings</span>
                </span>
                <p className="font-display text-2xl font-medium text-[#F6EFE6] sm:text-3xl">
                  ₹{metrics.fiveYearSavingsInr.toLocaleString("en-IN")}
                </p>
                <p className="font-mono text-[10px] leading-snug text-[#DFB791]/80 sm:text-xs">
                  ₹{metrics.annualSavingsInr.toLocaleString("en-IN")} saved
                  every year
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3 border-t border-[#DFB791]/15 pt-3">
              <div className="flex items-start gap-2 sm:gap-3">
                <span className="hidden h-9 w-9 sm:inline-flex shrink-0 items-center justify-center rounded-[4px] bg-[#DFB791]/15 text-[#DFB791]">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[12px] font-semibold text-[#F6EFE6] sm:text-sm">
                    ~{metrics.flatMonthlyUnits} kWh / month
                  </p>
                  <p className="text-[10px] leading-snug text-[#F6EFE6]/68 sm:text-xs">
                    Indicative Akola generation from a {selectedFlatKw} kW flat
                    array
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 sm:gap-3">
                <span className="hidden h-9 w-9 sm:inline-flex shrink-0 items-center justify-center rounded-[4px] bg-[#DFB791]/15 text-[#DFB791]">
                  <Leaf className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[12px] font-semibold text-[#F6EFE6] sm:text-sm">
                    ~{metrics.annualCo2Kg.toLocaleString("en-IN")} kg CO₂ / yr
                  </p>
                  <p className="text-[10px] leading-snug text-[#F6EFE6]/68 sm:text-xs">
                    Estimated household carbon footprint avoided annually
                  </p>
                </div>
              </div>
            </div>

            {solar.note && (
              <p className="border-t border-[#DFB791]/15 pt-3 font-mono text-[10px] leading-snug text-[#F6EFE6]/70 sm:text-xs sm:text-[#F6EFE6]/82">
                {solar.note}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}