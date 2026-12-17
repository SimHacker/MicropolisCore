/**
 * Layer 3: tracking a pie, with no DOM. Events in (where the pointer is from the centre, or how
 * it moved, and the button), the slice under it and the choice out, so the same tracker serves a
 * real mouse, a pointer-locked drag, a finger, or a recording played back.
 *
 * Press, drag and release chooses the slice released over. A press released where it began is a
 * click: it chooses the centre when the centre is a target, or leaves the menu up to be clicked
 * in (click mode). While pressed, the menu is drawn only after `showDelay`, so a quick flick
 * chooses without the menu ever showing (mouse-ahead). Slices are found by the pointer's angle
 * from the centre, by the direction it is moving, or both (direction until it leaves the centre,
 * then angle): virtual-pointer-and-pie-cursors.md §4.5.
 *
 * By angle, the items as drawn come first: when the renderer gives the tracker its `targets`
 * (where each label or list entry is), the pointer over one picks it, even where it reaches into
 * another slice; only off every target do the slices decide.
 */
import { itemOf, type Pie } from "./pie.js";
import { CENTER, angleOf, hit, hitDirection, hitTarget, type Target } from "./shape.js";

export interface Policy {
	selectBy: "angle" | "direction" | "both";
	/** Weight of the old motion vector at each new motion, for `direction`: 0.75 in Cursor Camp. */
	smoothing: number;
	/** Length the smoothed motion must reach before `direction` picks a slice. */
	minMotion: number;
	/** A press let go within this distance of where it began is a click. */
	clickRadius: number;
	/** Milliseconds a pressed menu waits, with the pointer still, before it is drawn: it "pops up
	 * only after you stop moving", so a hand in motion is never interrupted by it. */
	showDelay: number;
	/** A click that chooses nothing leaves the menu up, to be clicked in; else it closes. */
	stayOpenOnClick: boolean;
	/** An empty slice can be chosen (an editor's drop target); else letting go over one chooses nothing. */
	chooseEmpty: boolean;
}

export const DEFAULT_POLICY: Policy = { selectBy: "angle", smoothing: 0.75, minMotion: 1, clickRadius: 4, showDelay: 250, stayOpenOnClick: true, chooseEmpty: false };

export type Phase = "closed" | "pressed" | "clicked";

export type Outcome = { chosen: string } | { cancelled: true } | null;

export class Tracker {
	phase: Phase = "closed";
	/** What the pointer is over or pointing to: a slice id, `CENTER`, or null. */
	current: string | null = null;
	/** Where the items are drawn, from the centre, as the renderer measured them. */
	targets: Target[] = [];
	/** The pointer, from the centre. */
	x = 0;
	y = 0;
	private openedAt = 0;
	/** When the pointer last moved, for the stillness the menu waits for. */
	private movedAt = 0;
	private now = 0;
	private furthest = 0;
	private sx = 0;
	private sy = 0;
	readonly policy: Policy;

	constructor(
		public pie: Pie,
		policy: Partial<Policy> = {}
	) {
		this.policy = { ...DEFAULT_POLICY, ...policy };
	}

	get open(): boolean {
		return this.phase !== "closed";
	}

	/** Drawn: in click mode, or pressed with the pointer still for `showDelay`. Once drawn it stays. */
	private shown = false;
	get visible(): boolean {
		if (this.phase === "clicked") return true;
		if (this.phase !== "pressed") return false;
		if (!this.shown && this.now - Math.max(this.openedAt, this.movedAt) >= this.policy.showDelay) this.shown = true;
		return this.shown;
	}

	/** Opened by a press at the centre, at time `t` in milliseconds. */
	press(t: number): void {
		this.now = t;
		if (this.phase === "clicked") {
			this.phase = "pressed";
			this.furthest = Infinity;
			return;
		}
		this.phase = "pressed";
		this.openedAt = this.movedAt = t;
		this.shown = false;
		this.x = this.y = this.sx = this.sy = this.furthest = 0;
		this.current = this.pie.shape.center.target ? CENTER : null;
	}

	/** Opened already clicked, to be clicked in (a menu from a key, a pinned menu). */
	openClicked(t: number): void {
		this.press(t);
		this.phase = "clicked";
	}

	/** The pointer is at (x, y) from the centre. */
	pointer(x: number, y: number, t: number): void {
		this.motion(x - this.x, y - this.y, t);
	}

	/** The pointer moved by (dx, dy): under pointer lock, the raw motion. */
	motion(dx: number, dy: number, t: number): void {
		if (this.phase === "closed") return;
		this.now = t;
		if (Math.hypot(dx, dy) >= 1) this.movedAt = t;
		this.x += dx;
		this.y += dy;
		this.furthest = Math.max(this.furthest, Math.hypot(this.x, this.y));
		const k = this.policy.smoothing;
		this.sx = this.sx * k + dx * (1 - k);
		this.sy = this.sy * k + dy * (1 - k);
		this.current = this.pick();
	}

	/** Time passing with no motion, for `visible`. */
	tick(t: number): void {
		this.now = t;
	}

	private pick(): string | null {
		const shape = this.pie.shape;
		const byDirection = () => (Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? hitDirection(shape, angleOf(this.sx, this.sy)) : this.current);
		switch (this.policy.selectBy) {
			case "direction":
				return byDirection();
			case "both":
				return Math.hypot(this.x, this.y) < shape.center.radius ? byDirection() : this.byAngle();
			default:
				return this.byAngle();
		}
	}

	/** The item drawn under the pointer, else the slice it is in. */
	private byAngle(): string | null {
		return hitTarget(this.targets, this.x, this.y) ?? hit(this.pie.shape, this.x, this.y);
	}

	private choosable(id: string | null): boolean {
		if (id === null) return false;
		if (id === CENTER) return !!this.pie.shape.center.target;
		const item = itemOf(this.pie, id);
		return item ? !item.disabled : this.policy.chooseEmpty;
	}

	/** The button let go: a choice, a cancel, or null when the menu stays up in click mode. */
	release(t: number): Outcome {
		this.now = t;
		if (this.phase === "closed") return null;
		const clicked = this.phase === "pressed" && this.furthest <= this.policy.clickRadius;
		if (clicked && this.current !== CENTER && this.policy.stayOpenOnClick) {
			this.phase = "clicked";
			return null;
		}
		const id = this.current;
		this.close();
		return this.choosable(id) ? { chosen: id! } : { cancelled: true };
	}

	cancel(): Outcome {
		if (this.phase === "closed") return null;
		this.close();
		return { cancelled: true };
	}

	private close(): void {
		this.phase = "closed";
		this.current = null;
	}
}
