import { site } from "@/config/site";
import { baseUrl, pageMetadata } from "@/lib/metadata";
import { homeCopy } from "@/content/copy";
import { faqList } from "@/content/faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Hero } from "@/components/home/Hero";
import { PlatformTeaser } from "@/components/home/PlatformTeaser";
import { Services } from "@/components/home/Services";
import { Openings } from "@/components/home/Openings";
import { Paths } from "@/components/home/Paths";
import { Faq } from "@/components/home/Faq";
import { CallToAction } from "@/components/home/CallToAction";

export const metadata = pageMetadata(
  { title: "Global UGC & Influencer Marketing Agency", description: site.description },
  "",
);

export default function HomePage() {
  const organization = {
    "@type": "Organization",
    name: site.name,
    url: baseUrl,
    logo: `${baseUrl}/icon.svg`,
    description: site.description,
    email: site.email,
    knowsAbout: [
      "UGC Video Ads",
      "Influencer Marketing",
      "Product Demo Videos",
      "Creative Strategy",
    ],
  };

  const website = {
    "@type": "WebSite",
    name: site.name,
    url: baseUrl,
  };

  return (
    <>
      <JsonLd data={organization} />
      <JsonLd data={website} />

      <Hero />
      <Openings />
      <PlatformTeaser />
      <Services />
      <Paths />
      <Faq heading={homeCopy.faq.heading} items={faqList} />
      <CallToAction />
    </>
  );
}
