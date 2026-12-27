import { Check } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/Button";
import { homeCopy } from "@/content/copy";
import { cn } from "@/lib/utils";

function Path({ heading, text, points, className, children }: { heading: string; text: string; points: string[]; className: string; children: React.ReactNode }) {
  return (
    <div className={cn("flex flex-col rounded-panel p-6 md:p-10", className)}>
      <h2 className="text-section">{heading}</h2>
      <p className="mt-4 max-w-[38ch] text-lead">{text}</p>
      <ul className="mt-6 mb-10 space-y-2.5">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-3 font-medium">
            <Check size={20} weight="bold" aria-hidden="true" className="shrink-0" />
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">{children}</div>
    </div>
  );
}

export function Paths() {
  const { paths, cta } = homeCopy;

  return (
    <section className="shell grid gap-4 pb-20 lg:grid-cols-2 lg:gap-5 lg:pb-32">
      <Path {...paths.brands} className="bg-lilac">
        <ButtonLink href={cta.call.href}>{cta.call.label}</ButtonLink>
        <ButtonLink href={cta.sample.href} variant="text">
          {cta.sample.label}
        </ButtonLink>
      </Path>
      <Path {...paths.creators} className="bg-sun">
        <ButtonLink href={cta.creator.href}>{cta.creator.label}</ButtonLink>
        <ButtonLink href={cta.signIn.href} variant="text">
          {cta.signIn.label}
        </ButtonLink>
      </Path>
    </section>
  );
}
