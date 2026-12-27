import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { CallToAction } from "@/components/home/CallToAction";
import { Faq } from "@/components/home/Faq";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionBlock } from "@/components/page/SectionBlock";
import { ServiceTiles } from "@/components/page/ServiceTiles";
import { morePages } from "@/content/pages/more";
import { servicesOverview as page } from "@/content/pages/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/services");

export default function ServicesPage() {
  return (
    <>
      <PageIntro title={page.title} intro={page.intro} tone="lilac" />
      <div className="shell pb-20 lg:pb-28">
        <ServiceTiles />
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:mt-5 lg:gap-5">
          {morePages
            .filter(({ slug }) => slug === "studio" || slug === "ai-ugc")
            .map((page) => (
              <li key={page.slug}>
                <Link href={`/${page.slug}`} className="group block h-full rounded-panel border-2 border-ink p-6 transition-colors duration-150 hover:bg-mist md:p-9">
                  <h2 className="flex items-center justify-between gap-4 text-title">
                    {page.name}
                    <ArrowRight size={24} aria-hidden="true" className="shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
                  </h2>
                  <p className="mt-3 max-w-[42ch]">{page.summary}</p>
                </Link>
              </li>
            ))}
        </ul>
      </div>
      <SectionBlock section={page.included} />
      <Faq heading={page.faqHeading} items={page.faq} />
      <CallToAction />
    </>
  );
}
