import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { serviceHref, services } from "@/config/services";
import type { AreaPage } from "@/content/areas/types";

// The services that matter most in this suburb, each with its local angle.
// Full-width rows (name · why it fits here · link) rather than the hub's
// split layout, so the page doesn't repeat the same composition.
export function AreaLocalServices({ page }: { page: AreaPage }) {
  const items = page.services
    .map((item) => ({ ...item, service: services.find((service) => service.slug === item.service) }))
    .filter((item) => item.service);

  if (items.length === 0) return null;

  return (
    <section aria-labelledby="area-services-heading" className="bg-sky py-20 md:py-28">
      <div className="mx-auto max-w-site px-5 md:px-10 lg:px-16">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2
            id="area-services-heading"
            className="max-w-[20ch] text-balance text-[clamp(2rem,1.4rem+2vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.02em]"
          >
            Cleaning services in {page.name}
          </h2>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 font-semibold text-action underline-offset-4 hover:underline"
          >
            See all services
            <ArrowIcon className="size-4" />
          </Link>
        </div>

        <Reveal inView>
          <ul className="mt-12 border-b border-primary/15">
            {items.map(({ service, localAngle }) => (
              <li key={service!.slug} className="border-t border-primary/15">
                <Link
                  href={serviceHref(service!.slug)}
                  className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 py-8 md:grid-cols-12 md:items-baseline md:gap-x-8"
                >
                  <span className="font-display text-2xl font-bold text-primary transition-colors group-hover:text-action md:col-span-4">
                    {service!.name}
                  </span>
                  <ArrowIcon className="mt-2 size-5 text-action transition-transform group-hover:translate-x-1 md:order-last md:col-span-1 md:justify-self-end" />
                  <span className="col-span-2 max-w-[62ch] leading-[1.7] md:col-span-7">{localAngle}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
