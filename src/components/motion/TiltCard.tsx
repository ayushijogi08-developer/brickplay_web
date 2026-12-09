"use client";

import { useRef } from "react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  cursorLabel?: string;
}

/**
 * Subtle GPU-only 3D tilt wrapper for cards.
 * Automatically ignores touch pointers and respects prefers-reduced-motion.
 */
export function TiltCard({
  children,
  className = "",
  maxTilt = 5,
  cursorLabel,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.transform = `perspective(1000px) rotateX(${(-py * maxTilt).toFixed(
      2
    )}deg) rotateY(${(px * (maxTilt + 1)).toFixed(2)}deg) translateZ(0)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      data-cursor={cursorLabel}
      className={`transition-transform duration-300 ease-out active:scale-[0.985] ${className}`}
    >
      {children}
    </div>
  );
}
