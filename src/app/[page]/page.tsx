import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallToAction } from "@/components/home/CallToAction";
import { Compare } from "@/components/home/Compare";
import { Faq } from "@/components/home/Faq";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionBlock } from "@/components/page/SectionBlock";
import { ButtonLink } from "@/components/ui/Button";
import { isDark } from "@/components/ui/tones";
import { morePages } from "@/content/pages/more";
import { pageMetadata } from "@/lib/metadata";

interface Props {
  params: Promise<{ page: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return morePages.map(({ slug }) => ({ page: slug }));
}

async function getPage(params: Props["params"]) {
  const { page: slug } = await params;
  return morePages.find((page) => page.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage(params);
  return pageMetadata(page.meta, `/${page.slug}`);
}

export default async function MorePage({ params }: Props) {
  const page = await getPage(params);

  return (
    <>
      <PageIntro title={page.title} intro={page.intro} tone={page.tone} clip={page.clip}>
        <ButtonLink href={page.action.href} variant={isDark(page.tone) ? "light" : "solid"}>
          {page.action.label}
        </ButtonLink>
        {page.secondAction && (
          <ButtonLink href={page.secondAction.href} variant="text">
            {page.secondAction.label}
          </ButtonLink>
        )}
      </PageIntro>
      {page.sections.map((section) => (
        <SectionBlock key={section.heading} section={section} />
      ))}
      {page.compare && <Compare />}
      <Faq heading={page.faqHeading} items={page.faq} />
      {page.slug !== "influencers" && <CallToAction />}
    </>
  );
}
