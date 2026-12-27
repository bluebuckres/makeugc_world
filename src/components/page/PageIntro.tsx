import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { LoopClip } from "@/components/ui/LoopClip";
import { toneClass } from "@/components/ui/tones";
import type { Tone } from "@/content/pages/schema";
import { cn } from "@/lib/utils";

interface PageIntroProps {
  title: string;
  intro: string;
  tone: Tone;
  parent?: { label: string; href: string };
  clip?: { file: string; alt: string };
  children?: React.ReactNode;
}

export function PageIntro({ title, intro, tone, parent, clip, children }: PageIntroProps) {
  return (
    <section className={cn("mb-20 lg:mb-28", toneClass[tone])}>
      <div className={cn("shell grid gap-x-10 gap-y-10 py-12 md:py-16", clip && "lg:grid-cols-[1.6fr_1fr] lg:items-center")}>
        <div>
          {parent && (
            <Link href={parent.href} className="mb-4 inline-flex min-h-11 items-center gap-2 text-small font-semibold underline-offset-4 hover:underline">
              <ArrowLeft size={16} aria-hidden="true" />
              {parent.label}
            </Link>
          )}
          <h1 className="max-w-[14ch] text-hero">{title}</h1>
          <p className="mt-6 max-w-[46ch] text-lead">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">{children}</div>}
        </div>
        {clip && <LoopClip file={clip.file} alt={clip.alt} className="aspect-[9/16] w-full max-w-72 lg:ml-auto lg:max-w-80" />}
      </div>
    </section>
  );
}
