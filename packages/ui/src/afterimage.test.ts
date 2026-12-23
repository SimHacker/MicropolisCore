import { describe, expect, it } from 'vitest';
import { dateGhosts, stepsBetween } from './afterimage';

describe('date ghosts, as the Tk date display', () => {
	it('stays sharp when one month passes', () => {
		expect(dateGhosts({ month: 3, year: 1950 }, { month: 4, year: 1950 })).toEqual({ months: [], years: [] });
	});
	it('smears the months passed when several pass', () => {
		expect(dateGhosts({ month: 3, year: 1950 }, { month: 6, year: 1950 }).months).toEqual([3, 4, 5]);
	});
	it('wraps across a year and smears the year', () => {
		expect(dateGhosts({ month: 10, year: 1950 }, { month: 1, year: 1951 })).toEqual({ months: [10, 11, 0], years: [1950] });
	});
	it('smears at most eleven months and ten years', () => {
		const g = dateGhosts({ month: 0, year: 1900 }, { month: 0, year: 1950 });
		expect(g.months).toHaveLength(11);
		expect(g.years).toEqual([1940, 1941, 1942, 1943, 1944, 1945, 1946, 1947, 1948, 1949]);
	});
});

describe('steps between', () => {
	it('lists what a counter skipped over', () => {
		expect(stepsBetween(10, 14)).toEqual([11, 12, 13]);
		expect(stepsBetween(10, 11)).toEqual([]);
		expect(stepsBetween(10, 5)).toEqual([]);
		expect(stepsBetween(0, 100, 1, 3)).toEqual([97, 98, 99]);
	});
});
