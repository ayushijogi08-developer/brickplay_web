"use client";

import Link from "next/link";
import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SHOW_PHOTO_NOTE } from "@/lib/tokens";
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

      <div className="site-container py-6 md:py-10">
        <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:gap-x-10 md:gap-y-9 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 lg:space-y-6">
            <div className="flex items-center gap-3 lg:block lg:space-y-6">
              <Link href="/" className="inline-block shrink-0">
                <BrandLogo variant="full-light" className="h-12 w-auto sm:h-20 lg:h-28" />
              </Link>
              <p className="font-display text-base text-[#DFB791] lg:text-xl">
                {t.footer.tagline}
              </p>
            </div>
            <p className="mt-3 hidden max-w-sm text-sm leading-relaxed text-[#F6EFE6]/82 md:block lg:mt-0">
              {t.footer.description}
            </p>

            {/* Social Links (only rendered when valid URLs are configured) */}
            {liveSocials.length > 0 && (
              <div className="mt-3 flex items-center gap-3 lg:mt-0">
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
          <div className="col-span-1 space-y-2 lg:col-span-2 lg:space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-[#DFB791] lg:text-xs">
              {t.footer.navigationTitle}
            </h2>
            <ul className="space-y-0.5 text-[13px] lg:space-y-2.5 lg:text-sm">
              {config.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline-draw inline-flex min-h-[32px] items-center text-[#F6EFE6]/85 transition-colors hover:text-[#DFB791] lg:min-h-0"
                  >
                    {navLabels[item.href] || item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/disclosures"
                  className="link-underline-draw inline-flex min-h-[32px] items-center text-[#F6EFE6]/85 transition-colors hover:text-[#DFB791] lg:min-h-0"
                >
                  {t.footer.mahareraFooter}
                </Link>
              </li>
            </ul>
          </div>

          {/* Dynamic Project List */}
          <div className="col-span-1 space-y-2 lg:col-span-3 lg:space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-[#DFB791] lg:font-sans lg:text-sm lg:font-semibold lg:normal-case lg:tracking-normal">
              {t.footer.portfolioTitle}
            </h2>
            <ul className="space-y-0.5 text-[13px] lg:space-y-2.5 lg:text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex min-h-[32px] flex-col justify-center text-[#F6EFE6]/88 transition-colors hover:text-[#DFB791] lg:min-h-0 lg:flex-row lg:items-center lg:justify-between lg:gap-2"
                  >
                    <span className="truncate">{project.name}</span>
                    <span className="text-[11px] font-medium text-[#DFB791]/80 lg:shrink-0 lg:rounded-[3px] lg:border lg:border-[#DFB791]/30 lg:px-2 lg:py-0.5 lg:text-[13px] lg:text-[#DFB791]">
                      {t.status[project.status]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Office */}
          <div className="col-span-2 space-y-2 lg:col-span-3 lg:space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-[#DFB791] lg:font-sans lg:text-sm lg:font-semibold lg:normal-case lg:tracking-normal">
              {t.footer.officeTitle}
            </h2>
            <div className="space-y-2 text-[13px] text-[#F6EFE6]/88 lg:space-y-3 lg:text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
                <p>{config.company.officeAddress}</p>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-medium text-[#F6EFE6]">
                    {config.contact.person}
                  </span>
                  {config.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone.replace(/\D/g, "").slice(-10)}`}
                      className="font-medium text-[#DFB791] hover:underline"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <p className="text-[12px] text-[#F6EFE6]/80 lg:text-[13px]">
                {config.contact.email}
                <span className="mx-1.5 text-[#DFB791]/50">·</span>
                {config.contact.officeHours}
              </p>
            </div>
          </div>
        </div>

        {/* Legal + Copyright (compact) */}
        <div className="mt-6 space-y-2 border-t border-[#DFB791]/18 pt-4 text-[11px] leading-relaxed text-[#F6EFE6]/70 lg:mt-10 lg:space-y-3 lg:pt-6 lg:text-[13px]">
          <p>
            Images, plans and specifications are indicative and subject to change.{" "}
            <Link
              href="/disclosures"
              className="text-[#DFB791] underline-offset-4 hover:underline"
            >
              MahaRERA &amp; legal disclosures
            </Link>
          </p>
          {SHOW_PHOTO_NOTE && (
            <p className="text-[#DFB791]/85">{t.footer.demoNote}</p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[#F6EFE6]/80">
            <p>
              © 2026 {config.company.displayName}. {t.footer.allRights}
            </p>
            <p>Akola, Maharashtra</p>
          </div>
        </div>
      </div>
    </footer>
  );
}