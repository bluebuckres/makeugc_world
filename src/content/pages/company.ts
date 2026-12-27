import { z } from "zod";
import { ClipSchema, MetaSchema, QaSchema, SectionSchema } from "./schema";

export const aboutPage = z
  .object({
    meta: MetaSchema,
    title: z.string(),
    intro: z.string(),
    story: z.array(z.string()),
    storyHeading: z.string(),
    beliefsHeading: z.string(),
    beliefs: z.array(z.object({ name: z.string(), text: z.string() })),
  })
  .parse({
    meta: {
      title: "About Us",
      description: "Who we are, how we work and why brands use one accountable partner for UGC, influencer and creative production.",
    },
    title: "We started by fixing one broken job",
    intro: "Brands knew creator videos worked. Getting them made was the problem.",
    storyHeading: "How we got here",
    story: [
      "Finding creators meant scrolling through direct messages. Every rate was a negotiation. Every deliverable had to be chased. By the time a video was ready, the campaign had often moved on.",
      "We began by taking that work off brands’ hands: casting, briefing, scripts, edits and rights. Clients then asked us to run their influencer campaigns with the same discipline, so we do that too.",
      "MakeUGC.world is how we bring that process to brands in more markets.",
    ],
    beliefsHeading: "What we’ve come to believe",
    beliefs: [
      { name: "The creative does the targeting", text: "Ad platforms now find much of the audience for you. The ad has to give the right person a reason to stop." },
      { name: "A good script beats a good camera", text: "A phone, decent light and an honest delivery will outperform an expensive shoot with nothing to say." },
      { name: "Every ad gets tired", text: "Healthy ad accounts don’t depend on one great video. They always have the next few ready to test." },
      { name: "Rights belong in the brief", text: "Sorting out usage after filming is slow and expensive. We agree on it first." },
    ],
  });

export const creatorsPage = z
  .object({
    meta: MetaSchema,
    title: z.string(),
    intro: z.string(),
    applyLabel: z.string(),
    applyNote: z.string(),
    clip: ClipSchema,
    sections: z.array(SectionSchema),
    faqHeading: z.string(),
    faq: z.array(QaSchema),
  })
  .parse({
    meta: {
      title: "Join Our Creator Network",
      description: "Apply to work on paid UGC and influencer campaigns. Set your own rate. You don’t need a following for UGC work.",
    },
    title: "Get paid to make videos for brands",
    intro: "You set your own rate. We bring the briefs and deal with the client. You don’t need followers for UGC work.",
    applyLabel: "Sign up as a creator",
    applyNote: "Sign-up and log-in open on app.makeugc.in, our creator platform.",
    clip: { file: "office", alt: "A woman in a gray suit walks through an office" },
    sections: [
      {
        kind: "pairs",
        heading: "Who we work with",
        columns: ["If you are a", "What we look for"],
        rows: [
          ["UGC creator", "You are comfortable on camera. No followers needed."],
          ["Influencer", "Your audience fits the brands we work with."],
          ["Photographer", "You have a portfolio of product or lifestyle work."],
          ["Video editor", "You cut short vertical video and understand pacing."],
        ],
      },
      {
        kind: "list",
        heading: "Your sample video",
        text: "This matters more than anything else in your application. Use any product you have at home.",
        items: [
          "30 to 90 seconds long",
          "You are on camera and speaking",
          "The product is being used",
          "Good light and clear sound",
          "No heavy filters",
          "Your own voice, not a script read aloud",
        ],
      },
      {
        kind: "list",
        heading: "What we expect",
        items: [
          "Follow the brief",
          "Tell us early if you will be late",
          "Keep raw footage for seven days",
          "Never make false claims about a product",
          "Never submit AI-generated footage as your own",
          "Keep briefs confidential",
        ],
      },
    ],
    faqHeading: "Creator questions",
    faq: [
      { id: "camera", question: "Do I need a professional camera?", answer: "No. Most UGC is filmed on a phone. Light, sound and confidence matter more." },
      { id: "work", question: "Will I always get work?", answer: "No. We contact you when a brief fits your market, niche and style." },
      { id: "pay", question: "How do I get paid?", answer: "The fee and payment dates are confirmed with each brief, before you accept it." },
      { id: "edit", question: "Do I have to edit the video?", answer: "Usually not. Most briefs ask for trimmed clips, and our editors do the rest." },
      { id: "exclusive", question: "Can I work with other agencies?", answer: "Yes. We don’t ask for exclusivity." },
    ],
  });

export const contactPage = z
  .object({
    meta: MetaSchema,
    title: z.string(),
    intro: z.string(),
    agendaHeading: z.string(),
    agenda: z.array(z.string()),
    form: z.object({
      heading: z.string(),
      text: z.string(),
      fallback: z.string(),
      name: z.string(),
      email: z.string(),
      company: z.string(),
      website: z.string(),
      optional: z.string(),
      goal: z.string(),
      goalHint: z.string(),
      submit: z.string(),
      sending: z.string(),
      consent: z.string(),
      consentLink: z.string(),
      success: z.string(),
      invalid: z.string(),
      failure: z.string(),
    }),
  })
  .parse({
    meta: {
      title: "Book a Strategy Call",
      description: "Talk through your product, audience and goals. Book a strategy call or request a sample concept.",
    },
    title: "Book a strategy call",
    intro: "Pick a time for a 30-minute video call. Bring your product, your current ads and the result you’re after. If we’re not the right fit, we’ll tell you.",
    agendaHeading: "What we’ll cover",
    agenda: [
      "Who you sell to and what they need to see",
      "What your current ads are doing well and badly",
      "Whether you need content, reach or both",
      "A realistic scope, timeline and budget",
    ],
    form: {
      heading: "Request a sample concept",
      text: "Tell us about the product and we’ll reply by email.",
      fallback: "Email us your product link, who it’s for and what you want people to do after seeing the ad.",
      name: "Your name",
      email: "Work email",
      company: "Company",
      website: "Website or app link",
      optional: "optional",
      goal: "What do you want the ads to do?",
      goalHint: "For example: more trial sign-ups from product managers in the US",
      submit: "Request a Sample Concept",
      sending: "Sending…",
      consent: "We use these details only to reply to you. Read our",
      consentLink: "privacy policy",
      success: "Thanks. Your request has been sent, and we’ll reply by email.",
      invalid: "Check the highlighted fields and try again.",
      failure: "Your request wasn’t sent. Please try again or email us at",
    },
  });
