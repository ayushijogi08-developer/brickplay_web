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
      className="surface-light py-5 md:py-6 border-t border-[#424041]/12"
    >
      <div className="site-container space-y-4 lg:space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#824926]">
              Neighbourhood &amp; Connectivity
            </p>
            <h2 className="type-h2 text-[#1F1C1B] lg:!text-4xl">
              Site <span className="text-[#824926]">Location</span>
            </h2>
            <p className="flex items-start gap-2 type-small text-[#424041]">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-[#824926]"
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
            className="inline-flex items-center gap-2 self-start rounded-[4px] border border-[#424041]/25 bg-[#EFE5D8] px-4 py-2.5 text-xs font-semibold text-[#1F1C1B] transition-colors hover:border-[#A6623A] hover:text-[#A6623A]"
          >
            <Navigation className="h-3.5 w-3.5 text-[#824926]" aria-hidden="true" />
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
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
                    className="pointer-events-none h-[300px] w-full border-0 sm:h-[340px] lg:h-[clamp(340px,calc(100svh-360px),460px)]"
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
                  ? "lg:col-span-5 rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-4 space-y-3 self-start"
                  : "lg:col-span-12 rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-6 space-y-5"
              }
            >
              <div className="border-b border-[#424041]/14 pb-3">
                <p className="font-sans font-semibold text-xs text-[#824926]">
                  Nearby Landmarks &amp; Distances
                </p>
                <p className="mt-1 text-xs text-[#424041]/85">
                  Verified Akola neighbourhood access around {projectName}.
                </p>
              </div>

              <ul className="divide-y divide-[#424041]/12">
                {locationDetails.landmarks.map((landmark, idx) => (
                  <li
                    key={`${landmark.name}-${idx}`}
                    className="flex items-center justify-between gap-4 py-2 first:pt-0 last:pb-0"
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-[#1F1C1B]">
                        {landmark.name}
                      </p>
                      <p className="font-sans font-medium text-[13px] text-[#824926]">
                        {landmark.category}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-[2px] border border-[#424041]/20 bg-[#F6EFE6] px-2.5 py-1 font-mono text-[13px] text-[#1F1C1B]">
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
