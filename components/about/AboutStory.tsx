import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { about } from "@/config/about";
// TODO: replace with the founders' portrait (Alejandra and Yhonn) when it arrives.
import storyPhoto from "@/public/images/projects/diningroom/diningroom-house-cleaning.webp";

// The founders' story: portrait beside the text (content in config/about.ts).
export function AboutStory() {
  const { story } = about;

  return (
    <section aria-labelledby="story-heading" className="bg-white pb-20 md:pb-28 lg:pb-32">
      <div className="mx-auto grid max-w-site grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-16">
        <Reveal inView className="min-w-0 lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-media">
            <Image
              src={storyPhoto}
              alt="Tidy dining area and kitchen in a short-stay apartment cleaned by Green Core Cleaning"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </Reveal>

        <Reveal inView delay={0.1} className="min-w-0 lg:col-span-6 lg:col-start-7">
          <h2
            id="story-heading"
            className="text-[clamp(2rem,1.4rem+2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.02em]"
          >
            {story.heading}
          </h2>
          <div className="mt-6 grid max-w-[60ch] gap-5 text-lg leading-[1.7]">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 border-t border-primary/10 pt-6">
            <span className="mb-3 block text-lg italic text-primary">{story.signoff}</span>
            <span className="block font-display text-xl font-bold text-primary">{story.founderName}</span>
            <span className="text-charcoal">{story.founderRole}, Green Core Cleaning</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
