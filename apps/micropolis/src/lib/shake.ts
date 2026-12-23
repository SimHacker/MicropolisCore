/**
 * An earthquake's shake, for every view of the city: a few seconds, rising then falling, in
 * screen pixels so it looks the same at any zoom or size. Two sines at different rates on each
 * axis, so it does not look like a single wobble.
 */
export const SHAKE_SECONDS = 3;
export const SHAKE_PIXELS = 9;
/** Strengths from here up are the Eggs' mega earthquake: far stronger, and longer. */
export const MEGA_QUAKE = 2000;

/** How strongly to shake for an engine strength (about 300 to 1000; 600 is typical; a mega one up to 10). */
export const shakeStrength = (engineStrength: number): number =>
	engineStrength >= MEGA_QUAKE ? Math.min(10, engineStrength / 600) : Math.max(0.4, Math.min(1.5, engineStrength / 600));

/** How long a mega earthquake shakes by default: a slow rise, a pounding, a smooth fall. */
export const MEGA_SECONDS = 10;
/** Its rise, up to four seconds, and its fall, up to two. */
const MEGA_RISE = 4;
const MEGA_FALL = 2;
let megaSeconds = MEGA_SECONDS;
/** How long the next mega earthquake shakes (the Eggs panel's duration), 3 to 30 seconds. */
export function setMegaSeconds(seconds: number): void {
	megaSeconds = Math.max(3, Math.min(30, seconds));
}

/** How long to shake for an engine strength. */
export const shakeSeconds = (engineStrength: number): number => (engineStrength >= MEGA_QUAKE ? megaSeconds : SHAKE_SECONDS);

/** Smooth from 0 to 1 and level at both ends (Perlin's smootherstep). */
const smooth = (x: number): number => {
	const t = Math.max(0, Math.min(1, x));
	return t * t * t * (t * (t * 6 - 15) + 10);
};

/**
 * How hard a shake is at `t` seconds, 0 to 1: the engine's rise and fall in one sine; a mega
 * earthquake's theatrical one: a rumble that starts barely there and builds slowly (smootherstep,
 * squared, so most of the rise comes at its end), full force held, a smooth fall.
 */
export function shakeEnvelope(t: number, seconds = SHAKE_SECONDS): number {
	if (t < 0 || t >= seconds) return 0;
	if (seconds <= SHAKE_SECONDS) return Math.sin((Math.PI * t) / seconds);
	const rise = Math.min(MEGA_RISE, seconds * 0.4);
	const fall = Math.min(MEGA_FALL, seconds * 0.25);
	return Math.min(smooth(t / rise) ** 2, smooth((seconds - t) / fall));
}

/**
 * The offset `t` seconds into a shake, in CSS pixels, or null once it is over. Each `seed` shakes
 * its own way (other phases, slightly other rates), so things shaken together move apart.
 */
export function shakePixels(t: number, strength: number, seed = 0, seconds = SHAKE_SECONDS): [number, number] | null {
	if (t < 0 || t >= seconds) return null;
	const amp = SHAKE_PIXELS * strength * shakeEnvelope(t, seconds);
	const k = 1 + 0.25 * Math.sin(seed * 2.399);
	const p = seed * 1.618;
	const x = 0.6 * Math.sin(2 * Math.PI * 13 * k * t + p) + 0.4 * Math.sin(2 * Math.PI * 21 * t + 1.3 + 2 * p);
	const y = 0.6 * Math.sin(2 * Math.PI * 11 * k * t + 0.7 + 3 * p) + 0.4 * Math.sin(2 * Math.PI * 17 * t + 2.1 + p);
	return [amp * x, amp * y];
}

/**
 * Shake an element with CSS transforms for an earthquake that started at `start` (performance.now):
 * one long over does nothing. Returns a function that stops it.
 */
export function shakeElement(el: HTMLElement, engineStrength: number, start = performance.now(), seed = 0): () => void {
	const strength = shakeStrength(engineStrength);
	const seconds = shakeSeconds(engineStrength);
	let frame = 0;
	const step = () => {
		const at = shakePixels((performance.now() - start) / 1000, strength, seed, seconds);
		if (!at) {
			el.style.transform = '';
			frame = 0;
			return;
		}
		el.style.transform = `translate(${at[0].toFixed(2)}px, ${at[1].toFixed(2)}px)`;
		frame = requestAnimationFrame(step);
	};
	frame = requestAnimationFrame(step);
	return () => {
		cancelAnimationFrame(frame);
		el.style.transform = '';
	};
}

/**
 * Shake every element marked `data-shake` inside `root`, each its own way, for an earthquake
 * that started at `start`. Returns a function that stops them all.
 */
export function shakeAll(root: ParentNode, engineStrength: number, start: number): () => void {
	const stops = [...root.querySelectorAll<HTMLElement>('[data-shake]')].map((el, i) => shakeElement(el, engineStrength, start, i + 1));
	return () => stops.forEach((stop) => stop());
}
