import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
import { ContactExperience } from "@/components/contact/ContactExperience";

export const metadata: Metadata = {
  title: "Contact & Site Visits — Jatharpeth Road, Akola",
  description:
    "Book a site visit or enquire about 2BHK and 3BHK flats in Akola. Contact Ravi Patil on 9881022848 / 7447724445 or visit Jatharpeth Road, Rautwadi, Akola 444005.",
  keywords: [
    "contact Bricksplay Developers",
    "flats on Gorakshan Road Akola",
    "2BHK flats in Akola",
    "builders in Akola",
  ],
  openGraph: {
    title: "Contact Bricksplay Developers | Akola",
    description: "Book a site visit or enquire directly with our Akola booking desk.",
    images: ["/brand/og-default.png"],
  },
};

export default function ContactPage() {
  const projects = getAllProjects();

  return <ContactExperience projects={projects} />;
}
