"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Download,
  FileText,
  Lock,
  MessageSquare,
  Phone,
  Send,
  Unlock,
} from "lucide-react";
import { siteConfig } from "@/lib/projects";
import type { ProjectBrochureConfig, ProjectUnit } from "@/types/project";

interface GatedBrochureAndEnquiryProps {
  projectSlug: string;
  projectName: string;
  units: ProjectUnit[];
  brochure?: ProjectBrochureConfig;
}

function normalizePhone(input: string): string {
  return input.replace(/\D/g, "");
}

export function GatedBrochureAndEnquiry({
  projectSlug,
  projectName,
  units,
  brochure,
}: GatedBrochureAndEnquiryProps) {
  // Gated brochure state
  const [brochureName, setBrochureName] = useState("");
  const [brochurePhone, setBrochurePhone] = useState("");
  const [brochureError, setBrochureError] = useState("");
  const [brochureUnlocked, setBrochureUnlocked] = useState(false);

  // Per-project enquiry state
  const [enqName, setEnqName] = useState("");
  const [enqPhone, setEnqPhone] = useState("");
  const [enqEmail, setEnqEmail] = useState("");
  const [enqUnit, setEnqUnit] = useState(units[0]?.label ?? "");
  const [enqMessage, setEnqMessage] = useState("");
  const [enqError, setEnqError] = useState("");
  const [enqSubmitted, setEnqSubmitted] = useState(false);

  const handleBrochureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brochure) return;

    const cleanName = brochureName.trim();
    const digits = normalizePhone(brochurePhone);

    if (cleanName.length < 2) {
      setBrochureError("Please enter your full name.");
      return;
    }
    if (digits.length < 10) {
      setBrochureError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setBrochureError("");
    setBrochureUnlocked(true);

    try {
      const existing = JSON.parse(
        window.localStorage.getItem("bricksplay_brochure_leads") || "[]"
      );
      existing.push({
        projectSlug,
        projectName,
        name: cleanName,
        phone: digits,
        sourcePath: `/projects/${projectSlug}`,
        unlockedAt: new Date().toISOString(),
      });
      window.localStorage.setItem(
        "bricksplay_brochure_leads",
        JSON.stringify(existing)
      );
    } catch {
      // Non-fatal if storage is blocked
    }

    // Trigger file download cleanly
    const link = document.createElement("a");
    link.href = brochure.fileUrl;
    link.download = brochure.fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanName = enqName.trim();
    const digits = normalizePhone(enqPhone);

    if (cleanName.length < 2) {
      setEnqError("Please enter your name.");
      return;
    }
    if (digits.length < 10) {
      setEnqError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setEnqError("");
    setEnqSubmitted(true);

    try {
      const existing = JSON.parse(
        window.localStorage.getItem("bricksplay_enquiries") || "[]"
      );
      existing.push({
        projectSlug,
        projectName,
        sourcePath: `/projects/${projectSlug}`,
        name: cleanName,
        phone: digits,
        email: enqEmail.trim() || undefined,
        unitPreference: enqUnit || "General",
        message: enqMessage.trim() || undefined,
        submittedAt: new Date().toISOString(),
      });
      window.localStorage.setItem(
        "bricksplay_enquiries",
        JSON.stringify(existing)
      );
    } catch {
      // Non-fatal if storage is blocked
    }
  };

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.contact.person}, I am enquiring about ${projectName}${
      enqUnit ? ` (${enqUnit})` : ""
    } from the Bricksplay Developers website.`
  )}`;

  return (
    <section
      id="enquire-and-brochure"
      className="surface-dark brick-grid-subtle py-16 md:py-24 border-t border-[#DFB791]/15"
    >
      <div className="site-container space-y-10">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DFB791]">
            Direct Booking Desk • {siteConfig.contact.person}
          </p>
          <h2 className="type-h2 text-[#F6EFE6]">
            {brochure ? (
              <>
                Download Brochure &amp;{" "}
                <span className="text-[#DFB791]">Enquire</span>
              </>
            ) : (
              <>
                Enquire About{" "}
                <span className="text-[#DFB791]">{projectName}</span>
              </>
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Gated Brochure Download Card (auto-hidden if no brochure) */}
          {brochure && (
            <div className="lg:col-span-5 flex flex-col justify-between rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]/90 p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#1F1C1B] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#DFB791]">
                    {brochureUnlocked ? (
                      <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {brochureUnlocked ? "Unlocked PDF" : "Brochure Download"}
                    </span>
                  </span>
                  <FileText className="h-5 w-5 text-[#B98760]" aria-hidden="true" />
                </div>

                <h3 className="type-h3 text-[#F6EFE6]">{brochure.title}</h3>
                {brochure.note && (
                  <p className="type-small text-[#F6EFE6]/75">{brochure.note}</p>
                )}
              </div>

              {!brochureUnlocked ? (
                <form onSubmit={handleBrochureSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="brochure-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#DFB791]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="brochure-name"
                      type="text"
                      required
                      value={brochureName}
                      onChange={(e) => setBrochureName(e.target.value)}
                      placeholder="e.g. Rajesh Deshmukh"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="brochure-phone"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#DFB791]"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="brochure-phone"
                      type="tel"
                      required
                      value={brochurePhone}
                      onChange={(e) => setBrochurePhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                    />
                  </div>

                  {brochureError && (
                    <p role="alert" className="font-mono text-xs text-[#DFB791]">
                      {brochureError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-3 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Unlock &amp; Download Brochure</span>
                  </button>
                </form>
              ) : (
                <div className="rounded-[4px] border border-[#DFB791]/35 bg-[#1F1C1B]/85 p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB791]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#F6EFE6]">
                        Brochure unlocked for {brochureName}
                      </p>
                      <p className="text-xs text-[#F6EFE6]/70">
                        Your download should begin automatically. You can also
                        save or open it anytime below.
                      </p>
                    </div>
                  </div>
                  <a
                    href={brochure.fileUrl}
                    download={brochure.fileName}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] px-4 py-2.5 text-xs font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download PDF Again</span>
                  </a>
                </div>
              )}

              {/* Direct Call Strip */}
              <div className="border-t border-[#DFB791]/15 pt-4 text-xs text-[#F6EFE6]/72 space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#B98760]">
                  Or Speak Directly With {siteConfig.contact.person}
                </p>
                <div className="flex flex-wrap gap-4">
                  {siteConfig.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#DFB791] hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Per-Project Enquiry Form */}
          <div
            className={[
              brochure ? "lg:col-span-7" : "lg:col-span-12",
              "rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]/75 p-6 sm:p-8 space-y-6",
            ].join(" ")}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFB791]/15 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#B98760]">
                  Project-Specific Lead Form
                </p>
                <h3 className="type-h3 mt-1 text-[#F6EFE6]">
                  Request Floor Plan Pricing &amp; Site Visit
                </h3>
              </div>

              <span className="rounded-[2px] border border-[#DFB791]/35 bg-[#1F1C1B] px-3 py-1 font-mono text-xs text-[#DFB791]">
                Project: {projectName}
              </span>
            </div>

            {!enqSubmitted ? (
              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <input type="hidden" name="projectSlug" value={projectSlug} />
                <input type="hidden" name="projectName" value={projectName} />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="enq-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#DFB791]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={enqName}
                      onChange={(e) => setEnqName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="enq-phone"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#DFB791]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={enqPhone}
                      onChange={(e) => setEnqPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="enq-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#DFB791]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={enqEmail}
                      onChange={(e) => setEnqEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                    />
                  </div>

                  {units.length > 0 && (
                    <div className="space-y-1.5">
                      <label
                        htmlFor="enq-unit"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[#DFB791]"
                      >
                        Preferred Configuration
                      </label>
                      <select
                        id="enq-unit"
                        value={enqUnit}
                        onChange={(e) => setEnqUnit(e.target.value)}
                        className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3.5 py-2.5 text-sm text-[#F6EFE6] focus:border-[#DFB791] focus:outline-none"
                      >
                        {units.map((u) => (
                          <option key={u.id} value={u.label}>
                            {u.label} ({u.carpetAreaSqFt})
                          </option>
                        ))}
                        <option value="Both / Undecided">
                          Compare All Options
                        </option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="enq-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#DFB791]"
                  >
                    Questions or Preferred Site Visit Day
                  </label>
                  <textarea
                    id="enq-message"
                    rows={3}
                    value={enqMessage}
                    onChange={(e) => setEnqMessage(e.target.value)}
                    placeholder={`I would like floor plan details and availability for ${projectName}...`}
                    className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                  />
                </div>

                {enqError && (
                  <p role="alert" className="font-mono text-xs text-[#DFB791]">
                    {enqError}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-6 py-3 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit {projectName} Enquiry</span>
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[4px] border border-[#DFB791]/35 px-5 py-3 text-sm font-semibold text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
                  >
                    <MessageSquare className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="rounded-[6px] border border-[#DFB791]/35 bg-[#1F1C1B]/85 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#DFB791]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <h4 className="type-h4 text-[#F6EFE6]">
                      Enquiry Recorded for {projectName}
                    </h4>
                    <p className="type-small text-[#F6EFE6]/78">
                      Thank you, {enqName}. Your enquiry tagged to{" "}
                      <span className="font-mono text-[#DFB791]">
                        {projectName}
                      </span>{" "}
                      {enqUnit ? `(${enqUnit})` : ""} has been saved.{" "}
                      {siteConfig.contact.person} or our Akola office will reach
                      out on{" "}
                      <span className="font-mono text-[#DFB791]">
                        {enqPhone}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-4 py-2.5 text-xs font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Send Instant WhatsApp Follow-Up</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setEnqSubmitted(false)}
                    className="rounded-[4px] border border-[#DFB791]/30 px-4 py-2.5 text-xs font-medium text-[#F6EFE6]/85 hover:border-[#DFB791]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
