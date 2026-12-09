"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION } from "@/lib/tokens";

interface BlueprintRevealFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Architectural blueprint reveal: draws crisp SVG blueprint linework
 * (perimeter, wing partitions, door arc, and north compass) when entering view,
 * then smoothly fades the overlay to reveal the filled floor plan underneath.
 */
export function BlueprintRevealFrame({
  children,
  className = "",
}: BlueprintRevealFrameProps) {
  const prefersReduced = useReducedMotion();
  const [drawn, setDrawn] = useState(false);

  if (prefersReduced) {
    return <div className={`relative ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      onViewportEnter={() => setDrawn(true)}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Underlying Blueprint Content (fills in cleanly after crisp line draw) */}
      <motion.div
        initial={{ opacity: 0.25, scale: 1.01 }}
        animate={drawn ? { opacity: 1, scale: 1 } : { opacity: 0.25, scale: 1.01 }}
        transition={{
          delay: 0.24,
          duration: 0.42,
          ease: MOTION.ease.outExpo,
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>

      {/* Architectural SVG Line-Draw Overlay */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={drawn ? { opacity: 0 } : { opacity: 1 }}
        transition={{
          delay: 0.36,
          duration: 0.32,
          ease: MOTION.ease.outExpo,
        }}
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#1F1C1B]/95 p-4"
      >
        <svg
          viewBox="0 0 400 300"
          fill="none"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Outer blueprint border */}
          <motion.rect
            x="16"
            y="16"
            width="368"
            height="268"
            stroke="#DFB791"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={drawn ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.65, ease: MOTION.ease.outExpo }}
          />
          {/* Main floor plate outline */}
          <motion.rect
            x="48"
            y="52"
            width="304"
            height="182"
            stroke="#F6EFE6"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={drawn ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: MOTION.ease.outExpo }}
          />
          {/* Wing & room partition lines */}
          <motion.line
            x1="200"
            y1="52"
            x2="200"
            y2="234"
            stroke="#DFB791"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={drawn ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ delay: 0.18, duration: 0.5, ease: MOTION.ease.outExpo }}
          />
          <motion.line
            x1="48"
            y1="142"
            x2="352"
            y2="142"
            stroke="#DFB791"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={drawn ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ delay: 0.24, duration: 0.5, ease: MOTION.ease.outExpo }}
          />
          {/* Door swing arc */}
          <motion.path
            d="M 164 142 A 28 28 0 0 1 192 170"
            stroke="#B98760"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={drawn ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ delay: 0.32, duration: 0.4, ease: MOTION.ease.outExpo }}
          />
          {/* North compass circle */}
          <motion.circle
            cx="336"
            cy="36"
            r="12"
            stroke="#DFB791"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={drawn ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ delay: 0.25, duration: 0.45, ease: MOTION.ease.outExpo }}
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}
