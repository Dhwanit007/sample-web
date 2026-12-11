import { NextResponse } from "next/server";

interface ContactSubmission {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget: string;
  details: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePayload(body: unknown): {
  valid: boolean;
  errors?: Record<string, string>;
  data?: ContactSubmission;
} {
  if (!body || typeof body !== "object") {
    return { valid: false, errors: { form: "Invalid request payload." } };
  }

  const record = body as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const company =
    typeof record.company === "string" ? record.company.trim() : "";
  const projectType =
    typeof record.projectType === "string" ? record.projectType.trim() : "";
  const budget = typeof record.budget === "string" ? record.budget.trim() : "";
  const details =
    typeof record.details === "string" ? record.details.trim() : "";

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid work email address.";
  }
  if (!projectType) {
    errors.projectType = "Please select a project type.";
  }
  if (!budget) {
    errors.budget = "Please select an estimated budget range.";
  }
  if (details.length < 15) {
    errors.details =
      "Please share a brief overview of your goals (at least 15 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: { name, email, company, projectType, budget, details },
  };
}

/**
 * Integration-ready contact inquiry endpoint.
 * Wire your preferred email provider (Resend/Postmark) or CRM webhook below.
 */
export async function POST(request: Request) {
  try {
    const json: unknown = await request.json();
    const validation = validatePayload(json);

    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields.",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const referenceId = `STR-${Math.random()
      .toString(36)
      .slice(2, 8)
      .toUpperCase()}`;

    // Ready for downstream delivery:
    // await sendToSlackOrEmail(validation.data, referenceId);

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        message:
          "Inquiry received. Our engineering leads will follow up within 1 business day.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process submission. Please email us directly.",
      },
      { status: 500 }
    );
  }
}
