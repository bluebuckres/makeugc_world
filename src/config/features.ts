/**
 * Feature flags — controls visibility of unverified content sections.
 *
 * Rules:
 * - When false, the section must not exist in the DOM at all.
 * - Prices live only in src/content/pages/pricing.ts.
 */
export const features = {
  showCaseStudies: false,
  showCreatorProfiles: false,
  showTestimonials: false,
  showClientLogos: false,
  showResearchStats: false,
  showMarketPages: false,
  enablePitchMicrosite: false,
  /** Consent-gated analytics — ID configured via env */
  enableAnalytics: false,
} as const;

