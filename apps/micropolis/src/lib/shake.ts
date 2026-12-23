/**
 * An earthquake's shake, for every view of the city: a few seconds, rising then falling, in
 * screen pixels so it looks the same at any zoom or size. Two sines at different rates on each
 * axis, so it does not look like a single wobble.
 */
export const SHAKE_SECONDS = 3;
export const SHAKE_PIXELS = 9;

/** How strongly to shake for an engine strength (about 300 to 1000; 600 is typical). */
export const shakeStrength = (engineStrength: number): number => Math.max(0.4, Math.min(1.5, engineStrength / 600));

/**
 * The offset `t` seconds into a shake, in CSS pixels, or null once it is over. Each `seed` shakes
 * its own way (other phases, slightly other rates), so things shaken together move apart.
 */
export function shakePixels(t: number, strength: number, seed = 0): [number, number] | null {
	if (t < 0 || t >= SHAKE_SECONDS) return null;
	const amp = SHAKE_PIXELS * strength * Math.sin((Math.PI * t) / SHAKE_SECONDS);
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
	let frame = 0;
	const step = () => {
		const at = shakePixels((performance.now() - start) / 1000, strength, seed);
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
