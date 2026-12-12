export type Price = { brand: string; model: string; serviceSlug: string; amount: string; duration: string };
/** Add only owner-approved prices and durations. Empty by design. */
export const prices: Price[] = [];
