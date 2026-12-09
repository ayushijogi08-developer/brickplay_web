"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Compass,
  Expand,
  Layers,
  Maximize2,
  MessageSquare,
  Minimize2,
  RotateCcw,
  Ruler,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useImageSlot } from "@/components/providers/ImageManifestProvider";
import { resolveMediaSource, WARM_BLUR_DATA_URL } from "@/lib/imageManifest";
import { BlueprintRevealFrame } from "@/components/motion/BlueprintRevealFrame";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/projects/ImageLightbox";
import { MOTION } from "@/lib/tokens";
import type {
  FloorPlanRoom,
  FloorPlanUnitView,
  MediaAsset,
  ProjectFloorPlanMeta,
  ProjectFloorPlans,
  ProjectUnit,
  UnitMixItem,
} from "@/types/project";

interface FloorPlansSectionProps {
  projectName: string;
  units: ProjectUnit[];
  unitMix?: UnitMixItem[];
  floorPlanImage?: MediaAsset;
  floorPlans?: ProjectFloorPlans;
  controlledUnitId?: string;
  controlledWhole?: boolean;
  onSelectFlatTab?: (unitId: string) => void;
  onSelectWholeTab?: () => void;
  isometricImage?: MediaAsset;
  floorPlanMeta?: ProjectFloorPlanMeta;
  isSampleLayout?: boolean;
}

function getShortTabLabel(unit: FloorPlanUnitView): string {
  if (unit.id.includes("2bhk-a")) return "2BHK Type A";
  if (unit.id.includes("2bhk-b")) return "2BHK Type B";
  if (unit.type === "3BHK") return "3BHK";
  return unit.label;
}

function formatFeetAndInchesSpoken(valueFt: number): string {
  const wholeFt = Math.floor(valueFt);
  const inches = Math.round((valueFt - wholeFt) * 12);
  if (inches === 12) return `${wholeFt + 1} feet`;
  if (inches === 0) return `${wholeFt} feet`;
  return `${wholeFt} feet ${inches} ${inches === 1 ? "inch" : "inches"}`;
}

function formatRoomAriaLabel(room: FloorPlanRoom, isWhole: boolean): string {
  if (isWhole && room.unitId) {
    return `${room.name}, ${room.dimensions}. Activate to open this flat floor plan.`;
  }
  const wSpoken = formatFeetAndInchesSpoken(room.widthFt);
  const dSpoken = formatFeetAndInchesSpoken(room.depthFt);
  return `${room.name}, ${wSpoken} by ${dSpoken}, ${room.areaSqft.toFixed(1)} square feet`;
}

export function FloorPlansSection({
  projectName,
  units,
  unitMix,
  floorPlanImage,
  floorPlans,
  controlledUnitId,
  controlledWhole,
  onSelectFlatTab,
  onSelectWholeTab,
  isometricImage,
  floorPlanMeta,
  isSampleLayout = false,
}: FloorPlansSectionProps) {
  const hasPerFlatPlans = Boolean(floorPlans && floorPlans.units.length > 0);
  const [internalUnitId, setInternalUnitId] = useState<string>(
    floorPlans?.units[0]?.id ?? units[0]?.id ?? ""
  );
  const [internalWhole, setInternalWhole] = useState<boolean>(false);

  const activeUnitId = controlledUnitId ?? internalUnitId;
  const showWholeFloor = controlledWhole ?? internalWhole;

  const [visualMode, setVisualMode] = useState<"plan" | "isometric">("plan");
  const [highlightedRoomId, setHighlightedRoomId] = useState<string | null>(
    null
  );
  const [lockedRoomId, setLockedRoomId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [pngFallbackMap, setPngFallbackMap] = useState<
    Record<string, boolean>
  >({});
  const [lightboxItems, setLightboxItems] = useState<LightboxImageItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const pinchRef = useRef<{ startDist: number; startZoom: number } | null>(
    null
  );
  const polygonRefs = useRef<Record<string, SVGPolygonElement | null>>({});
  const rowRefs = useRef<Record<string, HTMLTableRowElement | null>>({});

  const isometricRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const floorPlanSlot = useImageSlot(floorPlanImage?.slotId);
  const isometricSlot = useImageSlot(isometricImage?.slotId);

  const floorPlanResolved = resolveMediaSource(floorPlanImage, floorPlanSlot);
  const isometricResolved = resolveMediaSource(isometricImage, isometricSlot);
  const floorPlanSrc = floorPlanResolved.src;
  const isometricSrc = isometricResolved.src;

  const { scrollYProgress } = useScroll({
    target: isometricRef,
    offset: ["start end", "end start"],
  });

  const isoScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReduced ? [1, 1, 1] : [1, 1.1, 1.18]
  );

  // Fullscreen keyboard Escape handler + body scroll lock
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isFullscreen]);

  const hasContent =
    hasPerFlatPlans ||
    units.length > 0 ||
    Boolean(floorPlanSrc) ||
    Boolean(isometricSrc);

  const activeFloorPlanUnit: FloorPlanUnitView | null = useMemo(() => {
    if (!hasPerFlatPlans || !floorPlans) return null;
    return (
      floorPlans.units.find((u) => u.id === activeUnitId) ??
      floorPlans.units[0] ??
      null
    );
  }, [hasPerFlatPlans, floorPlans, activeUnitId]);

  const activeLegacyUnit = useMemo(() => {
    return (
      units.find(
        (u) =>
          u.id === activeUnitId ||
          (activeFloorPlanUnit && u.type === activeFloorPlanUnit.type)
      ) ??
      units[0] ??
      null
    );
  }, [units, activeUnitId, activeFloorPlanUnit]);

  const activeMix = activeFloorPlanUnit
    ? unitMix?.find((m) => m.type === activeFloorPlanUnit.type)
    : activeLegacyUnit
      ? unitMix?.find(
          (m) =>
            m.type === activeLegacyUnit.type ||
            activeLegacyUnit.label.toUpperCase().includes(m.type)
        )
      : undefined;

  const currentInteractiveView =
    hasPerFlatPlans && floorPlans
      ? showWholeFloor
        ? {
            id: "whole",
            label: "Whole Floor Plan",
            image: floorPlans.whole.image,
            fallbackImage: floorPlans.whole.fallbackImage,
            width: floorPlans.whole.width,
            height: floorPlans.whole.height,
            rooms: floorPlans.whole.rooms,
          }
        : activeFloorPlanUnit
      : null;

  const currentViewImageSrc = currentInteractiveView
    ? pngFallbackMap[currentInteractiveView.id] &&
      currentInteractiveView.fallbackImage
      ? currentInteractiveView.fallbackImage
      : currentInteractiveView.image
    : floorPlanSrc;

  if (!hasContent) return null;

  const activeRoomId = highlightedRoomId ?? lockedRoomId;
  const activeRoomObj: FloorPlanRoom | null =
    currentInteractiveView?.rooms.find((r) => r.id === activeRoomId) ?? null;

  const sumRoomAreas = currentInteractiveView
    ? currentInteractiveView.rooms.reduce((acc, r) => acc + r.areaSqft, 0)
    : 0;

  const resetZoomPan = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const adjustZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.max(1, Math.min(4, Number((prev + delta).toFixed(2))));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleSelectFlat = (unitId: string) => {
    setVisualMode("plan");
    setHighlightedRoomId(null);
    setLockedRoomId(null);
    resetZoomPan();
    if (onSelectFlatTab) {
      onSelectFlatTab(unitId);
    } else {
      setInternalWhole(false);
      setInternalUnitId(unitId);
    }
  };

  const handleSelectWhole = () => {
    setVisualMode("plan");
    setHighlightedRoomId(null);
    setLockedRoomId(null);
    resetZoomPan();
    if (onSelectWholeTab) {
      onSelectWholeTab();
    } else {
      setInternalWhole(true);
    }
  };

  const handleRoomPolygonClick = (room: FloorPlanRoom) => {
    if (showWholeFloor && room.unitId) {
      handleSelectFlat(room.unitId);
      return;
    }
    setLockedRoomId((prev) => {
      const next = prev === room.id ? null : room.id;
      if (next && rowRefs.current[room.id]) {
        rowRefs.current[room.id]?.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "nearest",
        });
      }
      return next;
    });
  };

  const handlePolygonKeyDown = (
    e: React.KeyboardEvent<SVGPolygonElement>,
    idx: number,
    rooms: FloorPlanRoom[],
    room: FloorPlanRoom
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleRoomPolygonClick(room);
      return;
    }
    if (
      e.key === "ArrowRight" ||
      e.key === "ArrowDown" ||
      e.key === "ArrowLeft" ||
      e.key === "ArrowUp"
    ) {
      e.preventDefault();
      const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
      const nextIdx = (idx + step + rooms.length) % rooms.length;
      const targetRoom = rooms[nextIdx];
      if (targetRoom) {
        setHighlightedRoomId(targetRoom.id);
        polygonRefs.current[targetRoom.id]?.focus();
      }
    }
  };

  const triggerFlatEnquiry = () => {
    const flatLabel = activeFloorPlanUnit
      ? `${getShortTabLabel(activeFloorPlanUnit)} (${activeFloorPlanUnit.carpetAreaSqft} sq.ft., ${activeFloorPlanUnit.facing})`
      : activeLegacyUnit
        ? `${activeLegacyUnit.label} (${activeLegacyUnit.carpetAreaSqFt})`
        : projectName;

    window.dispatchEvent(
      new CustomEvent("bricksplay:enquire-flat", {
        detail: {
          unitLabel: activeFloorPlanUnit
            ? `${activeFloorPlanUnit.type} — ${activeFloorPlanUnit.label} (${activeFloorPlanUnit.carpetAreaSqft} sq.ft.)`
            : activeLegacyUnit?.label,
          carpetAreaSqft: activeFloorPlanUnit?.carpetAreaSqft,
          message: `I am enquiring about the ${flatLabel} residence in ${projectName}. Please share floor availability, payment schedule, and site visit timings.`,
        },
      })
    );

    const target = document.getElementById("enquire-and-brochure");
    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const openSingleLightbox = (asset: MediaAsset, resolvedSrc: string | null) => {
    if (!resolvedSrc) return;
    setLightboxItems([
      {
        src: resolvedSrc,
        alt: asset.alt,
        caption: asset.caption || asset.placeholderLabel,
      },
    ]);
    setLightboxIndex(0);
  };

  const renderInteractiveStage = (inFullscreenModal: boolean) => {
    const isIsoTab = visualMode === "isometric" && Boolean(isometricSrc);
    const activeImgSrc = isIsoTab ? isometricSrc : currentViewImageSrc;
    if (!activeImgSrc) return null;

    return (
      <div
        className={[
          "flex flex-col overflow-hidden rounded-[6px] border border-[#DFB791]/30 bg-[#F6EFE6]",
          inFullscreenModal ? "h-full w-full" : "",
        ].join(" ")}
      >
        {/* Top Plan Toolbar: 2D Plan / 3D Isometric Secondary Tab + Zoom Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#424041]/15 bg-[#EFE5D8] px-3.5 py-2.5 text-[#1F1C1B]">
          {isometricSrc ? (
            <div
              role="tablist"
              aria-label="Floor visual mode"
              className="inline-flex rounded-[4px] border border-[#424041]/20 bg-[#F6EFE6] p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isIsoTab}
                onClick={() => {
                  setVisualMode("plan");
                  resetZoomPan();
                }}
                className={[
                  "min-h-[44px] rounded-[3px] px-3.5 py-2 text-[13px] font-semibold transition-colors",
                  !isIsoTab
                    ? "bg-[#1F1C1B] text-[#DFB791]"
                    : "text-[#424041] hover:text-[#1F1C1B]",
                ].join(" ")}
              >
                {currentInteractiveView
                  ? showWholeFloor
                    ? "Whole Floor Plan"
                    : getShortTabLabel(currentInteractiveView as FloorPlanUnitView)
                  : "Floor Plan"}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isIsoTab}
                onClick={() => {
                  setVisualMode("isometric");
                  resetZoomPan();
                }}
                className={[
                  "min-h-[44px] rounded-[3px] px-3.5 py-2 text-[13px] font-semibold transition-colors",
                  isIsoTab
                    ? "bg-[#1F1C1B] text-[#DFB791]"
                    : "text-[#424041] hover:text-[#1F1C1B]",
                ].join(" ")}
              >
                3D Isometric (Indicative)
              </button>
            </div>
          ) : (
            <span className="text-[13px] font-semibold text-[#1F1C1B]">
              Interactive Floor Plan
            </span>
          )}

          {/* Zoom / Reset / Fullscreen Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => adjustZoom(-0.35)}
              disabled={zoom <= 1}
              aria-label="Zoom out floor plan"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#424041]/25 bg-[#F6EFE6] text-[#1F1C1B] transition-colors hover:border-[#824926] disabled:opacity-40"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[46px] text-center font-mono text-[13px] font-semibold text-[#1F1C1B]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => adjustZoom(0.35)}
              disabled={zoom >= 4}
              aria-label="Zoom in floor plan"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#424041]/25 bg-[#F6EFE6] text-[#1F1C1B] transition-colors hover:border-[#824926] disabled:opacity-40"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={resetZoomPan}
              aria-label="Reset zoom and pan"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-[4px] border border-[#424041]/25 bg-[#F6EFE6] px-3 text-[13px] font-medium text-[#1F1C1B] transition-colors hover:border-[#824926]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreen((prev) => !prev)}
              aria-label={
                inFullscreenModal
                  ? "Exit full-screen mode (Escape)"
                  : "Enter full-screen mode"
              }
              className="inline-flex min-h-[44px] items-center gap-1 rounded-[4px] bg-[#1F1C1B] px-3.5 text-[13px] font-medium text-[#DFB791] transition-colors hover:bg-[#824926] hover:text-[#F6EFE6]"
            >
              {inFullscreenModal ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Exit</span>
                </>
              ) : (
                <>
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Full-screen</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Zoomable & Pannable Viewport Canvas */}
        <div
          onWheel={(e) => {
            // Wheel zoom when hovered inside plan viewport
            e.preventDefault();
            adjustZoom(e.deltaY < 0 ? 0.25 : -0.25);
          }}
          onPointerDown={(e) => {
            if (zoom <= 1) return;
            dragRef.current = {
              active: true,
              startX: e.clientX,
              startY: e.clientY,
              origX: pan.x,
              origY: pan.y,
            };
          }}
          onPointerMove={(e) => {
            if (!dragRef.current.active || zoom <= 1) return;
            const dx = e.clientX - dragRef.current.startX;
            const dy = e.clientY - dragRef.current.startY;
            setPan({
              x: dragRef.current.origX + dx,
              y: dragRef.current.origY + dy,
            });
          }}
          onPointerUp={() => {
            dragRef.current.active = false;
          }}
          onPointerCancel={() => {
            dragRef.current.active = false;
          }}
          onTouchStart={(e) => {
            if (e.touches.length === 2) {
              const dx = e.touches[0].clientX - e.touches[1].clientX;
              const dy = e.touches[0].clientY - e.touches[1].clientY;
              pinchRef.current = {
                startDist: Math.hypot(dx, dy),
                startZoom: zoom,
              };
            }
          }}
          onTouchMove={(e) => {
            if (e.touches.length === 2 && pinchRef.current) {
              const dx = e.touches[0].clientX - e.touches[1].clientX;
              const dy = e.touches[0].clientY - e.touches[1].clientY;
              const dist = Math.hypot(dx, dy);
              if (pinchRef.current.startDist > 0) {
                const factor = dist / pinchRef.current.startDist;
                const nextZoom = Math.max(
                  1,
                  Math.min(4, Number((pinchRef.current.startZoom * factor).toFixed(2)))
                );
                setZoom(nextZoom);
                if (nextZoom <= 1) setPan({ x: 0, y: 0 });
              }
            }
          }}
          onTouchEnd={() => {
            pinchRef.current = null;
          }}
          className={[
            "relative w-full overflow-hidden bg-[#F6EFE6] select-none",
            zoom > 1 ? "cursor-grab active:cursor-grabbing" : "",
            inFullscreenModal ? "flex-1 flex items-center justify-center" : "",
          ].join(" ")}
          style={
            !inFullscreenModal
              ? isIsoTab
                ? { aspectRatio: "16 / 10" }
                : currentInteractiveView
                  ? {
                      aspectRatio: `${currentInteractiveView.width} / ${currentInteractiveView.height}`,
                    }
                  : { aspectRatio: "4 / 4.8" }
              : undefined
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${isIsoTab ? "iso" : currentInteractiveView?.id ?? "legacy"}`}
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.25,
                ease: MOTION.ease.outExpo,
              }}
              className="relative h-full w-full"
            >
              <div
                className="relative h-full w-full origin-center transition-transform duration-150 ease-out"
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                }}
              >
                <Image
                  src={activeImgSrc}
                  alt={
                    isIsoTab
                      ? `${projectName} whole-floor 3D isometric indicative view`
                      : currentInteractiveView
                        ? `${projectName} ${currentInteractiveView.label}`
                        : floorPlanImage?.alt || `${projectName} floor plan`
                  }
                  fill
                  sizes={
                    inFullscreenModal
                      ? "95vw"
                      : "(max-width: 1024px) 100vw, 52vw"
                  }
                  placeholder="blur"
                  blurDataURL={WARM_BLUR_DATA_URL}
                  onError={() => {
                    if (
                      !isIsoTab &&
                      currentInteractiveView?.fallbackImage &&
                      !pngFallbackMap[currentInteractiveView.id]
                    ) {
                      setPngFallbackMap((prev) => ({
                        ...prev,
                        [currentInteractiveView.id]: true,
                      }));
                    }
                  }}
                  className={
                    isIsoTab
                      ? "object-contain p-2"
                      : currentInteractiveView
                        ? "object-contain"
                        : "object-contain p-3"
                  }
                />

                {/* Interactive SVG Room Overlay (same aspect viewBox from 0..1 normalised vertices) */}
                {!isIsoTab && currentInteractiveView && (
                  <svg
                    viewBox={`0 0 ${currentInteractiveView.width} ${currentInteractiveView.height}`}
                    className="absolute inset-0 h-full w-full"
                    aria-label={`${currentInteractiveView.label} interactive rooms`}
                  >
                    {currentInteractiveView.rooms.map((room, rIdx) => {
                      const isHighlighted = activeRoomId === room.id;
                      const isAnyActive = Boolean(activeRoomObj);
                      const pointsAttr = room.polygon
                        .map(
                          ([nx, ny]) =>
                            `${(nx * currentInteractiveView.width).toFixed(1)},${(ny * currentInteractiveView.height).toFixed(1)}`
                        )
                        .join(" ");

                      return (
                        <polygon
                          key={room.id}
                          ref={(el) => {
                            polygonRefs.current[room.id] = el;
                          }}
                          points={pointsAttr}
                          role="button"
                          tabIndex={0}
                          aria-label={formatRoomAriaLabel(room, showWholeFloor)}
                          onMouseEnter={() => setHighlightedRoomId(room.id)}
                          onMouseLeave={() => setHighlightedRoomId(null)}
                          onFocus={() => setHighlightedRoomId(room.id)}
                          onBlur={() => setHighlightedRoomId(null)}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRoomPolygonClick(room);
                          }}
                          onKeyDown={(e) =>
                            handlePolygonKeyDown(
                              e,
                              rIdx,
                              currentInteractiveView.rooms,
                              room
                            )
                          }
                          className="cursor-pointer transition-all duration-200 focus:outline-none"
                          fill={
                            isHighlighted
                              ? "rgba(223, 183, 145, 0.35)"
                              : isAnyActive
                                ? "rgba(31, 28, 27, 0.34)"
                                : "rgba(185, 135, 96, 0.05)"
                          }
                          stroke={
                            isHighlighted
                              ? "#B98760"
                              : isAnyActive
                                ? "rgba(66, 64, 65, 0.3)"
                                : "rgba(185, 135, 96, 0.45)"
                          }
                          strokeWidth={isHighlighted ? 5 : 2}
                        />
                      );
                    })}
                  </svg>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* HUD Screen-Space Sliding Room Card (Fixed scale at every zoom level) */}
          <AnimatePresence>
            {!isIsoTab && activeRoomObj && (
              <motion.div
                key={activeRoomObj.id}
                initial={prefersReduced ? false : { opacity: 0, y: -10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8, scale: 0.97 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.2,
                  ease: MOTION.ease.outExpo,
                }}
                className="pointer-events-none absolute left-3 top-3 z-20 max-w-[92%] rounded-[6px] border border-[#DFB791]/45 bg-[#1F1C1B]/95 px-4 py-3 text-[#F6EFE6] shadow-xl backdrop-blur-md"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-display text-base font-medium text-[#DFB791]">
                    {activeRoomObj.name}
                  </span>
                  {activeRoomObj.needsVerification && (
                    <span className="rounded-[2px] border border-[#DFB791]/35 bg-[#2A2625] px-2 py-0.5 text-[13px] font-medium text-[#DFB791]">
                      Verify
                    </span>
                  )}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px]">
                  <span className="font-mono font-medium text-[#F6EFE6]">
                    {activeRoomObj.dimensions}
                  </span>
                  <span className="text-[#DFB791]">•</span>
                  <span className="font-semibold text-[#DFB791]">
                    {activeRoomObj.areaSqft.toFixed(1)} sq.ft.
                  </span>
                </div>
                {activeRoomObj.note && (
                  <p className="mt-1 text-[13px] text-[#F6EFE6]/80">
                    {activeRoomObj.note}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Indicative badge when viewing whole-floor 3D isometric secondary tab */}
          {isIsoTab && (
            <div className="pointer-events-none absolute left-3 top-3 z-20 rounded-[4px] border border-[#DFB791]/40 bg-[#1F1C1B]/92 px-3 py-1.5 text-[13px] font-medium text-[#DFB791] backdrop-blur-sm">
              Whole Floor 3D Isometric • Indicative View
            </div>
          )}
        </div>

        {/* Footer Guidance Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#424041]/15 bg-[#EFE5D8] px-4 py-2.5 text-[13px] text-[#1F1C1B]">
          <span className="font-medium">
            {isIsoTab
              ? "Indicative 3D spatial view of typical floor plate (scroll/pinch to zoom)."
              : showWholeFloor
                ? "Click any outlined flat unit to open its per-flat floor plan."
                : "Hover/tap any room or use Arrow keys + Enter to inspect dimensions."}
          </span>
          {!inFullscreenModal && (
            <button
              type="button"
              onClick={() =>
                openSingleLightbox(
                  {
                    slotId: floorPlanImage?.slotId ?? "PROJ-A2-FLOORPLAN",
                    src: activeImgSrc,
                    alt: isIsoTab
                      ? `${projectName} 3D Isometric View (Indicative)`
                      : currentInteractiveView
                        ? `${projectName} ${currentInteractiveView.label}`
                        : floorPlanImage?.alt || `${projectName} floor plan`,
                    placeholderLabel: currentInteractiveView
                      ? currentInteractiveView.label
                      : "Floor Plan",
                  },
                  activeImgSrc
                )
              }
              className="inline-flex min-h-[44px] items-center px-2 text-[13px] font-semibold text-[#824926] hover:underline"
            >
              Open in image lightbox
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      id="floor-plans"
      className="surface-dark py-12 md:py-16 border-t border-[#DFB791]/12"
    >
      <div className="site-container space-y-10">
        {/* Section Heading + Top-Level Unit Switch */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-[13px] uppercase tracking-[0.2em] text-[#DFB791]">
              Spatial Architecture &amp; Carpet Plans
            </p>
            <h2 className="type-h2 text-[#F6EFE6]">
              Floor Plans &amp;{" "}
              <span className="text-[#DFB791]">Room Dimensions</span>
            </h2>
            {floorPlanMeta?.wingNote && (
              <p className="type-small text-[#F6EFE6]/82">
                {floorPlanMeta.wingNote}
              </p>
            )}
          </div>

          {hasPerFlatPlans && floorPlans ? (
            <div
              role="tablist"
              aria-label="Select apartment floor plan view"
              className="inline-flex flex-wrap gap-2 rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625] p-1.5"
            >
              {floorPlans.units.map((unit) => {
                const isActive =
                  !showWholeFloor && activeFloorPlanUnit?.id === unit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectFlat(unit.id)}
                    className={[
                      "relative inline-flex min-h-[44px] items-center rounded-[4px] px-3.5 py-2 text-[13px] font-semibold transition-colors",
                      isActive
                        ? "text-[#1F1C1B]"
                        : "text-[#F6EFE6]/85 hover:text-[#DFB791]",
                    ].join(" ")}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="floorplan-unit-pill"
                        transition={{
                          duration: prefersReduced ? 0 : MOTION.duration.base,
                          ease: MOTION.ease.outExpo,
                        }}
                        className="absolute inset-0 rounded-[4px] bg-[#DFB791]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span>{getShortTabLabel(unit)}</span>
                      <span
                        className={[
                          "text-[13px] font-medium",
                          isActive ? "text-[#1F1C1B]/80" : "text-[#DFB791]",
                        ].join(" ")}
                      >
                        {unit.carpetAreaSqft}
                      </span>
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                role="tab"
                aria-selected={showWholeFloor}
                onClick={handleSelectWhole}
                className={[
                  "relative inline-flex min-h-[44px] items-center rounded-[4px] px-3.5 py-2 text-[13px] font-semibold transition-colors",
                  showWholeFloor
                    ? "text-[#1F1C1B]"
                    : "text-[#F6EFE6]/85 hover:text-[#DFB791]",
                ].join(" ")}
              >
                {showWholeFloor && (
                  <motion.span
                    layoutId="floorplan-unit-pill"
                    transition={{
                      duration: prefersReduced ? 0 : MOTION.duration.base,
                      ease: MOTION.ease.outExpo,
                    }}
                    className="absolute inset-0 rounded-[4px] bg-[#DFB791]"
                  />
                )}
                <span className="relative z-10">Whole floor</span>
              </button>
            </div>
          ) : (
            units.length > 0 && (
              <div
                role="tablist"
                aria-label="Select apartment configuration"
                className="inline-flex flex-wrap gap-2 rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625] p-1.5"
              >
                {units.map((unit) => {
                  const isActive = activeLegacyUnit?.id === unit.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        if (onSelectFlatTab) onSelectFlatTab(unit.id);
                        else setInternalUnitId(unit.id);
                      }}
                      className={[
                        "relative rounded-[4px] px-4 py-2 text-[13px] font-semibold transition-colors",
                        isActive
                          ? "text-[#1F1C1B]"
                          : "text-[#F6EFE6]/85 hover:text-[#DFB791]",
                      ].join(" ")}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="floorplan-unit-pill"
                          transition={{
                            duration: prefersReduced ? 0 : MOTION.duration.base,
                            ease: MOTION.ease.outExpo,
                          }}
                          className="absolute inset-0 rounded-[4px] bg-[#DFB791]"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        <span>{unit.label}</span>
                        <span
                          className={[
                            "text-[13px]",
                            isActive ? "text-[#1F1C1B]/80" : "text-[#DFB791]",
                          ].join(" ")}
                        >
                          {unit.carpetAreaSqFt}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )
          )}
        </div>

        {/* Left Dimension Table & Flat Specs + Right Per-Flat Interactive Floor Plan */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Selected Flat Specifications & Two-Way Linked Room Table */}
          {(currentInteractiveView || activeLegacyUnit) && (
            <div
              className={
                currentViewImageSrc
                  ? "lg:col-span-6 space-y-5"
                  : "lg:col-span-12 space-y-5"
              }
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={
                    currentInteractiveView
                      ? currentInteractiveView.id
                      : activeLegacyUnit?.id
                  }
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{
                    duration: prefersReduced ? 0 : MOTION.duration.base,
                    ease: MOTION.ease.outExpo,
                  }}
                  className="rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]/90 p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#DFB791]/15 pb-4">
                    <div>
                      <p className="font-sans font-medium text-[13px] text-[#DFB791]">
                        {showWholeFloor
                          ? "Typical Floor Overview"
                          : "Selected Flat Plan"}
                      </p>
                      <h3 className="type-h3 mt-1 text-[#F6EFE6]">
                        {activeFloorPlanUnit && !showWholeFloor
                          ? getShortTabLabel(activeFloorPlanUnit)
                          : currentInteractiveView
                            ? currentInteractiveView.label
                            : activeLegacyUnit?.label}
                      </h3>
                      {activeFloorPlanUnit && !showWholeFloor && (
                        <p className="mt-1 text-[13px] text-[#F6EFE6]/82">
                          Facing: {activeFloorPlanUnit.facing}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DFB791] px-3 py-1 text-[13px] font-semibold text-[#1F1C1B]">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {showWholeFloor
                            ? "3 Flats / Floor"
                            : `Carpet: ${
                                activeFloorPlanUnit
                                  ? `${activeFloorPlanUnit.carpetAreaSqft.toLocaleString("en-IN")} sq.ft.`
                                  : activeLegacyUnit?.carpetAreaSqFt
                              }`}
                        </span>
                      </span>
                      <p className="mt-1.5 text-[13px] text-[#DFB791]">
                        {showWholeFloor
                          ? "Select any outlined unit block"
                          : "Carpet area including balconies"}
                      </p>
                    </div>
                  </div>

                  {activeLegacyUnit?.summary && !showWholeFloor && (
                    <p className="type-small text-[#F6EFE6]/85">
                      {activeLegacyUnit.summary}
                    </p>
                  )}

                  {/* Flat Details Strip: Bedrooms, Bathrooms, Balconies, Enquire Button */}
                  {!showWholeFloor &&
                    (activeMix ||
                      activeLegacyUnit?.bedrooms ||
                      activeLegacyUnit?.bathrooms ||
                      activeLegacyUnit?.balconies) && (
                      <div className="grid grid-cols-3 gap-2.5">
                        <div className="rounded-[4px] border border-[#DFB791]/15 bg-[#1F1C1B]/70 px-3 py-2">
                          <span className="block font-sans font-medium text-[13px] text-[#DFB791]">
                            Bedrooms
                          </span>
                          <span className="text-sm font-semibold text-[#F6EFE6]">
                            {activeMix?.bedrooms ?? activeLegacyUnit?.bedrooms ?? 2}
                          </span>
                        </div>
                        <div className="rounded-[4px] border border-[#DFB791]/15 bg-[#1F1C1B]/70 px-3 py-2">
                          <span className="block font-sans font-medium text-[13px] text-[#DFB791]">
                            Bathrooms
                          </span>
                          <span className="text-sm font-semibold text-[#F6EFE6]">
                            {activeMix?.bathrooms ?? activeLegacyUnit?.bathrooms ?? 2}
                          </span>
                        </div>
                        <div className="rounded-[4px] border border-[#DFB791]/15 bg-[#1F1C1B]/70 px-3 py-2">
                          <span className="block font-sans font-medium text-[13px] text-[#DFB791]">
                            Balconies
                          </span>
                          <span className="text-sm font-semibold text-[#F6EFE6]">
                            {activeMix?.balconies ?? activeLegacyUnit?.balconies ?? 2}
                          </span>
                        </div>
                      </div>
                    )}

                  {/* Interactive Room-by-Room Dimension Table */}
                  <div className="max-h-[420px] overflow-y-auto rounded-[4px] border border-[#DFB791]/15">
                    <table className="w-full text-left text-[13px]">
                      <thead className="sticky top-0 z-10 bg-[#1F1C1B]">
                        <tr className="border-b border-[#DFB791]/15 font-sans font-medium text-[13px] text-[#DFB791]">
                          <th className="px-4 py-2.5">
                            {showWholeFloor ? "Flat / Common Core" : "Room / Space"}
                          </th>
                          <th className="px-4 py-2.5 text-right">Dimensions</th>
                          {currentInteractiveView && (
                            <th className="hidden sm:table-cell px-4 py-2.5 text-right">
                              Area
                            </th>
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DFB791]/10">
                        {currentInteractiveView
                          ? currentInteractiveView.rooms.map((room, idx) => {
                              const isHighlighted = activeRoomId === room.id;
                              return (
                                <motion.tr
                                  key={room.id}
                                  ref={(el) => {
                                    rowRefs.current[room.id] = el;
                                  }}
                                  initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    delay: prefersReduced ? 0 : Math.min(idx * 0.025, 0.25),
                                    duration: prefersReduced ? 0 : 0.25,
                                    ease: MOTION.ease.outExpo,
                                  }}
                                  onMouseEnter={() => setHighlightedRoomId(room.id)}
                                  onMouseLeave={() => setHighlightedRoomId(null)}
                                  onClick={() => handleRoomPolygonClick(room)}
                                  className={[
                                    "cursor-pointer transition-colors",
                                    isHighlighted
                                      ? "bg-[#DFB791]/25 ring-1 ring-inset ring-[#DFB791]/50"
                                      : "hover:bg-[#1F1C1B]/45",
                                  ].join(" ")}
                                >
                                  <td className="px-4 py-2.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span
                                        className={[
                                          "font-medium",
                                          isHighlighted
                                            ? "text-[#DFB791]"
                                            : "text-[#F6EFE6]",
                                        ].join(" ")}
                                      >
                                        {room.name}
                                      </span>
                                      {room.needsVerification && (
                                        <span
                                          title={room.note || "To confirm with builder"}
                                          className="rounded-[2px] border border-[#DFB791]/35 bg-[#1F1C1B] px-1.5 py-0.5 text-[13px] text-[#DFB791]"
                                        >
                                          Verify
                                        </span>
                                      )}
                                    </div>
                                  </td>
                                  <td className="px-4 py-2.5 text-right font-mono text-[#DFB791] whitespace-nowrap">
                                    {room.dimensions}
                                  </td>
                                  <td className="hidden sm:table-cell px-4 py-2.5 text-right text-[#F6EFE6]/85 whitespace-nowrap">
                                    {room.areaSqft.toFixed(1)} sq.ft.
                                  </td>
                                </motion.tr>
                              );
                            })
                          : activeLegacyUnit?.rooms.map((room, idx) => (
                              <motion.tr
                                key={`${activeLegacyUnit.id}-${room.room}`}
                                initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  delay: prefersReduced ? 0 : Math.min(idx * 0.03, 0.3),
                                  duration: prefersReduced ? 0 : 0.28,
                                  ease: MOTION.ease.outExpo,
                                }}
                                className="transition-colors hover:bg-[#1F1C1B]/45"
                              >
                                <td className="px-4 py-2.5">
                                  <span className="font-medium text-[#F6EFE6]">
                                    {room.room}
                                  </span>
                                  {room.note && (
                                    <span className="mt-0.5 block text-[13px] text-[#F6EFE6]/82">
                                      {room.note}
                                    </span>
                                  )}
                                </td>
                                <td className="px-4 py-2.5 text-right font-mono text-[#DFB791] whitespace-nowrap">
                                  {room.dimensions}
                                </td>
                              </motion.tr>
                            ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Sum of Room Areas vs Quoted Carpet Area Note */}
                  {currentInteractiveView && !showWholeFloor && activeFloorPlanUnit && (
                    <div className="rounded-[4px] border border-[#DFB791]/20 bg-[#1F1C1B]/75 px-4 py-3 text-[13px] text-[#F6EFE6]/88">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span>Total of listed room dimensions</span>
                        <span className="font-mono font-semibold text-[#DFB791]">
                          {sumRoomAreas.toFixed(1)} sq.ft.
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-[#F6EFE6]/78">
                        Brochure quoted carpet area (incl. balconies &amp; internal partitions/ducts):{" "}
                        <strong className="font-semibold text-[#DFB791]">
                          {activeFloorPlanUnit.carpetAreaSqft.toLocaleString("en-IN")} sq.ft.
                        </strong>
                      </p>
                    </div>
                  )}

                  {/* Per-Flat CTA: Enquire about this flat */}
                  {!showWholeFloor && (
                    <button
                      type="button"
                      onClick={triggerFlatEnquiry}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-3 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Enquire about this flat</span>
                    </button>
                  )}

                  {/* Optional Floor Plate Meta */}
                  {floorPlanMeta && (
                    <div className="grid grid-cols-1 gap-3 border-t border-[#DFB791]/15 pt-4 sm:grid-cols-2">
                      {floorPlanMeta.commonLobby && (
                        <div className="flex items-start gap-2 text-[13px]">
                          <Ruler
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DFB791]"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block font-sans font-medium text-[13px] text-[#DFB791]">
                              Common Lobby
                            </span>
                            <span className="font-mono text-[#F6EFE6]/85">
                              {floorPlanMeta.commonLobby}
                            </span>
                          </div>
                        </div>
                      )}
                      {floorPlanMeta.liftSize && (
                        <div className="flex items-start gap-2 text-[13px]">
                          <Layers
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DFB791]"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block font-sans font-medium text-[13px] text-[#DFB791]">
                              Elevator Shaft
                            </span>
                            <span className="font-mono text-[#F6EFE6]/85">
                              {floorPlanMeta.liftSize}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* Right: Interactive Plan Stage (with 3D Isometric Secondary Tab) */}
          {currentViewImageSrc && (
            <div
              className={
                currentInteractiveView || activeLegacyUnit
                  ? "lg:col-span-6 space-y-3"
                  : "lg:col-span-12 space-y-3"
              }
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-sans font-medium text-[13px] text-[#DFB791]">
                    {visualMode === "isometric"
                      ? "Whole Floor 3D Isometric (Indicative)"
                      : currentInteractiveView
                        ? `${currentInteractiveView.label} — Interactive Stage`
                        : "Typical Floor Plan"}
                  </p>
                  {isSampleLayout && (
                    <span className="rounded-[2px] border border-[#DFB791]/35 bg-[#2A2625] px-2 py-0.5 font-sans font-medium text-[13px] text-[#DFB791]">
                      Sample layout
                    </span>
                  )}
                </div>
                {floorPlanMeta?.roadOrientation && (
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-[#F6EFE6]/85">
                    <Compass className="h-3.5 w-3.5 text-[#DFB791]" aria-hidden="true" />
                    <span>{floorPlanMeta.roadOrientation}</span>
                  </span>
                )}
              </div>

              <BlueprintRevealFrame className="rounded-[6px]">
                {renderInteractiveStage(false)}
              </BlueprintRevealFrame>
            </div>
          )}
        </div>

        {/* Full-Width 3D Isometric Showcase Below (Scroll-Linked Slow Zoom, Indicative View) */}
        {isometricImage && isometricSrc && (
          <div className="space-y-4 border-t border-[#DFB791]/15 pt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-sans font-medium text-[13px] text-[#DFB791]">
                    Whole Floor Spatial Perspective • Indicative View
                  </p>
                  {isSampleLayout && (
                    <span className="rounded-[2px] border border-[#DFB791]/35 bg-[#2A2625] px-2 py-0.5 font-sans font-medium text-[13px] text-[#DFB791]">
                      Sample layout
                    </span>
                  )}
                </div>
                <h3 className="type-h3 text-[#F6EFE6]">
                  3D Isometric Floor Plate View
                </h3>
              </div>
              <button
                type="button"
                onClick={() => openSingleLightbox(isometricImage, isometricSrc)}
                className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-[4px] border border-[#DFB791]/30 px-4 py-2 text-[13px] font-medium text-[#DFB791] transition-colors hover:bg-[#DFB791] hover:text-[#1F1C1B]"
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect 3D Isometric</span>
              </button>
            </div>

            <div
              ref={isometricRef}
              className="overflow-hidden rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]"
            >
              <button
                type="button"
                onClick={() => openSingleLightbox(isometricImage, isometricSrc)}
                aria-label="Inspect 3D isometric view in lightbox"
                className="relative block aspect-[16/10] w-full overflow-hidden text-left cursor-zoom-in"
              >
                <motion.div
                  style={{ scale: isoScale }}
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src={isometricSrc}
                    alt={isometricImage.alt}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1280px"
                    placeholder="blur"
                    blurDataURL={WARM_BLUR_DATA_URL}
                    className="object-cover object-center"
                  />
                </motion.div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F1C1B]/88 via-[#1F1C1B]/35 to-transparent px-5 py-4">
                  <p className="text-[13px] font-medium text-[#DFB791]">
                    {isometricImage.caption || isometricImage.alt} (Indicative View)
                  </p>
                </div>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Interactive Modal */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} full-screen interactive floor plan`}
          className="fixed inset-0 z-50 flex flex-col bg-[#1F1C1B]/95 p-3 backdrop-blur-md sm:p-6"
        >
          <div className="mb-3 flex items-center justify-between gap-4 text-[#F6EFE6]">
            <span className="font-display text-lg text-[#DFB791]">
              {projectName} —{" "}
              {currentInteractiveView?.label ?? activeLegacyUnit?.label}
            </span>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close full-screen mode"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/35 text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 min-h-0">{renderInteractiveStage(true)}</div>
        </div>
      )}

      {/* Lightbox Modal */}
      <ImageLightbox
        items={lightboxItems}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
