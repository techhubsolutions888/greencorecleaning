import type { AreaPage } from "./types";

// Structure C (who we clean for) · intro type 5 (who it's for).
// Draft until ownerToConfirm is empty.
const sandyBay: AreaPage = {
  slug: "sandy-bay",
  name: "Sandy Bay",

  seo: {
    title: "Cleaning Services Sandy Bay | Green Core Cleaning",
    description:
      "Home, end of lease and Airbnb cleaning in Sandy Bay, from rentals near the UTAS campus to family homes by the beach. Get a free, no-obligation quote.",
    primaryKeyword: "cleaning services Sandy Bay",
    secondaryKeywords: [
      "cleaners Sandy Bay",
      "end of lease cleaning Sandy Bay",
      "house cleaning Sandy Bay",
      "Airbnb cleaning Sandy Bay",
    ],
  },

  h1: "Home cleaning for Sandy Bay rentals, family homes and short stays",

  intro:
    "Sandy Bay has a bit of everything: rentals within walking distance of the University of Tasmania, family homes a few streets from Long Beach, older unit blocks off Sandy Bay Road and short-stay apartments near Wrest Point. Our cleaning services in Sandy Bay start with who lives in the home and why it needs a clean, so every quote is built around what the property actually needs.",

  localContext: {
    heading: "Who we clean for in Sandy Bay",
    paragraphs: [
      "Tenants and their parents. The University of Tasmania's Sandy Bay campus keeps plenty of renters in the suburb, and many share a house with friends. When a lease ends, housemates often move out within days of each other, and the bond depends on the whole property, not just one bedroom. A vacate clean covers the shared kitchen, bathrooms and living areas as well as each room, so nobody is left arguing over who scrubs the oven.",
      "Landlords and property managers. Between tenancies, a property has to be ready for photos and inspections quickly. Tell us the vacate or listing date and we'll quote for the whole property, or only the areas that need attention.",
      "Families near the water. Homes close to Long Beach and Nutgrove Beach deal with sand on the floors and a salty film on glass facing the Derwent. Regular cleans keep that build-up under control, so it never turns into a big job every few months.",
      "Owners of older units. Sandy Bay has many post-war houses and unit blocks from around the 1970s. Their bathrooms and window frames tend to hold condensation through a Hobart winter, which is where mould starts, so those spots get extra attention.",
      "Short-stay hosts. Wrest Point, the beaches and the shops along Sandy Bay Road draw visitors who stay in local apartments. For hosts, the clean between check-out and check-in has to be dependable and finished on time.",
    ],
  },

  services: [
    {
      service: "end-of-lease-cleaning",
      localAngle:
        "For rentals near the campus: a thorough vacate clean of every bedroom and shared space, timed to your lease end so you can hand back the keys with confidence.",
    },
    {
      service: "airbnb-cleaning",
      localAngle:
        "Turnover cleans for apartments and units near Wrest Point and the beaches, with the kitchen and bathroom reset and beds made for the next guest.",
    },
    {
      service: "regular-house-cleaning",
      localAngle:
        "Weekly, fortnightly or monthly cleans for family homes, keeping beach sand and winter condensation from building up between visits.",
    },
  ],

  faqs: [
    {
      question: "Can you clean a whole share house when the lease ends?",
      answer:
        "Yes. Tell us how many bedrooms and bathrooms the house has and your vacate date, and we'll quote for the full property, including shared areas like the kitchen and lounge. Housemates can split the cost however suits them.",
    },
    {
      question: "How far ahead should I book an end of lease clean around the end of semester?",
      answer:
        "As soon as you know your vacate date. Many Sandy Bay leases finish in the same few weeks, so booking early gives you the widest choice of times before your final inspection.",
    },
    {
      question: "Is street parking near the university a problem for cleaners?",
      answer:
        "It can be on weekdays. If your property has no off-street parking, mention it when you request a quote so we can plan the visit around it.",
    },
    {
      question: "Can you turn over a Sandy Bay unit between short-stay guests?",
      answer:
        "Yes. Share your usual check-out and check-in times and how often you host, and we'll suggest a cleaning schedule that fits around your bookings.",
    },
  ],

  nearby: ["battery-point", "mount-nelson", "taroona"],

  sources: [
    { fact: "Sandy Bay postcode 7005", url: "https://auspost.com.au/postcode/sandy-bay" },
    {
      fact: "University of Tasmania main campus and Wrest Point are in Sandy Bay; law and STEM stay at the Sandy Bay campus",
      url: "https://en.wikipedia.org/wiki/Sandy_Bay,_Tasmania",
    },
    { fact: "Long Beach and Nutgrove Beach on the Sandy Bay foreshore", url: "https://en.wikipedia.org/wiki/Nutgrove_Beach" },
    {
      fact: "Post-war suburban growth in Sandy Bay through the 1960s",
      url: "https://heritage.tas.gov.au/Documents/THR%2012114%20Provisional%20entry%20Datasheet%20%26%20CPR%20combined.pdf",
    },
    { fact: "Sandy Bay population and dwelling profile (2021 Census)", url: "https://www.abs.gov.au/census/find-census-data/quickstats/2021/SAL60585" },
  ],

  // Owner confirmed all copy as written on 2026-12-23.
  ownerToConfirm: [],
};

export default sandyBay;
