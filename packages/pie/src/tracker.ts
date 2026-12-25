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
	/** Staying within this distance counts as still, so a shaky hand or a trackpad still gets its menu. */
	stillRadius: number;
	/** A press let go within this distance of where it began is a click. */
	clickRadius: number;
	/** Milliseconds a pressed menu waits, with the pointer still, before it is drawn: it "pops up
	 * only after you stop moving", so a hand in motion is never interrupted by it. */
	showDelay: number;
	/** A click that chooses nothing leaves the menu up, to be clicked in; else it closes. */
	stayOpenOnClick: boolean;
	/** A click in a centre that is a target chooses it (a right click on a row opens or closes
	 * it); false leaves the menu up instead, for a menu opened from a handle, where a click means
	 * "show me the menu". */
	clickChoosesCenter: boolean;
	/** An empty slice can be chosen (an editor's drop target); else letting go over one chooses nothing. */
	chooseEmpty: boolean;
}

export const DEFAULT_POLICY: Policy = { selectBy: "angle", smoothing: 0.75, minMotion: 1, clickRadius: 4, showDelay: 250, stillRadius: 3, stayOpenOnClick: true, clickChoosesCenter: true, chooseEmpty: false };

export type Phase = "closed" | "pressed" | "clicked";

/**
 * What a release, a click or Enter came to: a choice; a cancel; or `read`, an information item
 * (`info` or `readout`, with no submenu) to be read aloud, the menu staying up to browse on.
 */
export type Outcome = { chosen: string } | { read: string } | { tapped: string } | { cancelled: true } | null;

export class Tracker {
	phase: Phase = "closed";
	/** What the pointer is over or pointing to: a slice id, `CENTER`, or null. */
	current: string | null = null;
	/** Where the items are drawn, from the centre, as the renderer measured them. */
	targets: Target[] = [];
	/** The pointer, from the centre. */
	x = 0;
	y = 0;
	/** When the pointer last moved, for the stillness the menu waits for. */
	private movedAt = 0;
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
	visible = false;
	/** Where the pointer was when it last came to rest, for `stillRadius`. */
	private restX = 0;
	private restY = 0;
	/** Notches added from the keyboard to the current pull-out. */
	private nudged = 0;

	/**
	 * How many notches the current item is pulled out: 1 on its label or nearer, and one more for
	 * each `step` past the label's far end, measured along its slice, so straying to the side
	 * changes nothing. A `smooth` one gives every distance its own amount, from 0 at the centre.
	 * 0 when nothing is current.
	 */
	get pulled(): number {
		const id = this.current;
		if (id === null || id === CENTER) return 0;
		const pull = itemOf(this.pie, id)?.pull;
		if (!pull) return 1;
		const slice = this.pie.shape.slices.find((s) => s.id === id.split(".")[0]);
		const a = ((slice?.direction ?? 0) * Math.PI) / 180;
		const along = (x: number, y: number) => x * Math.sin(a) - y * Math.cos(a);
		const most = pull.most ?? Infinity;
		const [from, r] = [this.pullFrom(id), this.pie.shape.center.radius];
		// Before the menu is drawn, or picked by an arrow key with the pointer still in the centre: once.
		const past = this.visible && Math.hypot(this.x, this.y) >= r ? along(this.x, this.y) - from : 0;
		if (pull.smooth) return Math.min(most, Math.max(0, 1 + past / (past > 0 ? pull.step : Math.max(1, from - r)) + this.nudged / 10));
		return Math.min(most, Math.max(1, 1 + Math.max(0, Math.floor(past / pull.step)) + this.nudged));
	}

	/** Where an item's notches begin, from the centre along its slice: its label's far end. */
	pullFrom(id: string): number {
		const slice = this.pie.shape.slices.find((s) => s.id === id.split(".")[0]);
		const a = ((slice?.direction ?? 0) * Math.PI) / 180;
		const t = this.targets.find((t) => t.id === id);
		if (!t) return (this.pie.labels?.radius ?? 60) + 40;
		return Math.max(...[t.x, t.x + t.w].flatMap((x) => [t.y, t.y + t.h].map((y) => x * Math.sin(a) - y * Math.cos(a))));
	}

	/** Pull the current item a notch further out, or in, from the keyboard: a tenth of one when it is `smooth`. */
	nudge(by: 1 | -1): void {
		const before = this.pulled;
		this.nudged += by;
		if (this.pulled === before) this.nudged -= by;
	}

	/** The time is `t`: note whether the menu has now waited long enough to be drawn. */
	private clock(t: number): void {
		if (this.phase === "clicked") this.visible = true;
		else if (this.phase === "pressed" && !this.visible && t - this.movedAt >= this.policy.showDelay) this.visible = true;
	}

	/** Opened by a press at the centre, at time `t` in milliseconds. */
	press(t: number): void {
		if (this.phase === "clicked") {
			this.phase = "pressed";
			this.furthest = Infinity;
			this.clock(t);
			return;
		}
		this.phase = "pressed";
		this.movedAt = t;
		this.visible = false;
		this.nudged = 0;
		this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0;
		this.current = this.pie.shape.center.target && !this.pie.linear ? CENTER : null;
		// A linear menu is drawn at once, as a pulldown is: there is no direction to flick.
		if (this.pie.linear) this.visible = true;
		this.clock(t);
	}

	/** Opened already clicked, to be clicked in (a menu from a key, a pinned menu). */
	openClicked(t: number): void {
		this.press(t);
		this.phase = "clicked";
		this.clock(t);
	}

	/** The pointer is at (x, y) from the centre. */
	pointer(x: number, y: number, t: number): void {
		this.motion(x - this.x, y - this.y, t);
	}

	/** The pointer moved by (dx, dy): under pointer lock, the raw motion. */
	motion(dx: number, dy: number, t: number): void {
		if (this.phase === "closed") return;
		this.x += dx;
		this.y += dy;
		if (Math.hypot(this.x - this.restX, this.y - this.restY) > this.policy.stillRadius) {
			this.movedAt = t;
			this.restX = this.x;
			this.restY = this.y;
		}
		this.clock(t);
		this.furthest = Math.max(this.furthest, Math.hypot(this.x, this.y));
		const k = this.policy.smoothing;
		this.sx = this.sx * k + dx * (1 - k);
		this.sy = this.sy * k + dy * (1 - k);
		const was = this.current;
		this.current = this.pick();
		if (this.current !== was) this.nudged = 0;
	}

	/** Aim at a direction, from the keyboard: the slice there becomes the current one, and the menu is drawn. */
	aim(direction: number, t: number): void {
		if (this.phase === "closed") return;
		const was = this.current;
		this.current = hitDirection(this.pie.shape, direction) ?? this.current;
		if (this.current !== was) this.nudged = 0;
		this.visible = true;
		this.clock(t);
	}

	/** Everything that can be chosen, in order round the pie: the centre if it is a target, each slice with an item, then its list's entries. */
	choices(): string[] {
		const ids: string[] = this.pie.shape.center.target ? [CENTER] : [];
		for (const s of this.pie.shape.slices) {
			const item = this.pie.items[s.id];
			if (s.enabled === false || !item) continue;
			if (item.label || !item.list?.length) ids.push(s.id);
			item.list?.forEach((_, i) => ids.push(`${s.id}.${i}`));
		}
		return ids.filter((id) => this.choosable(id));
	}

	/** Step the current choice on (or back) through `choices`, from the keyboard. */
	step(by: 1 | -1, t: number): void {
		if (this.phase === "closed") return;
		const ids = this.choices();
		if (!ids.length) return;
		const i = this.current === null ? -1 : ids.indexOf(this.current);
		this.current = ids[(i + by + ids.length) % ids.length] ?? this.current;
		this.nudged = 0;
		this.visible = true;
		this.clock(t);
	}

	/** Choose the current one, from the keyboard: a choice, or a cancel if nothing choosable is current. */
	choose(t: number): Outcome {
		if (this.phase === "closed") return null;
		this.clock(t);
		const id = this.current;
		if (this.readable(id)) return this.stayToRead(id!);
		this.close();
		return this.choosable(id) ? { chosen: id! } : { cancelled: true };
	}

	/** Time passing with no motion, for `visible`. */
	tick(t: number): void {
		this.clock(t);
	}

	private pick(): string | null {
		// Linear menus: only an item's own box chooses.
		if (this.pie.linear) return hitTarget(this.targets, this.x, this.y);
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
		if (item && item.list && !item.label) return false;
		return item ? !item.disabled && (!(item.readout || item.info) || !!item.submenu) : this.policy.chooseEmpty;
	}

	/** The button let go: a choice, a cancel, or null when the menu stays up in click mode. */
	release(t: number): Outcome {
		this.clock(t);
		if (this.phase === "closed") return null;
		const clicked = this.phase === "pressed" && this.furthest <= this.policy.clickRadius;
		if (clicked && (this.current !== CENTER || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) {
			this.phase = "clicked";
			this.visible = true;
			return null;
		}
		const id = this.current;
		if (this.readable(id)) return this.stayToRead(id!);
		const tapping = id !== null && id !== CENTER ? itemOf(this.pie, id) : undefined;
		if (tapping?.tap && !tapping.disabled && this.pulled <= 1) {
			tapping.tap(t);
			this.phase = "clicked";
			this.visible = true;
			return { tapped: id! };
		}
		this.close();
		return this.choosable(id) ? { chosen: id! } : { cancelled: true };
	}

	/** An information item, to read rather than choose: `info` or `readout`, enabled, with no submenu. */
	readable(id: string | null): boolean {
		if (id === null || id === CENTER) return false;
		const item = itemOf(this.pie, id);
		return !!item && !item.disabled && !!(item.info || item.readout) && !item.submenu;
	}

	/** Stay up, as after a click, with the information item to be read. */
	private stayToRead(id: string): Outcome {
		this.phase = "clicked";
		this.visible = true;
		return { read: id };
	}

	cancel(): Outcome {
		if (this.phase === "closed") return null;
		this.close();
		return { cancelled: true };
	}

	private close(): void {
		this.phase = "closed";
		this.current = null;
		this.visible = false;
	}
}
