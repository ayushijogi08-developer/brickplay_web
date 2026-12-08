"use client";

import { Phone, MessageCircle } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { siteConfig } from "@/lib/projects";

export function MobileStickyBar() {
  const { t } = useLocale();
  const primaryPhone = siteConfig.contact.phones[0];
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Bricksplay Developers, I would like to enquire about your residential projects in Akola."
  )}`;

  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DFB791]/25 bg-[#1F1C1B]/95 backdrop-blur-md px-4 py-2.5 md:hidden"
    >
      <div className="grid grid-cols-2 gap-3">
        <a
          href={`tel:${primaryPhone}`}
          className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#DFB791]/35 bg-[#2A2625] py-2.5 text-xs font-semibold text-[#F6EFE6] transition-colors active:bg-[#424041]"
        >
          <Phone className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
          <span>
            {t.common.callPrefix} {siteConfig.contact.person}
          </span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] py-2.5 text-xs font-semibold text-[#1F1C1B] transition-colors active:bg-[#B98760]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t.common.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}
