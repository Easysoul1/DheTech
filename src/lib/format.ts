/** "2026-12-18" → "18 December 2026" (British/Nigerian order, stable across time zones). */
export function formatPostDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
