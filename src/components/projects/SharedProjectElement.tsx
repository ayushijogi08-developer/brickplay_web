"use client";

import { motion } from "framer-motion";
import { MOTION } from "@/lib/tokens";

export function SharedProjectTitle({
  slug,
  children,
  className = "",
}: {
  slug: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.h1
      layoutId={`project-title-${slug}`}
      transition={{ duration: MOTION.duration.base, ease: MOTION.ease.outExpo }}
      className={className}
    >
      {children}
    </motion.h1>
  );
}

export function SharedProjectMedia({
  slug,
  children,
  className = "",
}: {
  slug: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      layoutId={`project-media-${slug}`}
      transition={{ duration: MOTION.duration.base, ease: MOTION.ease.outExpo }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
