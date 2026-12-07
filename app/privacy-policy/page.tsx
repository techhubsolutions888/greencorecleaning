import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import Content from "@/content/legal/privacy-policy.mdx";
import { breadcrumbJsonLd } from "@/lib/structured-data";

// Update this date whenever the policy text changes (shown under the title).
const LAST_UPDATED = { iso: "2026-12-07", label: "7 December 2026" };

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Green Core Cleaning collects, uses and protects your personal information when you visit our website, contact us or request a cleaning quote.",
  alternates: { canonical: "/privacy-policy" },
};

const linkClass = "font-medium text-action underline underline-offset-2 transition-colors hover:text-primary";

// The text lives in content/legal/privacy-policy.mdx and uses the blog's
// typography (mdx-components.tsx). Links are overridden here so email and phone
// links open in place, and only external websites open in a new tab.
function PolicyLink({ href = "", ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("/")) return <Link href={href} className={linkClass} {...props} />;
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={linkClass}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1">
      <JsonLd data={breadcrumbJsonLd([{ name: "Privacy Policy", path: "/privacy-policy" }])} />
      <article aria-labelledby="privacy-heading" className="bg-white pb-20 pt-32 md:pb-28 md:pt-40 lg:pt-44">
        <header className="mx-auto max-w-[42rem] px-5 md:px-0">
          <h1
            id="privacy-heading"
            className="text-[clamp(2.25rem,1.4rem+3vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.025em]"
          >
            Privacy Policy
          </h1>
          <p className="mt-5 text-[0.9375rem]">
            Last updated: <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.label}</time>
          </p>
        </header>

        <div className="mx-auto mt-6 max-w-[42rem] px-5 md:mt-8 md:px-0">
          <Content components={{ a: PolicyLink }} />
        </div>
      </article>
    </main>
  );
}
