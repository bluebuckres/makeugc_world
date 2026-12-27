import { CallToAction } from "@/components/home/CallToAction";
import { Faq } from "@/components/home/Faq";
import { PlatformPreview } from "@/components/platform/PlatformPreview";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/config/site";
import { homeCopy } from "@/content/copy";
import { platformPage as page } from "@/content/pages/platform";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/platform");

export default function PlatformPage() {
  const { call } = homeCopy.cta;

  return (
    <>
      <section className="on-night bg-night text-paper">
        <div className="shell py-12 md:py-16 lg:pb-24">
          <h1 className="max-w-[14ch] text-hero">{page.title}</h1>
          <p className="mt-6 max-w-[46ch] text-lead text-night-muted">{page.intro}</p>
          <div className="mt-8 mb-14 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={call.href} variant="light">
              {call.label}
            </ButtonLink>
            <ButtonLink href={site.signInUrl} variant="text">
              {page.signIn}
            </ButtonLink>
          </div>
          <PlatformPreview />
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <h2 className="text-section">{page.featuresHeading}</h2>
        <dl className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {page.features.map((feature) => (
            <div key={feature.name}>
              <dt className="font-display text-title font-bold tracking-[-0.02em]">{feature.name}</dt>
              <dd className="mt-2 text-muted">{feature.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <div className="grid gap-x-12 gap-y-10 rounded-panel bg-sun p-6 md:p-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="max-w-[12ch] text-section">{page.nextHeading}</h2>
            <p className="mt-4 max-w-[34ch]">{page.nextText}</p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-2 lg:self-end">
            {page.next.map((item) => (
              <div key={item.name}>
                <dt className="font-display text-title font-bold tracking-[-0.02em]">{item.name}</dt>
                <dd className="mt-2">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Faq heading={page.faqHeading} items={page.faq} />
      <CallToAction />
    </>
  );
}
