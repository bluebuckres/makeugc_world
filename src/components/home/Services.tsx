import { ServiceTiles } from "@/components/page/ServiceTiles";
import { ButtonLink } from "@/components/ui/Button";
import { homeCopy } from "@/content/copy";

export function Services() {
  const { heading, link } = homeCopy.services;

  return (
    <section className="shell py-20 lg:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 className="max-w-[14ch] text-section">{heading}</h2>
        <ButtonLink href={link.href} variant="text">
          {link.label}
        </ButtonLink>
      </div>
      <ServiceTiles />
    </section>
  );
}
