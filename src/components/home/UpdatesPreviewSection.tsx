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
      className="surface-light flex min-h-[100svh] flex-col justify-center py-20 md:py-24"
    >
      <div className="site-container space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <SplitHeading
              as="h2"
              mode="words"
              text={t.home.updatesHeading}
              className="type-h1 text-[#1F1C1B]"
            />
            <FadeUpText delay={0.1}>
              <p className="type-body text-[#424041]">
                {t.home.updatesSubcopy}
              </p>
            </FadeUpText>
          </div>
          <Link
            href="/updates"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#824926]"
          >
            <span className="link-underline-draw">{t.home.viewAllUpdates}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {latestUpdates.map((item) => (
            <TiltCard key={item.id} cursorLabel="View" className="h-full">
              <Link
                href={`/projects/${item.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] transition-colors hover:border-[#A6623A]"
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
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1F1C1B]/60 to-transparent"
                  />
                  <span className="absolute left-3 top-3 z-10 rounded-[3px] border border-[#DFB791]/30 bg-[#1F1C1B]/90 px-2.5 py-1 text-[13px] font-medium text-[#DFB791]">
                    {item.month}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                  <p className="text-[13px] font-semibold text-[#824926]">
                    {item.projectName}
                  </p>
                  <h3 className="type-h4 text-[#1F1C1B] group-hover:text-[#824926] transition-colors">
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
