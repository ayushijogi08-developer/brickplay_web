"use client";

import { useState } from "react";
import { Phone, MessageCircle, MapPin, Send } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import type { Project } from "@/types/project";
import { getStatusLabel, siteConfig } from "@/lib/projects";

export function ContactBandSection({ projects }: { projects: Project[] }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedProject, setSelectedProject] = useState(
    projects[0]?.name || "General Enquiry"
  );
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello Bricksplay Developers,`,
      `Name: ${name || "Not provided"}`,
      `Phone: ${phone || "Not provided"}`,
      `Project: ${selectedProject}`,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      lines
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact-band"
      aria-label="Plan Your Visit"
      className="bg-[#282321] text-[#F6EFE6] py-20 md:py-28"
    >
      <div className="site-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Details */}
        <div className="lg:col-span-5 space-y-6">
          <SplitHeading
            as="h2"
            mode="words"
            text="Plan your visit."
            className="type-h1 text-[#F6EFE6]"
          />
          <FadeUpText delay={0.1}>
            <p className="type-body text-[#F6EFE6]/78">
              Speak directly with our Akola team to schedule a site walkthrough,
              inspect floor plans, or check unit availability.
            </p>
          </FadeUpText>

          <div className="space-y-4 border-t border-[#DFB791]/18 pt-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
              <p className="text-[#F6EFE6]/85">
                {siteConfig.company.officeAddress}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-[#DFB791]">
                  Booking Contact: {siteConfig.contact.person}
                </p>
                <div className="flex flex-wrap gap-4">
                  {siteConfig.contact.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num}`}
                      className="font-mono text-sm text-[#F6EFE6] hover:text-[#DFB791]"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/40 px-4 py-2.5 text-xs font-semibold text-[#DFB791] transition-colors hover:bg-[#DFB791] hover:text-[#1F1C1B]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Form — Opens WhatsApp with pre-filled details */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-[6px] border border-[#DFB791]/22 bg-[#1F1C1B] p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="visit-name"
                className="block font-mono text-xs uppercase tracking-wider text-[#DFB791]"
              >
                Your Name
              </label>
              <input
                id="visit-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/40 focus:border-[#DFB791] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="visit-phone"
                className="block font-mono text-xs uppercase tracking-wider text-[#DFB791]"
              >
                Phone Number
              </label>
              <input
                id="visit-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/40 focus:border-[#DFB791] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="visit-project"
              className="block font-mono text-xs uppercase tracking-wider text-[#DFB791]"
            >
              Project Interest
            </label>
            <select
              id="visit-project"
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] focus:border-[#DFB791] focus:outline-none"
            >
              {projects.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name} ({getStatusLabel(p.status)})
                </option>
              ))}
              <option value="General Enquiry">General / Future Projects</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="visit-message"
              className="block font-mono text-xs uppercase tracking-wider text-[#DFB791]"
            >
              Message (Optional)
            </label>
            <textarea
              id="visit-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Preferred unit type, visit day, or questions..."
              className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/40 focus:border-[#DFB791] focus:outline-none"
            />
          </div>

          <MagneticButton className="w-full sm:w-auto">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] px-6 py-3.5 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760] sm:w-auto"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </button>
          </MagneticButton>
        </form>
      </div>
    </section>
  );
}
