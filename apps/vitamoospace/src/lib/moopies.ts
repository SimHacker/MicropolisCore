/**
 * VitaMoo's pie menus: right-click the stage for the background pie (camera, speed, the whole
 * crowd), right-click a Sim for that Sim's pie (dance, size, spin, see through its eyes).
 *
 * Pull-outs act live: pulling on past a label changes the camera, the speed or a Sim's size as you
 * pull, and letting go keeps it; cancelling puts it back. Dances crossfade in while you point at
 * them, so you can sweep across the dance list and watch the crowd change step under the pointer.
 */
import { pie, withMore, type Item, type Pie } from '@hyperties/pie';
import type { MooShowStage } from 'mooshow';

/** A skill's name as a person would say it: "a2o-dance-inplace-twistloop" → "dance inplace twistloop". */
function danceLabel(name: string): string {
	return name.replace(/^(adult|ross|child|c2o|a2o|xskill)-/i, '').replace(/-/g, ' ');
}

/** What each body dances, or is crossfading into. */
function dancesNow(stage: MooShowStage): (string | null)[] {
	return stage.bodies.map((_, i) => stage.danceOf(i));
}

/** The dances a pie offers: every skill the content has, those that loop first. */
function danceNames(stage: MooShowStage): string[] {
	const names = stage.skillNames.filter((n) => !/walkon|start|censor/i.test(n));
	return names.sort((a, b) => Number(/loop/i.test(b)) - Number(/loop/i.test(a)) || a.localeCompare(b));
}

/**
 * Dance items for `actor` (-1 for everyone): pointing at one crossfades to it, so a sweep across
 * them is a live audition; cancelling crossfades everyone back to what they were dancing.
 */
function danceItems(stage: MooShowStage, actor: number): Item[] {
	const before = dancesNow(stage);
	const restore = () => {
		before.forEach((name, i) => {
			if (name && (actor < 0 || i === actor)) void stage.crossfadeAnimation(name, i, 250);
		});
	};
	return danceNames(stage).map((name) => ({
		label: danceLabel(name),
		about: `${actor < 0 ? 'Everyone dances' : 'Dance'} "${danceLabel(name)}"`,
		note: 'Point to try it, let go to keep it',
		action: { dance: name },
		preview: (n: number | null) => {
			if (n === null) restore();
			else void stage.crossfadeAnimation(name, actor, 300);
		},
	}));
}

function dancePie(stage: MooShowStage, actor: number, label: string): Pie {
	const items = withMore(danceItems(stage, actor), 8);
	return pie({ count: items.length, label, note: 'Point at a dance to see it;\nlet go to keep it' }, items);
}

/** A pull-out that changes a number live: `apply(n)` as it is pulled, `apply(start)` back on cancel. */
function liveNumber(opts: {
	label: string;
	about: string;
	note: string;
	step: number;
	most: number;
	read: () => number;
	apply: (v: number) => void;
	value: (start: number, n: number) => number;
	text: (v: number) => string;
}): Item {
	let start = opts.read();
	let last: number | null = null;
	return {
		label: opts.label,
		about: opts.about,
		note: opts.note,
		pull: { step: opts.step, most: opts.most, smooth: true, text: (n: number) => opts.text(opts.value(start, n)) },
		preview: (n: number | null) => {
			if (n === null) {
				if (last !== null) opts.apply(start);
				last = null;
				start = opts.read();
				return;
			}
			if (last === null) start = opts.read();
			last = n;
			opts.apply(opts.value(start, n));
		},
	};
}

/** The background pie: the camera, the speed, the whole crowd, the scene. */
export function stagePie(stage: MooShowStage): Pie {
	const cam = () => stage.cameraOrbit;
	const mode = stage.cameraMode;
	const scenes = stage.scenes.map((s, i) => ({
		label: s.name,
		about: `${s.name}: ${s.cast.length} ${s.cast.length === 1 ? 'Sim' : 'Sims'}`,
		note: 'Let go to change scene',
		action: { scene: i },
	}));
	const sceneItems = withMore(scenes, 8);
	return pie({ count: 8, label: 'Stage', note: 'Pull out past a label to do more of it;\nright-click a Sim for its own pie' }, [
		liveNumber({
			label: 'Closer', about: 'Move the camera in', note: 'Pull out to come closer', step: 40, most: 6,
			read: () => cam().zoom, apply: (z) => stage.setCameraOrbit({ zoom: z }),
			value: (z, n) => z * Math.pow(0.8, n), text: (z) => `Closer: ${(z / 10).toFixed(1)}`,
		}),
		{ label: 'Party!', about: 'Everyone dances the same dance', note: 'Sweep across the dances to audition them', submenu: dancePie(stage, -1, 'Party!') },
		liveNumber({
			label: 'Spin right', about: 'Orbit the camera to the right', note: 'Pull out to go further round', step: 30, most: 12,
			read: () => cam().rotY, apply: (r) => stage.setCameraOrbit({ rotY: r }),
			value: (r, n) => r + n * 30, text: () => 'Spin right',
		}),
		liveNumber({
			label: 'Speed', about: 'How fast everyone dances', note: 'Pull in to slow down, out to speed up', step: 40, most: 4,
			read: () => stage.speedScale, apply: (s) => { stage.speedScale = s; },
			value: (_s, n) => Math.max(0, n), text: (s) => (s < 0.05 ? 'Frozen!' : `Speed ${s.toFixed(1)}×`),
		}),
		liveNumber({
			label: 'Farther', about: 'Move the camera out', note: 'Pull out to back away', step: 40, most: 8,
			read: () => cam().zoom, apply: (z) => stage.setCameraOrbit({ zoom: z }),
			value: (z, n) => z * Math.pow(1.25, n), text: (z) => `Farther: ${(z / 10).toFixed(1)}`,
		}),
		{ label: 'Scene', about: 'Change the scene', note: 'Choose who is on stage', submenu: pie({ count: sceneItems.length, label: 'Scene', note: 'Let go on a scene to load it' }, sceneItems) },
		liveNumber({
			label: 'Spin left', about: 'Orbit the camera to the left', note: 'Pull out to go further round', step: 30, most: 12,
			read: () => cam().rotY, apply: (r) => stage.setCameraOrbit({ rotY: r }),
			value: (r, n) => r - n * 30, text: () => 'Spin left',
		}),
		mode.kind === 'orbit'
			? liveNumber({
				// The angle follows the pull itself, not the last angle: pull less to come back down.
				// Near the centre looks up at them, the label is level, further out looks down from above.
				label: 'Tilt', about: 'From looking up at them, through level, to looking down from above', note: 'Pull out to rise, pull back in to come down', step: 30, most: 6,
				read: () => cam().rotX, apply: (x) => stage.setCameraOrbit({ rotX: x }),
				value: (_x, n) => Math.max(-20, Math.min(85, -20 + n * 20)), text: (x) => (Math.abs(x) < 3 ? 'Level' : x < 0 ? `Up ${Math.round(-x)}°` : `Down ${Math.round(x)}°`),
			})
			: { label: 'Back out', about: 'Back to the camera around the stage', note: 'Stop looking out of a Sim', action: { camera: 'orbit' } },
	]);
}

/** A Sim's pie: dance, size, spin, see out of its eyes, follow it, change its outfit. */
export function simPie(stage: MooShowStage, actor: number): Pie {
	const body = stage.bodies[actor];
	const name = body?.actorName || 'This Sim';
	const outfits = stage.characters.map((c, i) => ({
		label: c.name,
		about: `${name} becomes ${c.name}`,
		note: 'Let go to change outfit',
		action: { outfit: i },
	}));
	const outfitItems = withMore(outfits, 8);
	let spin = 0;
	// Pointing at "My eyes" looks out of them; moving off it, or cancelling, goes back to whatever
	// the camera was doing when the pie opened (which may already be these eyes).
	const cameraBefore = stage.cameraMode;
	return pie({ count: 8, label: name, note: 'Pull out past a label to do more of it' }, [
		{ label: 'Dance', about: `Change ${name}'s dance`, note: 'Sweep across the dances to audition them', submenu: dancePie(stage, actor, `${name} dances`) },
		{
			label: 'My eyes', about: `See the world through ${name}'s eyes`, note: 'Pull out to lean back over the shoulder',
			pull: { step: 40, most: 4, smooth: true, text: (n: number) => (n <= 1 ? 'My eyes' : 'Over my shoulder') },
			action: { camera: 'eyes' },
			preview: (n: number | null) => {
				if (n === null) stage.setCameraMode(cameraBefore);
				else stage.setCameraMode({ kind: 'eyes', actor }, Math.max(0, n - 1) / 3);
			},
		},
		liveNumber({
			label: 'Bigger', about: `Grow ${name}`, note: 'Pull out to grow more', step: 30, most: 8,
			read: () => stage.actorScale(actor), apply: (s) => stage.setActorScale(actor, s),
			value: (s, n) => s * Math.pow(1.3, n), text: (s) => `${s.toFixed(1)}× tall`,
		}),
		{
			label: 'Spin me!', about: `Spin ${name} like a top`, note: 'Pull out to spin harder',
			pull: { step: 30, most: 6, text: (n: number) => `Spin ${'!'.repeat(n)}` },
			action: { spin: true },
			preview: (n: number | null) => { spin = n ?? 0; },
			onChosen: () => stage.kickSpin(actor, 6 + 6 * spin),
		},
		{ label: 'Follow me', about: `Follow ${name} from behind`, note: 'A chase camera, at your zoom', action: { camera: 'follow' } },
		{ label: 'Outfit', about: `Dress ${name} as someone else`, note: 'Every character in the pack', submenu: pie({ count: outfitItems.length, label: 'Outfit', note: 'Let go on a character' }, outfitItems) },
		liveNumber({
			label: 'Smaller', about: `Shrink ${name}`, note: 'Pull out to shrink more', step: 30, most: 8,
			read: () => stage.actorScale(actor), apply: (s) => stage.setActorScale(actor, s),
			value: (s, n) => s * Math.pow(0.77, n), text: (s) => `${s.toFixed(2)}× tall`,
		}),
		{
			label: 'Copy me!', about: `Everyone dances ${name}'s dance`, note: 'A flash mob, led by this Sim',
			action: { copy: true },
		},
	]);
}

/** Do what a chosen item says; pull-outs have already done theirs as they were pulled. */
export async function choose(stage: MooShowStage, actor: number, item: Item | undefined): Promise<void> {
	if (!item) return;
	const a = item.action as Record<string, unknown> | undefined;
	(item.onChosen as (() => void) | undefined)?.();
	if (!a) return;
	// A dance pointed at is already playing (its preview crossfaded to it); a flick, made before the
	// pie showed, never previewed, so it crossfades now.
	if (typeof a.dance === 'string') {
		const now = dancesNow(stage);
		if (now.some((d, i) => (actor < 0 || i === actor) && d !== a.dance)) await stage.crossfadeAnimation(a.dance, actor, 300);
	}
	if (typeof a.scene === 'number') await stage.setScene(a.scene);
	if (typeof a.outfit === 'number') await stage.replaceActorCharacter(actor, a.outfit);
	if (a.camera === 'orbit') stage.setCameraMode({ kind: 'orbit' });
	if (a.camera === 'follow') stage.setCameraMode({ kind: 'follow', actor });
	if (a.camera === 'eyes' && stage.cameraMode.kind !== 'eyes') stage.setCameraMode({ kind: 'eyes', actor });
	if (a.copy) {
		const dance = dancesNow(stage)[actor];
		if (dance) await stage.crossfadeAnimation(dance, -1, 500);
	}
}
