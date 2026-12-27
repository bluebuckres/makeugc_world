import { z } from "zod";
import { ClipSchema, MetaSchema, QaSchema, SectionSchema, ToneSchema } from "./schema";

const ServicePageSchema = z.object({
  slug: z.string(),
  tone: ToneSchema,
  name: z.string(),
  summary: z.string(),
  meta: MetaSchema,
  title: z.string(),
  intro: z.string(),
  clip: ClipSchema.optional(),
  sections: z.array(SectionSchema),
  faq: z.array(QaSchema),
});

export type ServicePageContent = z.infer<typeof ServicePageSchema>;

export const servicePages: ServicePageContent[] = z.array(ServicePageSchema).parse([
  {
    slug: "ugc-video-ads",
    tone: "violet",
    name: "UGC video ads",
    summary: "Creator-made ads for Meta, TikTok, Reels and Shorts, with several openings and cuts to test.",
    meta: {
      title: "UGC Video Ads Agency",
      description: "Creator-made UGC video ads for Meta, TikTok, Reels and Shorts, with variations for testing and usage rights agreed upfront.",
    },
    title: "UGC video ads built for paid social",
    intro:
      "We research the angle, write the script, brief the right creator and deliver the ad in every cut your media buyer needs. Usage rights are agreed in writing before filming.",
    clip: { file: "tote", alt: "A woman shows a green leather tote bag to the camera" },
    sections: [
      {
        kind: "list",
        heading: "What you get",
        items: [
          "Audience and angle research",
          "Hooks and scripts",
          "Creator casting and briefing",
          "Filming and editing",
          "Several openings and cuts per concept",
          "9:16, 4:5 and 1:1 files",
          "Captions",
          "Written usage rights",
        ],
      },
      {
        kind: "prose",
        heading: "Why we film more than one opening",
        text: [
          "A single video rarely tells you what works. If it fails, you don’t know whether the problem was the offer, the creator or the first three seconds.",
          "We film several openings for the same body. Your media buyer can test one thing at a time and replace a tired ad without waiting for another shoot.",
        ],
      },
      {
        kind: "pairs",
        heading: "Formats we produce",
        columns: ["Format", "Works well when"],
        rows: [
          ["Creator testimonial", "Buyers need to hear it from someone like them"],
          ["Problem and solution", "The problem is common and easy to show"],
          ["Screen-recorded walkthrough", "The product is software"],
          ["Unboxing and first use", "The product has a strong first impression"],
          ["Founder to camera", "Trust in the company matters as much as the product"],
        ],
      },
      {
        kind: "prose",
        heading: "Usage rights and partnership ads",
        text: [
          "Paid usage, territory, duration and channels are set out for each project. Partnership ads, which run from the creator’s own handle, need separate permission. We arrange that before filming, so nothing holds up your launch.",
        ],
      },
    ],
    faq: [
      { id: "count", question: "How many videos come from one concept?", answer: "Several opening and cut variations. We agree on the exact number in the scope." },
      { id: "media", question: "Do you run the ads for us?", answer: "No. We deliver the creative. Your team or media partner manages the spend." },
      { id: "footage", question: "Can we get the raw footage?", answer: "Yes. Ask for it when we scope the project, because it affects the creator’s fee." },
    ],
  },
  {
    slug: "ugc-video-production",
    tone: "sun",
    name: "Product demos",
    summary: "A creator uses your product on camera or on screen, so buyers understand it before they click.",
    meta: {
      title: "UGC Production & Product Demos",
      description: "Creator-led UGC video production and product demo videos, from creator casting and briefing to review rounds and platform-ready delivery.",
    },
    title: "Product demos and UGC video production",
    intro:
      "Some products can’t be explained in a thumbnail. We cast a creator who can use yours properly, then film the moment it proves itself.",
    clip: { file: "adapter", alt: "A hand turns a black travel adapter, then uses it on a trip" },
    sections: [
      {
        kind: "list",
        heading: "What we make",
        items: [
          "Creator-narrated walkthroughs",
          "Screen recordings with a face and voice",
          "Feature explainers",
          "First-use and onboarding videos",
          "Use-case stories",
          "Founder-led and expert-led videos",
        ],
      },
      {
        kind: "pairs",
        heading: "Who does what",
        text: "You deal with one team. You never have to chase a creator.",
        columns: ["We handle", "You provide"],
        rows: [
          ["Scripts and storyboards", "The claims we are allowed to make"],
          ["Creator casting and briefing", "Approval of the creator"],
          ["Shoot guidance, editing and captions", "Product access or samples"],
          ["Quality checks and revisions", "One set of consolidated notes"],
        ],
      },
      {
        kind: "prose",
        heading: "When an expert is the better choice",
        text: [
          "A relatable creator is not always the most convincing person. For technical, medical or financial products, we can film your founder or a specialist alongside creator content.",
        ],
      },
    ],
    faq: [
      { id: "need", question: "What do you need from us to start?", answer: "Product access, a brief, brand guidelines, approved claims and one person who can approve work." },
      { id: "own", question: "Can you work with footage we already have?", answer: "Yes. We can edit your existing footage into creator-style formats." },
    ],
  },
  {
    slug: "influencer-marketing",
    tone: "tangerine",
    name: "Influencer marketing",
    summary: "We find and vet creators, negotiate, manage approvals and report on results.",
    meta: {
      title: "Influencer Marketing Agency",
      description: "Creator discovery, vetting, negotiation, content approvals and reporting for brands that want creator reach and partnership ads.",
    },
    title: "Influencer marketing you can account for",
    intro:
      "We run the campaign from shortlist to report. You approve every creator, every post and every fee before it is committed.",
    clip: { file: "sunscreen", alt: "A woman beside a pool applies sunscreen" },
    sections: [
      {
        kind: "list",
        heading: "What we manage",
        items: [
          "Creator discovery and shortlist",
          "Audience and engagement checks",
          "Negotiation and contracts",
          "Briefing and content approvals",
          "Posting schedule",
          "Tracked links and reporting by creator",
        ],
      },
      {
        kind: "prose",
        heading: "How we choose creators",
        text: [
          "We start with who follows them and whether those people could buy from you. Then we look at the quality of their work, how they handle sponsored posts and whether they deliver on time.",
          "Follower count comes last. A smaller creator with the right audience is often the better buy.",
        ],
      },
      {
        kind: "prose",
        heading: "Partnership ads",
        text: [
          "Running an ad from the creator’s own handle can add credibility and reach. It needs the creator’s permission, a fixed duration and agreed terms. We settle all three before the first post goes live.",
        ],
      },
      {
        kind: "prose",
        heading: "Disclosure and claims",
        text: [
          "Creators label sponsored content as the platform and local rules require. Your agreement sets out who is responsible for checking product claims.",
        ],
      },
    ],
    faq: [
      { id: "promise", question: "Can you promise a certain reach or number of sales?", answer: "No. We can show you how each creator’s recent posts have performed, and we report on what your campaign delivers." },
      { id: "fees", question: "Who pays the creators?", answer: "Creator fees are a separate budget. You approve them before we confirm anyone." },
    ],
  },
  {
    slug: "creative-strategy",
    tone: "lilac",
    name: "Creative strategy",
    summary: "Research, angles, hooks, scripts and a testing plan. You can buy this on its own.",
    meta: {
      title: "Creative Strategy for Paid Social",
      description: "Audience and ad research, creative angles, hooks, scripts and a testing plan, built before a single creator is briefed.",
    },
    title: "Creative strategy for paid social",
    intro:
      "Decide what to say, and why it might work, before you pay anyone to film it. You get a plan your team can use with us or without us.",
    sections: [
      {
        kind: "list",
        heading: "What’s in the plan",
        items: [
          "Audience and buyer research",
          "A review of your current ads",
          "A review of ads in your category",
          "Angles, ranked by priority",
          "Hooks and full scripts",
          "A testing roadmap",
        ],
      },
      {
        kind: "pairs",
        heading: "Five ways to open the same ad",
        text: "These are sample lines for an imaginary budgeting app. We write a set like this for each angle, then test them against each other.",
        columns: ["Approach", "Sample opening"],
        rows: [
          ["Problem", "“I checked my balance three times today and I still don’t know where it went.”"],
          ["Outcome", "“This is the first month I’ve paid rent without moving money around.”"],
          ["Demonstration", "“Watch what happens when I connect my card.”"],
          ["Curiosity", "“There’s one subscription almost everyone forgets about.”"],
          ["Contrast", "“This was my spreadsheet. This is what I use now.”"],
        ],
      },
      {
        kind: "prose",
        heading: "Matched to the goal",
        text: [
          "An ad for someone who has never heard of you should not look like an ad for someone who abandoned a sign-up. We plan formats and messages around the result you need, whether that is installs, trials, demo bookings or reach.",
        ],
      },
    ],
    faq: [
      { id: "alone", question: "Can we buy strategy without production?", answer: "Yes. The plan is yours to use with any production team." },
      { id: "refresh", question: "How often should the plan be updated?", answer: "Monthly is typical. Update it sooner if results drop or your offer changes." },
    ],
  },
]);

export const servicesOverview = z
  .object({ meta: MetaSchema, title: z.string(), intro: z.string(), included: SectionSchema, faq: z.array(QaSchema), faqHeading: z.string() })
  .parse({
    meta: {
      title: "UGC, Influencer & Creative Services",
      description: "UGC video ads, product demo videos, influencer marketing and creative strategy, delivered by one global creator-led team.",
    },
    title: "Everything between the brief and the ad",
    intro: "Use one or combine them. We scope content production and influencer campaigns separately, because you pay for different things and measure them differently.",
    included: {
      kind: "list",
      heading: "Included in every project",
      items: [
        "A written brief and scope",
        "Creators you approve",
        "Revision terms agreed upfront",
        "Usage rights in writing",
        "Files ready for each platform",
        "A plan for the next round",
      ],
    },
    faqHeading: "Before you choose",
    faq: [
      { id: "both", question: "Can we buy UGC and influencer marketing together?", answer: "Yes. We scope them separately and run them side by side when you need both content and reach." },
      { id: "media", question: "Do you handle media buying?", answer: "No. We deliver the creative and run creator campaigns. Your team or media partner manages the ad spend." },
    ],
  });
