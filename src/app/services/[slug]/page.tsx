import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallToAction } from "@/components/home/CallToAction";
import { Faq } from "@/components/home/Faq";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionBlock } from "@/components/page/SectionBlock";
import { ButtonLink } from "@/components/ui/Button";
import { isDark } from "@/components/ui/tones";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/config/site";
import { homeCopy } from "@/content/copy";
import { servicePages } from "@/content/pages/services";
import { baseUrl, pageMetadata } from "@/lib/metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  return servicePages.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService(params);
  return pageMetadata(service.meta, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const { cta, pages } = homeCopy;
  const url = `${baseUrl}/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@type": "Service",
          name: service.name,
          description: service.meta.description,
          url,
          provider: { "@type": "Organization", name: site.name, url: baseUrl },
        }}
      />
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: pages.home, item: baseUrl },
            { "@type": "ListItem", position: 2, name: pages.services, item: `${baseUrl}/services` },
            { "@type": "ListItem", position: 3, name: service.name, item: url },
          ],
        }}
      />
      <PageIntro title={service.title} intro={service.intro} tone={service.tone} parent={{ label: pages.allServices, href: "/services" }} clip={service.clip}>
        <ButtonLink href={cta.call.href} variant={isDark(service.tone) ? "light" : "solid"}>{cta.call.label}</ButtonLink>
      </PageIntro>
      {service.sections.map((section) => (
        <SectionBlock key={section.heading} section={section} />
      ))}
      <Faq heading={pages.serviceQuestions} items={service.faq} />
      <CallToAction />
    </>
  );
}
