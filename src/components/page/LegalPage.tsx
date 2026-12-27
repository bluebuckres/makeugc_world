import type { LegalContent } from "@/content/pages/legal";

export function LegalPage({ title, updated, sections }: LegalContent) {
  return (
    <article className="shell py-12 md:py-20">
      <h1 className="text-section">{title}</h1>
      <p className="mt-4 text-small text-muted">{updated}</p>
      <div className="mt-12 max-w-[68ch] space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-title">{section.heading}</h2>
            {section.text.map((paragraph) => (
              <p key={paragraph} className="mt-3">
                {paragraph}
              </p>
            ))}
            {section.items && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
