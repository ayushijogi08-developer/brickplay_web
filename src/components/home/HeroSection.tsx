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
      src: "/images/projects/anandam-2/building.webp",
      alt: "Bricksplay Developers Anandam-2 residential facade architecture in Akola",
      placeholderLabel: "Anandam-2 exterior architectural render",
    },
  },
  {
    id: "slide-completed",
    slotId: "HOME-HERO-03",
    asset: {
      slotId: "HOME-HERO-03",
      src: "/images/home/hero-completed.webp",
      realSrc: "/images/home/hero-completed.webp",
      sampleSrc: "/images/stock/exteriors/anandam-1-exterior.webp",
      alt: "Anandam-1 completed residential and commercial building front elevation in Rautwadi, Akola",
      placeholderLabel: "Completed Anandam-1 front elevation in Rautwadi, Akola",
      isStandIn: false,
    },
  },
  {
    id: "slide-isometric",
    slotId: "HOME-HERO-02",
    asset: {
      slotId: "HOME-HERO-02",
      src: "/images/projects/anandam-2/isometric.webp",
      alt: "Vastu-compliant residential floor plate spatial planning",
      placeholderLabel: "Vastu-compliant 3D isometric floor plate",
    },
  },
  {
    id: "slide-interior",
    slotId: "HOME-HERO-04",
    asset: {
      slotId: "HOME-HERO-04",
      src: null,
      realSrc: "/images/home/hero-04.jpg",
      sampleSrc: "/images/stock/interiors/living-room.webp",
      alt: "Daylit modern residential apartment hall with timber door and balcony access",
      placeholderLabel: "Bright apartment living space with balcony window",
      isStandIn: true,
    },
  },
];

export function HeroSection({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const { t, locale } = useLocale();
  const hasIndicLine1 = /[\u0900-\u097F]/.test(t.hero.line1);
  const hasIndicLine2 = /[\u0900-\u097F]/.test(t.hero.line2);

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

  // Line & character mask reveal + floating collage & scroll parallax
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

      gsap.to(".hero-float-main", {
        y: -8,
        duration: 4.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-float-blueprint", {
        y: 10,
        duration: 5.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.4,
      });

      gsap.to(".hero-float-iso", {
        y: -10,
        duration: 5.0,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.8,
      });

      gsap.to(".hero-brick-rotate", {
        rotation: 360,
        duration: 75,
        repeat: -1,
        ease: "none",
      });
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

      gsap.to(".hero-collage-parallax", {
        yPercent: -10,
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
      className="relative flex flex-col justify-between overflow-hidden bg-[#1F1C1B] text-[#F6EFE6] pt-16 pb-0 lg:pt-20 min-[900px]:min-h-[100svh]"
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
                  imageClassName="object-center brightness-[0.90] contrast-[1.03]"
                />
              </div>
            </div>
          );
        })}

        {/* Directional gradient scrim on left column only so building photos stay crisp & bright */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1F1C1B]/90 via-[#1F1C1B]/72 to-[#1F1C1B]/45 min-[900px]:bg-gradient-to-r min-[900px]:from-[#1F1C1B]/86 min-[900px]:via-[#1F1C1B]/34 min-[900px]:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#1F1C1B]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1F1C1B] to-transparent"
        />
      </div>

      {/* Subtle Parallax + Slow-Rotating 45-degree Logo Bricks Motif in Background */}
      <div
        aria-hidden="true"
        className="hero-parallax-bricks pointer-events-none absolute -right-16 top-20 z-[1] h-[420px] w-[420px] opacity-[0.07] sm:right-6 md:h-[520px] md:w-[520px]"
      >
        <svg viewBox="0 0 240 240" fill="none" className="hero-brick-rotate h-full w-full will-change-transform">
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

      {/* Main Content — Balanced 2-Column Company-Led Layout */}
      <div className="site-container relative z-10 flex flex-1 flex-col justify-center pb-8 pt-4 md:py-6">
        {/* Quick tabs for phones/tablets (same links as the desktop header menu) */}
        <nav
          aria-label="Quick navigation"
          className="hero-fade-up -mx-4 mb-5 flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
        >
          {[
            { label: t.nav.home, href: "/" },
            { label: t.nav.projects, href: "/projects" },
            { label: t.nav.updates, href: "/updates" },
            { label: t.nav.gallery, href: "/gallery" },
            { label: t.nav.about, href: "/about" },
            { label: t.nav.contact, href: "/contact" },
          ].map((tab, i) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={[
                "inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-3.5 text-xs font-semibold transition-colors",
                i === 0
                  ? "border-[#DFB791] bg-[#DFB791] text-[#1F1C1B]"
                  : "border-[#DFB791]/35 bg-[#1F1C1B]/65 text-[#F6EFE6] backdrop-blur-sm hover:border-[#DFB791] hover:text-[#DFB791]",
              ].join(" ")}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        <div className="grid grid-cols-1 items-center gap-8 min-[900px]:grid-cols-12 min-[900px]:gap-8 lg:gap-10">
          {/* Left Column: Company Statement & CTAs */}
          <div className="min-[900px]:col-span-6 space-y-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
            <p className="hero-fade-up text-sm font-medium text-[#DFB791]">
              {t.hero.eyebrow}
            </p>

            <h1
              aria-label={`${t.hero.line1} ${t.hero.line2}`}
              className="type-display text-[#F6EFE6]"
            >
              <span aria-hidden="true" className="block py-1">
                {t.hero.line1.split(" ").map((word, wIdx) => (
                  <span
                    key={`${locale}-line1-${wIdx}`}
                    className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0"
                  >
                    {hasIndicLine1 ? (
                      <span className="inline-block overflow-hidden align-bottom py-[0.04em]">
                        <span className="hero-char-inner inline-block">{word}</span>
                      </span>
                    ) : (
                      word.split("").map((ch, cIdx) => (
                        <span
                          key={`l1-${wIdx}-${cIdx}`}
                          className="inline-block overflow-hidden align-bottom py-[0.04em]"
                        >
                          <span className="hero-char-inner inline-block">{ch}</span>
                        </span>
                      ))
                    )}
                  </span>
                ))}
              </span>
              <span aria-hidden="true" className="block py-1 text-[#DFB791]">
                {t.hero.line2.split(" ").map((word, wIdx) => (
                  <span
                    key={`${locale}-line2-${wIdx}`}
                    className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0"
                  >
                    {hasIndicLine2 ? (
                      <span className="inline-block overflow-hidden align-bottom py-[0.04em]">
                        <span className="hero-char-inner inline-block">{word}</span>
                      </span>
                    ) : (
                      word.split("").map((ch, cIdx) => (
                        <span
                          key={`l2-${wIdx}-${cIdx}`}
                          className="inline-block overflow-hidden align-bottom py-[0.04em]"
                        >
                          <span className="hero-char-inner inline-block">{ch}</span>
                        </span>
                      ))
                    )}
                  </span>
                ))}
              </span>
            </h1>

            <p className="hero-fade-up type-body text-[#F6EFE6]/92">
              {t.hero.subcopy}
            </p>

            <div className="hero-fade-up hidden flex-wrap items-center gap-4 pt-2 min-[900px]:flex">
              <MagneticButton className="w-full sm:w-auto">
                <Link
                  href="#projects"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] px-4 text-sm sm:px-6 font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <MagneticButton className="w-full sm:w-auto">
                <Link
                  href="#contact-band"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-[#DFB791]/40 bg-[#1F1C1B]/55 px-4 text-sm sm:px-6 font-semibold text-[#F6EFE6] backdrop-blur-sm transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
                >
                  <MessageSquare className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
                  <span>{t.hero.secondaryCta}</span>
                </Link>
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Overlapping 3-Card Architectural Composition */}
          <div className="min-[900px]:col-span-6">
            <div className="hero-collage-parallax hero-fade-up relative mx-auto w-full max-w-[420px] pb-4 min-[900px]:max-w-[440px] min-[900px]:pb-4 min-[900px]:pt-4">
              {/* Primary Center Card: Anandam-2 Exterior Render */}
              <div className="hero-float-main brick-chamfer relative z-10 w-[86%] overflow-hidden min-[900px]:mx-auto min-[900px]:w-[84%] border border-[#DFB791]/35 bg-[#2A2625] shadow-2xl">
                <div className="relative aspect-[16/10] w-full min-[900px]:aspect-[10/9]">
                  <MediaFrame
                    slotId="PROJ-A2-HERO"
                    priority
                    sizes="(max-width: 1024px) 84vw, 38vw"
                    className="h-full w-full"
                    asset={{
                      slotId: "PROJ-A2-HERO",
                      src: "/images/projects/anandam-2/building.webp",
                      alt: "Anandam-2 architectural exterior elevation on Gorakshan Road, Akola",
                      placeholderLabel: "Anandam-2 Exterior Render",
                    }}
                  />
                  <span className="absolute left-2.5 top-2.5 z-10 rounded-[3px] border border-[#DFB791]/35 bg-[#1F1C1B]/85 px-2 py-1 text-[11px] font-medium text-[#DFB791] backdrop-blur-sm min-[900px]:hidden">
                    {t.hero.cardRenderTitle}
                  </span>
                </div>
                <div className="flex items-center justify-start border-t border-[#DFB791]/25 bg-[#1F1C1B]/95 px-4 py-2.5 text-[13px] font-medium text-[#DFB791] min-[900px]:justify-between">
                  <span className="hidden min-[900px]:inline">{t.hero.cardRenderTitle}</span>
                  <span className="text-[#F6EFE6]/85">Gorakshan Rd</span>
                </div>
              </div>

              {/* Top-Right Overlapping Card: Blueprint Floor Plan */}
              <div className="hero-float-blueprint absolute bottom-0 right-0 z-20 w-[32%] min-[900px]:bottom-auto min-[900px]:top-0 overflow-hidden rounded-[6px] border border-[#DFB791]/45 bg-[#1F1C1B] shadow-2xl sm:-right-3 min-[900px]:w-[44%]">
                <div className="aspect-square w-full bg-white min-[900px]:aspect-[5/6]">
                  <MediaFrame
                    slotId="PROJ-A2-FLOORPLAN"
                    sizes="(max-width: 1024px) 42vw, 20vw"
                    className="h-full w-full"
                    asset={{
                      slotId: "PROJ-A2-FLOORPLAN",
                      src: "/images/projects/anandam-2/floorplan.webp",
                      alt: "Anandam-2 typical 2BHK and 3BHK blueprint floor plan",
                      placeholderLabel: "Typical Floor Plan",
                    }}
                  />
                </div>
                <div className="border-t border-[#DFB791]/25 bg-[#1F1C1B]/95 px-2.5 py-1.5 text-[11px] font-medium leading-snug text-[#DFB791] min-[900px]:px-3 min-[900px]:py-2 min-[900px]:text-[13px]">
                  {t.hero.cardBlueprintTitle} • 2 &amp; 3 BHK
                </div>
              </div>

              {/* Bottom-Left Overlapping Card: 3D Isometric Spatial View */}
              <div className="hero-float-iso absolute bottom-0 left-0 z-20 hidden w-[44%] min-[900px]:block overflow-hidden rounded-[6px] border border-[#DFB791]/45 bg-[#1F1C1B] shadow-2xl sm:-left-3 min-[900px]:w-[48%]">
                <div className="aspect-[16/10] w-full">
                  <MediaFrame
                    slotId="PROJ-A2-ISOMETRIC"
                    sizes="(max-width: 1024px) 46vw, 22vw"
                    className="h-full w-full"
                    asset={{
                      slotId: "PROJ-A2-ISOMETRIC",
                      src: "/images/projects/anandam-2/isometric.webp",
                      alt: "Anandam-2 3D isometric Vastu floor plate view",
                      placeholderLabel: "3D Isometric View",
                    }}
                  />
                </div>
                <div className="border-t border-[#DFB791]/25 bg-[#1F1C1B]/95 px-2.5 py-1.5 text-[11px] font-medium leading-snug text-[#DFB791] min-[900px]:px-3 min-[900px]:py-2 min-[900px]:text-[13px]">
                  {t.hero.cardIsoTitle}
                </div>
              </div>
            </div>
            {/* Mobile CTAs — below the images */}
            <div className="hero-fade-up mt-1 grid grid-cols-2 gap-2.5 min-[900px]:hidden">
              <Link
                href="#projects"
                className="inline-flex h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] bg-[#DFB791] px-2 text-sm font-semibold text-[#1F1C1B] transition-colors active:bg-[#B98760]"
              >
                {t.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#contact-band"
                className="inline-flex h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] border border-[#DFB791]/40 bg-[#1F1C1B]/70 px-2 text-sm font-semibold text-[#F6EFE6] backdrop-blur-sm transition-colors active:border-[#DFB791]"
              >
                <MessageSquare className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
                {t.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Portfolio Status Ticker */}
      <div className="relative z-10 border-t border-[#DFB791]/20 bg-[#1F1C1B]/88 backdrop-blur-md">
        <div className="flex items-center overflow-hidden py-2.5">
          <div className="hidden shrink-0 border-r border-[#DFB791]/25 px-5 text-[13px] font-semibold tracking-wide text-[#DFB791] sm:block">
            {t.hero.portfolioLabel}
          </div>
          <div className="relative flex flex-1 overflow-hidden">
            <div className="animate-marquee-ticker flex w-max items-center gap-8 px-4 hover:[animation-play-state:paused]">
              {tickerItems.map((project, index) => (
                <Link
                  key={`${project.slug}-${index}`}
                  href={`/projects/${project.slug}`}
                  className="inline-flex shrink-0 items-center gap-2.5 text-[15px] text-[#F6EFE6]/90 transition-colors hover:text-[#DFB791]"
                >
                  <span className="font-medium">{project.name}</span>
                  <span className="rounded-[3px] border border-[#DFB791]/35 bg-[#2A2625] px-2.5 py-0.5 text-[13px] font-medium text-[#DFB791]">
                    {t.status[project.status]}
                  </span>
                  <span className="text-[#DFB791]/50" aria-hidden="true">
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