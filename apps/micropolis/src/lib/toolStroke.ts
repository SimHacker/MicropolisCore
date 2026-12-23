/**
 * The tiles a tool stroke covers between two points, so a fast drag (or an autoscroll that moves
 * more than a tile a frame, zoomed out) leaves no gaps. One-tile tools step one tile at a time,
 * one axis at a time, so roads, rails and wires always join up; larger tools step their own size,
 * so zones dragged out sit side by side.
 *
 * Returns the tiles after `from` up to and including `to`.
 */
export function strokeTiles(from: readonly [number, number], to: readonly [number, number], size = 1): [number, number][] {
	const [x0, y0] = from;
	const [x1, y1] = to;
	const dx = x1 - x0;
	const dy = y1 - y0;
	if (dx === 0 && dy === 0) return [];
	const out: [number, number][] = [];
	if (size <= 1) {
		// Four-connected: of the two axes, step the one furthest behind the straight line.
		let x = x0;
		let y = y0;
		const sx = Math.sign(dx);
		const sy = Math.sign(dy);
		const ax = Math.abs(dx);
		const ay = Math.abs(dy);
		let doneX = 0;
		let doneY = 0;
		while (doneX < ax || doneY < ay) {
			if (doneY >= ay || (doneX < ax && (doneX + 0.5) / ax < (doneY + 0.5) / ay)) {
				x += sx;
				doneX++;
			} else {
				y += sy;
				doneY++;
			}
			out.push([x, y]);
		}
		return out;
	}
	const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / size);
	for (let i = 1; i <= steps; i++) {
		const t = i / steps;
		const p: [number, number] = [Math.round(x0 + dx * t), Math.round(y0 + dy * t)];
		const last = out[out.length - 1];
		if (!last || last[0] !== p[0] || last[1] !== p[1]) out.push(p);
	}
	return out;
}
