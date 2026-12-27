import { z } from "zod";
import { MetaSchema, QaSchema } from "./schema";

export const platformPage = z
  .object({
    meta: MetaSchema,
    title: z.string(),
    intro: z.string(),
    signIn: z.string(),
    featuresHeading: z.string(),
    features: z.array(z.object({ name: z.string(), text: z.string() })),
    nextHeading: z.string(),
    nextText: z.string(),
    next: z.array(z.object({ name: z.string(), text: z.string() })),
    faqHeading: z.string(),
    faq: z.array(QaSchema),
  })
  .parse({
    meta: { title: "Creator Campaign Platform", description: "One dashboard for creator campaigns: briefs, creator applications, content approvals, messages and payments." },
    title: "One dashboard for every creator campaign",
    intro: "Post a brief, choose creators, review videos and track payments without leaving the page.",
    signIn: "Log in to the dashboard",
    featuresHeading: "What’s inside",
    features: [
      { name: "Projects", text: "Every brief, deadline and deliverable, with its current status." },
      { name: "Creators", text: "Search by name, city or country. Invite, shortlist and hire." },
      { name: "Applications", text: "See who applied to each brief and compare them side by side." },
      { name: "Content", text: "Watch each video, ask for changes or approve it." },
      { name: "Messages", text: "Talk to a creator inside the project, so nothing gets lost in email." },
      { name: "Payments", text: "See what’s pending and what’s been paid, and export the records." },
      { name: "Competitor analysis", text: "Look at the ads others in your category are running." },
      { name: "Trending hooks", text: "Find openings worth testing in your next brief." },
    ],
    nextHeading: "What we’re building next",
    nextText: "These aren’t available yet. Ask us about them on a call.",
    next: [
      { name: "Creator app", text: "Creators will be able to join, take briefs and upload videos from their phone." },
      { name: "Affiliate campaigns", text: "Brands will be able to pay creators for the sales they bring in." },
    ],
    faqHeading: "Platform questions",
    faq: [
      { id: "need", question: "Do I have to use the dashboard?", answer: "No. If we manage your project, your contact can run everything and send you what needs approval." },
      { id: "who", question: "Who can log in?", answer: "Brands, agencies and creators. Each sees only their own projects." },
    ],
  });

const StatusSchema = z.enum(["review", "approved", "changes", "progress", "pending", "paid"]);
export type PreviewStatus = z.infer<typeof StatusSchema>;

/** Invented sample data for the product preview. It is labeled as sample data on the page. */
export const preview = z
  .object({
    note: z.string(),
    workspace: z.string(),
    labels: z.record(StatusSchema, z.string()),
    projects: z.array(z.object({ name: z.string(), detail: z.string(), done: z.number(), total: z.number() })),
    creators: z.array(z.object({ name: z.string(), detail: z.string(), tags: z.array(z.string()) })),
    content: z.array(z.object({ file: z.string(), name: z.string(), status: StatusSchema })),
    messages: z.array(z.object({ from: z.string(), text: z.string(), mine: z.boolean() })),
    payments: z.array(z.object({ name: z.string(), detail: z.string(), status: StatusSchema })),
  })
  .parse({
    note: "Preview with sample data",
    workspace: "Sample workspace",
    labels: { review: "Needs review", approved: "Approved", changes: "Changes requested", progress: "Filming", pending: "Pending", paid: "Paid" },
    projects: [
      { name: "Sunscreen launch", detail: "Reviewing videos", done: 4, total: 6 },
      { name: "Travel adapter demo", detail: "Creators filming", done: 1, total: 5 },
      { name: "Matcha routine", detail: "Delivered", done: 3, total: 3 },
    ],
    creators: [
      { name: "Maya R.", detail: "Lisbon, Portugal", tags: ["Skincare", "Travel"] },
      { name: "Jordan T.", detail: "Austin, United States", tags: ["Tech", "Desk setup"] },
      { name: "Elena V.", detail: "Milan, Italy", tags: ["Fashion"] },
      { name: "Sam O.", detail: "Manchester, United Kingdom", tags: ["Food", "Fitness"] },
    ],
    content: [
      { file: "sunscreen", name: "Sunscreen, opening A", status: "review" },
      { file: "adapter", name: "Adapter, packing scene", status: "review" },
      { file: "matcha", name: "Matcha, final cut", status: "approved" },
    ],
    messages: [
      { from: "Creator", text: "I’ve uploaded two openings. The second one starts with the texture shot.", mine: false },
      { from: "You", text: "Love the second. Can the product name come in a little earlier?", mine: true },
      { from: "Creator", text: "Yes, I’ll recut it this afternoon.", mine: false },
    ],
    payments: [
      { name: "Matcha routine", detail: "3 videos", status: "paid" },
      { name: "Sunscreen launch", detail: "First payment", status: "paid" },
      { name: "Travel adapter demo", detail: "First payment", status: "pending" },
    ],
  });
