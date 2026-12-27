import { z } from "zod";

export const MetaSchema = z.object({ title: z.string().max(48), description: z.string().max(155) });
export const QaSchema = z.object({ id: z.string(), question: z.string(), answer: z.string() });
export const ClipSchema = z.object({ file: z.string(), alt: z.string() });

export const ToneSchema = z.enum(["lilac", "violet", "sun", "tangerine", "night"]);

export const SectionSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("prose"), heading: z.string(), text: z.array(z.string()) }),
  z.object({ kind: z.literal("list"), heading: z.string(), text: z.string().optional(), items: z.array(z.string()) }),
  z.object({
    kind: z.literal("pairs"),
    heading: z.string(),
    text: z.string().optional(),
    columns: z.tuple([z.string(), z.string()]),
    rows: z.array(z.tuple([z.string(), z.string()])),
  }),
]);

export type Section = z.infer<typeof SectionSchema>;
export type Qa = z.infer<typeof QaSchema>;
export type Tone = z.infer<typeof ToneSchema>;
