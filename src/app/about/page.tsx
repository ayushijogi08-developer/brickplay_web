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
    initials: "RA",
    name: "Rajesh Agrawal",
    role: "Managing Partner & Founder",
    bio: "Over 12 years guiding residential land development, material procurement, and disciplined civil execution across Akola neighborhoods.",
  },
  {
    initials: "ND",
    name: "Nitin Deshmukh",
    role: "Co-Founder & Operations Director",
    bio: "Leads structural coordination, vendor quality audits, and personal homeowner handovers across every Bricksplay building.",
  },
];

const TEAM_MEMBERS = [
  {
    initials: "RP",
    name: "Ravi Patil",
    role: "Booking & Client Relations Lead",
    note: `Contact: ${siteConfig.contact.phones.join(" / ")}`,
  },
  {
    initials: "SD",
    name: "Er. Sameer Deshpande",
    role: "Senior Site Engineer — Civil & Quality",
    note: "B.E. Civil • 9+ years site supervision in Akola",
  },
  {
    initials: "SK",
    name: "Sneha Kulkarni",
    role: "Project Coordinator — Approvals & Desk",
    note: "Sanctions, bank coordination & MahaRERA documentation",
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
    name: "SBI, HDFC & Bank of Baroda",
    role: "Home Finance Associates",
    detail: "Approved nationalized & private home loan partners (Demo)",
  },
];

const CERTIFICATIONS = [
  {
    title: "MahaRERA Compliance",
    detail: "Registered project disclosures and transparent stage-wise schedules available at our Akola booking desk.",
  },
  {
    title: "Akola Municipal Corporation Sanctions",
    detail: "Approved building plans, road-width setbacks, and commencement / completion compliance per local norms.",
  },
  {
    title: "Structural & Legal Vetting",
    detail: "Independent structural stability checks by Pooja Consultants and clear title search by Adv. Vinay Yavalkar.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. Dark Hero — Company Story */}
      <section className="surface-dark brick-grid-subtle pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="site-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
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
                Rooted in Akola for over a decade, our practice brings together
                local civil supervision, clear legal titles, and Akola&apos;s
                first rooftop solar-ready apartment architecture.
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
                  realSrc: "/images/about/studio-hero.jpg",
                  sampleSrc: "/images/stock/office/office-desk.webp",
                  alt: "Bricksplay Developers project planning desk and architectural workspace",
                  placeholderLabel: "Bricksplay Developers Akola architectural workspace",
                  isStandIn: true,
                }}
              />
            </RevealFrame>
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 2. Light — Vision, Mission & Core Values */}
      <section className="surface-light py-12 md:py-16">
        <div className="site-container space-y-16">
          <div className="grid grid-cols-1 gap-8 border-b border-[#424041]/18 pb-14 md:grid-cols-2 md:gap-12">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#824926]">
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
              <p className="font-sans font-medium text-xs text-[#824926]">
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
                    <Icon className="h-5 w-5 text-[#824926]" aria-hidden="true" />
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
      <section className="surface-dark py-12 md:py-16">
        <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#DFB791]">
              Journey
            </p>
            <h2 className="type-h1 text-[#F6EFE6]">
              From our first site to Anandam-2.
            </h2>
            <p className="type-body text-[#F6EFE6]/85">
              Steady residential growth across Akola — from completed family
              residences to solar-ready neighborhood apartments.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AboutTimeline />
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 4. Light — Founders, Directors & Team */}
      <section className="surface-light py-12 md:py-16">
        <div className="site-container space-y-12">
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
                className="flex flex-col gap-5 rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-6 sm:flex-row sm:items-start"
              >
                <div
                  className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-[#DFB791]/45 bg-gradient-to-br from-[#312B29] via-[#252120] to-[#191615] font-display text-2xl font-semibold tracking-wider text-[#DFB791] shadow-sm"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 25% 20%, rgba(223,183,145,0.18), transparent 65%), repeating-linear-gradient(45deg, rgba(223,183,145,0.07) 0 1px, transparent 1px 10px)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1.5 rounded-[3px] border border-[#DFB791]/20"
                  />
                  <span className="relative z-10">{founder.initials}</span>
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#824926]">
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
                  className="rounded-[6px] border border-[#424041]/18 bg-[#EFE5D8] p-6 space-y-4"
                >
                  <div
                    className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-[6px] border border-[#DFB791]/40 bg-gradient-to-br from-[#312B29] via-[#252120] to-[#191615] font-mono text-base font-semibold tracking-wider text-[#DFB791]"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 25% 20%, rgba(223,183,145,0.18), transparent 65%), repeating-linear-gradient(45deg, rgba(223,183,145,0.07) 0 1px, transparent 1px 10px)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1 rounded-[3px] border border-[#DFB791]/18"
                    />
                    <span className="relative z-10">{member.initials}</span>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-sans font-medium text-[13px] text-[#824926]">{member.role}</p>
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
      <section className="surface-dark py-12 md:py-16">
        <div className="site-container space-y-12">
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
                  <p className="font-sans font-semibold text-sm uppercase tracking-wider text-[#DFB791]">
                    {assoc.role}
                  </p>
                  <p className="font-display text-xl text-[#F6EFE6]">
                    {assoc.name}
                  </p>
                  <p className="text-xs text-[#F6EFE6]/85">{assoc.detail}</p>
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
                className="inline-flex items-center gap-1.5 font-sans font-medium text-xs text-[#DFB791] hover:underline"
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
                  <p className="type-small text-[#F6EFE6]/85">{cert.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
