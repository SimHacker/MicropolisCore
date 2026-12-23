/** Formatting shared by the panels. English until @hyperties/i18n chooses a locale (I18N.md). */

const dollars = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const count = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/** $1,234 or -$1,234. */
export const money = (n: number): string => (n < 0 ? '-$' : '$') + dollars.format(Math.abs(n));

/** 1,234. */
export const number = (n: number): string => count.format(n);

/** +1,234, -1,234 or 0. */
export const signed = (n: number): string => (n > 0 ? '+' : '') + count.format(n);

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

/** Jan 1900. */
export const monthYear = (month: number, year: number): string => `${MONTHS[month] ?? ''} ${year}`;
