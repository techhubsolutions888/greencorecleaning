// Suburbs the business currently services. Read by the homepage service-area
// map and list, the /service-areas hub, and future /service-areas/[slug] pages.
//
// Confirmed by the owner (most worked first: the homepage card lists the
// first six). Other suburbs are serviced on request.
// Keep this list identical to the Google Business Profile service areas
// (Google allows up to 20).
// Blackmans Bay is outside the current map bounds: it appears in lists and
// structured data, but has no pin until the map is extended.
// To add a suburb, add a line here. Its name must match the OpenStreetMap
// locality name used in data/hobart-map.ts so it appears on the map.

import { areaPages, publishedAreaPages } from "@/content/areas";

export type ServiceRegion = "Hobart & inner south" | "Kingborough" | "Eastern Shore";

/** Display order of the regions on /service-areas. */
export const serviceRegions: ServiceRegion[] = ["Hobart & inner south", "Kingborough", "Eastern Shore"];

export type ServiceArea = {
  slug: string;
  name: string;
  region: ServiceRegion;
  /**
   * Whether the suburb has its own SEO landing page (/service-areas/<slug>).
   * Hobart never does: the homepage already targets "cleaning services
   * Hobart", and a second page with the same intent would compete with it
   * (keyword cannibalisation). Not set by hand: it's true once the suburb has
   * a published page in content/areas (no owner points left to confirm).
   */
  hasPage: boolean;
};

const areaList: Omit<ServiceArea, "hasPage">[] = [
  { slug: "hobart", name: "Hobart", region: "Hobart & inner south" },
  { slug: "sandy-bay", name: "Sandy Bay", region: "Hobart & inner south" },
  { slug: "howrah", name: "Howrah", region: "Eastern Shore" },
  { slug: "mornington", name: "Mornington", region: "Eastern Shore" },
  { slug: "rokeby", name: "Rokeby", region: "Eastern Shore" },
  { slug: "kingston", name: "Kingston", region: "Kingborough" },
  { slug: "south-hobart", name: "South Hobart", region: "Hobart & inner south" },
  { slug: "battery-point", name: "Battery Point", region: "Hobart & inner south" },
  { slug: "mount-nelson", name: "Mount Nelson", region: "Hobart & inner south" },
  { slug: "tolmans-hill", name: "Tolmans Hill", region: "Hobart & inner south" },
  { slug: "taroona", name: "Taroona", region: "Kingborough" },
  { slug: "bellerive", name: "Bellerive", region: "Eastern Shore" },
  { slug: "blackmans-bay", name: "Blackmans Bay", region: "Kingborough" },
];

// In development drafts count too, so the owner can follow the links from the
// homepage map and lists while reviewing a page. In production only published
// pages are linked: a draft 404s there.
const linkedPages = process.env.NODE_ENV === "production" ? publishedAreaPages : areaPages;
const publishedSlugs = new Set(linkedPages.map((page) => page.slug));

export const serviceAreas: ServiceArea[] = areaList.map((area) => ({
  ...area,
  hasPage: area.slug !== "hobart" && publishedSlugs.has(area.slug),
}));

/** Its own page if it has one, otherwise its entry on the /service-areas hub. */
export function serviceAreaHref(area: ServiceArea) {
  return area.hasPage ? `/service-areas/${area.slug}` : `/service-areas#${area.slug}`;
}

export function areasByRegion(region: ServiceRegion) {
  return serviceAreas.filter((area) => area.region === region);
}

/** Readable list of serviced suburbs, e.g. "Hobart, Sandy Bay and Howrah". */
export function formatAreaList() {
  const names = serviceAreas.map((area) => area.name);
  return names.length > 1
    ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
    : names.join("");
}
