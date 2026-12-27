import { Faq } from "@/components/home/Faq";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionBlock } from "@/components/page/SectionBlock";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/config/site";
import { homeCopy } from "@/content/copy";
import { creatorsPage as page } from "@/content/pages/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/creators");

export default function CreatorsPage() {
  return (
    <>
      <PageIntro title={page.title} intro={page.intro} tone="sun" clip={page.clip}>
        <ButtonLink href={site.creatorSignupUrl}>{page.applyLabel}</ButtonLink>
        <ButtonLink href={site.signInUrl} variant="outline">
          {homeCopy.cta.signIn.label}
        </ButtonLink>
        <p className="w-full text-small">{page.applyNote}</p>
      </PageIntro>
      {page.sections.map((section) => (
        <SectionBlock key={section.heading} section={section} />
      ))}
      <Faq heading={page.faqHeading} items={page.faq} />
    </>
  );
}
