"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Lock,
  MessageSquare,
  Send,
  Unlock,
} from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { siteConfig } from "@/lib/projects";
import {
  buildWhatsAppUrl,
  isValidIndianPhone,
  normalizeIndianPhone,
  openWhatsAppWithFallback,
} from "@/lib/whatsapp";
import type {
  FloorPlanUnitView,
  ProjectBrochureConfig,
  ProjectUnit,
} from "@/types/project";

interface GatedBrochureAndEnquiryProps {
  projectSlug: string;
  projectName: string;
  units: ProjectUnit[];
  floorPlanUnits?: FloorPlanUnitView[];
  brochure?: ProjectBrochureConfig;
}

export function GatedBrochureAndEnquiry({
  projectSlug,
  projectName,
  units,
  floorPlanUnits,
  brochure,
}: GatedBrochureAndEnquiryProps) {
  const { t } = useLocale();
  const unitOptions = useMemo(() => {
    if (floorPlanUnits && floorPlanUnits.length > 0) {
      return floorPlanUnits.map((u) => ({
        value: `${u.type} — ${u.label} (${u.carpetAreaSqft} sq.ft.)`,
        label: `${u.label.replace(/\s*\(.*?\)/, "")} (${u.carpetAreaSqft} sq.ft., ${u.facing})`,
        type: u.type,
        area: u.carpetAreaSqft,
      }));
    }
    return units.map((u) => ({
      value: `${u.label} (${u.carpetAreaSqFt})`,
      label: `${u.label} (${u.carpetAreaSqFt})`,
      type: u.type ?? "",
      area: 0,
    }));
  }, [floorPlanUnits, units]);

  // Gated brochure state
  const [brochureName, setBrochureName] = useState("");
  const [brochurePhone, setBrochurePhone] = useState("");
  const [brochureError, setBrochureError] = useState("");
  const [brochureUnlocked, setBrochureUnlocked] = useState(false);

  // Per-project enquiry state
  const [enqName, setEnqName] = useState("");
  const [enqPhone, setEnqPhone] = useState("");
  const [enqEmail, setEnqEmail] = useState("");
  const [enqUnit, setEnqUnit] = useState(unitOptions[0]?.value ?? "");
  const [enqMessage, setEnqMessage] = useState("");
  const [enqError, setEnqError] = useState("");
  const [enqSubmitting, setEnqSubmitting] = useState(false);
  const [enqSubmitted, setEnqSubmitted] = useState(false);
  const [enqPopupBlocked, setEnqPopupBlocked] = useState(false);
  const [enqCopied, setEnqCopied] = useState(false);

  useEffect(() => {
    const onEnquireFlat = (ev: Event) => {
      const custom = ev as CustomEvent<{
        unitLabel?: string;
        carpetAreaSqft?: number;
        message?: string;
      }>;
      const detail = custom.detail;
      if (!detail) return;
      const areaMatch = detail.carpetAreaSqft
        ? unitOptions.find((o) => o.area === detail.carpetAreaSqft)
        : undefined;
      const labelMatch = detail.unitLabel
        ? unitOptions.find(
          (o) =>
            o.value.toLowerCase().includes(detail.unitLabel!.toLowerCase()) ||
            detail.unitLabel!.toLowerCase().includes(o.type.toLowerCase())
        )
        : undefined;
      const chosenValue =
        areaMatch?.value || labelMatch?.value || detail.unitLabel || "";
      if (chosenValue) setEnqUnit(chosenValue);
      if (detail.message) setEnqMessage(detail.message);
      setEnqSubmitted(false);
    };

    window.addEventListener("bricksplay:enquire-flat", onEnquireFlat);
    return () => {
      window.removeEventListener("bricksplay:enquire-flat", onEnquireFlat);
    };
  }, [unitOptions]);

  const handleBrochureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brochure) return;

    const cleanName = brochureName.trim();
    const digits = normalizeIndianPhone(brochurePhone);

    if (cleanName.length < 2) {
      setBrochureError(t.forms.errName);
      return;
    }
    if (!isValidIndianPhone(brochurePhone)) {
      setBrochureError(t.forms.errPhone);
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

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanName = enqName.trim();
    const digits = normalizeIndianPhone(enqPhone);

    if (cleanName.length < 2) {
      setEnqError(t.forms.errName);
      return;
    }
    if (!isValidIndianPhone(enqPhone)) {
      setEnqError(t.forms.errPhone);
      return;
    }
    if (
      enqEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enqEmail.trim())
    ) {
      setEnqError(t.forms.errEmail);
      return;
    }

    setEnqError("");
    setEnqSubmitting(true);

    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone: digits,
          email: enqEmail.trim() || undefined,
          project: `${projectName}${enqUnit ? ` (${enqUnit})` : ""}`,
          message:
            enqMessage.trim() ||
            `Site visit & pricing enquiry for ${projectName} ${enqUnit}`.trim(),
        }),
      });
    } catch {
      // Non-fatal offline fallback
    }

    setEnqSubmitting(false);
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

  const composedWhatsAppText = enqMessage.trim()
    ? `Hello ${siteConfig.contact.person}, I am enquiring about ${projectName}${enqUnit ? ` (${enqUnit})` : ""
    }.\n${enqMessage.trim()}${enqName.trim() ? `\nName: ${enqName.trim()}` : ""}${enqPhone.trim() ? `\nPhone: +91 ${normalizeIndianPhone(enqPhone)}` : ""
    }`
    : `Hello ${siteConfig.contact.person}, I am enquiring about ${projectName}${enqUnit ? ` (${enqUnit})` : ""
    } from the Bricksplay Developers website.${enqName.trim() ? `\nName: ${enqName.trim()}` : ""
    }${enqPhone.trim() ? `\nPhone: +91 ${normalizeIndianPhone(enqPhone)}` : ""
    }`;

  const whatsappHref = buildWhatsAppUrl(composedWhatsAppText);

  const handleOpenWhatsAppSafely = () => {
    const res = openWhatsAppWithFallback(composedWhatsAppText);
    setEnqPopupBlocked(res.blocked);
  };

  const handleCopyEnqMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedWhatsAppText);
      setEnqCopied(true);
      window.setTimeout(() => setEnqCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section
      id="enquire-and-brochure"
      className="surface-dark brick-grid-subtle py-8 md:py-24 border-t border-[#DFB791]/15"
    >
      <div className="site-container space-y-4 lg:space-y-5">
        <div className="max-w-2xl space-y-1 sm:space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFB791] sm:text-xs sm:tracking-[0.2em]">
            Direct Booking Desk • {siteConfig.contact.person}
          </p>
          <h2 className="font-display text-2xl leading-tight text-[#F6EFE6] sm:text-3xl lg:!text-4xl">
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

        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12 lg:items-start">
          {/* Gated Brochure Download Card (auto-hidden if no brochure) */}
          {brochure && (
            <div className="lg:col-span-5 flex flex-col rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]/90 p-3 space-y-3 sm:p-5 sm:space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#1F1C1B] px-3 py-1 font-sans font-medium text-[13px] text-[#DFB791]">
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

                <h3 className="font-display text-lg leading-tight text-[#F6EFE6] sm:text-xl lg:!text-2xl">{brochure.title}</h3>
                {brochure.note && (
                  <p className="text-[12px] text-[#F6EFE6]/75 sm:text-sm">{brochure.note}</p>
                )}
              </div>

              {!brochureUnlocked ? (
                <form onSubmit={handleBrochureSubmit} className="space-y-3">
                  <div className="min-w-0 space-y-1 sm:space-y-1.5">
                    <label
                      htmlFor="brochure-name"
                      className="block font-sans text-[12px] font-medium text-[#DFB791] sm:text-[13px]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="brochure-name"
                      type="text"
                      suppressHydrationWarning
                      required
                      value={brochureName}
                      onChange={(e) => setBrochureName(e.target.value)}
                      placeholder="e.g. Rajesh Deshmukh"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3 py-2 text-[13px] text-[#F6EFE6] sm:px-3.5 sm:py-2.5 sm:text-sm placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                    />
                  </div>

                  <div className="min-w-0 space-y-1 sm:space-y-1.5">
                    <label
                      htmlFor="brochure-phone"
                      className="block font-sans text-[12px] font-medium text-[#DFB791] sm:text-[13px]"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="brochure-phone"
                      type="tel"
                      suppressHydrationWarning
                      required
                      value={brochurePhone}
                      onChange={(e) => setBrochurePhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3 py-2 text-[13px] text-[#F6EFE6] sm:px-3.5 sm:py-2.5 sm:text-sm placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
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
            </div>
          )}

          {/* Per-Project Enquiry Form */}
          <div
            className={[
              brochure ? "lg:col-span-7" : "lg:col-span-12",
              "rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]/75 p-3 space-y-3 sm:p-5 sm:space-y-4",
            ].join(" ")}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFB791]/15 pb-2.5 sm:gap-3 sm:pb-3">
              <div>
                <p className="font-sans text-[11px] font-medium text-[#B98760] sm:text-[13px]">
                  Project-Specific Lead Form
                </p>
                <h3 className="mt-0.5 font-display text-lg leading-tight text-[#F6EFE6] sm:text-xl lg:!text-2xl">
                  Book a Site Visit &amp; Request Pricing
                </h3>
              </div>

              <span className="rounded-[2px] border border-[#DFB791]/35 bg-[#1F1C1B] px-2 py-0.5 font-mono text-[11px] text-[#DFB791] sm:px-3 sm:py-1 sm:text-xs">
                Project: {projectName}
              </span>
            </div>

            {!enqSubmitted ? (
              <form onSubmit={handleEnquirySubmit} className="space-y-2.5 sm:space-y-3">
                <input type="hidden" name="projectSlug" value={projectSlug} />
                <input type="hidden" name="projectName" value={projectName} />

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <div className="min-w-0 space-y-1 sm:space-y-1.5">
                    <label
                      htmlFor="enq-name"
                      className="block font-sans text-[12px] font-medium text-[#DFB791] sm:text-[13px]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      suppressHydrationWarning
                      required
                      value={enqName}
                      onChange={(e) => setEnqName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3 py-2 text-[13px] text-[#F6EFE6] sm:px-3.5 sm:py-2.5 sm:text-sm placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                    />
                  </div>

                  <div className="min-w-0 space-y-1 sm:space-y-1.5">
                    <label
                      htmlFor="enq-phone"
                      className="block font-sans text-[12px] font-medium text-[#DFB791] sm:text-[13px]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      suppressHydrationWarning
                      required
                      value={enqPhone}
                      onChange={(e) => setEnqPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3 py-2 text-[13px] text-[#F6EFE6] sm:px-3.5 sm:py-2.5 sm:text-sm placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="min-w-0 space-y-1 sm:space-y-1.5">
                    <label
                      htmlFor="enq-email"
                      className="block font-sans text-[12px] font-medium text-[#DFB791] sm:text-[13px]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      suppressHydrationWarning
                      value={enqEmail}
                      onChange={(e) => setEnqEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3 py-2 text-[13px] text-[#F6EFE6] sm:px-3.5 sm:text-sm placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                    />
                  </div>

                  {unitOptions.length > 0 && (
                    <div className="min-w-0 space-y-1 sm:space-y-1.5">
                      <label
                        htmlFor="enq-unit"
                        className="block font-sans text-[12px] font-medium text-[#DFB791] sm:text-[13px]"
                      >
                        Preferred Configuration
                      </label>
                      <select
                        id="enq-unit"
                        value={enqUnit}
                        onChange={(e) => setEnqUnit(e.target.value)}
                        className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3 py-2 text-[13px] text-[#F6EFE6] sm:px-3.5 sm:py-2.5 sm:text-sm focus:border-[#DFB791] focus:outline-none"
                      >
                        {unitOptions.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                        {!unitOptions.some((o) => o.value === enqUnit) && enqUnit && (
                          <option value={enqUnit}>{enqUnit}</option>
                        )}
                        <option value="Both / Undecided">
                          Compare All Options
                        </option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="min-w-0 space-y-1 sm:space-y-1.5">
                  <label
                    htmlFor="enq-message"
                    className="block font-sans text-[12px] font-medium text-[#DFB791] sm:text-[13px]"
                  >
                    Questions or Preferred Site Visit Day
                  </label>
                  <textarea
                    id="enq-message"
                    rows={2}
                    suppressHydrationWarning
                    value={enqMessage}
                    onChange={(e) => setEnqMessage(e.target.value)}
                    placeholder={`I would like floor plan details and availability for ${projectName}...`}
                    className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#1F1C1B] px-3 py-2 text-[13px] text-[#F6EFE6] sm:px-3.5 sm:py-2.5 sm:text-sm placeholder:text-[#F6EFE6]/35 focus:border-[#DFB791] focus:outline-none"
                  />
                </div>

                {enqError && (
                  <p role="alert" className="font-mono text-xs text-[#DFB791]">
                    {enqError}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <button
                    type="submit"
                    disabled={enqSubmitting}
                    className="inline-flex items-center justify-center gap-1.5 rounded-[4px] bg-[#DFB791] px-2 py-2.5 text-[13px] font-semibold sm:gap-2 sm:px-6 sm:py-3 sm:text-sm text-[#1F1C1B] transition-colors hover:bg-[#B98760] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.forms.bookVisitCta}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenWhatsAppSafely}
                    className="inline-flex items-center justify-center gap-1.5 rounded-[4px] border border-[#DFB791]/35 px-2 py-2.5 text-[13px] font-semibold sm:gap-2 sm:px-5 sm:py-3 sm:text-sm text-[#F6EFE6] transition-colors hover:border-[#DFB791] hover:text-[#DFB791]"
                  >
                    <MessageSquare className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
                    <span>{t.forms.whatsappDesk}</span>
                  </button>
                </div>

                {enqPopupBlocked && (
                  <div className="rounded-[4px] border border-[#DFB791]/35 bg-[#1F1C1B] p-4 space-y-2.5">
                    <p className="text-xs text-[#DFB791]">
                      {t.forms.popupBlockedHint}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DFB791] px-3.5 py-2 text-xs font-semibold text-[#1F1C1B]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.forms.openWhatsappNow}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEnqMessage}
                        className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DFB791]/35 px-3 py-2 text-xs font-semibold text-[#F6EFE6]"
                      >
                        {enqCopied ? (
                          <Check className="h-3.5 w-3.5 text-[#DFB791]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-[#DFB791]" />
                        )}
                        <span>{enqCopied ? t.forms.copied : t.forms.copyMessage}</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            ) : (
              <div className="rounded-[6px] border border-[#DFB791]/35 bg-[#1F1C1B]/85 p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#DFB791]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 space-y-1 sm:space-y-1.5">
                    <h4 className="type-h4 text-[#F6EFE6]">
                      {t.forms.recordedTitle} — {projectName}
                    </h4>
                    <p className="type-small text-[#F6EFE6]/82">
                      Thank you, {enqName}. Your enquiry tagged to{" "}
                      <span className="font-mono text-[#DFB791]">
                        {projectName}
                      </span>{" "}
                      {enqUnit ? `(${enqUnit})` : ""} has been saved.{" "}
                      {siteConfig.contact.person} or our Akola office will reach
                      out on{" "}
                      <span className="font-mono text-[#DFB791]">
                        +91 {normalizeIndianPhone(enqPhone)}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#DFB791] px-4 py-2.5 text-xs font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>{t.forms.sendFollowup}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEnqMessage}
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DFB791]/30 px-4 py-2.5 text-xs font-medium text-[#F6EFE6] hover:border-[#DFB791]"
                  >
                    {enqCopied ? (
                      <Check className="h-3.5 w-3.5 text-[#DFB791]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#DFB791]" />
                    )}
                    <span>{enqCopied ? t.forms.copied : t.forms.copyMessage}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEnqSubmitted(false);
                      setEnqPopupBlocked(false);
                    }}
                    className="rounded-[4px] border border-[#DFB791]/30 px-4 py-2.5 text-xs font-medium text-[#F6EFE6]/85 hover:border-[#DFB791]"
                  >
                    {t.forms.submitAnother}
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