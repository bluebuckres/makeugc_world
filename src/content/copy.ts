import { z } from "zod";
import { site } from "@/config/site";

const LinkSchema = z.object({ label: z.string(), href: z.string() });

const ClipSchema = z.object({
  /** File name in public/video, without extension. Needs an .mp4 and a .webp poster. */
  file: z.string(),
  product: z.string(),
  format: z.string(),
  alt: z.string(),
});

const HookSchema = z.object({
  id: z.string(),
  file: z.string(),
  line: z.string(),
  approach: z.string(),
  /** Length of the opening in seconds, before the shared footage starts. */
  hookSeconds: z.number().positive(),
});

export const HomeCopySchema = z.object({
  cta: z.object({ call: LinkSchema, sample: LinkSchema, creator: LinkSchema, signIn: LinkSchema }),
  hero: z.object({ title: z.string(), intro: z.string(), clips: z.array(ClipSchema).length(6) }),
  switcher: z.object({
    title: z.string(),
    heading: z.string(),
    note: z.string(),
    openingLabel: z.string(),
    sharedLabel: z.string(),
    videoLabel: z.string(),
    hooks: z.array(HookSchema).min(1),
  }),
  platform: z.object({ heading: z.string(), text: z.string(), link: LinkSchema }),
  services: z.object({ heading: z.string(), link: LinkSchema, tileLabel: z.string() }),
  paths: z.object({
    brands: z.object({ heading: z.string(), text: z.string(), points: z.array(z.string()) }),
    creators: z.object({ heading: z.string(), text: z.string(), points: z.array(z.string()) }),
  }),
  compare: z.object({
    heading: z.string(),
    intro: z.string(),
    rowLabel: z.string(),
    columns: z.tuple([z.string(), z.string()]),
    rows: z.array(z.object({ label: z.string(), values: z.tuple([z.string(), z.string()]) })),
  }),
  process: z.object({
    heading: z.string(),
    partLabel: z.string(),
    steps: z.array(z.object({ name: z.string(), text: z.string(), part: z.string() })),
  }),
  faq: z.object({ heading: z.string() }),
  call: z.object({ heading: z.string(), text: z.string() }),
  pages: z.object({ home: z.string(), services: z.string(), allServices: z.string(), serviceQuestions: z.string() }),
  footer: z.object({ copyright: z.string() }),
});

export type HomeCopy = z.infer<typeof HomeCopySchema>;
export type Clip = z.infer<typeof ClipSchema>;
export type Hook = z.infer<typeof HookSchema>;

export const homeCopy: HomeCopy = HomeCopySchema.parse({
  cta: {
    call: { label: "Book a Strategy Call", href: site.bookingUrl },
    sample: { label: "Request a Sample Concept", href: "/contact#sample" },
    creator: { label: "Sign up as a creator", href: site.creatorSignupUrl },
    signIn: { label: "Log in", href: site.signInUrl },
  },
  hero: {
    title: "UGC video ads, made by real creators",
    intro:
      "We cast the creators, run the production and deliver videos ready for paid social. You follow every project in one dashboard.",
    clips: [
      { file: "serum", product: "Skincare serum", format: "Creator review", alt: "A woman holds up a blue serum bottle and applies it" },
      { file: "street", product: "Footwear and tailoring", format: "Street style film", alt: "A woman in a pale blazer walks through a city street, then poses by an iron gate" },
      { file: "sunscreen", product: "Sunscreen", format: "First use", alt: "A woman beside a pool applies sunscreen" },
      { file: "matcha", product: "Matcha", format: "Routine video", alt: "Matcha is poured over milk and stirred, then a woman drinks it" },
      { file: "office", product: "Workwear", format: "Outfit film", alt: "A woman in a gray suit walks through an office" },
      { file: "adapter", product: "Travel adapter", format: "Product demo", alt: "A hand turns a black travel adapter, then uses it on a trip" },
    ],
  },
  switcher: {
    title: "Same ad. Three ways to stop the scroll.",
    heading: "Pick an opening to watch",
    note: "After the opening, all three play the same footage. You can test the first few seconds without paying for another shoot.",
    openingLabel: "Opening",
    sharedLabel: "Same footage",
    videoLabel: "Creator-made perfume ad in vertical format",
    hooks: [
      {
        id: "story",
        file: "hook-story",
        line: "My girlfriends came over the other day and they were literally trying to steal it",
        approach: "Starts with a story",
        hookSeconds: 4.7,
      },
      {
        id: "proof",
        file: "hook-proof",
        line: "Trust me guys, the compliments, they’ve been rolling in",
        approach: "Starts with other people’s reactions",
        hookSeconds: 4.2,
      },
      {
        id: "surprise",
        file: "hook-surprise",
        line: "And no, it’s not just vanilla",
        approach: "Starts by correcting an assumption",
        hookSeconds: 6.46,
      },
    ],
  },
  platform: {
    heading: "Know where every video stands",
    text: "Your briefs, creators, reviews, messages and payments sit in one place. Try the preview.",
    link: { label: "Explore the platform", href: "/platform" },
  },
  services: {
    heading: "What we can make for you",
    link: { label: "See all services", href: "/services" },
    tileLabel: "Learn more",
  },
  paths: {
    brands: {
      heading: "I need videos",
      text: "Tell us the product and the goal. We’ll bring the creators, the scripts and a clear price.",
      points: ["Approve every creator", "Usage rights in writing", "No subscription"],
    },
    creators: {
      heading: "I make videos",
      text: "Create a profile, set your own rate and apply for paid briefs from brands.",
      points: ["No followers needed for UGC", "No exclusivity", "See the full brief first"],
    },
  },
  compare: {
    heading: "UGC production or influencer marketing?",
    intro: "They are often sold as one thing. They have different contracts, rights and measures of success, so we scope them separately.",
    rowLabel: "Question",
    columns: ["UGC production", "Influencer marketing"],
    rows: [
      { label: "What you buy", values: ["Video content and the right to use it", "Access to a creator’s audience"] },
      { label: "Where it runs", values: ["Your ads, website and social accounts", "The creator’s own accounts"] },
      { label: "Who publishes it", values: ["You or your media buyer", "The creator, after your approval"] },
      { label: "What rights you need", values: ["Territory, duration and channels, set for each project", "Separate permission to run the post as a partnership ad"] },
      { label: "How you judge it", values: ["Installs, trial sign-ups or demo bookings from your ads", "Reach and engagement with the creator’s audience"] },
    ],
  },
  process: {
    heading: "How a project runs",
    partLabel: "Your part",
    steps: [
      { name: "Brief and audit", text: "We learn the product, the buyer and the funnel, then review your current ads and what others in your category are running.", part: "Give us product access, brand guidelines and approved claims." },
      { name: "Creative direction", text: "We bring angles, hooks, scripts and a shortlist of creators.", part: "Approve the direction and the creators before anything is booked." },
      { name: "Production", text: "Creators film, we edit and check every file against the brief.", part: "Send one set of consolidated notes. One revision round is included." },
      { name: "Delivery", text: "You get platform-ready files, written usage rights and a plan for the next set of tests.", part: "Launch the ads and share what you learn." },
    ],
  },
  faq: { heading: "Questions buyers ask first" },
  call: {
    heading: "Tell us what you’re selling",
    text: "A strategy call takes 30 minutes. We’ll talk through your product, audience and goals, and tell you if we’re not the right fit. You can also ask for a sample concept first.",
  },
  pages: { home: "Home", services: "Services", allServices: "All services", serviceQuestions: "Common questions" },
  footer: { copyright: "© 2026 MakeUGC.world" },
});
