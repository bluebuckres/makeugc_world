import { HookSwitcher } from "@/components/home/HookSwitcher";
import { homeCopy } from "@/content/copy";

export function Openings() {
  const { title, ...switcher } = homeCopy.switcher;

  return (
    <section className="shell grid gap-x-16 gap-y-10 py-20 [grid-template-areas:'title'_'player'_'picker'] lg:grid-cols-[1fr_1.2fr] lg:grid-rows-[auto_1fr] lg:py-32 lg:[grid-template-areas:'player_title'_'player_picker']">
      <h2 className="max-w-[13ch] text-section [grid-area:title] lg:pt-6">{title}</h2>
      <HookSwitcher {...switcher} />
    </section>
  );
}
