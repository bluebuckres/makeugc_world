import { z } from "zod";

/**
 * Environment validation. Only variables needed by shipped features are required.
 * Server-only secrets are optional until the phase that uses them; they must never
 * be prefixed NEXT_PUBLIC_.
 */
const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("https://makeugc.world"),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
  NEXT_PUBLIC_POSTHOG_HOST: z.string().url().optional(),
});

export const env = schema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY || undefined,
  NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST || undefined,
});
