"use client";

import { useEffect, useRef, useState } from "react";

export interface SectionNavItem {
  id: string;
  label: string;
}

interface ProjectSectionNavProps {
  items: SectionNavItem[];
}

export function ProjectSectionNav({ items }: ProjectSectionNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (items.length === 0) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const navH = navRef.current?.offsetHeight ?? 64;
      const line = navH + 120;
      let current = "";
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
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [items]);

  if (items.length === 0) return null;

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    const el = document.getElementById(id);
    if (!el) return;
    const go = (behavior: ScrollBehavior) => {
      const navH = navRef.current?.offsetHeight ?? 64;
      const y = el.getBoundingClientRect().top + window.scrollY - navH + 1;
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
      className="sticky top-0 z-30 border-b border-[#DFB791]/20 bg-[#1F1C1B]/95 backdrop-blur-md"
    >
      <div className="site-container">
        <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleJump(e, item.id)}
                className={[
                  "relative inline-flex min-h-[52px] shrink-0 items-center whitespace-nowrap border-b-2 px-4 text-[13px] font-semibold tracking-wide transition-colors",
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
