import Script from "next/script";
import { consentDefaults, gtmId } from "@/config/analytics";

// Loads Google Tag Manager once per document (rendered by app/layout.tsx; the
// root layout never remounts on client-side navigation, and the Script id
// stops Next.js from injecting it twice). Renders nothing when NEXT_PUBLIC_GTM_ID
// is missing, so development and staging make no requests to Google.
//
// One inline script, in a fixed order:
// 1. create window.dataLayer (keeping anything already queued);
// 2. set the Consent Mode defaults, so they exist before any tag can fire;
// 3. load gtm.js.
//
// Page views are not sent from here: GA4 inside GTM records them, including
// client-side navigations (history changes). Nothing personal is pushed.
// Server Component: it ships no React code to the browser.
export function GoogleTagManager() {
  if (!gtmId) return null;

  const init = `
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag("consent", "default", ${JSON.stringify(consentDefaults)});
window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
(function (d) {
  var s = d.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=" + ${JSON.stringify(encodeURIComponent(gtmId))};
  d.head.appendChild(s);
})(document);
`;
// here

  return (
    <Script id="gtm-init" strategy="afterInteractive">
      {init}
    </Script>
  );
}
