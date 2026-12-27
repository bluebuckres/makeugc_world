import { z } from "zod";

export const WorkResultSchema = z.object({
  label: z.string(),
  value: z.string(),
  kind: z.enum(["reach", "engagement", "business-outcome"]),
  source: z.string().min(1, "Sourced proof must provide verifiable origin"),
  definition: z.string().min(1, "Sourced proof must define metric calculation"),
});

export const WorkItemSchema = z.object({
  slug: z.string(),
  published: z.boolean(),
  client: z.object({
    display: z.string(),
    anonymised: z.boolean(),
    permission: z.enum(["granted", "anonymised-only"]),
  }),
  industry: z.string(),
  services: z.array(z.string()),
  poster: z.string(),
  video: z.string().optional(),
  results: z.array(WorkResultSchema).max(1),
});

export const WorkListSchema = z.array(WorkItemSchema);

export type WorkItem = z.infer<typeof WorkItemSchema>;

/**
 * Real, sourced portfolio items only.
 * If empty, the WorkReel component does not render in the DOM.
 */
export const workList: WorkItem[] = WorkListSchema.parse([]);
