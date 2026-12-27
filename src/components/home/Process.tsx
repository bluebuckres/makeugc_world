import { homeCopy } from "@/content/copy";

export function Process() {
  const { heading, partLabel, steps } = homeCopy.process;

  return (
    <section id="process" className="shell pb-20 lg:pb-32">
      <h2 className="text-section">{heading}</h2>
      <ol className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.name} className="grid grid-rows-[auto_1fr_auto] border-t-2 border-ink pt-5 lg:row-span-3 lg:grid-rows-subgrid lg:gap-y-0">
            <h3 className="text-title">{step.name}</h3>
            <p className="mt-3 text-muted">{step.text}</p>
            <p className="mt-6">
              <span className="block font-semibold">{partLabel}</span>
              {step.part}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
