import Link from "next/link";
import { QuoteLink } from "@/components/quote/QuoteLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { ServiceArea } from "@/config/service-areas";
import type { AreaPage } from "@/content/areas/types";

// Header of a suburb page, same editorial family as the /service-areas hub.
// Not animated: above-the-fold content should appear at once (better LCP).
export function AreaHeader({ page, area }: { page: AreaPage; area?: ServiceArea }) {
  return (
    <section aria-labelledby="area-heading" className="bg-white pb-12 pt-32 md:pb-16 md:pt-40 lg:pt-44">
      <div className="mx-auto max-w-site px-5 md:px-10 lg:px-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <li>
              <Link href="/service-areas" className="text-primary underline-offset-4 hover:underline">
                Service areas
              </Link>
            </li>
            <li aria-hidden="true" className="text-primary/40">
              /
            </li>
            <li aria-current="page" className="text-charcoal">
              {page.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1
            id="area-heading"
            className="text-balance text-[clamp(2.5rem,1.3rem+3.4vw,4.5rem)] font-extrabold leading-[1.03] tracking-[-0.03em] lg:col-span-7"
          >
            {page.h1}
          </h1>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[48ch] text-lg leading-[1.6]">{page.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <QuoteLink
                suburb={page.slug}
                trackLocation="areas_page"
                className="relative inline-flex h-14 items-center gap-2 overflow-hidden rounded-control bg-action px-8 text-[1.0625rem] font-semibold text-white shadow-soft before:absolute before:inset-0 before:bg-primary before:opacity-0 before:transition-opacity hover:before:opacity-20"
              >
                <span className="relative">Get my free quote</span>
                <ArrowIcon className="relative size-5" />
              </QuoteLink>
              <Link
                href={`/service-areas#${page.slug}`}
                className="inline-flex items-center gap-2 font-semibold text-action underline-offset-4 hover:underline"
              >
                See {page.name} on our map
                <ArrowIcon className="size-4" />
              </Link>
            </div>
            {area && <p className="mt-5 text-sm text-charcoal">{area.region}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
