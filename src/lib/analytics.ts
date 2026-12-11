export type AnalyticsEventName =
  | "cta_click"
  | "nav_click"
  | "service_select"
  | "project_inspect"
  | "process_step_select"
  | "contact_form_submit"
  | "contact_form_error";

export interface AnalyticsPayload {
  label?: string;
  location?: string;
  metadata?: Record<string, string | number | boolean>;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Lightweight, integration-ready analytics dispatcher.
 * Emits browser CustomEvents and pushes to window.dataLayer if GTM/GA4 is mounted.
 */
export function trackEvent(
  event: AnalyticsEventName,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === "undefined") return;

  const detail = {
    event,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  window.dispatchEvent(new CustomEvent("strata:analytics", { detail }));

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(detail);
  }
}
