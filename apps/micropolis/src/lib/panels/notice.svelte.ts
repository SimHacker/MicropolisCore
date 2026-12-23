/**
 * Notices: the important messages (disasters, crashes, milestones), one shown at a time. < and >
 * step through them. A new disaster or crash takes over as it comes; other news waits at the end.
 */
import { micropolisReactive, type LoggedMessage } from '$lib/MicropolisReactive.svelte';
import { DISASTER_MESSAGES, UNMARKED_NOTICES } from '$lib/engineMessages';

/** Engine sprite types (sprite.h): the helicopter, the monster and the tornado. */
export const SPRITE = { helicopter: 2, monster: 5, tornado: 6 } as const;

/** Messages about something that moves: the notice's view follows it. */
const FOLLOWS: Record<number, number> = {
	21: SPRITE.monster, // A Monster has been sighted!!
	22: SPRITE.tornado, // Tornado reported!!
	41: SPRITE.helicopter, // Heavy Traffic reported. (by the traffic helicopter)
};

export const followsSprite = (m: LoggedMessage): number | null => FOLLOWS[m.index] ?? null;

/** Whether a message is a notice: one the engine marks important, or one of the plain ones that are news. */
export const isNotice = (m: { index: number; important: boolean }): boolean => m.important || UNMARKED_NOTICES.has(m.index);

/** Whether a notice takes over the panel when it comes: a disaster or a crash, not everyday news. */
export const takesOver = (m: { index: number }): boolean => DISASTER_MESSAGES.has(m.index);

export const notices = (): LoggedMessage[] => micropolisReactive.messageLog.filter(isNotice);

/** Which notice is shown: null for the newest. */
const state = $state<{ at: number | null }>({ at: null });

export const notice = {
	get list(): LoggedMessage[] {
		return notices();
	},
	/** The index shown, in the list of notices. */
	get index(): number {
		const n = notices().length;
		return state.at === null ? n - 1 : Math.min(state.at, n - 1);
	},
	get current(): LoggedMessage | null {
		return notices()[this.index] ?? null;
	},
	get following(): boolean {
		return state.at === null;
	},
	previous(): void {
		const i = this.index;
		if (i > 0) state.at = i - 1;
	},
	next(): void {
		const i = this.index;
		const n = notices().length;
		state.at = i + 1 >= n - 1 ? null : i + 1;
	},
	newest(): void {
		state.at = null;
	},
	/** Keep showing the notice at this index, whatever comes after it. */
	hold(index: number): void {
		if (index >= 0) state.at = index;
	},
	/** Show the latest notice with this message number; the newest is shown as following. */
	show(index: number): boolean {
		const list = notices();
		for (let i = list.length - 1; i >= 0; i--) {
			if (list[i]!.index !== index) continue;
			state.at = i === list.length - 1 ? null : i;
			return true;
		}
		return false;
	},
};
