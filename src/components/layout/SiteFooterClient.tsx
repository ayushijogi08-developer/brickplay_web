"use client";

import Link from "next/link";
import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SHOW_DEMO_TAG } from "@/lib/tokens";
import type { Project, SiteConfig } from "@/types/project";

function SocialIcon({ platform }: { platform: string }) {
  switch (platform.toLowerCase()) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return <ArrowUpRight className="h-4 w-4" aria-hidden="true" />;
  }
}

export function SiteFooterClient({
  projects,
  config,
}: {
  projects: Project[];
  config: SiteConfig;
}) {
  const { t } = useLocale();

  const navLabels: Record<string, string> = {
    "/": t.nav.home,
    "/about": t.nav.about,
    "/projects": t.nav.projects,
    "/updates": t.nav.updates,
    "/gallery": t.nav.gallery,
    "/contact": t.nav.contact,
  };

  const liveSocials = config.socials.filter((s) =>
    /^https?:\/\//i.test(s.href)
  );

  return (
    <footer className="surface-dark border-t border-[#DFB791]/18 pb-20 md:pb-0">
      <div className="brick-strip-divider" aria-hidden="true" />

      <div className="site-container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <BrandLogo variant="full-light" className="h-24 w-auto sm:h-28" />
            </Link>
            <p className="font-display text-xl text-[#DFB791]">
              {t.footer.tagline}
            </p>
            <p className="type-small max-w-sm text-[#F6EFE6]/82">
              {t.footer.description}
            </p>

            {/* Social Links (only rendered when valid URLs are configured) */}
            {liveSocials.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {liveSocials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.platform} (${s.handle})`}
                    title={s.handle}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6]/80 transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
                  >
                    <SocialIcon platform={s.platform} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#DFB791]">
              {t.footer.navigationTitle}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {config.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline-draw text-[#F6EFE6]/85 transition-colors hover:text-[#DFB791]"
                  >
                    {navLabels[item.href] || item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/disclosures"
                  className="link-underline-draw text-[#F6EFE6]/85 transition-colors hover:text-[#DFB791]"
                >
                  {t.footer.mahareraFooter}
                </Link>
              </li>
            </ul>
          </div>

          {/* Dynamic Project List */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-[#DFB791]">
              {t.footer.portfolioTitle}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex items-center justify-between gap-2 text-[#F6EFE6]/88 transition-colors hover:text-[#DFB791]"
                  >
                    <span className="truncate">{project.name}</span>
                    <span className="shrink-0 rounded-[3px] border border-[#DFB791]/30 px-2 py-0.5 text-[13px] font-medium text-[#DFB791]">
                      {t.status[project.status]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Office */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-[#DFB791]">
              {t.footer.officeTitle}
            </h2>
            <div className="space-y-3 text-sm text-[#F6EFE6]/88">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
                <p>{config.company.officeAddress}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F6EFE6]">
                    {config.contact.person}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                    {config.contact.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:+91${phone.replace(/\D/g, "").slice(-10)}`}
                        className="text-sm font-medium text-[#DFB791] hover:underline"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-[13px] text-[#F6EFE6]/82">
                {config.contact.email}
              </p>
              <p className="text-[13px] text-[#F6EFE6]/82">
                {config.contact.officeHours}
              </p>
            </div>
          </div>
        </div>

        {/* MahaRERA & Legal Disclaimer Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#DFB791]/18 pt-7 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] p-4">
            <p className="text-sm font-semibold text-[#DFB791]">
              MahaRERA Registration
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#F6EFE6]/88">
              {config.company.mahareraNote}
            </p>
          </div>
          <div className="lg:col-span-8 text-[13px] leading-relaxed text-[#F6EFE6]/82">
            <p className="font-semibold text-[#F6EFE6]">Legal Disclaimer</p>
            <p className="mt-1">{config.company.legalDisclaimer}</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[#DFB791]/15 pt-5 text-[13px] text-[#F6EFE6]/80 sm:flex-row sm:items-center">
          <p>
            © 2026 {config.company.displayName}. {t.footer.allRights}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {SHOW_DEMO_TAG && (
              <span className="rounded-[3px] border border-[#DFB791]/25 bg-[#2A2625] px-2.5 py-0.5 text-[13px] text-[#DFB791]">
                {t.footer.demoNote}
              </span>
            )}
            <p>Akola, Maharashtra</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
