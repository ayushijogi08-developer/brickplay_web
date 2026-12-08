"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { TiltCard } from "@/components/motion/TiltCard";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import type { MediaAsset } from "@/types/project";

interface UpdatePreviewItem {
  id: string;
  month: string;
  projectName: string;
  slug: string;
  title: string;
  media: MediaAsset;
}

const LATEST_UPDATES: UpdatePreviewItem[] = [
  {
    id: "upd-anandam2",
    month: "EDIT: Month 2026",
    projectName: "Anandam-2",
    slug: "anandam-2",
    title: "Brochure, floor plans & 10 kW solar specification released",
    media: {
      slotId: "PROJ-A2-UPD-01",
      src: "/images/projects/anandam-2/building.jpg",
      alt: "Anandam-2 architectural render",
      placeholderLabel: "Anandam-2 Pre-Launch Render",
    },
  },
  {
    id: "upd-ongoing",
    month: "EDIT: Month 2026",
    projectName: "EDIT: Ongoing Project",
    slug: "ongoing-project-tbd",
    title: "EDIT: Add latest slab / brickwork site progress update",
    media: {
      slotId: "PROJ-ONG-UPD-02",
      src: null,
      alt: "Ongoing construction progress placeholder",
      placeholderLabel: "Ongoing project RCC slab casting and column framework",
    },
  },
  {
    id: "upd-anandam1",
    month: "EDIT: Month 2026",
    projectName: "Anandam-1",
    slug: "anandam-1",
    title: "EDIT: Add completed project community or exterior photo",
    media: {
      slotId: "PROJ-A1-UPD-03",
      src: null,
      alt: "Anandam-1 completed residence placeholder",
      placeholderLabel: "Anandam-1 completed handover facade and landscaped entry photo",
    },
  },
];

export function UpdatesPreviewSection() {
  return (
    <section
      aria-label="Construction Updates Preview"
      className="surface-light py-20 md:py-28"
    >
      <div className="site-container space-y-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <SplitHeading
              as="h2"
              mode="words"
              text="On Site in Akola"
              className="type-h1 text-[#1F1C1B]"
            />
            <FadeUpText delay={0.1}>
              <p className="type-body text-[#424041]">
                Monthly progress logs across active and upcoming developments.
              </p>
            </FadeUpText>
          </div>
          <Link
            href="/updates"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#A6623A]"
          >
            <span className="link-underline-draw">View all updates</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {LATEST_UPDATES.map((item) => (
            <TiltCard key={item.id} cursorLabel="View" className="h-full">
              <Link
                href={`/projects/${item.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] transition-colors hover:border-[#A6623A]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <RevealFrame variant="scale" parallax className="h-full w-full">
                    <MediaFrame
                      asset={item.media}
                      tone="light"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full"
                      imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </RevealFrame>
                  <span className="absolute left-3 top-3 z-10 rounded-[2px] bg-[#1F1C1B]/90 px-2.5 py-1 font-mono text-[11px] text-[#DFB791]">
                    {item.month}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                  <p className="font-mono text-xs text-[#9B613B]">
                    {item.projectName}
                  </p>
                  <h3 className="type-h4 text-[#1F1C1B] group-hover:text-[#A6623A] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
