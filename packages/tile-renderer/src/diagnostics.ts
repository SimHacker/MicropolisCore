/**
 * What the map renderers say on the console when something goes wrong: every error, and every
 * fallback, so a map that draws wrongly or not at all on someone's browser can be diagnosed from
 * their console.
 */

/** Counts each distinct message; logs it the first time, then at 10, 100, 1000... times seen. */
export class ErrorTally {
	private counts = new Map<string, number>();

	constructor(private readonly prefix: string) {}

	/** Log `message` (as an error, or a warning) unless it was logged too recently; returns times seen. */
	report(message: string, level: 'error' | 'warn' = 'error'): number {
		const n = (this.counts.get(message) ?? 0) + 1;
		this.counts.set(message, n);
		if (n === 1 || Math.log10(n) % 1 === 0) {
			const text = `${this.prefix} ${message}${n > 1 ? ` (seen ${n} times)` : ''}`;
			if (level === 'error') console.error(text);
			else console.warn(text);
		}
		return n;
	}
}

/** A sprite sheet that did not load: said once per sheet, since the sprites on it will be missing. */
export function warnSheetFailed(renderer: string, url: string, error: unknown): void {
	console.warn(`[${renderer}] sprite sheet ${url} did not load; its sprites will be missing:`, error);
}
