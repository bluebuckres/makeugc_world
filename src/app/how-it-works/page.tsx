import { CallToAction } from "@/components/home/CallToAction";
import { Compare } from "@/components/home/Compare";
import { Process } from "@/components/home/Process";
import { PageIntro } from "@/components/page/PageIntro";
import { howItWorksPage as page } from "@/content/pages/more";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/how-it-works");

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro title={page.title} intro={page.intro} tone="tangerine" />
      <Process />
      <Compare />
      <CallToAction />
    </>
  );
}
