import { z } from "zod";

export const ClaimItemSchema = z.object({
  id: z.string(),
  claim: z.string(),
  status: z.enum(["substantiated", "needs_owner_data", "needs_permission"]),
  allowedWording: z.string(),
});

export const ClaimListSchema = z.array(ClaimItemSchema);

export type ClaimItem = z.infer<typeof ClaimItemSchema>;

export const claimsRegister: ClaimItem[] = ClaimListSchema.parse([
  {
    id: "operating-since-2024",
    claim: "Operating since 2024",
    status: "substantiated",
    allowedWording: "Operating since 2024",
  },
  {
    id: "vetted-creator-pool",
    claim: "A vetted creator pool",
    status: "substantiated",
    allowedWording: "A vetted creator pool",
  },
  {
    id: "usage-rights-process",
    claim: "Usage-rights and licensing process built into projects",
    status: "substantiated",
    allowedWording: "Usage rights agreed in writing for every project",
  },
  {
    id: "workflow-tracking",
    claim: "Structured briefing, review and delivery workflow",
    status: "substantiated",
    allowedWording: "Every asset tracked from brief to final file",
  },
  {
    id: "industry-experience",
    claim: "Experience across D2C and e-commerce, fintech and consumer apps",
    status: "substantiated",
    allowedWording:
      "Experience across D2C and e-commerce, fintech and consumer apps",
  },
]);
