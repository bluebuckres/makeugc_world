import { z } from "zod";
import { site } from "@/config/site";
import { ClipSchema, MetaSchema, QaSchema, SectionSchema, ToneSchema } from "./schema";

const ActionSchema = z.object({ label: z.string(), href: z.string() });

const MorePageSchema = z.object({
  slug: z.string(),
  tone: ToneSchema,
  name: z.string(),
  summary: z.string(),
  meta: MetaSchema,
  title: z.string(),
  intro: z.string(),
  clip: ClipSchema.optional(),
  action: ActionSchema,
  secondAction: ActionSchema.optional(),
  /** Shows the UGC and influencer comparison table. */
  compare: z.boolean().default(false),
  sections: z.array(SectionSchema),
  faqHeading: z.string(),
  faq: z.array(QaSchema),
});

const call = { label: "Book a Strategy Call", href: site.bookingUrl };

/** Pages carried over from makeugc.in, served by src/app/[page]/page.tsx. */
export const morePages = z.array(MorePageSchema).parse([
  {
    slug: "brands",
    tone: "lilac",
    name: "For brands",
    summary: "How brands work with us, from the first brief to the finished files.",
    meta: { title: "UGC & Creator Campaigns for Brands", description: "How brands use MakeUGC to brief creators, approve work and get ad-ready videos with usage rights agreed in writing." },
    title: "Creator content without the chasing",
    intro: "You approve the creators, the scripts and the final videos. We handle everything between those decisions.",
    clip: { file: "serum", alt: "A woman holds up a blue serum bottle and applies it" },
    action: call,
    secondAction: { label: "See pricing", href: "/pricing" },
    compare: true,
    sections: [
      { kind: "list", heading: "What you stop doing", items: ["Searching for creators in direct messages", "Negotiating every rate", "Chasing late deliverables", "Arguing about usage rights after filming", "Managing revisions over email", "Paying each creator separately"] },
      {
        kind: "pairs",
        heading: "Pick how hands‑on you want to be",
        columns: ["You want to", "We suggest"],
        rows: [
          ["Choose creators and direct them yourself", "Our shortlist, with you managing the shoot"],
          ["Approve key decisions only", "Fully managed production"],
          ["Control the set and the lighting", "A day in our studio"],
          ["Reach a creator’s own audience", "An influencer campaign"],
        ],
      },
    ],
    faqHeading: "Questions from brands",
    faq: [
      { id: "ship", question: "How do creators get our product?", answer: "You ship samples to the creators you approve. For software, you give them access." },
      { id: "min", question: "Is there a minimum order?", answer: "Not if you manage the creators yourself. Fully managed projects start at five videos." },
    ],
  },
  {
    slug: "agencies",
    tone: "sun",
    name: "For agencies",
    summary: "Run creator production for several clients from one account.",
    meta: { title: "UGC Production for Agencies", description: "Run creator content for several clients from one account, with your own creators, ours or both. Lower fees for higher volume." },
    title: "Creator production for every client you run",
    intro: "Keep each client’s briefs, videos and invoices separate. Use your own creators, ours or a mix.",
    action: call,
    secondAction: { label: "Explore the platform", href: "/platform" },
    sections: [
      { kind: "list", heading: "What an agency account includes", items: ["A separate workspace for each client", "Your own creators, added to your roster", "Our creators when you need more", "Access levels for each team member", "One named contact at MakeUGC", "Lower fees for higher volume"] },
      {
        kind: "pairs",
        heading: "Who sees what",
        columns: ["Role", "Access"],
        rows: [
          ["Account manager", "All clients and campaigns"],
          ["Campaign manager", "The campaigns they run"],
          ["Finance", "Invoices and payment status"],
        ],
      },
      { kind: "prose", heading: "Fees", text: ["Our standard fee is 10–15% of the creator’s rate. Agencies producing 30 or more videos a month can agree on a lower rate, starting at 8%."] },
    ],
    faqHeading: "Questions from agencies",
    faq: [
      { id: "client", question: "Will our clients see MakeUGC?", answer: "Only if you want them to. You download the final videos and share them under your own name." },
      { id: "roster", question: "Who pays the creators we bring?", answer: "Payments go to the creator directly, not through your agency." },
    ],
  },
  {
    slug: "influencers",
    tone: "tangerine",
    name: "For influencers",
    summary: "Paid campaigns with a clear brief, a contract and a schedule.",
    meta: { title: "Brand Deals for Influencers", description: "Paid brand campaigns for influencers, with a full brief upfront, a written contract and one contact between you and the brand." },
    title: "Brand deals with the messy parts handled",
    intro: "You see the full brief before you commit. We deal with the contract, the payment and the brand.",
    clip: { file: "street", alt: "A woman in a pale blazer walks through a city street" },
    action: { label: "Sign up as a creator", href: site.creatorSignupUrl },
    secondAction: { label: "Log in", href: site.signInUrl },
    sections: [
      { kind: "list", heading: "What we handle for you", items: ["Checking the brief", "Negotiating with the brand", "The written contract", "Payment dates", "Ad rights and partnership ads", "Changes that go beyond the brief"] },
      { kind: "prose", heading: "Engagement matters more than followers", text: ["There is no fixed follower minimum. We look at how many people watch your posts, how they respond and whether they match the brand’s buyers."] },
      { kind: "prose", heading: "You stay in control", text: ["You can turn down any brief before accepting it. If a brand wants to run your post as an ad, that is a separate permission with its own fee."] },
    ],
    faqHeading: "Questions from influencers",
    faq: [
      { id: "exclusive", question: "Do I have to work only with MakeUGC?", answer: "No. We don’t ask for exclusivity." },
      { id: "changes", question: "What if the brand asks for major changes?", answer: "Small fixes are part of the job. If the brand changes direction, we treat it as new work." },
      { id: "pay", question: "When do I get paid?", answer: "The fee and payment dates are confirmed with each brief, before you accept it." },
    ],
  },
  {
    slug: "studio",
    tone: "night",
    name: "Studio production",
    summary: "A set, a crew and models we cast, when you want more control.",
    meta: { title: "UGC Studio Production", description: "Studio-shot UGC videos with models we cast, scripting, editing and captions included. Single videos, day shoots and commercials." },
    title: "Book the studio, leave with the ads",
    intro: "We cast the models, write the scripts, film and edit. You send the product.",
    clip: { file: "desk", alt: "Hands show a tripod, a wireless microphone and a phone stand" },
    action: call,
    secondAction: { label: "See pricing", href: "/pricing" },
    sections: [
      { kind: "list", heading: "Included in studio videos", items: ["Scriptwriting", "Model casting and direction", "Color grading, music and captions", "9:16, 1:1 and 16:9 files", "12 months of organic and paid use", "One contact from brief to delivery"] },
      {
        kind: "pairs",
        heading: "How a shoot runs",
        columns: ["Step", "What happens"],
        rows: [
          ["Call", "We agree on the goal, the look and the number of videos"],
          ["Product", "You ship samples to the studio"],
          ["Shoot", "We script, cast, film and edit"],
          ["Delivery", "You receive finished files, usually within 7 to 10 working days"],
        ],
      },
    ],
    faqHeading: "Studio questions",
    faq: [
      { id: "script", question: "Can we send our own script?", answer: "Yes. You can also ask us to write it. Scripting is included either way." },
      { id: "raw", question: "Can we have the raw footage?", answer: "Yes, for an extra fee. Ask for it when we scope the shoot." },
      { id: "rush", question: "Can you deliver faster?", answer: "Often, yes. Tell us your date on the call and we’ll confirm whether we can meet it." },
    ],
  },
  {
    slug: "ai-ugc",
    tone: "violet",
    name: "AI UGC",
    summary: "AI-generated presenters for fast tests, with people writing and editing.",
    meta: { title: "AI UGC Video Ads", description: "AI-generated video ads with human strategy, scripts and editing. Test more hooks and languages before you book a shoot." },
    title: "AI video for the tests you’d never film",
    intro: "Our team writes the hooks, directs the tone and edits the result. AI replaces the camera, not the thinking.",
    action: call,
    secondAction: { label: "See human UGC", href: "/services/ugc-video-ads" },
    sections: [
      {
        kind: "pairs",
        heading: "AI or a real creator?",
        text: "We offer both, and we’ll tell you when AI is the wrong choice.",
        columns: ["Use AI when", "Use a creator when"],
        rows: [
          ["You want to test many hooks quickly", "The product has to be held, worn or tasted"],
          ["You need one ad in several languages", "The ad depends on personal experience"],
          ["The offer changes often", "You want the creator’s audience too"],
        ],
      },
      { kind: "prose", heading: "We’re open about what’s AI", text: ["We never present an AI presenter as a real customer or creator. You’ll always know which videos are generated, and we label them where platforms require it."] },
    ],
    faqHeading: "AI UGC questions",
    faq: [
      { id: "review", question: "Who writes and checks the videos?", answer: "People do. A strategist writes the script and an editor reviews and finishes every video." },
      { id: "mix", question: "Can we use both in one campaign?", answer: "Yes. A common approach is to test hooks with AI, then film the winners with real creators." },
    ],
  },
]);

export type MorePageContent = (typeof morePages)[number];

export const howItWorksPage = z.object({ meta: MetaSchema, title: z.string(), intro: z.string() }).parse({
  meta: { title: "How It Works", description: "How a MakeUGC project runs, from the first brief to finished files, and what we need from you at each step." },
  title: "Four steps. You approve each one.",
  intro: "Here’s what we do, and the one thing we need from you each time.",
});
