/**
 * Tooltips that show at once, for the controls worth learning fast (the HUD's parts, the tool
 * pie's button): the browser's own take a second or more. `use:instantTip={text}` on an element;
 * one InstantTip, drawn above everything, shows it under the element, kept on the screen.
 */
export const tip = $state<{ text: string; x: number; y: number; below: number }>({ text: '', x: 0, y: 0, below: 0 });

export function hideTip(): void {
	tip.text = '';
}

export function instantTip(el: HTMLElement, text: string) {
	let current = text;
	const show = () => {
		const r = el.getBoundingClientRect();
		tip.text = current;
		tip.x = r.left + r.width / 2;
		tip.y = r.bottom + 6;
		tip.below = r.top;
	};
	el.addEventListener('pointerenter', show);
	el.addEventListener('pointerleave', hideTip);
	el.addEventListener('pointerdown', hideTip);
	return {
		update(next: string) {
			current = next;
			if (tip.text) show();
		},
		destroy() {
			el.removeEventListener('pointerenter', show);
			el.removeEventListener('pointerleave', hideTip);
			el.removeEventListener('pointerdown', hideTip);
			hideTip();
		},
	};
}
