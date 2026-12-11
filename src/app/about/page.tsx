import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sun, Compass, Award, BadgeCheck, Phone } from "lucide-react";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { AboutTimeline } from "@/components/about/AboutTimeline";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { PageHero } from "@/components/shared/PageHero";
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

/** Initials tile used for founders and team (no photos yet) */
function Monogram({ initials, size = "md" }: { initials: string; size?: "md" | "lg" }) {
  return (
    <div
      aria-hidden="true"
      className={[
        "flex shrink-0 items-center justify-center rounded-full bg-[#1F1C1B] font-display font-semibold tracking-wide text-[#DFB791] ring-1 ring-[#DFB791]/30",
        size === "lg" ? "h-16 w-16 text-xl md:h-20 md:w-20 md:text-2xl" : "h-12 w-12 text-sm",
      ].join(" ")}
    >
      {initials}
    </div>
  );
}

export default function AboutPage() {
  const phoneHref = (p: string) => `tel:+91${p.replace(/\D/g, "").slice(-10)}`;

  return (
    <>
      {/* 1. Hero — company story */}
      <PageHero
        crumb="About"
        eyebrow="Our Story"
        eyebrowSuffix="Akola, Maharashtra"
        title="Homes built to"
        accent="earn trust."
        description={
          <>
            <p>
              Bricksplay Developers is a residential builder on Jatharpeth Road,
              Rautwadi, Akola. We design and build neighbourhood apartments that
              balance Vastu harmony, generous room sizes and long-lasting materials.
            </p>
          </>
        }
      />

      {/* 1b. Studio photo + second paragraph (moved out of the hero so every hero is the same size) */}
      <section className="surface-light py-10 md:py-16">
        <div className="site-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <RevealFrame
              variant="brick-clip"
              parallax
              className="brick-chamfer aspect-[16/10] w-full border border-[#DFB791]/25 lg:aspect-[4/3.6]"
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
          <div className="space-y-4 text-base leading-relaxed text-[#424041] md:text-lg lg:col-span-6">
            <p>
              Rooted in Akola for over a decade, we bring together local site
              supervision, clear legal titles and Akola&apos;s first rooftop
              solar-ready apartments.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Vision, mission & values */}
      <section className="surface-light py-12 md:py-20">
        <div className="site-container space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            {[
              {
                label: "Our vision",
                title: "Sustainable, solar-smart neighbourhoods for Akola.",
                body: "To raise the everyday standard of apartments in Akola, pairing thoughtful Vastu layouts with rooftop solar energy and honest craftsmanship.",
              },
              {
                label: "Our mission",
                title: "Clarity on paper, strength in concrete.",
                body: "To deliver every home with clear legal standing, disciplined structural supervision and responsive after-sales support from our local office.",
              },
            ].map((b) => (
              <div key={b.label} className="border-l-2 border-[#A6623A] pl-4 md:pl-6">
                <p className="text-sm font-semibold text-[#824926]">{b.label}</p>
                <h2 className="mt-1.5 type-h3 text-[#1F1C1B]">{b.title}</h2>
                <p className="mt-2 max-w-[60ch] type-body text-[#424041]">{b.body}</p>
              </div>
            ))}
          </div>

          <div>
            <h2 className="type-h2 text-[#1F1C1B]">What we stand for</h2>
            <ul className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
              {CORE_VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <li
                    key={val.title}
                    className="flex gap-4 border-t border-[#424041]/15 py-5 lg:flex-col lg:gap-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE5D8] text-[#824926]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="type-h4 text-[#1F1C1B]">{val.title}</h3>
                      <p className="mt-1 type-small text-[#424041]">{val.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Timeline */}
      <section className="surface-dark py-12 md:py-20">
        <div className="site-container grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-3 lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-sm font-medium text-[#DFB791]">Our journey</p>
            <h2 className="type-h1 text-[#F6EFE6]">From our first site to Anandam-2.</h2>
            <p className="max-w-[50ch] type-body text-[#F6EFE6]/80">
              Steady growth across Akola, from completed family residences to
              solar-ready neighbourhood apartments.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AboutTimeline />
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 4. People */}
      <section className="surface-light py-12 md:py-20">
        <div className="site-container space-y-12 md:space-y-16">
          <div>
            <h2 className="type-h1 text-[#1F1C1B]">Founders &amp; directors</h2>
            <p className="mt-2 max-w-[55ch] type-body text-[#424041]">
              The people behind land selection, building standards and every handover.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              {FOUNDERS.map((f) => (
                <article
                  key={f.name}
                  className="flex gap-4 rounded-[8px] bg-[#EFE5D8] p-5 md:gap-5 md:p-6"
                >
                  <Monogram initials={f.initials} size="lg" />
                  <div className="min-w-0">
                    <h3 className="type-h3 text-[#1F1C1B]">{f.name}</h3>
                    <p className="mt-0.5 text-sm font-medium text-[#824926]">{f.role}</p>
                    <p className="mt-2 type-small text-[#424041]">{f.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="type-h3 text-[#1F1C1B]">Site &amp; office team</h3>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 md:gap-6">
              {TEAM_MEMBERS.map((m) => {
                const isBooking = m.initials === "RP";
                return (
                  <li
                    key={m.name}
                    className="flex items-start gap-3.5 border-t border-[#424041]/15 py-4 md:py-5"
                  >
                    <Monogram initials={m.initials} />
                    <div className="min-w-0">
                      <p className="font-semibold text-[#1F1C1B]">{m.name}</p>
                      <p className="text-sm text-[#824926]">{m.role}</p>
                      {isBooking ? (
                        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                          {siteConfig.contact.phones.map((p) => (
                            <a
                              key={p}
                              href={phoneHref(p)}
                              className="inline-flex min-h-[32px] items-center gap-1.5 text-sm font-medium text-[#1F1C1B] underline decoration-[#A6623A]/40 underline-offset-4 hover:text-[#824926]"
                            >
                              <Phone className="h-3.5 w-3.5 text-[#A6623A]" aria-hidden="true" />
                              {p}
                            </a>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-1 text-sm text-[#424041]">{m.note}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Associates & certifications */}
      <section className="surface-dark py-12 md:py-20">
        <div className="site-container grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="type-h2 text-[#F6EFE6]">Design, structural &amp; legal associates</h2>
            <dl className="mt-6">
              {ASSOCIATES.map((a) => (
                <div
                  key={a.name}
                  className="grid grid-cols-1 gap-0.5 border-t border-[#DFB791]/15 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4"
                >
                  <dt className="text-sm font-medium text-[#DFB791]">{a.role}</dt>
                  <dd>
                    <p className="font-display text-lg text-[#F6EFE6]">{a.name}</p>
                    <p className="text-sm text-[#F6EFE6]/70">{a.detail}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="type-h2 text-[#F6EFE6]">Approvals &amp; compliance</h2>
            <ul className="mt-6">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title} className="flex gap-3 border-t border-[#DFB791]/15 py-4">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB791]" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-[#F6EFE6]">{c.title}</h3>
                    <p className="mt-1 type-small text-[#F6EFE6]/75">{c.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/disclosures"
              className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[#DFB791]/35 px-4 text-sm font-semibold text-[#DFB791] transition-colors hover:border-[#DFB791] outline-none focus-visible:ring-2 focus-visible:ring-[#DFB791]"
            >
              View MahaRERA disclosures
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}