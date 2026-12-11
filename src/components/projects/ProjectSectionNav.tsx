"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export interface SectionNavItem {
  id: string;
  label: string;
}

interface ProjectSectionNavProps {
  items: SectionNavItem[];
}

/**
 * Reads where the fixed site header currently ends on screen.
 * Works on every screen size: the header is taller on mobile (it has
 * the quick tabs), always visible on mobile, and hides on desktop.
 */
function getHeaderBottom(): number {
  const header = document.querySelector("header");
  if (!header) return 0;
  return Math.max(0, Math.round(header.getBoundingClientRect().bottom));
}

export function ProjectSectionNav({ items }: ProjectSectionNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [topOffset, setTopOffset] = useState(80);
  const navRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  // Keep the bar glued right under the header + track the active section
  useEffect(() => {
    if (items.length === 0) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const headerBottom = getHeaderBottom();
      setTopOffset(headerBottom);

      const navH = navRef.current?.offsetHeight ?? 48;
      const line = headerBottom + navH + 24;
      let current = items[0].id;
      let bestTop = -Infinity;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= line && top > bestTop) {
          bestTop = top;
          current = item.id;
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = items[items.length - 1].id;
      setActiveId(current);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    // The header animates (hide/reveal, height change), so re-check after it settles
    const settle = window.setInterval(update, 350);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const header = document.querySelector("header");
    const ro = header ? new ResizeObserver(onScroll) : null;
    if (header && ro) ro.observe(header);
    header?.addEventListener("transitionend", onScroll);

    return () => {
      window.clearInterval(settle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      header?.removeEventListener("transitionend", onScroll);
      ro?.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [items]);

  // Keep the active tab scrolled into view inside the bar
  useEffect(() => {
    const bar = tabsRef.current;
    if (!bar) return;
    const tab = bar.querySelector<HTMLElement>(`[data-id="${activeId}"]`);
    if (!tab) return;
    const left = tab.offsetLeft - bar.clientWidth / 2 + tab.offsetWidth / 2;
    bar.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeId]);

  if (items.length === 0) return null;

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    const el = document.getElementById(id);
    if (!el) return;
    const go = (behavior: ScrollBehavior) => {
      const navH = navRef.current?.offsetHeight ?? 48;
      // On mobile the header stays visible; on desktop it hides when scrolling down
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const headerH = isDesktop
        ? 0
        : document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      const y = el.getBoundingClientRect().top + window.scrollY - navH - headerH + 1;
      window.scrollTo({ top: Math.max(0, y), behavior });
    };
    go("smooth");
    window.setTimeout(() => go("auto"), 900); // corrects drift if images load late
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Project sections navigation"
      style={{ top: topOffset }}
      className="sticky z-30 border-b border-[#DFB791]/20 bg-[#1F1C1B]/97 shadow-[0_8px_20px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md"
    >
      <div className="site-container flex items-center">
        {/* Back to all projects (always visible) */}
        <Link
          href="/projects"
          aria-label="Back to all projects"
          className="mr-1 inline-flex min-h-[44px] shrink-0 items-center gap-2 border-r border-[#DFB791]/20 pr-2.5 text-[13px] font-semibold text-[#DFB791] transition-colors hover:text-[#F6EFE6] md:mr-2 md:min-h-[52px] md:pr-4"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DFB791]/40 md:h-8 md:w-8">
            <ArrowLeft className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
          </span>
          <span className="hidden md:inline">All Projects</span>
        </Link>

        <div
          ref={tabsRef}
          className="flex min-w-0 flex-1 items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                data-id={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleJump(e, item.id)}
                aria-current={isActive ? "true" : undefined}
                className={[
                  "relative inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border-b-2 px-2.5 text-xs font-semibold transition-colors md:min-h-[52px] md:px-4 md:text-[13px] md:tracking-wide",
                  isActive
                    ? "border-[#DFB791] text-[#DFB791]"
                    : "border-transparent text-[#F6EFE6]/75 hover:text-[#DFB791]",
                ].join(" ")}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}