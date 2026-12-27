import { z } from "zod";

export const ClientSchema = z.object({
  name: z.string(),
  logoSrc: z.string(),
  industry: z.string(),
  permission: z.enum(["granted", "anonymised-only", "pending"]),
  descriptor: z.string().optional(),
});

export const ClientListSchema = z.array(ClientSchema);

export type Client = z.infer<typeof ClientSchema>;

/**
 * Real, permitted clients only.
 * If empty, the ClientSheet component does not render in the DOM.
 */
export const clients: Client[] = ClientListSchema.parse([]);

