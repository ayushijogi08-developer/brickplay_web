import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import type { ProjectLocationDetails } from "@/types/project";

interface LocationSectionProps {
  projectName: string;
  roadWidth?: string;
  locationDetails?: ProjectLocationDetails;
}

export function LocationSection({
  projectName,
  roadWidth,
  locationDetails,
}: LocationSectionProps) {
  if (!locationDetails) return null;

  const hasLandmarks =
    locationDetails.landmarks && locationDetails.landmarks.length > 0;
  const hasMap = Boolean(locationDetails.mapEmbedUrl);
  const hasMapImage = Boolean(locationDetails.mapImage);

  if (!hasLandmarks && !hasMap && !hasMapImage) return null;

  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    locationDetails.mapQuery
  )}`;

  return (
    <section
      id="location"
      className="surface-light py-8 md:py-24 border-t border-[#424041]/12"
    >
      <div className="site-container space-y-3 sm:space-y-8 lg:space-y-12">
        <div className="flex flex-row items-end justify-between gap-3 sm:gap-4">
          <div className="min-w-0 max-w-2xl space-y-1 sm:space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#824926] sm:text-xs sm:tracking-[0.2em]">
              Neighbourhood &amp; Connectivity
            </p>
            <h2 className="font-display text-2xl leading-tight text-[#1F1C1B] sm:text-3xl lg:!text-4xl">
              Site <span className="text-[#824926]">Location</span>
            </h2>
            <p className="flex items-start gap-1.5 text-[12px] leading-snug text-[#424041] sm:gap-2 sm:text-sm">
              <MapPin
                className="mt-0.5 h-3.5 w-3.5 sm:mt-1 sm:h-4 sm:w-4 shrink-0 text-[#824926]"
                aria-hidden="true"
              />
              <span>
                {locationDetails.address}
                {roadWidth ? ` • ${roadWidth}` : ""}
              </span>
            </p>
          </div>

          <a
            href={mapsExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open in Google Maps"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] border border-[#424041]/25 bg-[#EFE5D8] px-2.5 py-2 text-xs sm:gap-2 sm:px-4 sm:py-2.5 font-semibold text-[#1F1C1B] transition-colors hover:border-[#A6623A] hover:text-[#A6623A]"
          >
            <Navigation className="h-3.5 w-3.5 text-[#824926]" aria-hidden="true" />
            <span><span className="sm:hidden">Maps</span><span className="hidden sm:inline">Open in Google Maps</span></span>
            <ExternalLink className="hidden h-3.5 w-3.5 sm:block" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Map Embed + Neighbourhood Context Image */}
          {(hasMap || hasMapImage) && (
            <div
              className={
                hasLandmarks
                  ? "lg:col-span-7 space-y-5"
                  : "lg:col-span-12 space-y-5"
              }
            >
              {hasMap && locationDetails.mapEmbedUrl && (
                <div className="overflow-hidden rounded-[6px] border border-[#424041]/20 bg-[#EAE0D2]">
                  <iframe
                    title={`${projectName} location map — ${locationDetails.address}`}
                    src={locationDetails.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="pointer-events-none h-[190px] w-full border-0 sm:h-[340px] lg:h-[clamp(340px,calc(100svh-360px),460px)]"
                  />
                </div>
              )}

              {hasMapImage && locationDetails.mapImage && (
                <div className="overflow-hidden rounded-[6px] border border-[#424041]/20 bg-[#2A2625]">
                  <MediaFrame
                    slotId={locationDetails.mapImage.slotId}
                    asset={locationDetails.mapImage}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="aspect-[5/3] w-full"
                  />
                </div>
              )}
            </div>
          )}

          {/* Nearby Landmarks List */}
          {hasLandmarks && (
            <div
              className={
                hasMap || hasMapImage
                  ? "lg:col-span-5 rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-2.5 space-y-2 self-start sm:p-4 sm:space-y-3"
                  : "lg:col-span-12 rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-6 space-y-5"
              }
            >
              <div className="border-b border-[#424041]/14 pb-2 sm:pb-3">
                <p className="font-sans font-semibold text-xs text-[#824926]">
                  Nearby Landmarks &amp; Distances
                </p>
                <p className="mt-1 hidden text-xs text-[#424041]/85 sm:block">
                  Verified Akola neighbourhood access around {projectName}.
                </p>
              </div>

              <ul className="grid grid-cols-2 gap-1.5 sm:block sm:divide-y sm:divide-[#424041]/12">
                {locationDetails.landmarks.map((landmark, idx) => (
                  <li
                    key={`${landmark.name}-${idx}`}
                    className="flex min-w-0 flex-col gap-0.5 rounded-[4px] bg-[#F6EFE6] px-2 py-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:rounded-none sm:bg-transparent sm:px-0 sm:py-2 sm:first:pt-0 sm:last:pb-0"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="line-clamp-2 text-[12px] font-medium leading-tight text-[#1F1C1B] sm:text-sm sm:leading-normal">
                        {landmark.name}
                      </p>
                      <p className="hidden font-sans text-[13px] font-medium text-[#824926] sm:block">
                        {landmark.category}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#824926] sm:shrink-0 sm:rounded-[2px] sm:border sm:border-[#424041]/20 sm:bg-[#F6EFE6] sm:px-2.5 sm:py-1 sm:text-[13px] sm:font-normal sm:text-[#1F1C1B]">
                      {landmark.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}