import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { serviceAreaHref, serviceAreas } from "@/config/service-areas";
import type { AreaPage } from "@/content/areas/types";

// Neighbouring suburbs: their own page once published, otherwise their entry
// on the /service-areas hub.
export function AreaNearby({ page }: { page: AreaPage }) {
  const nearby = page.nearby
    .map((slug) => serviceAreas.find((area) => area.slug === slug))
    .filter((area) => area !== undefined);

  if (nearby.length === 0) return null;

  return (
    <section aria-labelledby="area-nearby-heading" className="bg-white pb-20 md:pb-28">
      <div className="mx-auto flex max-w-site flex-col gap-6 border-t border-primary/10 px-5 pt-10 md:flex-row md:items-baseline md:gap-10 md:px-10 lg:px-16">
        <h2 id="area-nearby-heading" className="shrink-0 font-display text-xl font-bold">
          Also near {page.name}
        </h2>
        <ul className="flex flex-1 flex-wrap gap-3">
          {nearby.map((area) => (
            <li key={area.slug}>
              <Link
                href={serviceAreaHref(area)}
                className="inline-flex h-11 items-center rounded-full border border-primary/15 px-5 font-semibold text-primary transition-colors hover:border-action hover:text-action"
              >
                {area.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/service-areas"
          className="inline-flex shrink-0 items-center gap-2 font-semibold text-action underline-offset-4 hover:underline"
        >
          All service areas
          <ArrowIcon className="size-4" />
        </Link>
      </div>
    </section>
  );
}
