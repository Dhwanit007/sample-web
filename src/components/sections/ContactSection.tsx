"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import {
  AGENCY_CONFIG,
  BUDGET_OPTIONS,
  PROJECT_TYPE_OPTIONS,
} from "@/data/agency";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GlassSurface } from "@/components/ui/glass-surface";
import { SectionHeading } from "@/components/ui/section-heading";

interface FormState {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  details: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  company: "",
  projectType: PROJECT_TYPE_OPTIONS[0],
  budget: BUDGET_OPTIONS[1],
  details: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = React.useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = React.useState("");
  const [referenceId, setReferenceId] = React.useState("");

  React.useEffect(() => {
    const handlePreselect = (e: Event) => {
      const custom = e as CustomEvent<{ projectType?: string }>;
      if (custom.detail?.projectType) {
        setForm((prev) => ({
          ...prev,
          projectType: custom.detail.projectType ?? prev.projectType,
        }));
      }
    };
    window.addEventListener("strata:select-project-type", handlePreselect);
    return () =>
      window.removeEventListener("strata:select-project-type", handlePreselect);
  }, []);

  const validateClient = (data: FormState): FieldErrors => {
    const next: FieldErrors = {};
    if (data.name.trim().length < 2) {
      next.name = "Enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!data.projectType) {
      next.projectType = "Select a project type.";
    }
    if (!data.budget) {
      next.budget = "Select an estimated budget range.";
    }
    if (data.details.trim().length < 15) {
      next.details =
        "Share at least 15 characters about your project scope or goals.";
    }
    return next;
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clientErrors = validateClient(form);

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      setServerMessage("Please fix the highlighted fields before submitting.");
      trackEvent("contact_form_error", {
        label: "client_validation",
        location: "contact_form",
      });
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as {
        ok: boolean;
        message?: string;
        referenceId?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !result.ok) {
        setErrors(result.errors ?? {});
        setStatus("error");
        setServerMessage(
          result.message ?? "Submission failed. Please check your details."
        );
        trackEvent("contact_form_error", {
          label: "server_validation",
          location: "contact_form",
        });
        return;
      }

      setStatus("success");
      setReferenceId(result.referenceId ?? "STR-NEW");
      setServerMessage(
        result.message ?? "Inquiry received. We will reply within 1 business day."
      );
      trackEvent("contact_form_submit", {
        label: form.projectType,
        location: "contact_form",
        metadata: { budget: form.budget },
      });
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while sending inquiry. Please try again or email us directly."
      );
      trackEvent("contact_form_error", {
        label: "network_error",
        location: "contact_form",
      });
    }
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStatus("idle");
    setServerMessage("");
    setReferenceId("");
  };

  const inputBaseClass =
    "w-full rounded-xl border bg-[var(--bg-inset)] px-4 py-3 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] transition focus:outline-none focus:ring-2 focus:ring-sky-500/60";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative pb-24 pt-12 sm:pb-32 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Studio Contact Info */}
          <div className="space-y-8 lg:col-span-5">
            <SectionHeading
              headingId="contact-heading"
              eyebrow="Start a Conversation"
              title="Tell us what you are building."
              highlightWords={["building"]}
              description="Whether you need a greenfield SaaS platform, a custom flagship site, or backend architecture reinforcement, we scope directly with you."
            />

            <div className="space-y-3.5">
              <GlassSurface
                borderRadius={16}
                distortionScale={-120}
                blueOffset={12}
                greenOffset={5}
                contentClassName="flex items-start gap-3.5 p-4"
              >
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--accent-text)]" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                    Direct Email (Placeholder)
                  </p>
                  <a
                    href={`mailto:${AGENCY_CONFIG.contact.email}`}
                    className="mt-0.5 inline-block text-sm font-medium text-[var(--fg-primary)] transition hover:text-[var(--accent-text)]"
                  >
                    {AGENCY_CONFIG.contact.email}
                  </a>
                </div>
              </GlassSurface>

              <GlassSurface
                borderRadius={16}
                distortionScale={-120}
                blueOffset={12}
                greenOffset={5}
                contentClassName="flex items-start gap-3.5 p-4"
              >
                <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--accent-text)]" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                    Response Cadence
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[var(--fg-primary)]">
                    {AGENCY_CONFIG.contact.responseTime}
                  </p>
                </div>
              </GlassSurface>

              <GlassSurface
                borderRadius={16}
                distortionScale={-120}
                blueOffset={12}
                greenOffset={5}
                contentClassName="flex items-start gap-3.5 p-4"
              >
                <Globe className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--accent-text)]" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                    Delivery Model
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[var(--fg-primary)]">
                    {AGENCY_CONFIG.contact.location}
                  </p>
                </div>
              </GlassSurface>
            </div>
          </div>

          {/* Right Functional Glass Inquiry Form */}
          <div className="lg:col-span-7">
            <GlassSurface
              borderRadius={24}
              distortionScale={-160}
              blueOffset={18}
              greenOffset={8}
              saturation={1.6}
              contentClassName="p-6 sm:p-8 lg:p-10"
            >
              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6 py-8 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-3 py-1 font-mono text-xs text-[var(--accent-text)]">
                      Ref: {referenceId}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[var(--fg-primary)]">
                      Inquiry Received
                    </h3>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--fg-secondary)]">
                      {serverMessage}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 text-left text-xs text-[var(--fg-body)]">
                    <p className="font-mono uppercase tracking-wider text-[var(--fg-muted)]">
                      Submitted Summary
                    </p>
                    <p className="mt-2 text-[var(--fg-primary)]">
                      <span className="text-[var(--fg-body)]">Scope:</span>{" "}
                      {form.projectType} · {form.budget}
                    </p>
                    <p className="mt-1 text-[var(--fg-primary)]">
                      <span className="text-[var(--fg-body)]">Contact:</span>{" "}
                      {form.name} ({form.email})
                    </p>
                  </div>
                  <Button type="button" variant="glass" onClick={resetForm}>
                    Submit Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-[var(--fg-secondary)]"
                      >
                        Full Name <span className="text-[var(--accent-text)]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) =>
                          handleFieldChange("name", e.target.value)
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        placeholder="Alex Morgan"
                        className={cn(
                          inputBaseClass,
                          errors.name
                            ? "border-rose-500/60"
                            : "border-[var(--border-medium)] hover:border-[var(--border-strong)]"
                        )}
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs text-rose-600 dark:text-rose-300"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-[var(--fg-secondary)]"
                      >
                        Work Email <span className="text-[var(--accent-text)]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        placeholder="alex@company.com"
                        className={cn(
                          inputBaseClass,
                          errors.email
                            ? "border-rose-500/60"
                            : "border-[var(--border-medium)] hover:border-[var(--border-strong)]"
                        )}
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs text-rose-600 dark:text-rose-300"
                        >
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="mb-1.5 block text-xs font-medium text-[var(--fg-secondary)]"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={(e) =>
                          handleFieldChange("company", e.target.value)
                        }
                        placeholder="Optional"
                        className={cn(
                          inputBaseClass,
                          "border-[var(--border-medium)] hover:border-[var(--border-strong)]"
                        )}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-project-type"
                        className="mb-1.5 block text-xs font-medium text-[var(--fg-secondary)]"
                      >
                        Project Type <span className="text-[var(--accent-text)]">*</span>
                      </label>
                      <select
                        id="contact-project-type"
                        name="projectType"
                        value={form.projectType}
                        onChange={(e) =>
                          handleFieldChange("projectType", e.target.value)
                        }
                        aria-invalid={Boolean(errors.projectType)}
                        className="w-full rounded-xl border border-[var(--border-medium)] bg-[var(--bg-select)] px-4 py-3 text-sm text-[var(--fg-primary)] transition hover:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-sky-500/60"
                      >
                        {PROJECT_TYPE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Interactive Budget Selector Pills */}
                  <div>
                    <span className="mb-2 block text-xs font-medium text-[var(--fg-secondary)]">
                      Estimated Budget <span className="text-[var(--accent-text)]">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Estimated budget range"
                      className="flex flex-wrap gap-2"
                    >
                      {BUDGET_OPTIONS.map((option) => {
                        const selected = form.budget === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => handleFieldChange("budget", option)}
                            className={cn(
                              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                              selected
                                ? "border-[var(--accent-badge-border)] bg-[var(--accent-badge-bg)] text-[var(--accent-text)] shadow-[0_0_16px_rgba(56,189,248,0.18)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] text-[var(--fg-body)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                            )}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                    {errors.budget ? (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                        {errors.budget}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="mb-1.5 block text-xs font-medium text-[var(--fg-secondary)]"
                    >
                      Project Details <span className="text-[var(--accent-text)]">*</span>
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      rows={4}
                      required
                      value={form.details}
                      onChange={(e) =>
                        handleFieldChange("details", e.target.value)
                      }
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={
                        errors.details ? "contact-details-error" : undefined
                      }
                      placeholder="Share your product goals, target launch window, existing stack, or key integrations..."
                      className={cn(
                        inputBaseClass,
                        "resize-y",
                        errors.details
                          ? "border-rose-500/60"
                          : "border-[var(--border-medium)] hover:border-[var(--border-strong)]"
                      )}
                    />
                    {errors.details ? (
                      <p
                        id="contact-details-error"
                        className="mt-1.5 text-xs text-rose-600 dark:text-rose-300"
                      >
                        {errors.details}
                      </p>
                    ) : null}
                  </div>

                  {status === "error" && serverMessage ? (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-700 dark:text-rose-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-rose-500 dark:text-rose-300" />
                      <span>{serverMessage}</span>
                    </div>
                  ) : null}

                  <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <p className="text-xs text-[var(--fg-muted)]">
                      Integration-ready `/api/contact` handler · No spam, ever.
                    </p>
                    <Button
                      type="submit"
                      size="lg"
                      variant="primary"
                      disabled={status === "submitting"}
                      className="w-full sm:w-auto"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          Send Inquiry
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </GlassSurface>
          </div>
        </div>
      </div>
    </section>
  );
}
