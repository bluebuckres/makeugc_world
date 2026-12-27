import { PlatformPreview } from "@/components/platform/PlatformPreview";
import { ButtonLink } from "@/components/ui/Button";
import { homeCopy } from "@/content/copy";

export function PlatformTeaser() {
  const { heading, text, link } = homeCopy.platform;

  return (
    <section className="on-night bg-night text-paper">
      <div className="shell py-20 lg:py-28">
        <div className="mb-10 grid items-end gap-x-10 gap-y-6 lg:grid-cols-[1.3fr_1fr]">
          <h2 className="max-w-[14ch] text-section">{heading}</h2>
          <div>
            <p className="max-w-[44ch] text-lead text-night-muted">{text}</p>
            <ButtonLink href={link.href} variant="text" className="mt-3">
              {link.label}
            </ButtonLink>
          </div>
        </div>
        <PlatformPreview />
      </div>
    </section>
  );
}
