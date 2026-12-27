import type { Metadata } from "next";
import { site } from "@/config/site";
import { env } from "@/lib/env";

export const baseUrl = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

export interface PageMeta {
  title: string;
  description: string;
}

export function pageMetadata({ title, description }: PageMeta, path: string): Metadata {
  const url = `${baseUrl}${path}`;
  const images = [{ url: "/og.png", width: 1200, height: 630 }];
  return {
    title: { absolute: `${title} | ${site.name}` },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, locale: "en_US", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
