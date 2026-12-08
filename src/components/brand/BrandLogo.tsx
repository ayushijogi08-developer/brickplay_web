import Image from "next/image";

interface BrandLogoProps {
  variant?: "full-light" | "full-dark" | "mark-light" | "mark-dark";
  className?: string;
  priority?: boolean;
}

const ASSET_MAP = {
  "full-light": {
    src: "/brand/logo-light.png",
    width: 1260,
    height: 1188,
    alt: "Bricksplay Developers — We value your dreams",
  },
  "full-dark": {
    src: "/brand/logo-transparent.png",
    width: 1260,
    height: 1188,
    alt: "Bricksplay Developers — We value your dreams",
  },
  "mark-light": {
    src: "/brand/logo-mark-light.png",
    width: 1191,
    height: 1191,
    alt: "Bricksplay Developers emblem",
  },
  "mark-dark": {
    src: "/brand/logo-mark.png",
    width: 1191,
    height: 1191,
    alt: "Bricksplay Developers emblem",
  },
} as const;

export function BrandLogo({
  variant = "full-light",
  className = "h-12 w-auto",
  priority = false,
}: BrandLogoProps) {
  const asset = ASSET_MAP[variant];
  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      className={`object-contain select-none ${className}`}
    />
  );
}

/**
 * Geometric SVG representation of the Bricksplay 45-degree brick-in-square-frame emblem.
 * Used in the preloader so each diagonal brick slides along its 45° axis and locks into place.
 */
export function LogoMarkPreloaderSVG({
  className = "w-32 h-32",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Square architectural frame (interrupted naturally behind diagonal bricks via stroke segments) */}
      <g className="bp-frame">
        <path
          d="M90 48 H48 V192 H192 V90"
          stroke="#F6EFE6"
          strokeWidth="12"
          strokeLinecap="square"
        />
        <path
          d="M148 48 H192"
          stroke="#F6EFE6"
          strokeWidth="12"
          strokeLinecap="square"
        />
      </g>

      {/* 45-degree rotated brick courses centered at (120, 120) */}
      <g transform="translate(120 120) rotate(45)">
        {/* Course 1 (Top-Right): Off-white/Charcoal-light brick + Caramel brick */}
        <rect
          className="bp-brick"
          data-dir="1"
          x="-28"
          y="-96"
          width="46"
          height="28"
          fill="#F6EFE6"
        />
        <rect
          className="bp-brick"
          data-dir="-1"
          x="26"
          y="-96"
          width="74"
          height="28"
          fill="#B98760"
        />

        {/* Course 2 (Upper-Middle): Long Tan brick + Small Brown square brick */}
        <rect
          className="bp-brick"
          data-dir="1"
          x="-62"
          y="-60"
          width="112"
          height="28"
          fill="#DFB791"
        />
        <rect
          className="bp-brick"
          data-dir="-1"
          x="58"
          y="-60"
          width="26"
          height="28"
          fill="#9B613B"
        />

        {/* Course 3 (Lower-Middle): Caramel brick + Long Brown brick */}
        <rect
          className="bp-brick"
          data-dir="1"
          x="-86"
          y="-24"
          width="60"
          height="28"
          fill="#B98760"
        />
        <rect
          className="bp-brick"
          data-dir="-1"
          x="-18"
          y="-24"
          width="84"
          height="28"
          fill="#9B613B"
        />

        {/* Course 4 (Bottom-Left): Long Off-White brick + Small Tan corner brick */}
        <rect
          className="bp-brick"
          data-dir="1"
          x="-100"
          y="12"
          width="114"
          height="28"
          fill="#F6EFE6"
        />
        <rect
          className="bp-brick"
          data-dir="-1"
          x="22"
          y="12"
          width="28"
          height="28"
          fill="#DFB791"
        />
      </g>
    </svg>
  );
}
