export type Review = { name: string; date: string; rating: number; text: string; url: string };
/** The review section is hidden until verified reviews are configured. */
export const reviews: Review[] = [];
