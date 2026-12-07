// Analytics settings. Google Tag Manager is the only tag loaded by the site;
// Google Analytics 4 (and any future tag) is configured inside GTM, never here.
//
// Tracking is OFF unless NEXT_PUBLIC_GTM_ID is set in the build environment
// (e.g. GTM-XXXXXXX). NEXT_PUBLIC_ values are fixed at build time, so on
// Hostinger the variable must exist before `npm run build`.

const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/;

/**
 * The GTM container ID, or null when tracking is disabled. A malformed value
 * also disables tracking: the ID is written into an inline script, so only the
 * exact GTM format is accepted.
 */
export const gtmId: string | null = (() => {
  const value = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  return value && GTM_ID_PATTERN.test(value) ? value : null;
})();

/**
 * Google Consent Mode v2 defaults, set before GTM loads.
 * Analytics only: advertising signals stay denied. A future consent banner
 * would keep these as the defaults and call gtag("consent", "update", …).
 * Pending privacy review before production activation.
 */
export const consentDefaults = {
  analytics_storage: "granted",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;
