import { Check } from "@phosphor-icons/react/dist/ssr";
import type { Section } from "@/content/pages/schema";

function PairsTable({ columns, rows }: Extract<Section, { kind: "pairs" }>) {
  return (
    <table className="w-full table-fixed border-collapse text-left">
      <thead>
        <tr className="border-b-2 border-ink align-bottom">
          {columns.map((column, i) => (
            <th key={column} scope="col" className={i === 0 ? "w-2/5 pr-5 pb-3 font-semibold" : "pb-3 font-semibold"}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, second]) => (
          <tr key={first} className="border-b border-line align-top">
            <th scope="row" className="py-4 pr-5 font-medium text-pretty">
              {first}
            </th>
            <td className="py-4 text-pretty text-muted">{second}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SectionBlock({ section }: { section: Section }) {
  return (
    <section className="shell grid gap-x-6 gap-y-6 pb-16 lg:grid-cols-12 lg:pb-24">
      <h2 className="max-w-[18ch] text-section lg:col-span-5">{section.heading}</h2>
      <div className="lg:col-span-7">
        {section.kind === "prose" && (
          <div className="max-w-[56ch] space-y-5 text-lead">
            {section.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}
        {section.kind === "list" && (
          <>
            {section.text && <p className="mb-6 max-w-[62ch] text-muted">{section.text}</p>}
            <ul className="grid gap-x-8 gap-y-4 rounded-panel bg-mist p-6 sm:grid-cols-2 md:p-9">
              {section.items.map((item) => (
                <li key={item} className="flex gap-3 font-medium">
                  <Check size={20} weight="bold" aria-hidden="true" className="mt-1 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}
        {section.kind === "pairs" && (
          <>
            {section.text && <p className="mb-8 max-w-[62ch] text-muted">{section.text}</p>}
            <PairsTable {...section} />
          </>
        )}
      </div>
    </section>
  );
}
