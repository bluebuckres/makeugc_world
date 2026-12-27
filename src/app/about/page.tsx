import { CallToAction } from "@/components/home/CallToAction";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionBlock } from "@/components/page/SectionBlock";
import { aboutPage as page } from "@/content/pages/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/about");

export default function AboutPage() {
  return (
    <>
      <PageIntro title={page.title} intro={page.intro} tone="tangerine" />
      <SectionBlock section={{ kind: "prose", heading: page.storyHeading, text: page.story }} />
      <section className="on-night bg-night text-paper">
        <div className="shell py-20 lg:py-28">
          <h2 className="text-section">{page.beliefsHeading}</h2>
          <dl className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {page.beliefs.map((belief) => (
              <div key={belief.name}>
                <dt className="text-title font-semibold tracking-tight">{belief.name}</dt>
                <dd className="mt-3 max-w-[48ch] text-night-muted">{belief.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
