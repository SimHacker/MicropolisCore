/**
 * VitaMoo's pie menus: right-click the stage for the background pie (camera, speed, the whole
 * crowd), right-click a Sim for that Sim's pie (dance, size, spin, see through its eyes).
 *
 * Pull-outs act live: pulling on past a label changes the camera, the speed or a Sim's size as you
 * pull, and letting go keeps it; canceling puts it back. Dances crossfade in while you point at
 * them, so you can sweep across the dance list and watch the crowd change step under the pointer.
 */
import { pie, withMore, type Item, type Pie } from '@hyperties/pie';
import type { MooShowStage, ParamMotion } from 'mooshow';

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
 * them is a live audition; canceling crossfades everyone back to what they were dancing.
 */
function danceItems(stage: MooShowStage, actor: number): Item[] {
	const before = dancesNow(stage);
	// Back as they were, all at once: one by one, a thousand Sims took seconds at every item passed.
	const restore = () => {
		void stage.setDances(before.map((name, i) => (actor < 0 || i === actor ? name : null)), 250);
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
				// Near the center looks up at them, the label is level, further out looks down from above.
				label: 'Tilt', about: 'From looking up at them, through level, to looking down from above', note: 'Pull out to rise, pull back in to come down', step: 30, most: 6,
				read: () => cam().rotX, apply: (x) => stage.setCameraOrbit({ rotX: x }),
				value: (_x, n) => Math.max(-20, Math.min(85, -20 + n * 20)), text: (x) => (Math.abs(x) < 3 ? 'Level' : x < 0 ? `Up ${Math.round(-x)}°` : `Down ${Math.round(x)}°`),
			})
			: { label: 'Back out', about: 'Back to the camera around the stage', note: 'Stop looking out of a Sim', action: { camera: 'orbit' } },
	]);
}

/**
 * A Sim's pie, eight slices with opposites opposite: Bigger and Smaller (up, down), Look and Move
 * (right, left), Dance and Copy me! (up-right, down-left), Spin me! and Who (down-right, up-left).
 * Look, Move, Dance and Who open submenus, which is where new things for a Sim go.
 */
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
	// How far Spin me!, Forward and Turn right were pulled, read when they are chosen.
	let spin = 0, ahead = 0, around = 0;
	// Pointing at "My eyes" looks out of them; moving off it, or canceling, goes back to whatever
	// the camera was doing when the pie opened (which may already be these eyes).
	const cameraBefore = stage.cameraMode;
	const chosen = stage.selectionKind === 'some' && stage.isSelected(actor);
	const moonwalking = !!body?.moonPrev || body?.moonPrev === null;

	const look = pie({ count: 4, label: `Look: ${name}`, note: 'Where the camera goes' }, [
		{
			label: 'My eyes', about: `See the world through ${name}'s eyes`, note: 'Pull out to lean back over the shoulder',
			pull: { step: 40, most: 4, smooth: true, text: (n: number) => (n <= 1 ? 'My eyes' : 'Over my shoulder') },
			action: { camera: 'eyes' },
			preview: (n: number | null) => {
				if (n === null) stage.setCameraMode(cameraBefore);
				else stage.setCameraMode({ kind: 'eyes', actor }, Math.max(0, n - 1) / 3);
			},
		},
		{ label: 'Follow me', about: `Follow ${name} from behind`, note: 'A chase camera, at your zoom', action: { camera: 'follow' } },
		{ label: 'Back to the stage', about: 'The camera around the stage again', note: 'Esc does this too', action: { camera: 'orbit' } },
		{ label: 'Look at me', about: `Turn the stage camera to look at ${name}`, note: 'Centers the stage on this Sim', action: { lookAt: true } },
	]);
	const move = pie({ count: 4, label: `Move: ${name}`, note: 'Like a Logo turtle;\nY drives with the arrows' }, [
		{ label: 'Forward', about: `${name} slides forward the way they face`, note: 'Pull out to go further', pull: { step: 30, most: 6, text: (n: number) => `Forward ${n || 1}` }, action: { forward: true }, preview: (n: number | null) => { ahead = n ?? 0; }, onChosen: () => stage.turtleForward(actor, 1.5 * Math.max(1, ahead)) },
		{ label: 'Turn right', about: `${name} turns to the right`, note: 'Pull out to turn further', pull: { step: 30, most: 4, text: (n: number) => `Right ${(n || 1) * 45}°` }, action: { turn: true }, preview: (n: number | null) => { around = n ?? 0; }, onChosen: () => stage.turtleTurn(actor, 45 * Math.max(1, around)) },
		{ label: moonwalking ? 'Stop moonwalking' : 'Moonwalk', about: moonwalking ? `${name} stops and dances again` : `${name} walks forward while gliding back`, note: 'Shift+↓ in drive mode', action: { moonwalk: !moonwalking } },
		{ label: 'Slide', about: `Pick ${name} up and slide them across the floor${chosen ? ', with everyone selected' : ''}; click to put them down`, note: 'Click to put down, Esc to stop', action: { slide: true } },
	]);
	const who = pie({ count: 4, label: `Who: ${name}`, note: 'Outfit and selection' }, [
		{ label: 'Outfit', about: `Dress ${name} as someone else`, note: 'Every character in the pack', submenu: pie({ count: outfitItems.length, label: 'Outfit', note: 'Let go on a character' }, outfitItems) },
		{ label: chosen ? 'Unselect' : 'Select', about: chosen ? `Take ${name} out of the selection` : `Add ${name} to the selection`, note: 'Like Shift-click', action: { toggleSelect: true } },
		{ label: 'Only me', about: `Select ${name} alone`, note: 'Like a plain click', action: { selectOnly: true } },
		{ label: 'Invert', about: 'Everyone not selected becomes the selection', note: 'The other team', action: { invert: true } },
	]);
	return pie({ count: 8, label: name, note: 'Pull out past a label to do more of it' }, [
		liveNumber({
			label: 'Bigger', about: `Grow ${name}`, note: 'Pull out to grow more', step: 30, most: 8,
			read: () => stage.actorScale(actor), apply: (s) => stage.setActorScale(actor, s),
			value: (s, n) => s * Math.pow(1.3, n), text: (s) => `${s.toFixed(1)}× tall`,
		}),
		{ label: 'Dance', about: `Change ${name}'s dance`, note: 'Sweep across the dances to audition them', submenu: dancePie(stage, actor, `${name} dances`) },
		{ label: 'Look', about: `Through ${name}'s eyes, following them, or back to the stage`, note: 'The camera', submenu: look },
		{
			label: 'Spin me!', about: `Spin ${name} like a top`, note: 'Pull out to spin harder',
			pull: { step: 30, most: 6, text: (n: number) => `Spin ${'!'.repeat(n)}` },
			action: { spin: true },
			preview: (n: number | null) => { spin = n ?? 0; },
			onChosen: () => stage.kickSpin(actor, 6 + 6 * spin),
		},
		liveNumber({
			label: 'Smaller', about: `Shrink ${name}`, note: 'Pull out to shrink more', step: 30, most: 8,
			read: () => stage.actorScale(actor), apply: (s) => stage.setActorScale(actor, s),
			value: (s, n) => s * Math.pow(0.77, n), text: (s) => `${s.toFixed(2)}× tall`,
		}),
		{ label: 'Copy me!', about: `Everyone dances ${name}'s dance`, note: 'A flash mob, led by this Sim', action: { copy: true } },
		{ label: 'Move', about: `Forward, turn, moonwalk or slide ${name}`, note: 'Like a Logo turtle', submenu: move },
		{ label: 'Who', about: `${name}'s outfit, and who is selected`, note: 'Outfit and selection', submenu: who },
	]);
}

/**
 * The pie for one parameter, after Electropaint's modulated sliders: how it moves by itself (still,
 * bounce, wrap, and under More, smooth and drift), how fast, and the limits it moves between. The
 * speed and limit slices are pull-outs that act as you pull. More also has the graph of its values.
 */
export function paramPie(stage: MooShowStage, key: string): Pie | null {
	const now = () => stage.production.params.find((p) => p.key === key) ?? stage.conceptState.find((p) => p.key === key);
	const p0 = now();
	if (!p0) return null;
	const name = p0.label;
	const span = p0.max - p0.min;
	const fmt = (v: number) => (Math.abs(span) >= 20 ? v.toFixed(0) : v.toFixed(2));
	const motion = (id: string, label: string, about: string) => ({
		label: p0.motion === id ? `${label} •` : label, about, note: `${name} ${label.toLowerCase()}`, action: { param: key, motion: id },
	});
	// Tapping in a beat: the times of the taps; a pause of two seconds starts a new count.
	const taps: number[] = [];
	const tapBeat = (t: number) => {
		if (taps.length && t - taps[taps.length - 1]! > 2000) taps.length = 0;
		taps.push(t);
		if (taps.length > 5) taps.shift();
		if (taps.length < 2) return;
		const beat = (taps[taps.length - 1]! - taps[0]!) / (taps.length - 1) / 1000;
		stage.setParamBeat(key, beat, true);
	};
	const more = pie({ count: 6, label: `${name}: more`, note: 'More ways to move it,\nand its graph' }, [
		{
			label: 'Tap the beat', about: `Tap with the beat, two or more times: ${name} swings once a beat, and each tap brings it back to the start of its swing`,
			note: 'Tap on it with each beat;\npull out past it to finish', tap: tapBeat, action: { param: key, tapped: true },
		},
		motion('smooth', 'Smooth', `${name} swings between its limits, slowing into each like a pendulum`),
		motion('drift', 'Drift', `${name} wanders at random between its limits`),
		{ label: 'Full range', about: `${name}'s limits back to its whole range, ${fmt(p0.min)} to ${fmt(p0.max)}`, note: 'Limits to the ends', action: { param: key, range: 'full' } },
		{ label: 'Reset', about: `${name} back to how the formation started it`, note: 'First value, still, full range', action: { param: key, reset: true } },
		{ label: 'Graph', about: `Show or hide ${name}'s values over time; drag in it to change the value (up and down) and the speed (across)`, note: 'Values over time', action: { graph: key } },
	]);
	return pie({ count: 8, label: name, note: `${p0.about}.\nPull out past a label to do more of it` }, [
		motion('bounce', 'Bounce', `${name} goes back and forth between its limits by itself`),
		motion('wrap', 'Wrap', `${name} rises to its top limit, then starts again from the bottom`),
		liveNumber({
			label: 'Faster', about: `${name} moves faster`, note: 'Pull out for faster still', step: 30, most: 8,
			read: () => now()?.rate ?? p0.rate, apply: (r) => stage.setParamRate(key, r),
			value: (r, n) => r * Math.pow(1.4, n), text: (r) => `${(r * 100).toFixed(0)}% a second`,
		}),
		liveNumber({
			label: 'Top', about: `Raise the top limit ${name} moves up to`, note: 'Pull out to raise it, back to lower it', step: 24, most: 12,
			read: () => now()?.hi ?? p0.hi, apply: (h) => stage.setParamRange(key, now()?.lo ?? p0.lo, h),
			value: (h, n) => Math.min(p0.max, h + (n * span) / 12), text: (h) => `Top ${fmt(h)}`,
		}),
		motion('still', 'Still', `${name} stays where it is`),
		liveNumber({
			label: 'Bottom', about: `Lower the bottom limit ${name} moves down to`, note: 'Pull out to lower it, back to raise it', step: 24, most: 12,
			read: () => now()?.lo ?? p0.lo, apply: (l) => stage.setParamRange(key, l, now()?.hi ?? p0.hi),
			value: (l, n) => Math.max(p0.min, l - (n * span) / 12), text: (l) => `Bottom ${fmt(l)}`,
		}),
		liveNumber({
			label: 'Slower', about: `${name} moves slower`, note: 'Pull out for slower still', step: 30, most: 8,
			read: () => now()?.rate ?? p0.rate, apply: (r) => stage.setParamRate(key, r),
			value: (r, n) => r * Math.pow(0.7, n), text: (r) => `${(r * 100).toFixed(0)}% a second`,
		}),
		{ label: 'More', about: `Smooth, drift, full range, reset, and ${name}'s graph`, note: 'More for this parameter', submenu: more },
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
	if (typeof a.param === 'string') {
		const key = a.param;
		if (typeof a.motion === 'string') stage.setParamMotion(key, a.motion as ParamMotion);
		if (a.range === 'full') {
			const p = stage.production.params.find((x) => x.key === key);
			if (p) stage.setParamRange(key, p.min, p.max);
		}
		if (a.reset) stage.resetParam(key);
	}
	if (a.lookAt) stage.lookAtActor(actor);
	if (typeof a.moonwalk === 'boolean') stage.moonwalk(actor, a.moonwalk);
	if (a.selectOnly) stage.selectActor(actor);
	if (a.invert) stage.invertSelection();
		// The Sim jumps to the pointer at its first move, and follows it until the next click.
	if (a.slide) stage.startSlide(actor);
	if (a.toggleSelect) stage.toggleSelected(actor);
	if (a.copy) {
		const dance = dancesNow(stage)[actor];
		if (dance) await stage.crossfadeAnimation(dance, -1, 500);
	}
}
