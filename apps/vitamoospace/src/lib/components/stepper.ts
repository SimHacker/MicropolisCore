/**
 * The ‹ and › buttons beside each dropdown. A click steps once. With the button focused, Space or
 * Enter steps once per key press and again on every key repeat, so holding the key runs through
 * the list (wrapping at the ends) in time with the keyboard's repeat rate.
 */
import type { Action } from 'svelte/action';

export const stepper: Action<HTMLButtonElement, () => void> = (node, initial) => {
	let step = initial;
	const isStepKey = (e: KeyboardEvent) => e.key === ' ' || e.key === 'Enter';
	const onClick = () => step();
	const onKeyDown = (e: KeyboardEvent) => {
		if (!isStepKey(e) || e.ctrlKey || e.metaKey || e.altKey) return;
		// The button's own click is suppressed (here for Enter, on keyup for Space) so one press is
		// one step, and the stage's own Space key (next person) does not also fire.
		e.preventDefault();
		e.stopPropagation();
		if (!node.disabled) step();
	};
	const onKeyUp = (e: KeyboardEvent) => {
		if (e.key === ' ') e.preventDefault();
	};
	node.addEventListener('click', onClick);
	node.addEventListener('keydown', onKeyDown);
	node.addEventListener('keyup', onKeyUp);
	return {
		update(next) {
			step = next;
		},
		destroy() {
			node.removeEventListener('click', onClick);
			node.removeEventListener('keydown', onKeyDown);
			node.removeEventListener('keyup', onKeyUp);
		},
	};
};

/**
 * Step a dropdown by its element id: the next (or previous) enabled option, wrapping at the ends;
 * from a placeholder, the first (‹) or last (›) real choice. Then a `change` event so `bind:value`
 * and any `onchange` handler see it as a choice.
 */
export function stepSelect(id: string, dir: number): void {
	const el = document.getElementById(id) as HTMLSelectElement | null;
	if (!el || el.disabled || el.options.length === 0) return;
	const n = el.options.length;
	const real = (k: number) => !el.options[k].disabled && el.options[k].value !== '';
	let i = el.selectedIndex;
	if (i < 0 || el.options[i].value === '') {
		// From a placeholder (-- many --, -- none --): ‹ goes to the first choice and › to the last.
		const order = [...Array(n).keys()];
		const found = (dir < 0 ? order : order.reverse()).find(real);
		if (found === undefined) return;
		i = found;
	} else {
		for (let tries = 0; tries < n; tries++) {
			i = (((i + dir) % n) + n) % n;
			if (!el.options[i].disabled) break;
		}
	}
	if (i === el.selectedIndex) return;
	el.selectedIndex = i;
	el.dispatchEvent(new Event('change', { bubbles: true }));
}
