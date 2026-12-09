import { NextResponse } from "next/server";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  project?: string;
  message?: string;
}

/**
 * Enquiry submission endpoint placeholder.
 * Configure GOOGLE_SHEETS_WEBHOOK_URL (Apps Script Web App) or ENQUIRY_WEBHOOK_URL
 * (Formspree / Resend / custom backend) in .env.local to forward leads automatically.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    if (!body.name || !body.phone || !body.message) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    const webhookUrl =
      process.env.GOOGLE_SHEETS_WEBHOOK_URL || process.env.ENQUIRY_WEBHOOK_URL;

    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...body,
          submittedAt: new Date().toISOString(),
          source: "bricksplaydevelopers-web",
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { ok: false, error: "Upstream enquiry webhook rejected payload." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "forwarded" });
    }

    // Placeholder mode when webhook env var is not yet configured
    return NextResponse.json({
      ok: true,
      mode: "placeholder",
      note: "Configure GOOGLE_SHEETS_WEBHOOK_URL or ENQUIRY_WEBHOOK_URL in .env.local to forward leads automatically.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
