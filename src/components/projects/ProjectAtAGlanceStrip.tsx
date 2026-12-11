"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Building2,
  Car,
  Home,
  Layers,
  MapPin,
  MoveVertical,
} from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { Project } from "@/types/project";

gsap.registerPlugin(ScrollTrigger);

interface ProjectAtAGlanceStripProps {
  project: Project;
}

interface GlanceMetric {
  id: string;
  label: string;
  valueText: string;
  numericTarget?: number;
  suffix?: string;
  icon: typeof Building2;
}

export function ProjectAtAGlanceStrip({ project }: ProjectAtAGlanceStripProps) {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);

  const building = project.building;
  const unitMix = project.unitMix ?? [];
  const twoBhkCount =
    unitMix.find((u) => u.type === "2BHK")?.count ?? undefined;
  const threeBhkCount =
    unitMix.find((u) => u.type === "3BHK")?.count ?? undefined;

  const plotArea = project.identity?.plotArea || project.plotArea;

  const metrics: GlanceMetric[] = [];

  if (building?.floors) {
    metrics.push({
      id: "floors",
      label: t.projectFacts.floors,
      valueText: building.floors,
      icon: Layers,
    });
  }
  if (typeof building?.totalFlats === "number") {
    metrics.push({
      id: "total-flats",
      label: t.projectFacts.totalFlats,
      valueText: String(building.totalFlats),
      numericTarget: building.totalFlats,
      icon: Building2,
    });
  }
  if (typeof building?.flatsPerFloor === "number") {
    metrics.push({
      id: "flats-per-floor",
      label: t.projectFacts.flatsPerFloor,
      valueText: String(building.flatsPerFloor),
      numericTarget: building.flatsPerFloor,
      icon: Home,
    });
  }
  if (typeof twoBhkCount === "number") {
    metrics.push({
      id: "2bhk-count",
      label: t.projectFacts.twoBhkCount,
      valueText: String(twoBhkCount),
      numericTarget: twoBhkCount,
      icon: Home,
    });
  }
  if (typeof threeBhkCount === "number") {
    metrics.push({
      id: "3bhk-count",
      label: t.projectFacts.threeBhkCount,
      valueText: String(threeBhkCount),
      numericTarget: threeBhkCount,
      icon: Home,
    });
  }
  if (typeof building?.lifts === "number") {
    metrics.push({
      id: "lifts",
      label: t.projectFacts.lifts,
      valueText: String(building.lifts),
      numericTarget: building.lifts,
      icon: MoveVertical,
    });
  }
  if (building?.parkingSlots) {
    metrics.push({
      id: "parking",
      label: "Parking",
      valueText: `${building.parkingSlots.car} Car • ${building.parkingSlots.twoWheeler} 2W`,
      icon: Car,
    });
  }
  if (plotArea) {
    metrics.push({
      id: "plot-area",
      label: "Plot Area",
      valueText: plotArea,
      icon: MapPin,
    });
  }

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".glance-card");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.055,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      const counters = gsap.utils.toArray<HTMLElement>(".glance-counter");
      counters.forEach((el) => {
        const target = Number(el.dataset.target || "0");
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val).toLocaleString("en-IN")}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (metrics.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="at-a-glance"
      aria-label="Project at a glance"
      className="surface-light border-b border-[#424041]/14 py-7 md:py-20"
    >
      <div className="site-container space-y-4 md:space-y-10">
        <div className="flex flex-col justify-between gap-1 sm:gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] sm:text-[13px] sm:tracking-[0.2em] text-[#824926]">
              {t.projectFacts.eyebrow}
            </p>
            <h2 className="type-h3 mt-1 text-[#1F1C1B]">
              {t.projectFacts.heading}
            </h2>
          </div>
          {project.building?._builderNote && (
            <p className="font-sans text-[11px] font-medium leading-snug text-[#824926]/90 sm:text-[13px]">
              {t.projectFacts.builderNote}
            </p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="glance-card flex min-h-[72px] flex-col justify-between rounded-[8px] border border-[#424041]/15 bg-[#EFE5D8] px-2.5 py-2 sm:min-h-[108px] sm:px-4 sm:py-3.5 transition-shadow hover:shadow-[0_10px_28px_-14px_rgba(31,28,27,0.4)]"
              >
                <div className="flex items-start justify-between gap-1 sm:gap-2">
                  <span className="font-sans text-[10.5px] font-medium leading-tight sm:text-[13px] sm:leading-snug text-[#824926]">
                    {item.label}
                  </span>
                  <Icon
                    className="hidden h-3.5 w-3.5 shrink-0 text-[#824926] sm:block"
                    aria-hidden="true"
                  />
                </div>

                {typeof item.numericTarget === "number" ? (
                  <p
                    className="glance-counter mt-1.5 font-display text-2xl sm:mt-2 sm:text-3xl font-medium leading-none text-[#1F1C1B]"
                    data-target={item.numericTarget}
                    data-suffix={item.suffix || ""}
                  >
                    {item.numericTarget.toLocaleString("en-IN")}
                    {item.suffix || ""}
                  </p>
                ) : (
                  <p className="mt-1.5 font-sans text-[12px] font-semibold leading-tight sm:mt-2 sm:text-base sm:leading-snug text-[#1F1C1B]">
                    {item.valueText}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}