import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AreaHeader } from "@/components/areas/AreaHeader";
import { AreaLocalContext } from "@/components/areas/AreaLocalContext";
import { AreaLocalServices } from "@/components/areas/AreaLocalServices";
import { AreaNearby } from "@/components/areas/AreaNearby";
import { CtaBand } from "@/components/layout/CtaBand";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { serviceAreas } from "@/config/service-areas";
import { areaPages, getAreaPage } from "@/content/areas";
import { isPublishable } from "@/content/areas/types";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

// One local landing page per suburb, built from content/areas/<slug>.ts.
//
// In production only published pages exist (no owner points left to confirm);
// drafts 404 and stay out of the sitemap. In development (npm run dev) drafts
// are viewable too, with a banner listing what's still to confirm, so the
// owner can review a page before publishing it.
const showDrafts = process.env.NODE_ENV !== "production";

// Every registered page is prerendered; in production a draft renders as a 404
// (findPage below). Cache Components requires at least one result, so with no
// pages at all a placeholder slug is returned, which also 404s.
export function generateStaticParams() {
  const slugs = areaPages.map((page) => ({ slug: page.slug }));
  return slugs.length > 0 ? slugs : [{ slug: "_none" }];
}

function findPage(slug: string) {
  const page = getAreaPage(slug);
  if (!page || (!showDrafts && !isPublishable(page))) return undefined;
  return page;
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[slug]">): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  return {
    // The title already ends with the brand, so skip the layout's template.
    title: { absolute: page.seo.title },
    description: page.seo.description,
    alternates: { canonical: `/service-areas/${page.slug}` },
    openGraph: { title: page.seo.title, description: page.seo.description },
    robots: isPublishable(page) ? undefined : { index: false, follow: false },
  };
}

// This page lives on search traffic, so its HTML must arrive complete and
// visible (no streamed swap). It reads the slug outside <Suspense>, which
// Next.js flags for instant navigation; we opt out of the instant shell
// instead. Every suburb is prerendered, so client navigation stays fast.
export const instant = false;

export default async function AreaPageRoute({ params }: PageProps<"/service-areas/[slug]">) {
  const page = findPage((await params).slug);
  if (!page) notFound();

  const area = serviceAreas.find((item) => item.slug === page.slug);
  const published = isPublishable(page);

  return (
    <main className="flex-1">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Service Areas", path: "/service-areas" },
            { name: page.name, path: `/service-areas/${page.slug}` },
          ]),
          // FAQ rich results only once the owner has confirmed the answers.
          ...(published
            ? [faqJsonLd(page.faqs.map((faq) => ({ id: faq.question, ...faq, confirmed: true })))]
            : []),
        ]}
      />

      {!published && (
        <aside className="fixed inset-x-0 bottom-0 z-50 max-h-[40vh] overflow-y-auto bg-primary px-5 py-4 text-sm text-white md:px-10">
          <p className="font-bold">Draft — only visible in development. Still to confirm before publishing:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {page.ownerToConfirm.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      )}

      <AreaHeader page={page} area={area} />
      <AreaLocalContext page={page} />
      <AreaLocalServices page={page} />

      <section aria-labelledby="area-faq-heading" className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-12 lg:items-start lg:gap-8 lg:px-16">
          <h2
            id="area-faq-heading"
            className="text-balance text-[clamp(2rem,1.4rem+2vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.02em] lg:col-span-5 lg:pr-10"
          >
            {page.name} cleaning questions
          </h2>
          <Reveal inView className="min-w-0 lg:col-span-7">
            <FaqAccordion items={page.faqs} />
          </Reveal>
        </div>
      </section>

      <AreaNearby page={page} />

      <CtaBand
        heading={`Get a quote for your ${page.name} property`}
        text="Tell us about the property and what it needs, and we'll send you a free, tailored quote. There's no obligation to book."
        suburb={page.slug}
      />
    </main>
  );
}
