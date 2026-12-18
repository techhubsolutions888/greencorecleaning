// About Us page content.
//
// `story` is based on the text supplied by the owners (Alejandra and Yhonn).
// Confirmed: brand name "Green Core Cleaning", family-owned, Hobart-based,
// over two years in business. "Property maintenance" was left out until its
// scope is confirmed. Never add invented facts.
//
// `principles` is real: each point restates something already confirmed
// elsewhere on the site (free quotes, the cleaning checklist, scheduling
// options, service areas).

import { formatAreaList } from "./service-areas";

export const about = {
  intro:
    "A local cleaning business in Hobart, set up to make getting your home cleaned simple: a clear quote, a clear checklist and a clean that fits your week.",

  story: {
    heading: "Our story",
    paragraphs: [
      "Green Core Cleaning is a family-owned and operated business based in Hobart, Tasmania. Run by Alejandra and Yhonn, it's built on hands-on experience and a shared vision for doing the job properly.",
      "For over two years, we've been cleaning family homes, Airbnb properties, commercial offices and construction sites. That work has taught us that every property, and every client, is different, so we approach each job with care rather than a one-size-fits-all routine.",
      "We believe trust is earned through consistent work and honest communication. Our goal is to build lasting relationships with our clients, so they can feel confident their property is in good hands.",
    ],
    signoff: "Your property, our commitment.",
    founderName: "Maria & Yhonn",
    founderRole: "Founders",
  },

  principles: [
    {
      title: "A quote for your property",
      text: "Every home is different, so we quote for yours, not a generic package. It's free and there's no obligation to book.",
      link: { label: "Get a free quote", href: "/#quote" },
    },
    {
      title: "You know what gets cleaned",
      text: "Our room-by-room checklist shows what a standard clean covers before we arrive. Anything extra, just ask.",
      link: { label: "See our checklist", href: "/#standards" },
    },
    {
      title: "Cleaning that fits your week",
      text: "Weekly, fortnightly, monthly, a one-off clean or turnovers between Airbnb guests. We work around your schedule.",
      link: { label: "Our services", href: "/#services" },
    },
    {
      title: "Local to Hobart",
      text: `We're a Hobart business, cleaning homes and properties in ${formatAreaList()}.`,
      link: { label: "Areas we cover", href: "/service-areas" },
    },
  ],
};
