export interface Testimonial {
  quote: string;
  name: string;
  event: string;
}

/**
 * Only add quotes from real clients who agreed to be named.
 * While this list is empty, the homepage hides the section.
 */
export const testimonials: Testimonial[] = [];
