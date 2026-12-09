import Link from "next/link";
import { ArrowLeft, Building2, Compass, PhoneCall } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/lib/projects";

export default function NotFound() {
  return (
    <section className="surface-dark brick-grid-subtle flex min-h-[75dvh] items-center pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="site-container">
        <div className="mx-auto max-w-2xl rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]/90 p-8 sm:p-12 space-y-6 text-center">
          <div className="flex justify-center">
            <BrandLogo variant="mark-light" className="h-12 w-12" />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#DFB791]">
            Error 404 — Page Not Found
          </p>

          <h1 className="type-h1 text-[#F6EFE6]">
            This blueprint lot could not be found.
          </h1>

          <p className="type-body text-[#F6EFE6]/85">
            The project or page link you followed may have moved or is not yet
            published. Explore our active Akola developments or return to the
            home page.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-3 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/40 px-5 py-3 text-sm font-semibold text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
            >
              <Building2 className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
              <span>Browse Projects</span>
            </Link>

            <Link
              href="/updates"
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/30 px-4 py-3 text-sm font-semibold text-[#F6EFE6]/90 transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
            >
              <Compass className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
              <span>Site Updates</span>
            </Link>
          </div>

          <div className="border-t border-[#DFB791]/18 pt-5 text-sm text-[#F6EFE6]/80">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-medium text-[#DFB791] hover:underline"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>
                Need help? Call {siteConfig.contact.person} on +91{" "}
                {siteConfig.contact.phones[0]}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
