import { z } from "zod";

const FaqItemSchema = z.object({ id: z.string(), question: z.string(), answer: z.string() });

export type FaqItem = z.infer<typeof FaqItemSchema>;

export const faqList: FaqItem[] = z.array(FaqItemSchema).parse([
  {
    id: "cost",
    question: "How much does UGC video production cost?",
    answer:
      "It depends on the number of concepts, the formats, the creators, the editing and the usage rights you need. We scope the project on a call, then confirm creator fees and usage rights in writing before you commit.",
  },
  {
    id: "rights",
    question: "Who owns the rights to the videos?",
    answer:
      "Every project has written terms covering territory, duration, channels, paid advertising and partnership ads. We never assume a creator has granted unlimited rights.",
  },
  {
    id: "creators",
    question: "How do you choose creators?",
    answer:
      "We look at content quality, audience fit, how they come across on the platform and whether they deliver on time. Follower count matters less. You approve every creator before they are booked.",
  },
  {
    id: "timing",
    question: "How long does a project take?",
    answer:
      "It depends on the number of videos and whether products need to be shipped. We agree on dates in the brief, before production begins.",
  },
  {
    id: "needs",
    question: "What do you need from us?",
    answer:
      "Access to the product, your brand guidelines, the claims we are allowed to make and one person who can approve work.",
  },
]);
