"use client";

import { useState } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { FadeUpText, SplitHeading } from "@/components/motion/SplitTextReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { Project } from "@/types/project";
import { siteConfig } from "@/lib/projects";
import {
  buildWhatsAppUrl,
  isValidIndianPhone,
  normalizeIndianPhone,
  openWhatsAppWithFallback,
} from "@/lib/whatsapp";

export function ContactBandSection({ projects }: { projects: Project[] }) {
  const { t } = useLocale();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedProject, setSelectedProject] = useState(
    projects[0]?.name || "General Enquiry"
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");
  const [lastText, setLastText] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const tenDigits = normalizeIndianPhone(phone);

    if (cleanName.length < 2) {
      setError(t.forms.errName);
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError(t.forms.errPhone);
      return;
    }

    setError("");
    setSubmitting(true);

    const lines = [
      `Hello Bricksplay Developers,`,
      `Name: ${cleanName}`,
      `Phone: +91 ${tenDigits}`,
      `Project: ${selectedProject}`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone: tenDigits,
          project: selectedProject,
          message: message.trim() || `Enquiry about ${selectedProject}`,
        }),
      });
    } catch {
      // Continue with client confirmation & WhatsApp fallback offline
    }

    const launch = openWhatsAppWithFallback(lines);
    setLastText(lines);
    setLastWhatsappUrl(launch.url);
    setPopupBlocked(launch.blocked);
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(lastText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.contact.person}, I would like to know more about Bricksplay Developers projects.`
  );

  return (
    <section
      id="contact-band"
      aria-label="Plan Your Visit"
      className="bg-[#282321] text-[#F6EFE6] py-12 md:py-16"
    >
      <div className="site-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Details */}
        <div className="lg:col-span-5 space-y-6">
          <SplitHeading
            as="h2"
            mode="words"
            text={t.forms.planVisitHeading}
            className="type-h1 text-[#F6EFE6]"
          />
          <FadeUpText delay={0.1}>
            <p className="type-body text-[#F6EFE6]/85">
              {t.forms.planVisitSubcopy}
            </p>
          </FadeUpText>

          <div className="space-y-4 border-t border-[#DFB791]/18 pt-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
              <p className="text-[#F6EFE6]/88">
                {siteConfig.company.officeAddress}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB791]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-[#DFB791]">
                  {t.forms.bookingContact}: {siteConfig.contact.person}
                </p>
                <div className="flex flex-wrap gap-4">
                  {siteConfig.contact.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:+91${normalizeIndianPhone(num)}`}
                      className="font-mono text-sm text-[#F6EFE6] hover:text-[#DFB791]"
                    >
                      +91 {num}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/40 px-4 py-2.5 text-xs font-semibold text-[#DFB791] transition-colors hover:bg-[#DFB791] hover:text-[#1F1C1B]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.forms.chatWhatsapp}</span>
            </a>
          </div>
        </div>

        {/* Right Form — Validation + API + WhatsApp with Pop-Up Fallback */}
        <div className="lg:col-span-7 rounded-[6px] border border-[#DFB791]/22 bg-[#1F1C1B] p-6 sm:p-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="visit-name"
                    className="block font-sans text-xs font-semibold text-[#DFB791]"
                  >
                    {t.forms.fullName} *
                  </label>
                  <input
                    id="visit-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.forms.namePlaceholder}
                    className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/45 focus:border-[#DFB791] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="visit-phone"
                    className="block font-sans text-xs font-semibold text-[#DFB791]"
                  >
                    {t.forms.phoneNumber} *
                  </label>
                  <input
                    id="visit-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.forms.phonePlaceholder}
                    className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/45 focus:border-[#DFB791] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="visit-project"
                  className="block font-sans text-xs font-semibold text-[#DFB791]"
                >
                  {t.forms.projectInterest}
                </label>
                <select
                  id="visit-project"
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] focus:border-[#DFB791] focus:outline-none"
                >
                  {projects.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name} ({t.status[p.status]})
                    </option>
                  ))}
                  <option value="General Enquiry">General / Future Projects</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="visit-message"
                  className="block font-sans text-xs font-semibold text-[#DFB791]"
                >
                  {t.forms.messageOptional}
                </label>
                <textarea
                  id="visit-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.forms.messagePlaceholder}
                  className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/45 focus:border-[#DFB791] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-[4px] border border-[#DFB791]/35 bg-[#2A2625] px-3.5 py-2 text-xs font-medium text-[#DFB791]"
                >
                  {error}
                </p>
              )}

              <MagneticButton className="w-full sm:w-auto">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] px-6 py-3.5 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760] disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.forms.sendWhatsapp}</span>
                </button>
              </MagneticButton>
            </form>
          ) : (
            <div className="space-y-5 py-2">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#DFB791]"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h3 className="type-h3 text-[#F6EFE6]">
                    {t.forms.recordedTitle}
                  </h3>
                  <p className="type-small text-[#F6EFE6]/85">
                    {t.forms.recordedSubcopy}
                  </p>
                </div>
              </div>

              {popupBlocked && (
                <p className="rounded-[4px] border border-[#DFB791]/35 bg-[#2A2625] px-4 py-3 text-xs text-[#DFB791]">
                  {t.forms.popupBlockedHint}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={lastWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-2.5 text-xs font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{t.forms.openWhatsappNow}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/35 px-4 py-2.5 text-xs font-semibold text-[#F6EFE6] hover:border-[#DFB791] hover:text-[#DFB791]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#DFB791]" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#DFB791]" />
                  )}
                  <span>{copied ? t.forms.copied : t.forms.copyMessage}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setPopupBlocked(false);
                  }}
                  className="px-3 py-2 text-xs font-medium text-[#DFB791] hover:underline"
                >
                  {t.forms.submitAnother}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
