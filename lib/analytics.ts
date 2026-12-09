// The site's only way to send events to Google Tag Manager (window.dataLayer).
// GA4 itself is configured inside GTM (see config/analytics.ts); this file
// never loads a tag.
//
// Two kinds of measurement:
// 1. Confirmed leads (generate_lead) are pushed from code with trackLead(),
//    only after the server confirms a genuine submission was delivered.
// 2. Commercial link clicks (WhatsApp, phone, email, quote buttons) are NOT
//    pushed from code. Elements carry data-track attributes (trackClick()) and
//    a GTM click trigger reads them, so each click is counted exactly once.
//
// Privacy: only values from fixed allowlists are sent. Never add names,
// emails, phone numbers, addresses, messages or any free text.
//
// Safe everywhere: on the server, when GTM isn't configured, or if anything
// throws, the helpers do nothing and the website keeps working.

import { gtmId } from "@/config/analytics";
import { services } from "@/config/services";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// --- Pushed events -----------------------------------------------------------

export const FORM_TYPES = ["quote", "contact"] as const;
export type FormType = (typeof FORM_TYPES)[number];

type EventParams = {
  generate_lead: { form_type: FormType; service?: string };
};
export type AnalyticsEvent = keyof EventParams;

const serviceSlugs = new Set(services.map((service) => service.slug));

type ParamRule = { required: boolean; isValid: (value: unknown) => boolean };

/** Every parameter each event may carry, and what counts as a valid value. */
const allowlist: { [E in AnalyticsEvent]: Record<keyof EventParams[E], ParamRule> } = {
  generate_lead: {
    form_type: { required: true, isValid: (value) => FORM_TYPES.includes(value as FormType) },
    service: { required: false, isValid: (value) => typeof value === "string" && serviceSlugs.has(value) },
  },
};

function reject(event: string, reason: string) {
  if (process.env.NODE_ENV !== "production") console.warn(`[analytics] ${event} not sent: ${reason}`);
  return false;
}

/**
 * Pushes an approved event to the dataLayer. The whole event is dropped
 * (never partly sent) if a parameter is unknown, invalid or missing.
 * Returns whether the event was pushed.
 */
export function trackEvent<E extends AnalyticsEvent>(event: E, params: EventParams[E]): boolean {
  if (!gtmId || typeof window === "undefined") return false;

  try {
    const rules: Record<string, ParamRule> | undefined = allowlist[event];
    if (!rules) return reject(event, "unknown event");

    const values: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(params ?? {})) {
      if (value === undefined) continue;
      const rule = rules[key];
      if (!rule) return reject(event, `unexpected parameter "${key}"`);
      if (!rule.isValid(value)) return reject(event, `invalid value for "${key}"`);
      values[key] = value;
    }
    for (const [key, rule] of Object.entries(rules)) {
      if (rule.required && !(key in values)) return reject(event, `missing "${key}"`);
    }

    // GTM keeps every key ever pushed. Clearing this event's keys first stops a
    // value from an earlier event (e.g. a quote's service) leaking into this one.
    const cleared = Object.fromEntries(Object.keys(rules).map((key) => [key, undefined]));
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...cleared, ...values });
    return true;
  } catch {
    return false;
  }
}

// Lead IDs already counted in this browser tab. Re-renders, React Strict Mode
// and effects running twice all reuse the same ID, so they can't double count.
const trackedLeads = new Set<string>();

/**
 * Records one confirmed lead. `leadId` comes from the server and only exists
 * when a genuine submission was delivered; each new submission gets a new ID.
 */
export function trackLead(leadId: string, params: EventParams["generate_lead"]) {
  if (!leadId || trackedLeads.has(leadId)) return;
  trackedLeads.add(leadId);
  trackEvent("generate_lead", params);
}

// --- Click tracking attributes (measured by GTM) ------------------------------

export const CLICK_EVENTS = ["whatsapp_click", "click_to_call", "email_click", "quote_cta_click"] as const;
export type ClickEvent = (typeof CLICK_EVENTS)[number];

/** Where on the site the clicked element sits. The page itself is in GA4's page_location. */
export const TRACK_LOCATIONS = [
  "floating_button",
  "hero",
  "home_services",
  "home_standards",
  "home_faq",
  "footer",
  "cta_band",
  "contact_page",
  "services_page",
  "areas_page",
  "about_page",
  "projects_page",
  "blog_post",
  "not_found_page",
] as const;
export type TrackLocation = (typeof TRACK_LOCATIONS)[number];

/** Spread onto a link or button: <a {...trackClick("click_to_call", "contact_page")}> */
export function trackClick(event: ClickEvent, location: TrackLocation) {
  return { "data-track": event, "data-track-location": location } as const;
}
