import { z } from "zod";
import { MetaSchema } from "./schema";

const WorkClipSchema = z.object({ file: z.string(), product: z.string(), format: z.string(), alt: z.string() });

export const workPage = z
  .object({ meta: MetaSchema, title: z.string(), intro: z.string(), clips: z.array(WorkClipSchema) })
  .parse({
    meta: { title: "UGC Video Examples", description: "Watch short excerpts of creator-made videos: reviews, product demos, try-ons, routines and street style films." },
    title: "Watch the work",
    intro: "Short excerpts from videos made with our creators.",
    clips: [
      { file: "tote", product: "Tote bag", format: "Try-on", alt: "A woman shows a green leather tote bag to the camera" },
      { file: "serum", product: "Skincare serum", format: "Creator review", alt: "A woman holds up a blue serum bottle and applies it" },
      { file: "adapter", product: "Travel adapter", format: "Product demo", alt: "A hand turns a black travel adapter, then uses it on a trip" },
      { file: "street", product: "Footwear and tailoring", format: "Street style film", alt: "A woman in a pale blazer walks through a city street, then poses by an iron gate" },
      { file: "sunscreen", product: "Sunscreen", format: "First use", alt: "A woman beside a pool applies sunscreen" },
      { file: "desk", product: "Creator desk gear", format: "Product round-up", alt: "Hands show a tripod, a wireless microphone and a phone stand" },
      { file: "matcha", product: "Matcha", format: "Routine video", alt: "Matcha is poured over milk and stirred, then a woman drinks it" },
      { file: "office", product: "Workwear", format: "Outfit film", alt: "A woman in a gray suit walks through an office" },
    ],
  });
