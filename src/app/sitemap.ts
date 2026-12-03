import type { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";
import { hotels } from "@/data/hotels";
import { experiences } from "@/data/experiences";
import { journalArticles } from "@/data/journal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://vayora.fortpixel.com";

  const staticRoutes = [
    "",
    "/destinations",
    "/tours",
    "/packages",
    "/hotels",
    "/flights",
    "/experiences",
    "/search",
    "/trip-planner",
    "/saved-trips",
    "/booking",
    "/about",
    "/journal",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/travel-information",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const dynamicRoutes = [
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...tours.map((t) => `/tours/${t.slug}`),
    ...tours.map((t) => `/packages/${t.slug}`),
    ...hotels.map((h) => `/hotels/${h.slug}`),
    ...experiences.map((e) => `/experiences/${e.slug}`),
    ...journalArticles.map((a) => `/journal/${a.slug}`),
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
