import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sun, Compass, Award } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { AboutTimeline } from "@/components/about/AboutTimeline";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import { siteConfig } from "@/lib/projects";

export const metadata: Metadata = {
  title: "About — Residential Builders in Akola",
  description:
    "Learn about Bricksplay Developers in Akola, Maharashtra—our construction values, leadership, timeline, and engineering associates.",
  keywords: ["builders in Akola", "Bricksplay Developers Akola", "real estate developer Akola"],
  openGraph: {
    title: "About Bricksplay Developers | Akola",
    description: "Our story, values, timeline, and engineering associates in Akola.",
    images: ["/brand/og-default.png"],
  },
};

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Material Honesty",
    body: "1st class Red Andura brickwork, Kanahan sand external plaster, and proven sanitary & electrical fittings—no shortcuts hidden behind paint.",
  },
  {
    icon: Compass,
    title: "Vastu & Daylight First",
    body: "Every floor plate is proportioned for morning light, natural cross-breeze, and calm circulation before facade styling begins.",
  },
  {
    icon: Sun,
    title: "Solar Readiness",
    body: "Pioneering 10 kW common-area solar and 3–4 kW flat solar provisions in Akola to lower recurring maintenance for every family.",
  },
  {
    icon: Award,
    title: "Clear Documentation",
    body: "Transparent title verification with dedicated legal counsel and honest, accessible communication from enquiry to sale deed.",
  },
];

const FOUNDERS = [
  {
    slotId: "ABOUT-FOUNDER-01",
    name: "EDIT: Founder / Director Name 1",
    role: "EDIT: Managing Partner / Founder",
    bio: "EDIT: Add 2–3 sentences covering civil engineering or real-estate experience in Akola, leadership philosophy, and project oversight.",
    photoLabel: "Editorial portrait of Bricksplay Managing Partner / Founder 1",
  },
  {
    slotId: "ABOUT-FOUNDER-02",
    name: "EDIT: Founder / Director Name 2",
    role: "EDIT: Co-Founder / Operations Director",
    bio: "EDIT: Add 2–3 sentences covering site execution, material procurement, and homeowner relations across Bricksplay projects.",
    photoLabel: "Editorial portrait of Bricksplay Co-Founder / Operations Director 2",
  },
];

const TEAM_MEMBERS = [
  {
    slotId: "ABOUT-TEAM-01",
    name: "Ravi Patil",
    role: "Booking & Client Relations Lead",
    note: `Contact: ${siteConfig.contact.phones.join(" / ")}`,
  },
  {
    slotId: "ABOUT-TEAM-02",
    name: "EDIT: Senior Site Engineer",
    role: "Civil & Quality Supervision",
    note: "EDIT: Add qualification & years on site",
  },
  {
    slotId: "ABOUT-TEAM-03",
    name: "EDIT: Project Coordinator",
    role: "Documentation & Approvals",
    note: "EDIT: Add role summary",
  },
];

const ASSOCIATES = [
  {
    name: "Cape Design Studio",
    role: "Architect",
    detail: "Devsar Heights, Ramnagar, Akola",
  },
  {
    name: "Pooja Consultants (Sadhwani)",
    role: "Structural Designer",
    detail: "Near Railway Station, Akola",
  },
  {
    name: "Adv. Vinay Yavalkar",
    role: "Legal Advisor",
    detail: "Title verification & compliance",
  },
  {
    name: "EDIT: Partner Banks & HFCs",
    role: "Home Finance Associates",
    detail: "EDIT: Add approved nationalized & private banks",
  },
];

const CERTIFICATIONS = [
  {
    title: "MahaRERA Compliance",
    detail: "EDIT: Add company / project MahaRERA registration certificates and dates.",
  },
  {
    title: "Akola Municipal Corporation Sanctions",
    detail: "EDIT: Add approved building plan & commencement / occupancy certificate records.",
  },
  {
    title: "CREDAI / Builder Association",
    detail: "EDIT: Add industry association memberships or local recognition awards if applicable.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. Dark Hero — Company Story */}
      <section className="surface-dark brick-grid-subtle pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="site-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#DFB791]">
              The Practice — Akola, Maharashtra
            </p>
            <SplitHeading
              as="h1"
              mode="chars"
              immediate
              text="Homes built to"
              accentText="earn trust."
              className="type-display text-[#F6EFE6]"
            />
            <FadeUpText immediate delay={0.14} className="space-y-4 type-body text-[#F6EFE6]/80">
              <p>
                Bricksplay Developers is a residential builder headquartered on
                Jatharpeth Road, Rautwadi, Akola. We design and construct
                neighborhood apartment buildings that balance Vastu harmony,
                generous room sizes, and long-term material durability.
              </p>
              <p>
                EDIT: Add your founding year, early Akola milestones, and the
                core motivation behind establishing Bricksplay Developers.
              </p>
            </FadeUpText>
          </div>

          <div className="lg:col-span-6">
            <RevealFrame
              variant="brick-clip"
              parallax
              className="brick-chamfer aspect-[4/3.6] w-full border border-[#DFB791]/25"
            >
              <MediaFrame
                slotId="ABOUT-HERO-01"
                tone="dark"
                className="h-full w-full"
                asset={{
                  slotId: "ABOUT-HERO-01",
                  src: null,
                  alt: "Bricksplay Developers Akola studio and architecture team",
                  placeholderLabel:
                    "Wide architectural view of Bricksplay Developers completed residence or Akola studio",
                }}
              />
            </RevealFrame>
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 2. Light — Vision, Mission & Core Values */}
      <section className="surface-light py-20 md:py-28">
        <div className="site-container space-y-16">
          <div className="grid grid-cols-1 gap-8 border-b border-[#424041]/18 pb-14 md:grid-cols-2 md:gap-12">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#A6623A]">
                Vision
              </p>
              <h2 className="type-h2 text-[#1F1C1B]">
                Sustainable, solar-smart neighborhoods for Akola.
              </h2>
              <p className="type-body text-[#424041]">
                To raise the everyday standard of residential apartments in
                Akola—pairing thoughtful Vastu layouts with clean rooftop solar
                energy and honest craftsmanship.
              </p>
            </div>
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#A6623A]">
                Mission
              </p>
              <h2 className="type-h2 text-[#1F1C1B]">
                Clarity on paper, strength in concrete.
              </h2>
              <p className="type-body text-[#424041]">
                To deliver every home with clear legal standing, disciplined
                structural supervision, and responsive after-sales support from
                our local office.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="type-h2 text-[#1F1C1B]">Core Values</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-6 space-y-3"
                  >
                    <Icon className="h-5 w-5 text-[#A6623A]" aria-hidden="true" />
                    <h3 className="type-h4 text-[#1F1C1B]">{val.title}</h3>
                    <p className="type-small text-[#424041]">{val.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark — Scroll-Drawn Company Timeline */}
      <section className="surface-dark py-20 md:py-28">
        <div className="site-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#B98760]">
              Journey
            </p>
            <h2 className="type-h1 text-[#F6EFE6]">
              From our first site to Anandam-2.
            </h2>
            <p className="type-body text-[#F6EFE6]/75">
              Each milestone reflects steady growth in Akola. Replace the{" "}
              <code className="font-mono text-[#DFB791]">EDIT:</code> fields
              with verified dates as records are added.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AboutTimeline />
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 4. Light — Founders, Directors & Team */}
      <section className="surface-light py-20 md:py-28">
        <div className="site-container space-y-16">
          <div className="space-y-3">
            <h2 className="type-h1 text-[#1F1C1B]">Founders &amp; Directors</h2>
            <p className="type-body text-[#424041]">
              Leadership guiding land selection, structural standards, and
              homeowner trust.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <article
                key={founder.name}
                className="grid grid-cols-1 overflow-hidden rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] sm:grid-cols-12"
              >
                <div className="aspect-[4/4.2] sm:col-span-5 sm:aspect-auto sm:min-h-[260px]">
                  <MediaFrame
                    slotId={founder.slotId}
                    tone="light"
                    className="h-full w-full"
                    asset={{
                      slotId: founder.slotId,
                      src: null,
                      alt: founder.name,
                      placeholderLabel: founder.photoLabel,
                    }}
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-7 space-y-2.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#A6623A]">
                    {founder.role}
                  </p>
                  <h3 className="type-h3 text-[#1F1C1B]">{founder.name}</h3>
                  <p className="type-small text-[#424041]">{founder.bio}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Core Execution Team */}
          <div className="space-y-6 pt-4">
            <h3 className="type-h3 text-[#1F1C1B]">Site &amp; Office Team</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="overflow-hidden rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8]"
                >
                  <div className="aspect-square w-full">
                    <MediaFrame
                      slotId={member.slotId}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="font-mono text-xs text-[#9B613B]">{member.role}</p>
                    <p className="type-h4 text-[#1F1C1B]">{member.name}</p>
                    <p className="type-small text-[#424041]">{member.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dark — Associates, Awards & Certifications */}
      <section className="surface-dark py-20 md:py-28">
        <div className="site-container space-y-16">
          <div className="space-y-6">
            <h2 className="type-h2 text-[#F6EFE6]">
              Design, Structural &amp; Legal Associates
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ASSOCIATES.map((assoc) => (
                <div
                  key={assoc.name}
                  className="rounded-[4px] border border-[#DFB791]/20 bg-[#2A2625] p-5 space-y-2"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#DFB791]">
                    {assoc.role}
                  </p>
                  <p className="font-display text-xl text-[#F6EFE6]">
                    {assoc.name}
                  </p>
                  <p className="text-xs text-[#F6EFE6]/70">{assoc.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 border-t border-[#DFB791]/18 pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="type-h2 text-[#F6EFE6]">
                Certifications &amp; Recognitions
              </h2>
              <Link
                href="/disclosures"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#DFB791] hover:underline"
              >
                <span>View MahaRERA Disclosures</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-[4px] border border-[#DFB791]/20 bg-[#2A2625]/70 p-6 space-y-2"
                >
                  <h3 className="type-h4 text-[#DFB791]">{cert.title}</h3>
                  <p className="type-small text-[#F6EFE6]/75">{cert.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
