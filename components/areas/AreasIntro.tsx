import { QuoteLink } from "@/components/quote/QuoteLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { serviceAreas } from "@/config/service-areas";

// Page header, same editorial family as /services and About. Not animated:
// above-the-fold content should appear at once (better LCP), and animating its
// transform while the web font loads can leave text unpainted in Chrome.
export function AreasIntro() {
  return (
    <section
      aria-labelledby="areas-page-heading"
      className="bg-white pb-12 pt-32 md:pb-16 md:pt-40 lg:pt-48"
    >
      <div className="mx-auto grid max-w-site grid-cols-1 gap-6 px-5 md:px-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:px-16">
        <h1
          id="areas-page-heading"
          className="text-[clamp(2.5rem,1.3rem+3.4vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] lg:col-span-7"
        >
          Areas we clean <span className="text-secondary">across Hobart</span>
        </h1>
        <div className="lg:col-span-5 lg:pb-2">
          <p className="max-w-[46ch] text-lg leading-[1.6] md:text-xl">
            We clean homes and properties in {serviceAreas.length} suburbs across
            Hobart, Kingborough and the Eastern Shore. Find yours below, or ask
            us about a suburb nearby.
          </p>
          <QuoteLink trackLocation="areas_page" className="relative mt-7 inline-flex h-14 items-center gap-2 overflow-hidden rounded-control bg-action px-8 text-[1.0625rem] font-semibold text-white shadow-soft before:absolute before:inset-0 before:bg-primary before:opacity-0 before:transition-opacity hover:before:opacity-20">
            <span className="relative">Get my free quote</span>
            <ArrowIcon className="relative size-5" />
          </QuoteLink>
        </div>
      </div>
    </section>
  );
}
