"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useLocale } from "@/components/providers/LocaleProvider";
import { siteConfig } from "@/lib/projects";
import { MOTION } from "@/lib/tokens";

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerTone, setHeaderTone] = useState<"dark" | "light">("dark");
  const lastYRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.projects, href: "/projects" },
    { label: t.nav.updates, href: "/updates" },
    { label: t.nav.gallery, href: "/gallery" },
    { label: t.nav.contact, href: "/contact" },
  ];

  // Close mobile menu on route change
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMenuOpen(false));
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // Section-aware header color + scroll hide/reveal
  useEffect(() => {
    const detectSurfaceUnderHeader = () => {
      const y = window.scrollY;
      if (y <= 36) {
        setHeaderTone("dark");
        return;
      }

      const stack = document.elementsFromPoint(window.innerWidth / 2, 48);
      for (const node of stack) {
        if (!(node instanceof HTMLElement)) continue;
        if (node.closest("header")) continue;
        const section = node.closest<HTMLElement>("section, footer");
        if (section) {
          if (
            section.dataset.headerSurface === "light" ||
            section.classList.contains("surface-light")
          ) {
            setHeaderTone("light");
          } else {
            setHeaderTone("dark");
          }
          return;
        }
      }
    };

    const updateOnScroll = () => {
      rafRef.current = null;
      const y = window.scrollY;
      const delta = y - lastYRef.current;

      setScrolled(y > 36);
      detectSurfaceUnderHeader();

      if (menuOpen) {
        setHidden(false);
      } else if (y <= 80) {
        setHidden(false);
      } else if (delta > 6 && y > 120) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastYRef.current = y;
    };

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(updateOnScroll);
    };

    const initId = window.requestAnimationFrame(updateOnScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(initId);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [menuOpen, pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isLightHeader = scrolled && headerTone === "light" && !menuOpen;

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
          isLightHeader
            ? "bg-[#F6EFE6]/92 text-[#1F1C1B] backdrop-blur-md border-b border-[#424041]/15"
            : scrolled || menuOpen
              ? "bg-[#1F1C1B]/88 text-[#F6EFE6] backdrop-blur-md border-b border-[#DFB791]/15"
              : "bg-transparent text-[#F6EFE6] border-b border-transparent",
        ].join(" ")}
      >
        <div className="site-container flex h-20 items-center justify-between gap-4">
          {/* Logo — adapts smoothly between dark and light sections */}
          <Link
            href="/"
            aria-label="Bricksplay Developers Home"
            className="relative z-10 flex items-center gap-3 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB791]"
          >
            <BrandLogo
              variant={isLightHeader ? "full-dark" : "full-light"}
              priority
              className="h-11 w-auto sm:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "link-underline-draw relative py-1 text-sm font-medium transition-colors duration-200",
                    isLightHeader
                      ? active
                        ? "text-[#A6623A]"
                        : "text-[#424041] hover:text-[#1F1C1B]"
                      : active
                        ? "text-[#DFB791]"
                        : "text-[#F6EFE6]/85 hover:text-[#F6EFE6]",
                  ].join(" ")}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={[
                        "absolute inset-x-0 -bottom-0.5 h-[2px]",
                        isLightHeader ? "bg-[#A6623A]" : "bg-[#DFB791]",
                      ].join(" ")}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Utilities: EN/MR toggle + Enquire CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={toggleLocale}
              title="Switch language between English and Marathi"
              aria-label={`Switch language (currently ${locale.toUpperCase()})`}
              className={[
                "inline-flex items-center gap-1 rounded-[4px] border px-2.5 py-1.5 font-mono text-xs tracking-wider transition-colors",
                isLightHeader
                  ? "border-[#424041]/25 text-[#424041] hover:border-[#A6623A] hover:text-[#A6623A]"
                  : "border-[#DFB791]/25 text-[#F6EFE6]/80 hover:border-[#DFB791]/60 hover:text-[#DFB791]",
              ].join(" ")}
            >
              <span
                className={
                  locale === "en"
                    ? isLightHeader
                      ? "font-semibold text-[#A6623A]"
                      : "font-semibold text-[#DFB791]"
                    : ""
                }
              >
                EN
              </span>
              <span className={isLightHeader ? "text-[#424041]/40" : "text-[#DFB791]/40"}>
                /
              </span>
              <span
                className={
                  locale === "mr"
                    ? isLightHeader
                      ? "font-semibold text-[#A6623A]"
                      : "font-semibold text-[#DFB791]"
                    : ""
                }
              >
                MR
              </span>
            </button>

            <Link
              href="/contact#enquire"
              className={[
                "inline-flex items-center gap-1.5 rounded-[4px] px-4 py-2 text-sm font-semibold transition-colors duration-200",
                isLightHeader
                  ? "bg-[#1F1C1B] text-[#DFB791] hover:bg-[#424041]"
                  : "bg-[#DFB791] text-[#1F1C1B] hover:bg-[#B98760]",
              ].join(" ")}
            >
              <span>{t.nav.enquire}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/contact#enquire"
              className={[
                "rounded-[4px] px-3 py-1.5 text-xs font-semibold transition-colors",
                isLightHeader
                  ? "bg-[#1F1C1B] text-[#DFB791]"
                  : "bg-[#DFB791] text-[#1F1C1B]",
              ].join(" ")}
            >
              {t.nav.enquire}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={[
                "inline-flex h-10 w-10 items-center justify-center rounded-[4px] border transition-colors",
                isLightHeader
                  ? "border-[#424041]/25 text-[#1F1C1B] hover:border-[#A6623A]"
                  : "border-[#DFB791]/25 text-[#F6EFE6] hover:border-[#DFB791]",
              ].join(" ")}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{
              duration: MOTION.duration.base,
              ease: MOTION.ease.outExpo,
            }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#1F1C1B] brick-grid-subtle pt-24 pb-24 px-6 lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation Links" className="mt-6 flex flex-col gap-3">
              {navItems.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * idx,
                      duration: MOTION.duration.base,
                      ease: MOTION.ease.outExpo,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={[
                        "flex items-baseline justify-between border-b border-[#DFB791]/12 py-3 font-display text-3xl tracking-tight transition-colors",
                        active ? "text-[#DFB791]" : "text-[#F6EFE6]",
                      ].join(" ")}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#B98760]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-8 space-y-5 border-t border-[#DFB791]/18 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#F6EFE6]/65">
                  Language ({locale.toUpperCase()})
                </span>
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="rounded-[4px] border border-[#DFB791]/30 px-3 py-1 font-mono text-xs text-[#DFB791]"
                >
                  {locale === "en" ? "EN / MR" : "MR / EN"}
                </button>
              </div>

              <div className="space-y-1 text-sm text-[#F6EFE6]/80">
                <p className="font-semibold text-[#DFB791]">
                  Booking: {siteConfig.contact.person}
                </p>
                <div className="flex flex-wrap gap-4 pt-1">
                  {siteConfig.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="inline-flex items-center gap-1.5 text-[#F6EFE6] hover:text-[#DFB791]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#B98760]" />
                      {phone}
                    </a>
                  ))}
                </div>
                <p className="pt-1 text-xs text-[#F6EFE6]/60">
                  {siteConfig.company.officeAddress}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
