import { z } from "zod";
import { MetaSchema, QaSchema } from "./schema";

/**
 * The only file allowed to contain amounts (enforced by scripts/guard-content.mjs).
 * Starting price last changed 2026-12-27.
 */
export const pricingPage = z
  .object({
    meta: MetaSchema,
    title: z.string(),
    intro: z.string(),
    studio: z.object({
      heading: z.string(),
      text: z.string(),
      columns: z.tuple([z.string(), z.string(), z.string()]),
      rows: z.array(z.object({ name: z.string(), detail: z.string(), price: z.string() })),
      note: z.string(),
    }),
    creators: z.object({
      heading: z.string(),
      text: z.string(),
      options: z.array(z.object({ name: z.string(), fee: z.string(), feeNote: z.string(), text: z.string(), points: z.array(z.string()) })),
    }),
    faqHeading: z.string(),
    faq: z.array(QaSchema),
  })
  .parse({
    meta: {
      title: "UGC Video & Creator Pricing",
      description: "What UGC videos and creator campaigns cost: studio video prices, management fees, usage rights and what is included.",
    },
    title: "What it costs",
    intro: "Studio videos start at $200. Creator campaigns cost the creator’s own rate plus our fee. You see the full price before you approve anything.",
    studio: {
      heading: "Studio videos",
      text: "Our crew films with models we cast. Scripting, editing, captions and usage rights are included.",
      columns: ["Option", "What you get", "Price"],
      rows: [
        { name: "Single video", detail: "One model, one finished video", price: "From $200" },
        { name: "Day shoot", detail: "One model, one day, three or four videos", price: "Quoted per project" },
        { name: "Premium day shoot", detail: "Two models, one day, about four videos with advanced editing", price: "Quoted per project" },
        { name: "Commercial", detail: "Several days or locations, scoped with you", price: "Quoted per project" },
      ],
      note: "Most studio videos take 7 to 10 working days. Commercial shoots take 14 to 21 days. Prices are in US dollars and exclude taxes and product shipping.",
    },
    creators: {
      heading: "Creator campaigns",
      text: "Creators set their own rates. Our fee is added on top and shown separately.",
      options: [
        {
          name: "You manage the creators",
          fee: "10–15%",
          feeNote: "of the creator’s rate",
          text: "We shortlist three to five creators. You choose, brief them and manage the shoot.",
          points: ["No minimum order", "Samples of each creator’s work", "Payment handled through us"],
        },
        {
          name: "We manage everything",
          fee: "10–20%",
          feeNote: "of the project budget, lower for larger budgets",
          text: "We cast, script, coordinate, edit and deliver finished videos.",
          points: ["Minimum of five videos", "One revision round", "One contact from brief to delivery"],
        },
      ],
    },
    faqHeading: "Pricing questions",
    faq: [
      { id: "rights", question: "Are usage rights included?", answer: "Yes. The standard terms cover organic and paid use for 12 months. After that, you can renew for 50% of the original rights cost. If you need longer, we agree on it at the start." },
      { id: "single", question: "Is it better value to film several videos at once?", answer: "Usually. One video carries the whole cost of the model and crew. A day shoot spreads that cost across three or four." },
      { id: "subscription", question: "Is there a subscription?", answer: "No. You pay for each project." },
      { id: "revision", question: "What if the video doesn’t match the brief?", answer: "If a studio video doesn’t match the agreed brief, we reshoot it at no charge. Day shoots, commercials and fully managed campaigns also include revisions." },
    ],
  });
