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
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasMenuOpenRef = useRef(false);

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.projects, href: "/projects" },
    { label: t.nav.updates, href: "/updates" },
    { label: t.nav.gallery, href: "/gallery" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.contact, href: "/contact" },
  ];

  // Close mobile menu on route change
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMenuOpen(false));
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  // Lock body scroll and trap focus inside full-screen mobile drawer
  useEffect(() => {
    if (!menuOpen) {
      if (wasMenuOpenRef.current) {
        wasMenuOpenRef.current = false;
        menuTriggerRef.current?.focus();
      }
      return;
    }
    wasMenuOpenRef.current = true;
    document.body.style.overflow = "hidden";

    const getFocusables = () => {
      if (!drawerRef.current) return [];
      return Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    };

    const focusTimer = window.setTimeout(() => {
      const first = getFocusables()[0];
      first?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = getFocusables();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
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

  // Quick tabs on phones/tablets.
  // Only the home page hero has its own tabs, so there the header tabs appear
  // after scrolling. On every other page they are visible even at the very top.
  const isHome = pathname === "/";
  const showMobileTabs = !menuOpen && (scrolled || !isHome);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-40 transition-[transform,background-color,border-color] duration-300 motion-reduce:transition-none",
          // Mobile/tablet: header (with tabs) always stays fixed on screen.
          // Desktop: header hides on scroll-down and reveals on scroll-up.
          hidden && !menuOpen ? "translate-y-0 lg:-translate-y-full" : "translate-y-0",
          isLightHeader
            ? "bg-[#F6EFE6]/97 text-[#1F1C1B] backdrop-blur-md border-b border-[#424041]/15"
            : scrolled || menuOpen
              ? "bg-[#1F1C1B]/96 text-[#F6EFE6] backdrop-blur-md border-b border-[#DFB791]/15"
              : // Mobile: always solid so content never shows through.
              // Desktop: transparent over the hero at the very top.
              "bg-[#1F1C1B] text-[#F6EFE6] border-b border-[#DFB791]/10 lg:bg-transparent lg:border-transparent",
        ].join(" ")}
      >
        <div
          className={[
            // Fixed row height: no jump when scrolling starts
            "site-container flex h-16 items-center justify-between gap-4 lg:h-20",
          ].join(" ")}
        >
          {/* Logo — adapts smoothly between dark and light sections */}
          <Link
            href="/"
            aria-label="Bricksplay Developers Home"
            className="relative z-10 flex items-center gap-3 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB791]"
          >
            <BrandLogo
              variant={isLightHeader ? "full-dark" : "full-light"}
              priority
              className="h-10 w-auto lg:h-12"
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
                        ? "text-[#824926]"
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
                        isLightHeader ? "bg-[#824926]" : "bg-[#DFB791]",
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
                  ? "border-[#424041]/25 text-[#424041] hover:border-[#824926] hover:text-[#824926]"
                  : "border-[#DFB791]/25 text-[#F6EFE6]/80 hover:border-[#DFB791]/60 hover:text-[#DFB791]",
              ].join(" ")}
            >
              <span
                className={
                  locale === "en"
                    ? isLightHeader
                      ? "font-semibold text-[#824926]"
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
                      ? "font-semibold text-[#824926]"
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

          {/* Mobile Controls (>= 44px tap targets) */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/contact#enquire"
              className={[
                "inline-flex h-10 items-center rounded-[4px] px-3.5 text-sm font-semibold transition-colors active:scale-[0.98]",
                isLightHeader
                  ? "bg-[#1F1C1B] text-[#DFB791]"
                  : "bg-[#DFB791] text-[#1F1C1B]",
              ].join(" ")}
            >
              {t.nav.enquire}
            </Link>
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={[
                "inline-flex h-10 w-10 items-center justify-center rounded-[4px] border transition-colors active:scale-[0.96]",
                isLightHeader
                  ? "border-[#424041]/25 text-[#1F1C1B] hover:border-[#824926]"
                  : "border-[#DFB791]/25 text-[#F6EFE6] hover:border-[#DFB791]",
              ].join(" ")}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile quick tabs: always mounted, smoothly expand/collapse
            (grid-rows trick) instead of popping in and shifting layout */}
        <div
          aria-hidden={!showMobileTabs}
          className={[
            "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none lg:hidden",
            showMobileTabs ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0",
          ].join(" ")}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Quick navigation"
              className="site-container flex gap-1.5 overflow-x-auto pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    tabIndex={showMobileTabs ? undefined : -1}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-3.5 text-xs font-semibold transition-colors",
                      active
                        ? isLightHeader
                          ? "border-[#1F1C1B] bg-[#1F1C1B] text-[#DFB791]"
                          : "border-[#DFB791] bg-[#DFB791] text-[#1F1C1B]"
                        : isLightHeader
                          ? "border-[#424041]/25 text-[#1F1C1B] hover:border-[#824926] hover:text-[#824926]"
                          : "border-[#DFB791]/30 text-[#F6EFE6]/90 hover:border-[#DFB791] hover:text-[#DFB791]",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile/tablet spacer: the header is taller (logo row + tabs row) on
          non-home pages even at the top, so push the page content down to
          stop the tabs from covering the hero text. Rendered on the server too,
          so there is no layout jump. */}
      {!isHome && (
        <div aria-hidden="true" className="h-10 shrink-0 bg-[#1F1C1B] lg:hidden" />
      )}

      {/* Full-Screen Animated Mobile Menu (Self-contained focus trap + safe-area insets) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-4%", transition: { duration: 0.16 } }}
            transition={{
              duration: MOTION.duration.base,
              ease: MOTION.ease.outExpo,
            }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1F1C1B] brick-grid-subtle pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(5.5rem,calc(4.25rem+env(safe-area-inset-bottom)))] pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] lg:hidden overflow-y-auto"
          >
            <div>
              {/* Drawer Top Close Header */}
              <div className="flex items-center justify-between border-b border-[#DFB791]/18 pb-4">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Bricksplay Developers Home"
                >
                  <BrandLogo variant="full-light" className="h-10 w-auto" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DFB791]/35 bg-[#2A2625] text-[#DFB791] active:scale-[0.96]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation Links" className="mt-5 flex flex-col gap-2">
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
                          "flex min-h-[52px] items-baseline justify-between border-b border-[#DFB791]/12 py-3 font-display text-2xl sm:text-3xl tracking-tight transition-colors active:opacity-80",
                          active ? "text-[#DFB791]" : "text-[#F6EFE6]",
                        ].join(" ")}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-[#DFB791]">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            <div className="mt-8 space-y-5 border-t border-[#DFB791]/18 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#F6EFE6]/85">
                  Language ({locale.toUpperCase()})
                </span>
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="min-h-[44px] rounded-[4px] border border-[#DFB791]/35 px-4 py-2 font-mono text-xs font-semibold text-[#DFB791] active:scale-[0.97]"
                >
                  {locale === "en" ? "EN / MR" : "MR / EN"}
                </button>
              </div>

              <div className="space-y-1 text-sm text-[#F6EFE6]/85">
                <p className="font-semibold text-[#DFB791]">
                  {t.forms.bookingContact}: {siteConfig.contact.person}
                </p>
                <div className="flex flex-wrap gap-4 pt-1">
                  {siteConfig.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone.replace(/\D/g, "").slice(-10)}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-[#F6EFE6] hover:text-[#DFB791]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#DFB791]" />
                      +91 {phone}
                    </a>
                  ))}
                </div>
                <p className="pt-1 text-xs text-[#F6EFE6]/82">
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