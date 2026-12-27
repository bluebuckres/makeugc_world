import { CallToAction } from "@/components/home/CallToAction";
import { PageIntro } from "@/components/page/PageIntro";
import { LoopClip } from "@/components/ui/LoopClip";
import { workPage as page } from "@/content/pages/work";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/work");

export default function WorkPage() {
  return (
    <>
      <PageIntro title={page.title} intro={page.intro} tone="lilac" />
      <ul className="shell grid grid-cols-2 gap-x-4 gap-y-10 pb-20 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:pb-32">
        {page.clips.map((clip) => (
          <li key={clip.file}>
            <LoopClip file={clip.file} alt={clip.alt} className="aspect-[9/16]" />
            <p className="mt-3 font-semibold">{clip.product}</p>
            <p className="text-small text-muted">{clip.format}</p>
          </li>
        ))}
      </ul>
      <CallToAction />
    </>
  );
}
