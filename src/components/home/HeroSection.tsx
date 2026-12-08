"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { MediaAsset, Project } from "@/types/project";

gsap.registerPlugin(ScrollTrigger);

interface HeroSlide {
  id: string;
  slotId: string;
  asset: MediaAsset;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-architecture",
    slotId: "HOME-HERO-01",
    asset: {
      slotId: "HOME-HERO-01",
      src: "/images/projects/anandam-2/building.jpg",
      alt: "Brickplay Developers residential facade architecture in Akola",
      placeholderLabel: "Anandam-2 exterior architectural render",
    },
  },
  {
    id: "slide-isometric",
    slotId: "HOME-HERO-02",
    asset: {
      slotId: "HOME-HERO-02",
      src: "/images/projects/anandam-2/isometric.jpg",
      alt: "Vastu-compliant residential floor plate spatial planning",
      placeholderLabel: "Vastu-compliant 3D isometric floor plate",
    },
  },
  {
    id: "slide-anandam1",
    slotId: "HOME-HERO-03",
    asset: {
      slotId: "HOME-HERO-03",
      src: null,
      alt: "Anandam-1 completed residential apartment building exterior in Akola",
      placeholderLabel: "Completed Anandam-1 residential apartment building exterior in warm afternoon light",
    },
  },
  {
    id: "slide-craft",
    slotId: "HOME-HERO-04",
    asset: {
      slotId: "HOME-HERO-04",
      src: null,
      alt: "Architectural detail of red brick masonry and toughened glass balcony railing",
      placeholderLabel: "Close-up architectural corner detail of exposed Red Andura brick and glass balcony railing",
    },
  },
];

export function HeroSection({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const { t } = useLocale();

  // Slow crossfade montage timer
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, []);

  // Line & character mask reveal + subtle 45° background bricks parallax (desktop fine-pointer)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("all", () => {
      gsap.fromTo(
        ".hero-char-inner",
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.022,
          ease: "expo.out",
          delay: 0.12,
        }
      );

      gsap.fromTo(
        ".hero-fade-up",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.42,
        }
      );
    });

    mm.add("(hover: hover) and (pointer: fine) and (min-width: 1024px)", () => {
      gsap.to(".hero-parallax-bricks", {
        yPercent: -18,
        rotation: 2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const tickerItems = [...projects, ...projects];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#1F1C1B] text-[#F6EFE6] pt-24"
    >
      {/* Background Montage with Ken Burns Zoom */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={[
                "absolute inset-0 transition-opacity duration-[1600ms] ease-out",
                isActive ? "opacity-100" : "opacity-0",
              ].join(" ")}
            >
              <div
                className={[
                  "relative h-full w-full transition-transform duration-[6500ms] ease-linear",
                  isActive ? "scale-[1.08]" : "scale-100",
                ].join(" ")}
              >
                <MediaFrame
                  slotId={slide.slotId}
                  asset={slide.asset}
                  priority={idx === 0}
                  sizes="100vw"
                  className="h-full w-full"
                  imageClassName="object-center brightness-[0.42] contrast-[1.05]"
                />
              </div>
            </div>
          );
        })}

        {/* Editorial dark scrim so headline contrast stays crisp across every slide */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1F1C1B]/80 via-[#1F1C1B]/55 to-[#1F1C1B]"
        />
      </div>

      {/* Subtle Parallax 45-degree Logo Bricks Motif in Background */}
      <div
        aria-hidden="true"
        className="hero-parallax-bricks pointer-events-none absolute -right-16 top-20 z-[1] h-[440px] w-[440px] opacity-[0.09] sm:right-6 md:h-[560px] md:w-[560px]"
      >
        <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
          <rect
            x="48"
            y="48"
            width="144"
            height="144"
            stroke="#DFB791"
            strokeWidth="3"
          />
          <g transform="translate(120 120) rotate(45)">
            <rect x="-28" y="-96" width="46" height="28" fill="#F6EFE6" />
            <rect x="26" y="-96" width="74" height="28" fill="#B98760" />
            <rect x="-62" y="-60" width="112" height="28" fill="#DFB791" />
            <rect x="58" y="-60" width="26" height="28" fill="#9B613B" />
            <rect x="-86" y="-24" width="60" height="28" fill="#B98760" />
            <rect x="-18" y="-24" width="84" height="28" fill="#9B613B" />
            <rect x="-100" y="12" width="114" height="28" fill="#F6EFE6" />
            <rect x="22" y="12" width="28" height="28" fill="#DFB791" />
          </g>
        </svg>
      </div>

      {/* Main Content */}
      <div className="site-container relative z-10 flex flex-1 flex-col justify-center py-12 md:py-16">
        <div className="max-w-5xl space-y-7">
          <p className="hero-fade-up font-mono text-xs uppercase tracking-[0.22em] text-[#DFB791]">
            {t.hero.eyebrow}
          </p>

          <h1
            aria-label={`${t.hero.line1} ${t.hero.line2}`}
            className="type-display text-[#F6EFE6]"
          >
            <span aria-hidden="true" className="block py-1">
              {t.hero.line1.split(" ").map((word, wIdx) => (
                <span
                  key={`line1-${wIdx}`}
                  className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0"
                >
                  {word.split("").map((ch, cIdx) => (
                    <span
                      key={`l1-${wIdx}-${cIdx}`}
                      className="inline-block overflow-hidden align-bottom py-[0.04em]"
                    >
                      <span className="hero-char-inner inline-block">{ch}</span>
                    </span>
                  ))}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="block py-1 text-[#DFB791]">
              {t.hero.line2.split(" ").map((word, wIdx) => (
                <span
                  key={`line2-${wIdx}`}
                  className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0"
                >
                  {word.split("").map((ch, cIdx) => (
                    <span
                      key={`l2-${wIdx}-${cIdx}`}
                      className="inline-block overflow-hidden align-bottom py-[0.04em]"
                    >
                      <span className="hero-char-inner inline-block">{ch}</span>
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </h1>

          <p className="hero-fade-up type-body text-[#F6EFE6]/82">
            {t.hero.subcopy}
          </p>

          <div className="hero-fade-up flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton>
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-6 py-3.5 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="#contact-band"
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/40 bg-[#1F1C1B]/50 px-6 py-3.5 text-sm font-semibold text-[#F6EFE6] backdrop-blur-sm transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
              >
                <MessageSquare className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Portfolio Status Ticker */}
      <div className="relative z-10 border-t border-[#DFB791]/18 bg-[#1F1C1B]/82 backdrop-blur-md">
        <div className="flex items-center overflow-hidden py-3.5">
          <div className="hidden shrink-0 border-r border-[#DFB791]/20 px-5 font-mono text-[11px] uppercase tracking-widest text-[#B98760] sm:block">
            {t.hero.portfolioLabel}
          </div>
          <div className="relative flex flex-1 overflow-hidden">
            <div className="animate-marquee-ticker flex w-max items-center gap-8 px-4 hover:[animation-play-state:paused]">
              {tickerItems.map((project, index) => (
                <Link
                  key={`${project.slug}-${index}`}
                  href={`/projects/${project.slug}`}
                  className="inline-flex shrink-0 items-center gap-2.5 text-sm text-[#F6EFE6]/85 transition-colors hover:text-[#DFB791]"
                >
                  <span className="font-medium">{project.name}</span>
                  <span className="rounded-[2px] border border-[#DFB791]/30 bg-[#2A2625] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#DFB791]">
                    {t.status[project.status]}
                  </span>
                  <span className="text-[#B98760]/40" aria-hidden="true">
                    ◆
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
