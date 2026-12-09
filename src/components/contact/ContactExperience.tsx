"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Calendar,
  Check,
  Copy,
  ArrowUpRight,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import type { Project } from "@/types/project";
import { MediaFrame } from "@/components/shared/MediaFrame";
import { useLocale } from "@/components/providers/LocaleProvider";
import { getStatusLabel, siteConfig } from "@/lib/projects";
import { MOTION } from "@/lib/tokens";
import {
  buildWhatsAppUrl,
  isValidIndianPhone,
  normalizeIndianPhone,
  openWhatsAppWithFallback,
} from "@/lib/whatsapp";

const TIME_SLOTS = ["10:30 AM", "12:00 PM", "03:30 PM", "05:30 PM"];

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactExperience({ projects }: { projects: Project[] }) {
  const { t } = useLocale();
  // Enquiry Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [projectSlug, setProjectSlug] = useState(
    projects.find((p) => p.slug === "anandam-2")?.slug || projects[0]?.slug || "anandam-2"
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [enqFallback, setEnqFallback] = useState<{ url: string; text: string; blocked: boolean } | null>(null);
  const [visitFallback, setVisitFallback] = useState<{ url: string; text: string; blocked: boolean } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Site Visit Picker State
  const [visitProject, setVisitProject] = useState(
    projects.find((p) => p.slug === "anandam-2")?.name || projects[0]?.name || "Anandam-2"
  );
  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState(TIME_SLOTS[0]);
  const [visitName, setVisitName] = useState("");
  const [visitError, setVisitError] = useState("");

  // Sync optional ?project=slug query param cleanly without Suspense bailout
  useEffect(() => {
    const paramSlug = new URLSearchParams(window.location.search).get("project");
    if (!paramSlug) return;
    const match = projects.find((p) => p.slug === paramSlug);
    if (!match) return;
    const rafId = window.requestAnimationFrame(() => {
      setProjectSlug(match.slug);
      setVisitProject(match.name);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [projects]);

  const validateEnquiry = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = t.forms.errName;
    }
    if (!isValidIndianPhone(phone)) {
      nextErrors.phone = t.forms.errPhone;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.forms.errEmail;
    }
    if (message.trim().length < 5) {
      nextErrors.message = t.forms.errMessage;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEnquiry()) return;
    setSubmitting(true);
    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          project: selectedProjectObj?.name || projectSlug,
          message,
        }),
      });
    } catch {
      // Keep graceful client confirmation + WhatsApp handoff if offline
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const selectedProjectObj = projects.find((p) => p.slug === projectSlug);

  const copyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const openEnquiryWhatsApp = () => {
    const text = [
      "Hello Bricksplay Developers,",
      `Name: ${name}`,
      `Phone: +91 ${normalizeIndianPhone(phone)}`,
      email ? `Email: ${email}` : null,
      `Project: ${selectedProjectObj?.name || projectSlug}`,
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");
    const res = openWhatsAppWithFallback(text);
    setEnqFallback({ url: res.url, text, blocked: res.blocked });
  };

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitDate) {
      setVisitError(t.forms.errVisitDate);
      return;
    }
    setVisitError("");
    const text = [
      "Hello Bricksplay Developers, I would like to book a site visit:",
      `Project: ${visitProject}`,
      `Preferred Date: ${visitDate}`,
      `Preferred Time: ${visitTime}`,
      visitName.trim() ? `Visitor Name: ${visitName.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    const res = openWhatsAppWithFallback(text);
    setVisitFallback({ url: res.url, text, blocked: res.blocked });
  };

  return (
    <>
      {/* 1. Dark Hero with Large Direct Phone & WhatsApp Actions */}
      <section className="surface-dark brick-grid-subtle pt-28 pb-12 md:pt-34 md:pb-16">
        <div className="site-container space-y-10">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#DFB791]">
              Booking Desk — Akola, Maharashtra
            </p>
            <h1 className="type-display text-[#F6EFE6]">
              Talk with us directly.
            </h1>
            <p className="type-body text-[#F6EFE6]/78">
              Visit our Jatharpeth Road office, call {siteConfig.contact.person}{" "}
              for unit availability and floor plans, or schedule a site walk in
              Akola.
            </p>
          </div>

          {/* Large Direct Action Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <a
              href={`tel:+91${normalizeIndianPhone(siteConfig.contact.phones[0])}`}
              className="group flex flex-col justify-between rounded-[6px] border border-[#DFB791]/30 bg-[#2A2625] p-6 transition-colors hover:border-[#DFB791]"
            >
              <div className="flex items-center justify-between">
                <span className="font-sans font-medium text-xs text-[#DFB791]">
                  Primary Booking Line
                </span>
                <Phone className="h-5 w-5 text-[#DFB791]" aria-hidden="true" />
              </div>
              <div className="mt-6 space-y-1">
                <p className="font-display text-3xl text-[#F6EFE6] group-hover:text-[#DFB791] transition-colors">
                  +91 {siteConfig.contact.phones[0]}
                </p>
                <p className="text-xs text-[#F6EFE6]/80">
                  {siteConfig.contact.person} • Alt: +91{" "}
                  {siteConfig.contact.phones[1]}
                </p>
              </div>
            </a>

            <a
              href={buildWhatsAppUrl("Hello Bricksplay Developers, I would like to enquire about residential apartments in Akola.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[6px] border border-[#DFB791]/40 bg-[#DFB791] p-6 text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
            >
              <div className="flex items-center justify-between">
                <span className="font-sans font-medium text-xs">
                  Instant Messaging
                </span>
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-6 space-y-1">
                <p className="font-display text-3xl font-medium">
                  WhatsApp Desk
                </p>
                <p className="text-xs opacity-80">
                  Brochures, floor plates &amp; quick questions
                </p>
              </div>
            </a>

            <div className="flex flex-col justify-between rounded-[6px] border border-[#DFB791]/20 bg-[#2A2625]/70 p-6">
              <div className="flex items-center justify-between">
                <span className="font-sans font-medium text-xs text-[#B98760]">
                  Office &amp; Hours
                </span>
                <Clock className="h-5 w-5 text-[#DFB791]" aria-hidden="true" />
              </div>
              <div className="mt-6 space-y-1.5 text-sm text-[#F6EFE6]/85">
                <p>{siteConfig.company.officeAddress}</p>
                <p className="font-mono text-xs text-[#DFB791]">
                  {siteConfig.contact.officeHours}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="brick-strip-divider" aria-hidden="true" />

      {/* 2. Light — Validated Enquiry Form + Site Visit Date/Time Picker */}
      <section id="enquire" className="surface-light py-12 md:py-16">
        <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Validated Enquiry Form */}
          <div className="lg:col-span-7 rounded-[6px] border border-[#424041]/20 bg-[#EFE5D8] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="enquiry-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: MOTION.duration.base,
                    ease: MOTION.ease.outExpo,
                  }}
                  className="flex min-h-[380px] flex-col items-center justify-center space-y-5 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                      delay: 0.08,
                    }}
                    className="flex h-16 w-16 rotate-45 items-center justify-center rounded-[4px] bg-[#1F1C1B] text-[#DFB791]"
                  >
                    <Check className="-rotate-45 h-7 w-7" aria-hidden="true" />
                  </motion.div>

                  <div className="space-y-2 max-w-md">
                    <h2 className="type-h2 text-[#1F1C1B]">Enquiry Ready</h2>
                    <p className="type-small text-[#424041]">
                      Thank you, <strong>{name}</strong>. Your enquiry for{" "}
                      <strong>
                        {selectedProjectObj?.name || projectSlug}
                      </strong>{" "}
                      is validated. Send directly via WhatsApp for immediate
                      response from {siteConfig.contact.person}, or call{" "}
                      {siteConfig.contact.phones[0]}.
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={openEnquiryWhatsApp}
                      className="inline-flex items-center gap-2 rounded-[4px] bg-[#1F1C1B] px-5 py-3 text-sm font-semibold text-[#DFB791] hover:bg-[#424041]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send on WhatsApp Now</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setEnqFallback(null);
                        setName("");
                        setPhone("");
                        setEmail("");
                        setMessage("");
                      }}
                      className="inline-flex items-center gap-2 rounded-[4px] border border-[#424041]/30 px-4 py-3 text-sm font-medium text-[#1F1C1B] hover:border-[#824926]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>New Enquiry</span>
                    </button>
                  </div>

                  {enqFallback && (
                    <div className="mt-3 w-full max-w-md rounded-[4px] border border-[#824926]/35 bg-[#F6EFE6] p-4 text-left space-y-2.5">
                      <p className="text-xs font-medium text-[#824926]">
                        {enqFallback.blocked
                          ? t.forms.popupBlockedHint
                          : "Direct WhatsApp link ready:"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={enqFallback.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#1F1C1B] px-3.5 py-2 text-xs font-semibold text-[#DFB791]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.forms.openWhatsappNow}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => copyMessage("enq", enqFallback.text)}
                          className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#424041]/30 px-3 py-2 text-xs font-semibold text-[#1F1C1B]"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copiedId === "enq" ? t.forms.copied : t.forms.copyMessage}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.form
                  key="enquiry-form"
                  onSubmit={handleEnquirySubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5"
                >
                  <div className="space-y-1.5 border-b border-[#424041]/15 pb-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#824926]">
                      Project Enquiry
                    </p>
                    <h2 className="type-h2 text-[#1F1C1B]">
                      Request floor plans or pricing
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block font-sans font-medium text-xs text-[#424041]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-[4px] border border-[#424041]/28 bg-[#F6EFE6] px-3.5 py-2.5 text-sm text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="text-xs font-medium text-[#824926]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block font-sans font-medium text-xs text-[#424041]"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit number"
                        className="w-full rounded-[4px] border border-[#424041]/28 bg-[#F6EFE6] px-3.5 py-2.5 text-sm text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="text-xs font-medium text-[#824926]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block font-sans font-medium text-xs text-[#424041]"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-[4px] border border-[#424041]/28 bg-[#F6EFE6] px-3.5 py-2.5 text-sm text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs font-medium text-[#824926]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-project"
                        className="block font-sans font-medium text-xs text-[#424041]"
                      >
                        Project *
                      </label>
                      <select
                        id="contact-project"
                        value={projectSlug}
                        onChange={(e) => setProjectSlug(e.target.value)}
                        className="w-full rounded-[4px] border border-[#424041]/28 bg-[#F6EFE6] px-3.5 py-2.5 text-sm text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
                      >
                        {projects.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {p.name} ({getStatusLabel(p.status)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block font-sans font-medium text-xs text-[#424041]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred configuration (2BHK / 3BHK), budget, or questions..."
                      className="w-full rounded-[4px] border border-[#424041]/28 bg-[#F6EFE6] px-3.5 py-2.5 text-sm text-[#1F1C1B] focus:border-[#A6623A] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="text-xs font-medium text-[#824926]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center rounded-[4px] bg-[#1F1C1B] px-6 py-3.5 text-sm font-semibold text-[#DFB791] transition-colors hover:bg-[#424041] disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Submit Enquiry"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Book a Site Visit Date & Time Picker */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleBookVisit}
              className="rounded-[6px] border border-[#DFB791]/25 bg-[#1F1C1B] p-6 sm:p-8 text-[#F6EFE6] space-y-5"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#DFB791]/18 pb-4">
                <div>
                  <p className="font-sans font-medium text-xs text-[#DFB791]">
                    Walkthrough Scheduler
                  </p>
                  <h2 className="mt-1 type-h3 text-[#F6EFE6]">
                    Book a site visit
                  </h2>
                </div>
                <Calendar className="h-5 w-5 text-[#DFB791]" aria-hidden="true" />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="visit-project-select"
                  className="block font-sans font-medium text-xs text-[#DFB791]"
                >
                  Site to Visit
                </label>
                <select
                  id="visit-project-select"
                  value={visitProject}
                  onChange={(e) => setVisitProject(e.target.value)}
                  className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] focus:border-[#DFB791] focus:outline-none"
                >
                  {projects.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name} ({getStatusLabel(p.status)})
                    </option>
                  ))}
                  <option value="Bricksplay Office (Jatharpeth Road)">
                    Bricksplay Office — Jatharpeth Road
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="visit-date"
                  className="block font-sans font-medium text-xs text-[#DFB791]"
                >
                  Preferred Date *
                </label>
                <input
                  id="visit-date"
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] focus:border-[#DFB791] focus:outline-none"
                />
                {visitError && (
                  <p className="text-xs text-[#DFB791]">{visitError}</p>
                )}
              </div>

              <div className="space-y-2">
                <span className="block font-sans font-medium text-xs text-[#DFB791]">
                  Preferred Time Slot
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = visitTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setVisitTime(slot)}
                        className={[
                          "min-h-[44px] rounded-[4px] py-2 font-mono text-xs transition-colors",
                          active
                            ? "bg-[#DFB791] font-semibold text-[#1F1C1B]"
                            : "border border-[#DFB791]/25 text-[#F6EFE6]/80 hover:border-[#DFB791]",
                        ].join(" ")}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="visit-visitor-name"
                  className="block font-sans font-medium text-xs text-[#DFB791]"
                >
                  Your Name (Optional)
                </label>
                <input
                  id="visit-visitor-name"
                  type="text"
                  value={visitName}
                  onChange={(e) => setVisitName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-[4px] border border-[#DFB791]/25 bg-[#2A2625] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/40 focus:border-[#DFB791] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#DFB791] px-5 py-3.5 text-sm font-semibold text-[#1F1C1B] transition-colors hover:bg-[#B98760]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Confirm Visit on WhatsApp</span>
              </button>

              {visitFallback && (
                <div className="rounded-[4px] border border-[#DFB791]/35 bg-[#2A2625] p-4 space-y-2.5">
                  <p className="text-xs text-[#DFB791]">
                    {visitFallback.blocked
                      ? t.forms.popupBlockedHint
                      : "Site visit WhatsApp link ready:"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={visitFallback.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DFB791] px-3.5 py-2 text-xs font-semibold text-[#1F1C1B]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.forms.openWhatsappNow}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyMessage("visit", visitFallback.text)}
                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DFB791]/35 px-3 py-2 text-xs font-semibold text-[#F6EFE6]"
                    >
                      <Copy className="h-3.5 w-3.5 text-[#DFB791]" aria-hidden="true" />
                      <span>{copiedId === "visit" ? t.forms.copied : t.forms.copyMessage}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 3. Dark — Akola Office Map */}
      <section className="surface-dark py-12 md:py-16">
        <div className="site-container space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-[#B98760]">
                Office Location
              </p>
              <h2 className="type-h2 text-[#F6EFE6]">
                Jatharpeth Road, Rautwadi, Akola
              </h2>
              <p className="flex items-center gap-2 text-sm text-[#F6EFE6]/78">
                <MapPin className="h-4 w-4 text-[#DFB791]" aria-hidden="true" />
                <span>{siteConfig.company.officeAddress}</span>
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Jatharpeth+Road+Rautwadi+Akola+Maharashtra+444005"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DFB791]/35 px-4 py-2.5 font-mono text-xs text-[#DFB791] transition-colors hover:bg-[#DFB791] hover:text-[#1F1C1B]"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 overflow-hidden rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]">
              <MediaFrame
                slotId="CONTACT-OFFICE-01"
                asset={{
                  slotId: "CONTACT-OFFICE-01",
                  src: null,
                  realSrc: "/images/contact/akola-office.jpg",
                  sampleSrc: "/images/stock/office/meeting-room.webp",
                  alt: "Bricksplay Developers Akola booking desk & client consultation room",
                  placeholderLabel: "Akola office consultation room",
                  isStandIn: true,
                }}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[3/2] h-full w-full"
              />
            </div>

            <div className="lg:col-span-7 brick-chamfer overflow-hidden rounded-[6px] border border-[#DFB791]/25 bg-[#2A2625]">
              <iframe
                title="Bricksplay Developers Office — Jatharpeth Road, Rautwadi, Akola 444005"
                src="https://maps.google.com/maps?q=Jatharpeth+Road,+Rautwadi,+Akola,+Maharashtra+444005&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full border-0 grayscale-[25%] contrast-[1.05] md:h-full md:min-h-[360px]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
