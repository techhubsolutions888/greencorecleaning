import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { AreaPage } from "@/content/areas/types";
import { SuburbMap } from "./SuburbMap";

// What the suburb is like, beside a close-up map of it. A paragraph that
// opens with a short lead ("Short-stay hosts. …") shows the lead as a
// subheading, so the list scans by audience.
function splitLead(paragraph: string) {
  const match = paragraph.match(/^([^.]{3,48})\.\s+([\s\S]+)$/);
  if (!match || match[1].split(" ").length > 6) return { lead: null, body: paragraph };
  return { lead: match[1], body: match[2] };
}

export function AreaLocalContext({ page }: { page: AreaPage }) {
  const map = SuburbMap({ name: page.name });

  return (
    <section aria-labelledby="area-context-heading" className="bg-white pb-20 pt-8 md:pb-28 md:pt-12">
      <div className="mx-auto grid max-w-site grid-cols-1 gap-x-8 gap-y-10 px-5 md:px-10 lg:grid-cols-12 lg:px-16">
        <h2
          id="area-context-heading"
          className="text-balance text-[clamp(2rem,1.4rem+2vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.02em] lg:col-span-6 lg:col-start-7 lg:row-start-1"
        >
          {page.localContext.heading}
        </h2>

        {map && (
          <figure className="lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:self-start lg:sticky lg:top-28">
            <div className="aspect-[4/5] max-h-[34rem] w-full overflow-hidden rounded-media bg-water shadow-soft sm:aspect-[16/10] lg:aspect-[4/5]">
              {map}
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <Link
                href={`/service-areas#${page.slug}`}
                className="inline-flex items-center gap-2 font-semibold text-action underline-offset-4 hover:underline"
              >
                View all our suburbs on the map
                <ArrowIcon className="size-4" />
              </Link>
              <span className="text-xs text-charcoal [&_a]:underline">
                Map data ©{" "}
                <a href="https://www.openstreetmap.org/copyright" rel="noopener" target="_blank">
                  OpenStreetMap contributors
                </a>
              </span>
            </figcaption>
          </figure>
        )}

        <Reveal inView className={map ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-8"}>
          <ul className="border-b border-primary/10">
            {page.localContext.paragraphs.map((paragraph) => {
              const { lead, body } = splitLead(paragraph);
              return (
                <li key={paragraph} className="border-t border-primary/10 py-7">
                  {lead && <h3 className="font-display text-xl font-bold text-primary">{lead}</h3>}
                  <p className={`max-w-[62ch] leading-[1.7] ${lead ? "mt-2" : ""}`}>{body}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
