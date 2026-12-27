import type { Tone } from "@/content/pages/schema";

export const toneClass: Record<Tone, string> = {
  lilac: "bg-lilac text-ink",
  sun: "bg-sun text-ink",
  tangerine: "bg-tangerine text-ink",
  violet: "on-night bg-accent text-paper",
  night: "on-night bg-night text-paper",
};

export const isDark = (tone: Tone) => tone === "violet" || tone === "night";
