"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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

/* -------------------------------------------------------------------------- */
/*  Types & constants                                                          */
/* -------------------------------------------------------------------------- */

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

/** One drawable plan (per-flat plan, whole floor, or legacy single image). */
interface PlanView {
  id: string;
  label: string;
  image: string;
  fallbackImage?: string;
  width: number;
  height: number;
  rooms: FloorPlanRoom[];
}

interface ViewState {
  z: number;
  x: number;
  y: number;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 1.3;
const DRAG_THRESHOLD_PX = 5;
const ISO_SIZE = { width: 1600, height: 1000 };
const LEGACY_SIZE = { width: 1000, height: 1200 };

const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));

/* -------------------------------------------------------------------------- */
/*  Small helpers                                                              */
/* -------------------------------------------------------------------------- */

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

/** Largest rectangle of the given aspect ratio that fits inside w x h. */
function fitContain(w: number, h: number, ratio: number) {
  if (w <= 0 || h <= 0 || ratio <= 0) return { w: 0, h: 0 };
  return w / h > ratio ? { w: h * ratio, h } : { w, h: w / ratio };
}

/* -------------------------------------------------------------------------- */
/*  PlanViewer: self-contained zoom / pan / hotspot stage                      */
/* -------------------------------------------------------------------------- */

interface PlanViewerProps {
  view: PlanView | null;
  /** Used when `view` is null (legacy single image / isometric). */
  fallbackSrc: string | null;
  fallbackAlt: string;
  fallbackSize: { width: number; height: number };
  projectName: string;
  isIso: boolean;
  isWhole: boolean;
  hasIsometric: boolean;
  planTabLabel: string;
  fullscreen: boolean;
  lockedRoomId: string | null;
  onSelectRoom: (room: FloorPlanRoom) => void;
  onClearRoom: () => void;
  onChangeMode: (mode: "plan" | "isometric") => void;
  onToggleFullscreen: () => void;
  onImageError: () => void;
  onOpenLightbox?: () => void;
}

function PlanViewer({
  view,
  fallbackSrc,
  fallbackAlt,
  fallbackSize,
  projectName,
  isIso,
  isWhole,
  hasIsometric,
  planTabLabel,
  fullscreen,
  lockedRoomId,
  onSelectRoom,
  onClearRoom,
  onChangeMode,
  onToggleFullscreen,
  onImageError,
  onOpenLightbox,
}: PlanViewerProps) {
  const prefersReduced = useReducedMotion();

  const viewportRef = useRef<HTMLDivElement>(null);
  const polygonRefs = useRef<Record<string, SVGPolygonElement | null>>({});

  const [vp, setVp] = useState({ w: 0, h: 0 });
  const [state, setState] = useState<ViewState>({ z: 1, x: 0, y: 0 });
  const [interacting, setInteracting] = useState(false);

  // Latest geometry for use inside event handlers without re-binding.
  const geomRef = useRef({ vpW: 0, vpH: 0, cw: 0, ch: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
    captured: boolean;
  } | null>(null);
  const pinchRef = useRef<{ lastDist: number; lastMidX: number; lastMidY: number } | null>(null);
  const suppressClickRef = useRef(false);
  const appliedFocusRef = useRef<string | null>(null);

  const showRooms = !isIso && Boolean(view);
  const rooms = useMemo(() => (showRooms && view ? view.rooms : []), [showRooms, view]);
  const imgSrc = isIso ? fallbackSrc : view ? view.image : fallbackSrc;

  const natural = isIso
    ? ISO_SIZE
    : view
      ? { width: view.width, height: view.height }
      : fallbackSize;
  const ratio = natural.width / natural.height;
  const canvas = fitContain(vp.w, vp.h, ratio);
  geomRef.current = { vpW: vp.w, vpH: vp.h, cw: canvas.w, ch: canvas.h };

  /* ---- measure the viewport ------------------------------------------------ */
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setVp({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---- zoom / pan maths ---------------------------------------------------- */
  const clampPan = useCallback((x: number, y: number, z: number) => {
    const { vpW, vpH, cw, ch } = geomRef.current;
    const maxX = Math.max(0, (cw * z - vpW) / 2);
    const maxY = Math.max(0, (ch * z - vpH) / 2);
    // When the canvas is smaller than the viewport at this zoom we still allow
    // a little pan so edges can be inspected; otherwise lock to centre.
    const slackX = cw * z < vpW ? 0 : maxX;
    const slackY = ch * z < vpH ? 0 : maxY;
    return { x: clamp(x, -slackX, slackX), y: clamp(y, -slackY, slackY) };
  }, []);

  /** Zoom to `nz`, keeping the point (ax, ay) — offset from viewport centre — fixed. */
  const zoomAt = useCallback(
    (prev: ViewState, nz: number, ax: number, ay: number): ViewState => {
      const z = clamp(Number(nz.toFixed(3)), MIN_ZOOM, MAX_ZOOM);
      if (z <= MIN_ZOOM) return { z: 1, x: 0, y: 0 };
      const k = z / prev.z;
      const p = clampPan(ax - (ax - prev.x) * k, ay - (ay - prev.y) * k, z);
      return { z, ...p };
    },
    [clampPan]
  );

  const reset = useCallback(() => {
    appliedFocusRef.current = null;
    setState({ z: 1, x: 0, y: 0 });
  }, []);

  const stepZoom = useCallback(
    (dir: 1 | -1) => {
      setState((prev) =>
        zoomAt(prev, dir > 0 ? prev.z * ZOOM_STEP : prev.z / ZOOM_STEP, 0, 0)
      );
    },
    [zoomAt]
  );

  /* ---- Ctrl/Cmd + wheel zoom (non-passive so we can preventDefault) --------- */
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return; // plain scroll keeps scrolling the page
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const ax = e.clientX - (r.left + r.width / 2);
      const ay = e.clientY - (r.top + r.height / 2);
      const factor = Math.exp(-e.deltaY * 0.0025);
      setState((prev) => zoomAt(prev, prev.z * factor, ax, ay));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  /* ---- zoom to the locked room (declarative) -------------------------------- */
  useEffect(() => {
    if (!showRooms || canvas.w === 0) return;
    if (lockedRoomId === appliedFocusRef.current) return;

    if (!lockedRoomId) {
      appliedFocusRef.current = null;
      setState({ z: 1, x: 0, y: 0 });
      return;
    }
    const room = rooms.find((r) => r.id === lockedRoomId);
    if (!room || room.polygon.length === 0) return;

    const xs = room.polygon.map((p) => p[0]);
    const ys = room.polygon.map((p) => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const size = Math.max(
      (Math.max(...xs) - Math.min(...xs)) * canvas.w,
      (Math.max(...ys) - Math.min(...ys)) * canvas.h,
      1
    );
    // Aim for the room to fill ~55% of the smaller viewport side.
    const target = (Math.min(vp.w, vp.h) * 0.55) / size;
    const z = clamp(Number(target.toFixed(2)), 1.25, MAX_ZOOM);
    const { x, y } = clampPan(-(cx - 0.5) * canvas.w * z, -(cy - 0.5) * canvas.h * z, z);
    appliedFocusRef.current = lockedRoomId;
    setState({ z, x, y });
  }, [lockedRoomId, showRooms, rooms, canvas.w, canvas.h, vp.w, vp.h, clampPan]);

  /* ---- pointer handling: drag to pan, two-finger pinch ----------------------- */
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      pinchRef.current = {
        lastDist: Math.hypot(a.x - b.x, a.y - b.y),
        lastMidX: (a.x + b.x) / 2,
        lastMidY: (a.y + b.y) / 2,
      };
      dragRef.current = null;
      setInteracting(true);
      return;
    }
    if (state.z > 1 && pointers.current.size === 1) {
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origX: state.x,
        origY: state.y,
        moved: false,
        captured: false,
      };
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const el = viewportRef.current;
    if (pinchRef.current && pointers.current.size >= 2 && el) {
      const [a, b] = Array.from(pointers.current.values());
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2;
      const r = el.getBoundingClientRect();
      const ax = midX - (r.left + r.width / 2);
      const ay = midY - (r.top + r.height / 2);
      const { lastDist, lastMidX, lastMidY } = pinchRef.current;
      if (lastDist > 0) {
        const factor = dist / lastDist;
        const dx = midX - lastMidX;
        const dy = midY - lastMidY;
        setState((prev) => {
          const zoomed = zoomAt(prev, prev.z * factor, ax, ay);
          if (zoomed.z <= 1) return zoomed;
          const p = clampPan(zoomed.x + dx, zoomed.y + dy, zoomed.z);
          return { z: zoomed.z, ...p };
        });
      }
      pinchRef.current = { lastDist: dist, lastMidX: midX, lastMidY: midY };
      suppressClickRef.current = true;
      return;
    }

    const d = dragRef.current;
    if (!d || state.z <= 1) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;

    if (!d.moved) {
      d.moved = true;
      suppressClickRef.current = true;
      setInteracting(true);
    }
    if (!d.captured && el) {
      // Capture only once we know it's a drag so plain clicks still reach hotspots.
      try {
        el.setPointerCapture(e.pointerId);
        d.captured = true;
      } catch {
        /* pointer already released */
      }
    }
    setState((prev) => ({
      z: prev.z,
      ...clampPan(d.origX + dx, d.origY + dy, prev.z),
    }));
  };

  const endPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchRef.current = null;
    if (pointers.current.size === 0) {
      dragRef.current = null;
      setInteracting(false);
      // Let the click that follows a drag pass, then re-enable selection.
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
    const el = viewportRef.current;
    if (el?.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
  };

  /* ---- keyboard ----------------------------------------------------------------- */
  const onViewportKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      stepZoom(1);
    } else if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      stepZoom(-1);
    } else if (e.key === "0") {
      e.preventDefault();
      reset();
      onClearRoom();
    } else if (e.key === "Escape" && !fullscreen && lockedRoomId) {
      e.preventDefault();
      onClearRoom();
    }
  };

  const onPolygonKeyDown = (
    e: ReactKeyboardEvent<SVGPolygonElement>,
    idx: number,
    room: FloorPlanRoom
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectRoom(room);
      return;
    }
    if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
      const next = rooms[(idx + step + rooms.length) % rooms.length];
      if (next) {
        polygonRefs.current[next.id]?.focus();
      }
    }
  };

  if (!imgSrc) return null;

  // Only a deliberate selection (click / Enter) highlights a room. Hover never does.
  const activeRoomId = lockedRoomId;
  const activeRoom = rooms.find((r) => r.id === activeRoomId) ?? null;
  const zoomed = state.z > 1;
  const pct = Math.round(state.z * 100);

  const hint = isIso
    ? "Indicative 3D view. Use the zoom buttons, pinch, or Ctrl + scroll to zoom."
    : isWhole
      ? "Tap an outlined flat to open its floor plan."
      : zoomed
        ? "Drag to pan. Tap the selected room again, or press Reset, to zoom out."
        : rooms.length > 0
          ? "Tap a room to zoom in. Ctrl + scroll or pinch to zoom."
          : "Use the zoom buttons or pinch to zoom.";

  const btnBase =
    "inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#424041]/25 bg-[#F6EFE6] text-[#1F1C1B] transition-colors hover:border-[#824926] disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div
      className={[
        "flex flex-col overflow-hidden rounded-[6px] border border-[#DFB791]/30 bg-[#F6EFE6]",
        fullscreen ? "h-full w-full" : "",
      ].join(" ")}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#424041]/15 bg-[#EFE5D8] px-3 py-2 text-[#1F1C1B]">
        {hasIsometric ? (
          <div
            role="tablist"
            aria-label="Floor visual mode"
            className="inline-flex rounded-[4px] border border-[#424041]/20 bg-[#F6EFE6] p-0.5"
          >
            {(
              [
                ["plan", planTabLabel],
                ["isometric", "3D Isometric"],
              ] as const
            ).map(([mode, label]) => {
              const selected = (mode === "isometric") === isIso;
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onChangeMode(mode)}
                  className={[
                    "min-h-[40px] rounded-[3px] px-3 py-1.5 text-[13px] font-semibold transition-colors",
                    selected
                      ? "bg-[#1F1C1B] text-[#DFB791]"
                      : "text-[#424041] hover:text-[#1F1C1B]",
                  ].join(" ")}
                >
                  {label}
                </button>
              );
            })}
          </div>
        ) : (
          <span className="text-[13px] font-semibold">Interactive Floor Plan</span>
        )}

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => stepZoom(-1)}
            disabled={state.z <= MIN_ZOOM}
            aria-label="Zoom out"
            className={btnBase}
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <span
            className="min-w-[44px] text-center font-mono text-[13px] font-semibold"
            aria-live="polite"
          >
            {pct}%
          </span>
          <button
            type="button"
            onClick={() => stepZoom(1)}
            disabled={state.z >= MAX_ZOOM}
            aria-label="Zoom in"
            className={btnBase}
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              reset();
              onClearRoom();
            }}
            disabled={!zoomed && !lockedRoomId}
            aria-label="Reset zoom and selection"
            className="inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-[4px] border border-[#424041]/25 bg-[#F6EFE6] px-3 text-[13px] font-medium text-[#1F1C1B] transition-colors hover:border-[#824926] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden 2xl:inline">Reset</span>
          </button>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={fullscreen ? "Exit full-screen (Escape)" : "Open full-screen"}
            className="inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-[4px] bg-[#1F1C1B] px-3 text-[13px] font-medium text-[#DFB791] transition-colors hover:bg-[#824926] hover:text-[#F6EFE6]"
          >
            {fullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Exit</span>
              </>
            ) : (
              <>
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden 2xl:inline">Full-screen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Viewport: fixed height, plan always fits entirely at 100% */}
      <div
        ref={viewportRef}
        role="group"
        aria-label={`${projectName} floor plan viewer`}
        onKeyDown={onViewportKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        className={[
          "relative w-full select-none overflow-hidden bg-[#F6EFE6]",
          fullscreen
            ? "min-h-0 flex-1"
            : "h-[min(70svh,520px)] lg:h-[clamp(360px,calc(100svh-19rem),780px)]",
          zoomed ? (interacting ? "cursor-grabbing" : "cursor-grab") : "",
        ].join(" ")}
        style={{ touchAction: zoomed ? "none" : "pan-y" }}
      >
        {canvas.w > 0 && (
          <motion.div
            key={isIso ? "iso" : (view?.id ?? "legacy")}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: prefersReduced ? 0 : 0.25,
              ease: MOTION.ease.outExpo,
            }}
            className="absolute left-1/2 top-1/2"
            style={{
              width: canvas.w,
              height: canvas.h,
              marginLeft: -canvas.w / 2,
              marginTop: -canvas.h / 2,
            }}
          >
            <div
              className="relative h-full w-full origin-center will-change-transform"
              style={{
                transform: `translate3d(${state.x}px, ${state.y}px, 0) scale(${state.z})`,
                transition:
                  interacting || prefersReduced
                    ? "none"
                    : "transform 220ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <Image
                src={imgSrc}
                alt={
                  isIso
                    ? `${projectName} whole-floor 3D isometric indicative view`
                    : view
                      ? `${projectName} ${view.label}`
                      : fallbackAlt
                }
                fill
                draggable={false}
                sizes={fullscreen ? "100vw" : "(max-width: 1024px) 100vw, 60vw"}
                quality={90}
                placeholder="blur"
                blurDataURL={WARM_BLUR_DATA_URL}
                onError={onImageError}
                className="pointer-events-none object-contain"
              />

              {showRooms && view && (
                <svg
                  viewBox={`0 0 ${view.width} ${view.height}`}
                  className="absolute inset-0 h-full w-full"
                  aria-label={`${view.label} interactive rooms`}
                >
                  {view.rooms.map((room, idx) => {
                    const isActive = activeRoomId === room.id;
                    const isLocked = lockedRoomId === room.id;
                    const points = room.polygon
                      .map(
                        ([nx, ny]) =>
                          `${(nx * view.width).toFixed(1)},${(ny * view.height).toFixed(1)}`
                      )
                      .join(" ");
                    return (
                      <polygon
                        key={room.id}
                        ref={(el) => {
                          polygonRefs.current[room.id] = el;
                        }}
                        points={points}
                        role="button"
                        tabIndex={0}
                        aria-label={formatRoomAriaLabel(room, isWhole)}
                        aria-pressed={isLocked}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (suppressClickRef.current) return;
                          onSelectRoom(room);
                        }}
                        onKeyDown={(e) => onPolygonKeyDown(e, idx, room)}
                        vectorEffect="non-scaling-stroke"
                        className="cursor-pointer outline-none transition-[fill,stroke] duration-150 focus-visible:[stroke-width:3px] focus-visible:[stroke:#B98760]"
                        fill={isActive ? "rgba(223, 183, 145, 0.40)" : "transparent"}
                        stroke={isActive ? "#B98760" : "rgba(185, 135, 96, 0.35)"}
                        strokeWidth={isActive ? 3 : 1}
                      />
                    );
                  })}
                </svg>
              )}
            </div>
          </motion.div>
        )}

        {/* Room card: pinned to the bottom so it never hides the plan's key areas */}
        {activeRoom && (
          <div
            key={activeRoom.id}
            className="hidden rounded-[6px] border border-[#DFB791]/45 bg-[#1F1C1B]/95 px-3.5 py-2.5 text-[#F6EFE6] shadow-xl backdrop-blur-md"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-display text-[15px] font-medium text-[#DFB791]">
                {activeRoom.name}
              </span>
              {activeRoom.needsVerification && (
                <span className="rounded-[2px] border border-[#DFB791]/35 bg-[#2A2625] px-1.5 py-0.5 text-[12px] font-medium text-[#DFB791]">
                  Verify
                </span>
              )}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 text-[13px]">
              <span className="font-mono">{activeRoom.dimensions}</span>
              {!isWhole && (
                <>
                  <span className="text-[#DFB791]" aria-hidden="true">
                    •
                  </span>
                  <span className="font-semibold text-[#DFB791]">
                    {activeRoom.areaSqft.toFixed(1)} sq.ft.
                  </span>
                </>
              )}
            </div>
            {activeRoom.note && (
              <p className="mt-1 text-[12px] text-[#F6EFE6]/80">{activeRoom.note}</p>
            )}
          </div>
        )}

        {isIso && (
          <div className="pointer-events-none absolute left-3 top-3 z-20 rounded-[4px] border border-[#DFB791]/40 bg-[#1F1C1B]/92 px-3 py-1.5 text-[13px] font-medium text-[#DFB791] backdrop-blur-sm">
            Whole floor 3D • Indicative view
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#424041]/15 bg-[#EFE5D8] py-2 pl-4 pr-4 text-[13px] text-[#1F1C1B] lg:pr-20">
        <span className="font-medium">
          {activeRoom ? (
            <>
              <strong className="font-display text-[15px] text-[#824926]">
                {activeRoom.name}
              </strong>
              <span className="mx-2 font-mono">{activeRoom.dimensions}</span>
              {!isWhole && (
                <span className="font-semibold text-[#824926]">
                  • {activeRoom.areaSqft.toFixed(1)} sq.ft.
                </span>
              )}
              {activeRoom.needsVerification && (
                <span className="ml-2 rounded-[2px] border border-[#824926]/40 px-1.5 py-0.5 text-[12px]">
                  Verify
                </span>
              )}
            </>
          ) : (
            hint
          )}
        </span>
        {!fullscreen && onOpenLightbox && (
          <button
            type="button"
            onClick={onOpenLightbox}
            className="inline-flex min-h-[40px] items-center text-[13px] font-semibold text-[#824926] hover:underline"
          >
            Open in image lightbox
          </button>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  FloorPlansSection                                                          */
/* -------------------------------------------------------------------------- */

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
  const [lockedRoomId, setLockedRoomId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pngFallbackMap, setPngFallbackMap] = useState<Record<string, boolean>>({});
  const [lightboxItems, setLightboxItems] = useState<LightboxImageItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const stageWrapRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Record<string, HTMLTableRowElement | null>>({});
  const closeFsRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const prefersReduced = useReducedMotion();
  const floorPlanSlot = useImageSlot(floorPlanImage?.slotId);
  const isometricSlot = useImageSlot(isometricImage?.slotId);
  const floorPlanSrc = resolveMediaSource(floorPlanImage, floorPlanSlot).src;
  const isometricSrc = resolveMediaSource(isometricImage, isometricSlot).src;

  /* ---- fullscreen: scroll lock, Escape, focus management --------------------- */
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!isFullscreen) return;
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeFsRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastFocusRef.current?.focus?.();
    };
  }, [isFullscreen]);

  /* ---- derived data ------------------------------------------------------------ */
  const hasContent =
    hasPerFlatPlans || units.length > 0 || Boolean(floorPlanSrc) || Boolean(isometricSrc);

  const activeFloorPlanUnit: FloorPlanUnitView | null = useMemo(() => {
    if (!hasPerFlatPlans || !floorPlans) return null;
    return floorPlans.units.find((u) => u.id === activeUnitId) ?? floorPlans.units[0] ?? null;
  }, [hasPerFlatPlans, floorPlans, activeUnitId]);

  const activeLegacyUnit = useMemo(
    () =>
      units.find(
        (u) =>
          u.id === activeUnitId ||
          (activeFloorPlanUnit && u.type === activeFloorPlanUnit.type)
      ) ??
      units[0] ??
      null,
    [units, activeUnitId, activeFloorPlanUnit]
  );

  const activeMix = activeFloorPlanUnit
    ? unitMix?.find((m) => m.type === activeFloorPlanUnit.type)
    : activeLegacyUnit
      ? unitMix?.find(
        (m) =>
          m.type === activeLegacyUnit.type ||
          activeLegacyUnit.label.toUpperCase().includes(m.type)
      )
      : undefined;

  const currentView: PlanView | null = useMemo(() => {
    if (!hasPerFlatPlans || !floorPlans) return null;
    if (showWholeFloor) {
      return {
        id: "whole",
        label: "Whole Floor Plan",
        image: floorPlans.whole.image,
        fallbackImage: floorPlans.whole.fallbackImage,
        width: floorPlans.whole.width,
        height: floorPlans.whole.height,
        rooms: floorPlans.whole.rooms,
      };
    }
    return activeFloorPlanUnit
      ? {
        id: activeFloorPlanUnit.id,
        label: activeFloorPlanUnit.label,
        image: activeFloorPlanUnit.image,
        fallbackImage: activeFloorPlanUnit.fallbackImage,
        width: activeFloorPlanUnit.width,
        height: activeFloorPlanUnit.height,
        rooms: activeFloorPlanUnit.rooms,
      }
      : null;
  }, [hasPerFlatPlans, floorPlans, showWholeFloor, activeFloorPlanUnit]);

  // Apply the PNG fallback if the primary image failed to load.
  const resolvedView: PlanView | null = useMemo(() => {
    if (!currentView) return null;
    return pngFallbackMap[currentView.id] && currentView.fallbackImage
      ? { ...currentView, image: currentView.fallbackImage }
      : currentView;
  }, [currentView, pngFallbackMap]);

  const isIsoTab = visualMode === "isometric" && Boolean(isometricSrc);
  const stageSrc = isIsoTab ? isometricSrc : resolvedView ? resolvedView.image : floorPlanSrc;
  const hasStage = Boolean(stageSrc);

  const planTabLabel = showWholeFloor
    ? "Whole floor plan"
    : activeFloorPlanUnit
      ? getShortTabLabel(activeFloorPlanUnit)
      : "Floor plan";

  const sumRoomAreas = currentView
    ? currentView.rooms.reduce((acc, r) => acc + r.areaSqft, 0)
    : 0;

  /* ---- handlers ------------------------------------------------------------------ */
  const clearRoom = useCallback(() => {
    setLockedRoomId(null);
  }, []);

  const handleSelectFlat = (unitId: string) => {
    setVisualMode("plan");
    clearRoom();
    if (onSelectFlatTab) {
      onSelectFlatTab(unitId);
    } else {
      setInternalWhole(false);
      setInternalUnitId(unitId);
    }
  };

  const handleSelectWhole = () => {
    setVisualMode("plan");
    clearRoom();
    if (onSelectWholeTab) onSelectWholeTab();
    else setInternalWhole(true);
  };

  const handleChangeMode = (mode: "plan" | "isometric") => {
    setVisualMode(mode);
    clearRoom();
  };

  /** Bring the plan into view only if it is actually off-screen (no needless jumps). */
  const ensureStageVisible = () => {
    const el = stageWrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const margin = 96;
    const fullyVisible = r.top >= margin - 40 && r.bottom <= window.innerHeight;
    const partlyVisible = r.top < window.innerHeight * 0.6 && r.bottom > margin;
    if (fullyVisible || (partlyVisible && window.innerWidth >= 1024)) return;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "center",
    });
  };

  const handleSelectRoom = (room: FloorPlanRoom, from: "plan" | "list" = "plan") => {
    if (showWholeFloor && room.unitId) {
      handleSelectFlat(room.unitId);
      return;
    }
    if (lockedRoomId === room.id) {
      setLockedRoomId(null);
      return;
    }
    setLockedRoomId(room.id);
    // Tapping a room on the blueprint only highlights it — the page stays put.
    // (Tapping a row in the room list still brings the plan into view if hidden.)
    if (from === "list") {
      ensureStageVisible();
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

    document.getElementById("enquire-and-brochure")?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  const openLightbox = () => {
    if (!stageSrc) return;
    const alt = isIsoTab
      ? `${projectName} 3D Isometric View (Indicative)`
      : resolvedView
        ? `${projectName} ${resolvedView.label}`
        : floorPlanImage?.alt || `${projectName} floor plan`;
    setLightboxItems([
      {
        src: stageSrc,
        alt,
        caption: isIsoTab
          ? isometricImage?.caption || isometricImage?.placeholderLabel
          : resolvedView?.label,
      },
    ]);
    setLightboxIndex(0);
  };

  const handleImageError = () => {
    if (!isIsoTab && currentView?.fallbackImage && !pngFallbackMap[currentView.id]) {
      setPngFallbackMap((prev) => ({ ...prev, [currentView.id]: true }));
    }
  };

  if (!hasContent) return null;

  /* ---- shared props for both viewer instances ------------------------------------ */
  const viewerProps = (fullscreen: boolean): PlanViewerProps => ({
    view: isIsoTab ? null : resolvedView,
    fallbackSrc: isIsoTab ? isometricSrc : floorPlanSrc,
    fallbackAlt: floorPlanImage?.alt || `${projectName} floor plan`,
    fallbackSize: isIsoTab ? ISO_SIZE : LEGACY_SIZE,
    projectName,
    isIso: isIsoTab,
    isWhole: showWholeFloor,
    hasIsometric: Boolean(isometricSrc),
    planTabLabel,
    fullscreen,
    lockedRoomId,
    onSelectRoom: (room) => handleSelectRoom(room, "plan"),
    onClearRoom: clearRoom,
    onChangeMode: handleChangeMode,
    onToggleFullscreen: () => setIsFullscreen((p) => !p),
    onImageError: handleImageError,
    onOpenLightbox: fullscreen ? undefined : openLightbox,
  });

  const activeRoomId = lockedRoomId;

  const bedrooms = activeMix?.bedrooms ?? activeLegacyUnit?.bedrooms;
  const bathrooms = activeMix?.bathrooms ?? activeLegacyUnit?.bathrooms;
  const balconies = activeMix?.balconies ?? activeLegacyUnit?.balconies;
  const specCells = [
    { label: "Bedrooms", value: bedrooms },
    { label: "Bathrooms", value: bathrooms },
    { label: "Balconies", value: balconies },
  ].filter((c) => c.value !== undefined && c.value !== null);

  const pillTransition = {
    duration: prefersReduced ? 0 : MOTION.duration.base,
    ease: MOTION.ease.outExpo,
  };

  const tabClass = (active: boolean) =>
    [
      "relative inline-flex min-h-[44px] items-center whitespace-nowrap rounded-[4px] px-3.5 py-2 text-[13px] font-semibold transition-colors",
      active ? "text-[#1F1C1B]" : "text-[#F6EFE6]/85 hover:text-[#DFB791]",
    ].join(" ");

  /* ---- render --------------------------------------------------------------------- */
  return (
    <section
      id="floor-plans"
      className="surface-dark border-t border-[#DFB791]/12 py-8 md:py-24"
    >
      <div className="site-container space-y-8 md:space-y-12">
        {/* Heading + unit switch */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-2xl space-y-3">
            <p className="font-mono text-[13px] uppercase tracking-[0.2em] text-[#DFB791]">
              Spatial Architecture &amp; Carpet Plans
            </p>
            <h2 className="type-h2 text-[#F6EFE6]">
              Floor Plans &amp; <span className="text-[#DFB791]">Room Dimensions</span>
            </h2>
            {floorPlanMeta?.wingNote && (
              <p className="type-small text-[#F6EFE6]/82">{floorPlanMeta.wingNote}</p>
            )}
          </div>

          {hasPerFlatPlans && floorPlans ? (
            <div
              role="tablist"
              aria-label="Select apartment floor plan view"
              className="flex max-w-full flex-wrap gap-1.5 rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625] p-1.5 lg:shrink-0 lg:flex-nowrap"
            >
              {floorPlans.units.map((unit) => {
                const isActive = !showWholeFloor && activeFloorPlanUnit?.id === unit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectFlat(unit.id)}
                    className={tabClass(isActive)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="floorplan-unit-pill"
                        transition={pillTransition}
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
                className={tabClass(showWholeFloor)}
              >
                {showWholeFloor && (
                  <motion.span
                    layoutId="floorplan-unit-pill"
                    transition={pillTransition}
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
                className="flex max-w-full flex-wrap gap-1.5 rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625] p-1.5 lg:shrink-0 lg:flex-nowrap"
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
                      className={tabClass(isActive)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="floorplan-unit-pill"
                          transition={pillTransition}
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

        {/* Plan first on mobile, details on the left on desktop */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Right column on desktop: sticky interactive stage */}
          {hasStage && (
            <div
              ref={stageWrapRef}
              className="space-y-3 lg:sticky lg:top-24 lg:order-2 lg:col-span-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-sans text-[13px] font-medium text-[#DFB791]">
                    {isIsoTab
                      ? "Whole floor 3D isometric (indicative)"
                      : resolvedView
                        ? `${resolvedView.label} — interactive plan`
                        : "Typical floor plan"}
                  </p>
                  {isSampleLayout && (
                    <span className="rounded-[2px] border border-[#DFB791]/35 bg-[#2A2625] px-2 py-0.5 font-sans text-[13px] font-medium text-[#DFB791]">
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
                {!isFullscreen && (
                  <PlanViewer
                    key={`${isIsoTab ? "iso" : (resolvedView?.id ?? "legacy")}`}
                    {...viewerProps(false)}
                  />
                )}
                {isFullscreen && (
                  <div
                    className="flex h-[min(70svh,520px)] items-center justify-center rounded-[6px] border border-[#DFB791]/30 bg-[#EFE5D8] text-[13px] font-medium text-[#1F1C1B]"
                    aria-hidden="true"
                  >
                    Viewing in full-screen
                  </div>
                )}
              </BlueprintRevealFrame>
            </div>
          )}

          {/* Left column on desktop: details + full (non-scrolling) room table */}
          {(resolvedView || activeLegacyUnit) && (
            <div
              className={
                hasStage ? "space-y-5 lg:order-1 lg:col-span-6" : "space-y-5 lg:col-span-12"
              }
            >
              <motion.div
                key={resolvedView ? resolvedView.id : activeLegacyUnit?.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : MOTION.duration.fast,
                  ease: MOTION.ease.outExpo,
                }}
                className="space-y-3 rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]/90 p-3.5 sm:space-y-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#DFB791]/15 pb-3 sm:flex-wrap sm:pb-4">
                  <div className="min-w-0">
                    <p className="font-sans text-[11px] font-medium text-[#DFB791] sm:text-[13px]">
                      {showWholeFloor ? "Typical floor overview" : "Selected flat plan"}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl leading-tight text-[#F6EFE6] sm:mt-1 sm:text-2xl">
                      {activeFloorPlanUnit && !showWholeFloor
                        ? getShortTabLabel(activeFloorPlanUnit)
                        : resolvedView
                          ? resolvedView.label
                          : activeLegacyUnit?.label}
                    </h3>
                    {activeFloorPlanUnit && !showWholeFloor && (
                      <p className="mt-0.5 text-[12px] text-[#F6EFE6]/82 sm:mt-1 sm:text-[13px]">
                        Facing: {activeFloorPlanUnit.facing}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[4px] bg-[#DFB791] px-2 py-1 text-[12px] sm:px-3 sm:text-[13px] font-semibold text-[#1F1C1B]">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {showWholeFloor
                          ? "3 flats / floor"
                          : `Carpet: ${activeFloorPlanUnit
                            ? `${activeFloorPlanUnit.carpetAreaSqft.toLocaleString("en-IN")} sq.ft.`
                            : activeLegacyUnit?.carpetAreaSqFt
                          }`}
                      </span>
                    </span>
                    <p className="mt-1 hidden text-[13px] text-[#DFB791] sm:block">
                      {showWholeFloor
                        ? "Select any outlined unit block"
                        : "Carpet area including balconies"}
                    </p>
                  </div>
                </div>

                {activeLegacyUnit?.summary && !showWholeFloor && (
                  <p className="line-clamp-3 text-[13px] leading-relaxed text-[#F6EFE6]/85 sm:text-sm sm:line-clamp-none">{activeLegacyUnit.summary}</p>
                )}

                {!showWholeFloor && specCells.length > 0 && (
                  <div
                    className="grid gap-1.5 sm:gap-2.5"
                    style={{
                      gridTemplateColumns: `repeat(${specCells.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {specCells.map((c) => (
                      <div
                        key={c.label}
                        className="rounded-[4px] border border-[#DFB791]/15 bg-[#1F1C1B]/70 px-2 py-1.5 sm:px-3 sm:py-2"
                      >
                        <span className="block font-sans text-[11px] font-medium text-[#DFB791] sm:text-[13px]">
                          {c.label}
                        </span>
                        <span className="text-sm font-semibold text-[#F6EFE6]">{c.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Room table: full height, scrolls with the page (no nested scrollbar) */}
                <div className="overflow-hidden rounded-[4px] border border-[#DFB791]/15">
                  <table className="w-full text-left text-[12px] sm:text-[13px]">
                    <caption className="sr-only">
                      {showWholeFloor
                        ? "Flats and common areas on a typical floor"
                        : "Room-by-room dimensions and areas"}
                    </caption>
                    <thead className="bg-[#1F1C1B]">
                      <tr className="border-b border-[#DFB791]/15 font-sans text-[13px] font-medium text-[#DFB791]">
                        <th scope="col" className="px-3 py-2 sm:px-4 sm:py-2.5">
                          {showWholeFloor ? "Flat / Common core" : "Room / Space"}
                        </th>
                        <th scope="col" className="px-3 py-2 text-right sm:px-4 sm:py-2.5">
                          Dimensions
                        </th>
                        {resolvedView && !showWholeFloor && (
                          <th scope="col" className="hidden px-4 py-2.5 text-right sm:table-cell">
                            Area
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFB791]/10">
                      {resolvedView
                        ? resolvedView.rooms.map((room) => {
                          const isActive = activeRoomId === room.id;
                          const isLocked = lockedRoomId === room.id;
                          return (
                            <tr
                              key={room.id}
                              ref={(el) => {
                                rowRefs.current[room.id] = el;
                              }}
                              onClick={() => handleSelectRoom(room, "list")}
                              className={[
                                "cursor-pointer transition-colors",
                                isActive
                                  ? "bg-[#DFB791]/22 shadow-[inset_3px_0_0_0_#DFB791]"
                                  : "",
                              ].join(" ")}
                            >
                              <td className="px-3 py-1.5 sm:px-4 sm:py-2.5">
                                <button
                                  type="button"
                                  aria-pressed={isLocked}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectRoom(room, "list");
                                  }}
                                  className="flex w-full flex-row flex-wrap items-baseline gap-x-2 text-left outline-none sm:flex-col sm:items-start focus-visible:underline"
                                >
                                  <span className="flex flex-wrap items-center gap-2">
                                    <span
                                      className={[
                                        "font-medium",
                                        isActive ? "text-[#DFB791]" : "text-[#F6EFE6]",
                                      ].join(" ")}
                                    >
                                      {room.name}
                                    </span>
                                    {room.needsVerification && (
                                      <span
                                        title={room.note || "To confirm with builder"}
                                        className="rounded-[2px] border border-[#DFB791]/35 bg-[#1F1C1B] px-1.5 py-0.5 text-[12px] text-[#DFB791]"
                                      >
                                        Verify
                                      </span>
                                    )}
                                  </span>
                                  {!showWholeFloor && (
                                    <span className="text-[11px] text-[#F6EFE6]/60 sm:hidden">
                                      {room.areaSqft.toFixed(1)} sq.ft.
                                    </span>
                                  )}
                                </button>
                              </td>
                              <td className="whitespace-nowrap px-3 py-1.5 text-right font-mono text-[11px] text-[#DFB791] sm:px-4 sm:py-2.5 sm:text-[13px]">
                                {room.dimensions}
                              </td>
                              {!showWholeFloor && (
                                <td className="hidden whitespace-nowrap px-4 py-2.5 text-right text-[#F6EFE6]/85 sm:table-cell">
                                  {room.areaSqft.toFixed(1)} sq.ft.
                                </td>
                              )}
                            </tr>
                          );
                        })
                        : activeLegacyUnit?.rooms.map((room) => (
                          <tr
                            key={`${activeLegacyUnit.id}-${room.room}`}
                            className="transition-colors hover:bg-[#1F1C1B]/45"
                          >
                            <td className="px-4 py-2.5">
                              <span className="font-medium text-[#F6EFE6]">{room.room}</span>
                              {room.note && (
                                <span className="mt-0.5 block text-[13px] text-[#F6EFE6]/82">
                                  {room.note}
                                </span>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-4 py-2.5 text-right font-mono text-[#DFB791]">
                              {room.dimensions}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                {resolvedView && !showWholeFloor && activeFloorPlanUnit && (
                  <div className="rounded-[4px] border border-[#DFB791]/20 bg-[#1F1C1B]/75 px-3 py-2 text-[12px] text-[#F6EFE6]/88 sm:px-4 sm:py-3 sm:text-[13px]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>Total of rooms</span>
                      <span className="font-mono font-semibold text-[#DFB791]">
                        {sumRoomAreas.toFixed(1)} sq.ft.
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#F6EFE6]/70 sm:mt-1 sm:text-[13px]">
                      Carpet area (incl. balconies &amp; ducts):{" "}
                      <strong className="font-semibold text-[#DFB791]">
                        {activeFloorPlanUnit.carpetAreaSqft.toLocaleString("en-IN")} sq.ft.
                      </strong>
                    </p>
                  </div>
                )}

                {!showWholeFloor && (
                  <button
                    type="button"
                    onClick={triggerFlatEnquiry}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-2.5 sm:min-h-[48px] sm:py-3 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire about this flat</span>
                  </button>
                )}

                {floorPlanMeta && (floorPlanMeta.commonLobby || floorPlanMeta.liftSize) && (
                  <div className="grid grid-cols-2 gap-2 border-t border-[#DFB791]/15 pt-3 sm:gap-3 sm:pt-4">
                    {floorPlanMeta.commonLobby && (
                      <div className="flex min-w-0 items-start gap-1.5 text-[11px] sm:gap-2 sm:text-[13px]">
                        <Ruler
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DFB791]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block font-sans text-[11px] font-medium text-[#DFB791] sm:text-[13px]">
                            Common lobby
                          </span>
                          <span className="font-mono text-[#F6EFE6]/85">
                            {floorPlanMeta.commonLobby}
                          </span>
                        </div>
                      </div>
                    )}
                    {floorPlanMeta.liftSize && (
                      <div className="flex min-w-0 items-start gap-1.5 text-[11px] sm:gap-2 sm:text-[13px]">
                        <Layers
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DFB791]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block font-sans text-[11px] font-medium text-[#DFB791] sm:text-[13px]">
                            Elevator shaft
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
            </div>
          )}
        </div>
      </div>

      {/* Full-screen viewer (portal, so no ancestor transform can break `fixed`) */}
      {mounted &&
        isFullscreen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} full-screen interactive floor plan`}
            className="fixed inset-0 z-[100] flex flex-col bg-[#1F1C1B]/95 p-3 backdrop-blur-md sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4 text-[#F6EFE6]">
              <span className="font-display text-lg text-[#DFB791]">
                {projectName} — {resolvedView?.label ?? activeLegacyUnit?.label}
              </span>
              <button
                ref={closeFsRef}
                type="button"
                onClick={() => setIsFullscreen(false)}
                aria-label="Close full-screen mode"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/35 text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <PlanViewer
                key={`fs-${isIsoTab ? "iso" : (resolvedView?.id ?? "legacy")}`}
                {...viewerProps(true)}
              />
            </div>
          </div>,
          document.body
        )}

      <ImageLightbox
        items={lightboxItems}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}