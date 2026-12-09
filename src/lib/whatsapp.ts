import { siteConfig } from "@/lib/projects";

/**
 * Normalizes a phone string into digits and verifies a 10-digit Indian mobile number
 * (optionally prefixed with 91 or +91).
 */
export function normalizeIndianPhone(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianPhone(input: string): boolean {
  const ten = normalizeIndianPhone(input);
  return /^[6-9]\d{9}$/.test(ten);
}

/**
 * Formats E.164 WhatsApp number with +91 country code guaranteed (e.g. 919881022848).
 */
export function getWhatsAppNumberWithCountryCode(): string {
  const raw = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  if (raw.startsWith("91") && raw.length === 12) return raw;
  const ten = normalizeIndianPhone(raw);
  return `91${ten}`;
}

export function buildWhatsAppUrl(message: string): string {
  const num = getWhatsAppNumberWithCountryCode();
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export interface WhatsAppLaunchResult {
  url: string;
  blocked: boolean;
}

/**
 * Opens WhatsApp in a new tab and detects pop-up blocker responses so forms can render
 * an inline manual "Open WhatsApp" anchor + copy fallback when blocked.
 */
export function openWhatsAppWithFallback(message: string): WhatsAppLaunchResult {
  const url = buildWhatsAppUrl(message);
  if (typeof window === "undefined") {
    return { url, blocked: false };
  }
  try {
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    const blocked =
      !popup || popup.closed || typeof popup.closed === "undefined";
    return { url, blocked };
  } catch {
    return { url, blocked: true };
  }
}
