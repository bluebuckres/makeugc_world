import { z } from "zod";

export const TestimonialSchema = z.object({
  quote: z.string().min(1),
  person: z.string().min(1),
  role: z.string().min(1),
  company: z.string().min(1),
  permission: z.literal("granted"),
  video: z.string().optional(),
});

export const TestimonialListSchema = z.array(TestimonialSchema);

export type Testimonial = z.infer<typeof TestimonialSchema>;

/**
 * Real, permitted client testimonials only.
 * If empty, the Quote component does not render in the DOM.
 */
export const testimonials: Testimonial[] = TestimonialListSchema.parse([]);

