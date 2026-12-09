"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, CalendarCheck2 } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { siteConfig } from "@/lib/projects";
import { buildWhatsAppUrl, normalizeIndianPhone } from "@/lib/whatsapp";

export function MobileStickyBar() {
  const { t } = useLocale();
  const pathname = usePathname();
  const [hideForEnquiryForm, setHideForEnquiryForm] = useState(false);

  const primaryPhone = normalizeIndianPhone(siteConfig.contact.phones[0]);
  const isProjectPage = pathname?.startsWith("/projects/") && pathname !== "/projects";

  const whatsappUrl = buildWhatsAppUrl(
    "Hello Bricksplay Developers, I would like to enquire about your residential projects in Akola."
  );

  useEffect(() => {
    const target = document.getElementById("enquire-and-brochure");
    if (!target) {
      const id = window.requestAnimationFrame(() =>
        setHideForEnquiryForm(false)
      );
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideForEnquiryForm(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  const handleEnquireClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("enquire-and-brochure");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      aria-hidden={hideForEnquiryForm}
      className={[
        "fixed inset-x-0 bottom-0 z-30 border-t border-[#DFB791]/25 bg-[#1F1C1B]/95 backdrop-blur-md px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] transition-all duration-300 md:hidden",
        hideForEnquiryForm
          ? "pointer-events-none translate-y-full opacity-0"
          : "translate-y-0 opacity-100",
      ].join(" ")}
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:+91${primaryPhone}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[#DFB791]/35 bg-[#2A2625] py-2.5 text-[13px] font-semibold text-[#F6EFE6] transition-colors active:scale-[0.98] active:bg-[#424041]"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
          <span>{t.common.callPrefix}</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[#DFB791]/35 bg-[#2A2625] py-2.5 text-[13px] font-semibold text-[#F6EFE6] transition-colors active:scale-[0.98] active:bg-[#424041]"
        >
          <MessageCircle
            className="h-4 w-4 shrink-0 text-[#DFB791]"
            aria-hidden="true"
          />
          <span>{t.common.whatsapp}</span>
        </a>

        {isProjectPage ? (
          <a
            href="#enquire-and-brochure"
            onClick={handleEnquireClick}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] bg-[#DFB791] py-2.5 text-[13px] font-semibold text-[#1F1C1B] transition-colors active:scale-[0.98] active:bg-[#B98760]"
          >
            <CalendarCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.enquire}</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] bg-[#DFB791] py-2.5 text-[13px] font-semibold text-[#1F1C1B] transition-colors active:scale-[0.98] active:bg-[#B98760]"
          >
            <CalendarCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.enquire}</span>
          </Link>
        )}
      </div>
    </div>
  );
}
