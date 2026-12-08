import Link from "next/link";
import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { getAllProjects, getStatusLabel, siteConfig } from "@/lib/projects";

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

export function SiteFooter() {
  const projects = getAllProjects();

  return (
    <footer className="surface-dark border-t border-[#DFB791]/18 pb-20 md:pb-0">
      {/* Subtle 45-degree diagonal brick strip divider */}
      <div className="brick-strip-divider" aria-hidden="true" />

      <div className="site-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <BrandLogo variant="full-light" className="h-24 w-auto sm:h-28" />
            </Link>
            <p className="font-display text-xl text-[#DFB791]">
              {siteConfig.company.tagline}
            </p>
            <p className="type-small max-w-sm text-[#F6EFE6]/72">
              Residential builders rooted in Akola, Maharashtra. Every project is
              planned for lasting structure, daylight, and honest craft.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              {siteConfig.socials.map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  aria-label={`${s.platform} (${s.handle})`}
                  title={s.handle}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#DFB791]/25 text-[#F6EFE6]/80 transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
                >
                  <SocialIcon platform={s.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#B98760]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline-draw text-[#F6EFE6]/80 transition-colors hover:text-[#DFB791]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/disclosures"
                  className="link-underline-draw text-[#F6EFE6]/80 transition-colors hover:text-[#DFB791]"
                >
                  MahaRERA & Legal
                </Link>
              </li>
            </ul>
          </div>

          {/* Dynamic Project List */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#B98760]">
              Projects Portfolio
            </h2>
            <ul className="space-y-2.5 text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex items-center justify-between gap-2 text-[#F6EFE6]/82 transition-colors hover:text-[#DFB791]"
                  >
                    <span className="truncate">{project.name}</span>
                    <span className="shrink-0 rounded-[2px] border border-[#DFB791]/20 px-1.5 py-0.5 font-mono text-[10px] text-[#DFB791]/85">
                      {getStatusLabel(project.status)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Office */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#B98760]">
              Booking & Office
            </h2>
            <div className="space-y-3 text-sm text-[#F6EFE6]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B98760]" aria-hidden="true" />
                <p>{siteConfig.company.officeAddress}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B98760]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F6EFE6]">
                    {siteConfig.contact.person}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                    {siteConfig.contact.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="font-mono text-xs text-[#DFB791] hover:underline"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <p className="font-mono text-xs text-[#F6EFE6]/60">
                {siteConfig.contact.email}
              </p>
              <p className="font-mono text-xs text-[#F6EFE6]/60">
                {siteConfig.contact.officeHours}
              </p>
            </div>
          </div>
        </div>

        {/* MahaRERA & Legal Disclaimer Strip */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#DFB791]/15 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625]/70 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#DFB791]">
              MahaRERA Registration
            </p>
            <p className="mt-1.5 text-xs text-[#F6EFE6]/80">
              {siteConfig.company.mahareraNote}
            </p>
          </div>
          <div className="lg:col-span-8 text-xs leading-relaxed text-[#F6EFE6]/62">
            <p className="font-medium text-[#F6EFE6]/80">Legal Disclaimer</p>
            <p className="mt-1">{siteConfig.company.legalDisclaimer}</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#DFB791]/10 pt-6 text-xs text-[#F6EFE6]/55 sm:flex-row sm:items-center">
          <p>
            © 2026 {siteConfig.company.displayName}. All rights reserved.
          </p>
          <p>Akola, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}
