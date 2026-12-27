import { z } from "zod";
import { site } from "@/config/site";
import { MetaSchema } from "./schema";

const LegalSchema = z.object({
  meta: MetaSchema,
  title: z.string(),
  updated: z.string(),
  sections: z.array(z.object({ heading: z.string(), text: z.array(z.string()), items: z.array(z.string()).optional() })),
});

export type LegalContent = z.infer<typeof LegalSchema>;

const contact = `${site.legal.entity}, ${site.legal.registeredOffice}. Email: ${site.email}`;

export const privacyPolicy = LegalSchema.parse({
  meta: { title: "Privacy Policy", description: "How MakeUGC.world collects, uses and shares personal information." },
  title: "Privacy policy",
  updated: "Last updated December 26, 2026",
  sections: [
    { heading: "Who we are", text: [`MakeUGC.world is operated by ${site.legal.entity}. In this policy, “we” means that company.`] },
    {
      heading: "What we collect",
      text: ["We collect what you choose to give us:"],
      items: [
        "Contact form: your name, work email, company, website and message",
        "Booking a call: the details you enter on our scheduling page",
        "Email: your address and anything you write to us",
        "Working with us: the briefs, files and billing details needed for the project",
      ],
    },
    { heading: "Cookies and analytics", text: ["This website does not use advertising cookies or analytics. Our hosting provider may keep standard server logs, which can include your IP address."] },
    { heading: "How we use it", text: ["We use your information to reply to you, prepare proposals, deliver projects, handle payments and meet legal obligations. We do not sell it."] },
    {
      heading: "Who we share it with",
      text: ["We share information only when it is needed for the purposes above:"],
      items: [
        "NeetoCal, which runs our scheduling page",
        "Telegram, which delivers contact form messages to our team",
        "Our email and hosting providers",
        "Creators on your project, limited to what the brief requires",
        "Authorities, when the law requires it",
      ],
    },
    { heading: "International transfers", text: ["We and our providers may process your information in countries other than your own."] },
    { heading: "How long we keep it", text: ["We keep enquiries for as long as we need them to respond and follow up. We keep project and billing records for as long as the law requires."] },
    { heading: "Your choices", text: [`You can ask to see, correct or delete your information by emailing ${site.email}. Depending on where you live, you may have further rights, including the right to complain to a data protection authority.`] },
    { heading: "Creators", text: ["Creator applications are made on app.makeugc.in, which has its own privacy policy."] },
    { heading: "Contact", text: [contact] },
  ],
});

export const termsOfService = LegalSchema.parse({
  meta: { title: "Terms of Service", description: "The terms that apply to the MakeUGC.world website and our services." },
  title: "Terms of service",
  updated: "Last updated December 26, 2026",
  sections: [
    { heading: "About these terms", text: [`MakeUGC.world is operated by ${site.legal.entity}. These terms apply when you use this website or our services. If you sign a separate agreement with us, that agreement takes priority.`] },
    { heading: "Proposals and prices", text: ["Prices on this website are a guide. The scope, price, payment schedule and delivery dates for your project are those in the written proposal you accept."] },
    { heading: "Usage rights", text: ["Your proposal states where, for how long and in which channels you may use the videos. Unless it says otherwise, you receive commercial usage rights for organic and paid use for 12 months, starting when the project is approved and paid for in full.", "Partnership ads that run from a creator’s account need the creator’s separate permission."] },
    {
      heading: "What we need from you",
      text: ["So that we can deliver on time, you agree to:"],
      items: ["Give us a clear and accurate brief", "Provide only claims you can support", "Send feedback within the agreed review period", "Pay according to the agreed schedule"],
    },
    { heading: "Claims and compliance", text: ["You are responsible for the accuracy of product claims and for meeting the advertising rules that apply to your product and markets."] },
    { heading: "Results", text: ["We do not promise any level of sales, reach or advertising performance. Results depend on factors we do not control, including your offer, your budget and the ad platforms."] },
    { heading: "Liability", text: ["To the extent the law allows, our liability for a project is limited to the amount you paid for that project."] },
    { heading: "Website content", text: ["The videos, text and design on this website belong to us, our clients or our creators. Please ask before reusing them."] },
    { heading: "Contact", text: [contact] },
  ],
});
