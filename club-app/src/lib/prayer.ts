// Require the exact opening and a prayer body. Never silently edit submitted copy.
export function validPrayer(text: string): boolean {
  return text.startsWith("Dear God,") && text.slice(9).trim().length > 0 && !text.includes("\u2014");
}
export const prayerFeedback = "Start your prayer with “Dear God,” and add the prayer in your own words. Please use simple punctuation.";
