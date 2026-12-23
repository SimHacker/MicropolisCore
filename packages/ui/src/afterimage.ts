/**
 * Afterimages: when a value changes by more than one step between two draws, the steps it passed
 * through are drawn faintly under it, so fast change blurs and slow change stays sharp. The Tcl/Tk
 * SimCity's date display did this (micropolis-activity/src/sim/w_date.c): an 8-bit X11 display's
 * cheap phosphor. These are its rules, kept apart from any drawing.
 */

export const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

export interface DateGhosts {
	/** Months passed through (0 to 11), oldest first, not including the current one. */
	months: number[];
	/** Years passed through, oldest first, not including the current one. */
	years: number[];
}

/**
 * What the Tk date display drew in dark grey under the new date, moving from `last` to `now`
 * (months 0 to 11): every month passed, at most eleven, none when only one month passed; and
 * when the year changed, the years passed, at most the last ten.
 */
export function dateGhosts(last: { month: number; year: number }, now: { month: number; year: number }): DateGhosts {
	let yearsPassed = now.year - last.year;
	if (yearsPassed < 0) yearsPassed = 1;
	if (yearsPassed > 9) yearsPassed = 9;
	let monthsPassed = now.month - last.month + 12 * yearsPassed;
	if (monthsPassed > 11) monthsPassed = 11;
	if (monthsPassed === 1 || monthsPassed < 0) monthsPassed = 0;
	const months: number[] = [];
	for (let i = 0, m = last.month; i < monthsPassed; i++, m = (m + 1) % 12) months.push(m);
	const years: number[] = [];
	if (monthsPassed && now.year !== last.year) {
		for (let y = Math.max(last.year, now.year - 10); y < now.year; y++) years.push(y);
	}
	return { months, years };
}

/**
 * The general case: the values a counter passed through from `last` to `now` by `step`, not
 * including either end, at most `max`, none if it moved by one step or went backwards.
 */
export function stepsBetween(last: number, now: number, step = 1, max = 11): number[] {
	const out: number[] = [];
	if (step <= 0 || now - last <= step) return out;
	for (let v = Math.max(last + step, now - max * step); v < now && out.length < max; v += step) out.push(v);
	return out;
}
