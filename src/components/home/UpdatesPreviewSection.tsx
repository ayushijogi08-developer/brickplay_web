"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { TiltCard } from "@/components/motion/TiltCard";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { MediaAsset, Project } from "@/types/project";

interface UpdatePreviewItem {
  id: string;
  month: string;
  projectName: string;
  slug: string;
  title: string;
  media: MediaAsset;
}

function buildLatestUpdates(projects: Project[]): UpdatePreviewItem[] {
  const preferredOrder = ["anandam-3", "anandam-2", "anandam-1", "anandam-4"];
  const ordered = [...projects].sort((a, b) => {
    const ai = preferredOrder.indexOf(a.slug);
    const bi = preferredOrder.indexOf(b.slug);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

  return ordered
    .filter((p) => p.updates && p.updates.length > 0)
    .slice(0, 3)
    .map((p) => {
      const updates =
        p.timeline?.updates && p.timeline.updates.length > 0
          ? p.timeline.updates
          : p.updates;
      const activeStage = updates.find(
        (u) => u.stage?.toLowerCase() === "in progress"
      );
      const latest = activeStage || updates[0];
      const fallbackRealMedia =
        p.slug === "anandam-2"
          ? {
            slotId: "PROJ-A2-EXT-UPPER",
            src: "/images/projects/anandam-2/facade-upper.webp",
            alt: "Anandam-2 ongoing residential elevation on Gorakshan Road, Akola",
            placeholderLabel: "Anandam-2 upper floors architectural elevation",
          }
          : p.heroImage;
      const chosenMedia =
        latest.image?.src || latest.image?.sampleSrc
          ? latest.image
          : fallbackRealMedia;
      return {
        id: latest.id,
        month: latest.month || latest.date,
        projectName: p.name,
        slug: p.slug,
        title: latest.title,
        media: chosenMedia,
      };
    });
}

export function UpdatesPreviewSection({ projects }: { projects: Project[] }) {
  const { t } = useLocale();
  const latestUpdates = buildLatestUpdates(projects);

  return (
    <section
      aria-label="Construction Updates Preview"
      className="surface-light py-12 md:py-24 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center"
    >
      <div className="site-container">
        <div className="flex items-end justify-between gap-4">
          <div>
            <SplitHeading
              as="h2"
              mode="words"
              text={t.home.updatesHeading}
              className="type-h1 text-[#1F1C1B]"
            />
            <FadeUpText delay={0.1}>
              <p className="mt-2 text-sm text-[#424041] md:text-base">
                {t.home.updatesSubcopy}
              </p>
            </FadeUpText>
          </div>
          <Link
            href="/updates"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-[#824926] md:inline-flex"
          >
            <span className="link-underline-draw">{t.home.viewAllUpdates}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Phones: compact rows (thumb + text). Desktop: 3 image cards. */}
        <ul className="mt-6 flex flex-col gap-3 md:mt-8 md:grid md:grid-cols-3 md:gap-6">
          {latestUpdates.map((item) => (
            <li key={item.id}>
              <TiltCard cursorLabel="View" className="h-full">
                <Link
                  href={`/projects/${item.slug}`}
                  className="group flex h-full overflow-hidden rounded-[6px] border border-[#424041]/15 bg-[#EFE5D8] outline-none transition-colors hover:border-[#A6623A] focus-visible:ring-2 focus-visible:ring-[#A6623A] md:flex-col"
                >
                  <div className="relative w-28 shrink-0 self-stretch overflow-hidden bg-[#2A2625] md:aspect-[16/11] md:w-full">
                    <RevealFrame variant="scale" parallax className="absolute inset-0 h-full w-full">
                      <MediaFrame
                        asset={item.media}
                        tone="light"
                        sizes="(max-width: 768px) 112px, 33vw"
                        className="h-full w-full"
                        imageClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </RevealFrame>
                    <span className="absolute left-3 top-3 z-10 hidden rounded-[3px] bg-[#1F1C1B]/90 px-2.5 py-1 text-[13px] font-medium text-[#DFB791] md:block">
                      {item.month}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center p-3.5 md:justify-start md:p-5">
                    <p className="text-xs font-semibold text-[#824926] md:text-[13px]">
                      {item.projectName}
                      <span className="font-medium text-[#424041]/70 md:hidden"> · {item.month}</span>
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-[#1F1C1B] transition-colors group-hover:text-[#824926] md:mt-2 md:text-lg">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center pr-3 md:hidden" aria-hidden="true">
                    <ArrowUpRight className="h-4 w-4 text-[#824926]" />
                  </div>
                </Link>
              </TiltCard>
            </li>
          ))}
        </ul>

        <Link
          href="/updates"
          className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[4px] border border-[#424041]/25 text-sm font-semibold text-[#1F1C1B] md:hidden"
        >
          {t.home.viewAllUpdates}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}