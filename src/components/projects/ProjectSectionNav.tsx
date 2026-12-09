"use client";

import { useEffect, useState } from "react";

export interface SectionNavItem {
  id: string;
  label: string;
}

interface ProjectSectionNavProps {
  items: SectionNavItem[];
}

export function ProjectSectionNav({ items }: ProjectSectionNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the visible section closest to top
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: [0, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, "", `#${id}`);
      }
    }
  };

  return (
    <nav
      aria-label="Project sections navigation"
      className="sticky top-0 z-30 border-b border-[#DFB791]/20 bg-[#1F1C1B]/95 backdrop-blur-md"
    >
      <div className="site-container">
        <div className="flex items-center gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleJump(e, item.id)}
                className={[
                  "inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-[4px] border px-3.5 py-2 text-[13px] font-semibold transition-colors",
                  isActive
                    ? "border-[#DFB791] bg-[#DFB791] text-[#1F1C1B]"
                    : "border-[#DFB791]/25 bg-[#2A2625] text-[#F6EFE6]/85 hover:border-[#DFB791] hover:text-[#DFB791]",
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
