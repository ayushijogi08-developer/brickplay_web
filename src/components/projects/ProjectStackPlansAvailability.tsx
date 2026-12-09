"use client";

import { useState } from "react";
import { InteractiveBuildingStack } from "@/components/projects/InteractiveBuildingStack";
import { FloorPlansSection } from "@/components/projects/FloorPlansSection";
import { AvailabilityTableSection } from "@/components/projects/AvailabilityTableSection";
import type { FloorFlatItem, Project, ProjectFloorPlans } from "@/types/project";

interface ProjectStackPlansAvailabilityProps {
  project: Project;
}

function resolveMatchingUnitId(
  flat: FloorFlatItem,
  floorPlans?: ProjectFloorPlans,
  units?: Project["units"]
): string | null {
  if (floorPlans && floorPlans.units.length > 0) {
    const exactArea = floorPlans.units.find(
      (u) => u.carpetAreaSqft === flat.areaSqft
    );
    if (exactArea) return exactArea.id;

    const facingMatch = floorPlans.units.find(
      (u) =>
        u.type === flat.type &&
        u.facing.toLowerCase().includes(flat.facing.toLowerCase())
    );
    if (facingMatch) return facingMatch.id;

    const typeMatch = floorPlans.units.find((u) => u.type === flat.type);
    if (typeMatch) return typeMatch.id;
  }

  if (units && units.length > 0) {
    const match = units.find(
      (u) => u.type === flat.type || u.label.toUpperCase().includes(flat.type)
    );
    if (match) return match.id;
  }

  return null;
}

export function ProjectStackPlansAvailability({
  project,
}: ProjectStackPlansAvailabilityProps) {
  const [selectedFloorFilter, setSelectedFloorFilter] = useState<
    number | "all"
  >("all");
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    project.floorPlans?.units[0]?.id ?? project.units[0]?.id ?? ""
  );
  const [showWholeFloor, setShowWholeFloor] = useState<boolean>(false);

  const handleOpenFlatView = (flat: FloorFlatItem) => {
    const targetId = resolveMatchingUnitId(
      flat,
      project.floorPlans,
      project.units
    );
    if (targetId) {
      setShowWholeFloor(false);
      setSelectedUnitId(targetId);
    }
    const plansEl = document.getElementById("floor-plans");
    if (plansEl) {
      plansEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 3. Interactive Building Stack */}
      <InteractiveBuildingStack
        projectName={project.name}
        building={project.building}
        floorLayout={project.floorLayout}
        selectedFloorFilter={selectedFloorFilter}
        onSelectFloor={setSelectedFloorFilter}
        onInspectFlatInPlan={handleOpenFlatView}
        hasSolar={Boolean(project.solar?.enabled)}
        isDemo={Boolean(project.isDemo)}
      />

      {/* 4. Unit Configurations (2BHK Type A/B / 3BHK Tabs, Room Table, Per-Flat Interactive Floor Plan, 3D Isometric) */}
      <FloorPlansSection
        projectName={project.name}
        units={project.units}
        unitMix={project.unitMix}
        floorPlanImage={project.floorPlanImage}
        floorPlans={project.floorPlans}
        controlledUnitId={selectedUnitId}
        controlledWhole={showWholeFloor}
        onSelectFlatTab={(id) => {
          setShowWholeFloor(false);
          setSelectedUnitId(id);
        }}
        onSelectWholeTab={() => setShowWholeFloor(true)}
        isometricImage={project.isometricImage}
        floorPlanMeta={project.floorPlanMeta}
        isSampleLayout={project.slug !== "anandam-2"}
      />

      {/* 5. Filterable Availability Table */}
      <AvailabilityTableSection
        projectName={project.name}
        floorLayout={project.floorLayout}
        selectedFloorFilter={selectedFloorFilter}
        onSelectFloor={setSelectedFloorFilter}
        onInspectFlatInPlan={handleOpenFlatView}
        isDemo={Boolean(project.isDemo)}
      />
    </>
  );
}
