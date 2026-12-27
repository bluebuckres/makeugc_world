import { Plus } from "@phosphor-icons/react/dist/ssr";
import type { Qa } from "@/content/pages/schema";
import { JsonLd } from "@/components/ui/JsonLd";

export function Faq({ heading, items }: { heading: string; items: Qa[] }) {
  return (
    <section id="questions" className="shell grid gap-x-6 gap-y-8 pb-20 lg:grid-cols-12 lg:pb-32">
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <h2 className="max-w-[14ch] text-section lg:col-span-5">{heading}</h2>
      <div className="border-b border-line lg:col-span-7">
        {items.map((item) => (
          <details key={item.id} className="group border-t border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold transition-colors duration-150 hover:text-accent [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus size={20} aria-hidden="true" className="shrink-0 transition-transform duration-150 group-open:rotate-45" />
            </summary>
            <p className="max-w-[62ch] pb-6 text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
