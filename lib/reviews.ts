export type Review = {
  id: string;
  company: string;
  rating: number;
  industry: string;
  quote: string;
  name: string;
  role: string;
};

/**
 * Homepage social proof — only real client feedback.
 * Do not invent personal names or fictional companies for SEO/social proof.
 */
/**
 * Add a review here only after a real client has given it and agreed to publish it
 * (name, role and company). The Exception Works entry was removed on 18 Dec 2026:
 * it was not from a real engagement.
 */
export const reviews: Review[] = [];
