import { SampleForm } from "@/components/page/SampleForm";
import { PageIntro } from "@/components/page/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/config/site";
import { homeCopy } from "@/content/copy";
import { contactPage as page } from "@/content/pages/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/contact");

/** Read at build time. Without these the form cannot deliver, so the page offers email instead. */
const formReady = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

export default function ContactPage() {
  const { form } = page;
  const { cta } = homeCopy;

  return (
    <>
      <PageIntro title={page.title} intro={page.intro} tone="lilac">
        <ButtonLink href={cta.call.href}>{cta.call.label}</ButtonLink>
      </PageIntro>
      <section className="shell grid gap-x-6 gap-y-6 pb-20 lg:grid-cols-12 lg:pb-28">
        <h2 className="text-section lg:col-span-5">{page.agendaHeading}</h2>
        <ul className="lg:col-span-7">
          {page.agenda.map((item) => (
            <li key={item} className="border-t border-line py-4 last:border-b">
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section id="sample" className="shell">
        <div className="grid gap-x-6 gap-y-8 border-t-2 border-ink py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <h2 className="max-w-[12ch] text-section">{form.heading}</h2>
            <p className="mt-4 max-w-[36ch] text-muted">{formReady ? form.text : form.fallback}</p>
          </div>
          <div className="lg:col-span-7">
            {formReady ? (
              <SampleForm copy={form} />
            ) : (
              <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent(cta.sample.label)}`}>{site.email}</ButtonLink>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
