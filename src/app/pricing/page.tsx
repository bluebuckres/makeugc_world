import { CallToAction } from "@/components/home/CallToAction";
import { Faq } from "@/components/home/Faq";
import { PageIntro } from "@/components/page/PageIntro";
import { pricingPage as page } from "@/content/pages/pricing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/pricing");

export default function PricingPage() {
  const { studio, creators } = page;

  return (
    <>
      <PageIntro title={page.title} intro={page.intro} tone="sun" />

      <section className="shell pb-20 lg:pb-32">
        <h2 className="text-section">{studio.heading}</h2>
        <p className="mt-4 max-w-[58ch] text-muted">{studio.text}</p>
        <table className="mt-10 w-full border-collapse text-left">
          <thead className="max-md:sr-only">
            <tr className="border-b-2 border-ink">
              {studio.columns.map((column) => (
                <th key={column} scope="col" className="pr-6 pb-3 font-semibold last:pr-0 last:text-right">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-md:block max-md:border-t-2 max-md:border-ink">
            {studio.rows.map((row) => (
              <tr key={row.name} className="border-b border-line align-baseline max-md:block max-md:py-5">
                <th scope="row" className="text-title font-semibold tracking-tight max-md:block md:py-6 md:pr-6">
                  {row.name}
                </th>
                <td className="text-muted max-md:mt-1 max-md:block md:py-6 md:pr-6">{row.detail}</td>
                <td className="font-semibold max-md:mt-2 max-md:block md:py-6 md:text-right md:whitespace-nowrap">{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-5 max-w-[72ch] text-small text-muted">{studio.note}</p>
      </section>

      <section className="shell pb-20 lg:pb-32">
        <h2 className="text-section">{creators.heading}</h2>
        <p className="mt-4 max-w-[58ch] text-muted">{creators.text}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
          {creators.options.map((option) => (
            <div key={option.name} className="rounded-panel bg-mist p-6 md:p-9">
              <h3 className="text-title">{option.name}</h3>
              <p className="mt-5">
                <span className="block font-display text-hero font-[750] tracking-[-0.03em]">{option.fee}</span>
                <span className="text-muted">{option.feeNote}</span>
              </p>
              <p className="mt-5 max-w-[46ch]">{option.text}</p>
              <ul className="mt-5 max-w-[46ch]">
                {option.points.map((point) => (
                  <li key={point} className="border-t border-line py-3 text-muted">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Faq heading={page.faqHeading} items={page.faq} />
      <CallToAction />
    </>
  );
}
