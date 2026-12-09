import Link from "next/link";
import { HobartMap } from "@/components/home/HobartMap";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { CheckBadge } from "@/components/ui/CheckBadge";
import { business } from "@/config/business";
import { areasByRegion, serviceRegions } from "@/config/service-areas";
import { trackClick } from "@/lib/analytics";

// The full list of serviced suburbs, grouped by region, in a card over the
// same map as the homepage. Each suburb has an id, so links elsewhere on the
// site (serviceAreaHref) land on its entry. A suburb only becomes a link once
// it has its own page.
export function AreasByRegion() {
  return (
    <section
      aria-labelledby="areas-list-heading"
      className="relative isolate overflow-hidden bg-water xl:flex xl:min-h-[44rem] xl:items-center"
    >
      <div className="relative aspect-[4/3] max-h-[28rem] w-full sm:aspect-[16/9] xl:absolute xl:inset-0 xl:aspect-auto xl:max-h-none">
        <HobartMap />
      </div>

      {/* On desktop this layer spans the whole map; it ignores the pointer so
          clicks reach the pins, and only the card takes them back. */}
      <div className="relative mx-auto w-full max-w-site px-5 pb-16 md:px-10 lg:px-16 xl:pointer-events-none xl:flex xl:justify-end xl:py-20">
        <Reveal inView className="-mt-6 xl:pointer-events-auto xl:mt-0">
          <div className="rounded-card bg-white p-7 shadow-soft sm:mx-auto sm:max-w-xl sm:p-9 xl:mx-0 xl:w-[26rem]">
            <h2
              id="areas-list-heading"
              className="text-[clamp(2rem,1.4rem+2vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.02em]"
            >
              Suburbs we cover
            </h2>

            <div className="mt-7 space-y-7">
              {serviceRegions.map((region) => (
                <div key={region}>
                  <h3 className="border-b border-primary/10 pb-2.5 text-lg font-bold">{region}</h3>
                  <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {areasByRegion(region).map((area) => (
                      <li
                        key={area.slug}
                        id={area.slug}
                        className="flex scroll-mt-28 items-center gap-2.5 font-semibold text-primary"
                      >
                        <CheckBadge />
                        {area.hasPage ? (
                          <Link
                            href={`/service-areas/${area.slug}`}
                            className="underline-offset-4 transition-colors hover:text-action hover:underline"
                          >
                            {area.name}
                          </Link>
                        ) : (
                          area.name
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-primary/10 pt-6">
              <h3 className="text-lg font-bold">Outside these suburbs?</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-[1.6]">
                We may still be able to help. Get in touch and we&apos;ll let
                you know.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-semibold text-action underline-offset-4 hover:underline"
                >
                  Contact us
                  <ArrowIcon className="size-4" />
                </Link>
                {business.whatsapp && (
                  <a
                    href={`https://wa.me/${business.whatsapp}`}
                    {...trackClick("whatsapp_click", "areas_page")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-action underline-offset-4 hover:underline"
                  >
                    Message us on WhatsApp
                    <ArrowIcon className="size-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <p className="absolute bottom-3 left-5 text-xs text-charcoal md:left-10 lg:left-16 [&_a]:underline">
        Map data ©{" "}
        <a href="https://www.openstreetmap.org/copyright" rel="noopener" target="_blank">
          OpenStreetMap contributors
        </a>
      </p>
    </section>
  );
}
