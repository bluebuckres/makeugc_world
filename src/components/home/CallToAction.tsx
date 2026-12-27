import { ButtonLink } from "@/components/ui/Button";
import { homeCopy } from "@/content/copy";

export function CallToAction() {
  const { call, cta } = homeCopy;

  return (
    <section className="on-night bg-accent text-paper">
      <div className="shell grid items-end gap-x-10 gap-y-8 py-20 lg:grid-cols-[1.3fr_1fr] lg:py-28">
        <h2 className="max-w-[10ch] text-hero">{call.heading}</h2>
        <div>
          <p className="max-w-[48ch]">{call.text}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={cta.call.href} variant="light">
              {cta.call.label}
            </ButtonLink>
            <ButtonLink href={cta.sample.href} variant="text" className="hover:decoration-paper/50">
              {cta.sample.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
