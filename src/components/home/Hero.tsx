import { ButtonLink } from "@/components/ui/Button";
import { LoopClip } from "@/components/ui/LoopClip";
import { homeCopy } from "@/content/copy";
import { cn } from "@/lib/utils";

export function Hero() {
  const { hero, cta } = homeCopy;

  return (
    <section className="overflow-hidden bg-lilac">
      <div className="shell grid items-center gap-x-10 gap-y-12 py-12 lg:grid-cols-[1.08fr_1fr] lg:py-14">
        <div>
          <h1 className="max-w-[11ch] text-hero">{hero.title}</h1>
          <p className="mt-6 max-w-[40ch] text-lead">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={cta.call.href}>{cta.call.label}</ButtonLink>
            <ButtonLink href={cta.creator.href} variant="outline">
              {cta.creator.label}
            </ButtonLink>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {hero.clips.map((clip, i) => (
            <LoopClip
              key={clip.file}
              file={clip.file}
              alt={clip.alt}
              className={cn("aspect-[2/3]", i % 3 === 1 && "translate-y-6 lg:translate-y-8", i > 2 && "max-lg:hidden")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
