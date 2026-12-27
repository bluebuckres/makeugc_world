import type { MetadataRoute } from "next";
import { servicePages } from "@/content/pages/services";
import { morePages } from "@/content/pages/more";
import { baseUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...servicePages.map(({ slug }) => `/services/${slug}`),
    ...morePages.map(({ slug }) => `/${slug}`),
    "/platform",
    "/how-it-works",
    "/work",
    "/pricing",
    "/about",
    "/creators",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({ url: `${baseUrl}${path}` }));
}
