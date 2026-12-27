import { z } from "zod";
import { site } from "@/config/site";

const LinksSchema = z.array(z.object({ label: z.string(), href: z.string() }));

export const navigation = LinksSchema.parse([
  { label: "Platform", href: "/platform" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "For creators", href: "/creators" },
]);

export const footerNavigation = z.array(z.object({ heading: z.string(), links: LinksSchema })).parse([
  {
    heading: "Services",
    links: [
      { label: "UGC video ads", href: "/services/ugc-video-ads" },
      { label: "Product demos", href: "/services/ugc-video-production" },
      { label: "Influencer marketing", href: "/services/influencer-marketing" },
      { label: "Creative strategy", href: "/services/creative-strategy" },
      { label: "Studio production", href: "/studio" },
      { label: "AI UGC", href: "/ai-ugc" },
    ],
  },
  {
    heading: "Brands",
    links: [
      { label: "For brands", href: "/brands" },
      { label: "For agencies", href: "/agencies" },
      { label: "Platform", href: "/platform" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "Creators",
    links: [
      { label: "For creators", href: "/creators" },
      { label: "For influencers", href: "/influencers" },
      { label: "Sign up", href: site.creatorSignupUrl },
      { label: "Log in", href: site.signInUrl },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
]);
