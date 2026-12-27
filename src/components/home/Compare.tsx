import { homeCopy } from "@/content/copy";

export function Compare() {
  const { heading, intro, rowLabel, columns, rows } = homeCopy.compare;

  return (
    <section className="shell pb-20 lg:pb-32">
      <h2 className="max-w-[20ch] text-section">{heading}</h2>
      <p className="mt-4 max-w-[58ch] text-muted">{intro}</p>

      <table className="mt-10 hidden w-full table-fixed border-collapse text-left md:table">
        <thead>
          <tr className="border-b-2 border-ink align-bottom">
            <th scope="col" className="w-1/4 pb-4">
              <span className="sr-only">{rowLabel}</span>
            </th>
            {columns.map((column) => (
              <th key={column} scope="col" className="pr-8 pb-4 text-title font-semibold tracking-tight">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-line align-top">
              <th scope="row" className="py-5 pr-6 font-medium text-muted">
                {row.label}
              </th>
              {row.values.map((value) => (
                <td key={value} className="py-5 pr-8 text-pretty">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-10 space-y-12 md:hidden">
        {columns.map((column, i) => (
          <div key={column}>
            <h3 className="border-b-2 border-ink pb-3 text-title">{column}</h3>
            <dl>
              {rows.map((row) => (
                <div key={row.label} className="border-b border-line py-4">
                  <dt className="text-small text-muted">{row.label}</dt>
                  <dd>{row.values[i]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
