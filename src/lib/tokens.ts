export const SHOW_DEMO_TAG =
  process.env.NEXT_PUBLIC_SHOW_DEMO_TAG !== "false";

export const SHOW_SAMPLE_TAG =
  process.env.NEXT_PUBLIC_SHOW_SAMPLE_TAG !== "false";

export const SHOW_PHOTO_NOTE =
  process.env.NEXT_PUBLIC_SHOW_PHOTO_NOTE !== "false";

export const COLORS = {
  charcoalDeep: "#1F1C1B",
  charcoal: "#424041",
  offwhite: "#F6EFE6",
  offwhiteMuted: "#EAE0D2",
  tan: "#DFB791",
  caramel: "#B98760",
  brown: "#9B613B",
  rust: "#A6623A",
} as const;

export const MOTION = {
  duration: {
    fast: 0.18,
    base: 0.38,
    slow: 0.72,
    editorial: 1.05,
  },
  ease: {
    outExpo: [0.16, 1, 0.3, 1] as const,
    inOutArch: [0.65, 0, 0.35, 1] as const,
    brickLock: [0.22, 1, 0.36, 1] as const,
    gsapExpo: "expo.out",
    gsapPower3: "power3.out",
    gsapBrickLock: "power4.out",
  },
} as const;

export const SPACING = {
  sectionSm: "var(--space-section-sm)",
  sectionMd: "var(--space-section-md)",
  sectionLg: "var(--space-section-lg)",
  gutter: "var(--space-gutter)",
} as const;

export const RADII = {
  none: "0px",
  xs: "2px",
  sm: "4px",
  md: "6px",
  lg: "8px",
} as const;
