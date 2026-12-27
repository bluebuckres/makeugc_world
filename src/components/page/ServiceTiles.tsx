import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { toneClass } from "@/components/ui/tones";
import { homeCopy } from "@/content/copy";
import { servicePages } from "@/content/pages/services";
import { cn } from "@/lib/utils";

/** The four core services. Wide and narrow tiles alternate so the grid reads 7/5 then 5/7. */
export function ServiceTiles() {
  return (
    <ul className="grid gap-4 lg:grid-cols-12 lg:gap-5">
      {servicePages.map((service, i) => {
        const wide = i === 0 || i === 3;
        return (
          <li key={service.slug} className={wide ? "lg:col-span-7" : "lg:col-span-5"}>
            <Link
              href={`/services/${service.slug}`}
              className={cn("group relative flex h-full min-h-72 overflow-hidden rounded-panel focus-visible:outline-accent lg:min-h-96", toneClass[service.tone])}
            >
              <span className="flex flex-1 flex-col p-6 md:p-9">
                <span className="max-w-[10ch] font-display text-section font-[750] tracking-[-0.03em]">{service.name}</span>
                <span className="mt-4 max-w-[34ch]">{service.summary}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold">
                  {homeCopy.services.tileLabel}
                  <ArrowRight size={20} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </span>
              {service.clip && (
                <span className={cn("relative w-2/5 shrink-0", !wide && "lg:hidden xl:block xl:w-1/3")}>
                  <Image src={`/video/${service.clip.file}.webp`} alt="" fill sizes="(min-width: 1024px) 300px, 40vw" className="object-cover" />
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
