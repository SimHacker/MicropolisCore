/**
 * Micropolis's sounds and speech, as the Tcl/Tk SimCity made them (micropolis-activity/res/
 * micropolis.tcl):
 *
 * - using a tool plays a vowel at a pitch (UIDidTool*: Residential "O" at 140, Road "E" at 100,
 *   Airport "A" at 50...), the bulldozer a rumble;
 * - choosing a tool says its name (EditorPalletSounds), as does letting go on a pie item;
 * - moving between pie slices whooshes, quietly (the toolpie's -preview);
 * - a refusal says "Sorry";
 * - the engine's own sounds (explosions, sirens, horns, the monster) play when it asks.
 *
 * And, with "speak pie labels" on, each pie item's label is read aloud in the voice chosen with the
 * shared voice picker (@hyperties/ui VoicePicker), as you point at it. Preferences are kept.
 */
import { SamplePlayer } from '@hyperties/ui';
import { startVoices, utterance } from '@hyperties/ui/voice.svelte.js';
import { micropolisReactive } from './MicropolisReactive.svelte';
import type { ToolId } from './gameTools';

const KEY = 'micropolis-sound';

interface SoundPrefs {
	/** Sound effects. */
	effects: boolean;
	/** 0 to 1. */
	volume: number;
	/** Read pie items' labels aloud as they are pointed at. */
	speakPies: boolean;
}

function load(): SoundPrefs {
	const fallback: SoundPrefs = { effects: true, volume: 0.7, speakPies: false };
	try {
		return { ...fallback, ...JSON.parse(globalThis.localStorage?.getItem(KEY) ?? '{}') };
	} catch {
		return fallback;
	}
}

export const soundPrefs = $state<SoundPrefs>(load());

/** The sample files, served at /sounds/ (copied from content/micropolis/sounds). */
const player = new SamplePlayer((name) => `/sounds/${name}.mp3`);

/** Using a tool: the vowel and speed the Tk version played (UIDidTool*). */
const USED: Partial<Record<ToolId, [string, number]>> = {
	res: ['o', 140],
	com: ['a', 140],
	ind: ['e', 140],
	fire: ['o', 130],
	query: ['e', 200],
	police: ['e', 130],
	wire: ['o', 120],
	bulldoze: ['rumble', 100],
	rail: ['o', 100],
	road: ['e', 100],
	stadium: ['o', 90],
	park: ['a', 130],
	seaport: ['e', 90],
	coal: ['o', 75],
	nuclear: ['e', 75],
	airport: ['a', 50],
};

/** Choosing a tool says its name; these are the files that say them (EditorPalletSounds). */
const NAMED: Partial<Record<ToolId, string>> = {
	res: 'res',
	ind: 'ind',
	fire: 'fire',
	query: 'query',
	police: 'police',
	wire: 'wire',
	bulldoze: 'bulldozer',
	rail: 'rail',
	road: 'road',
	chalk: 'chalk',
	eraser: 'eraser',
	stadium: 'stadium',
	park: 'park',
	seaport: 'seaport',
	coal: 'coal',
	airport: 'airport',
};

function apply(): void {
	player.enabled = soundPrefs.effects;
	player.volume = soundPrefs.volume;
	try {
		globalThis.localStorage?.setItem(KEY, JSON.stringify(soundPrefs));
	} catch {
		/* private mode */
	}
}

export function setSoundPrefs(change: Partial<SoundPrefs>): void {
	Object.assign(soundPrefs, change);
	apply();
	if (change.speakPies === false) globalThis.speechSynthesis?.cancel();
}

/** Start audio from a user gesture, and hear the engine. Call once, from the page. */
export function startSound(): () => void {
	apply();
	startVoices();
	const unlock = () => player.unlock();
	addEventListener('pointerdown', unlock, { capture: true });
	addEventListener('keydown', unlock, { capture: true });
	micropolisReactive.registerSound((_channel, sound) => {
		// The engine names sounds as the X11 sound server did: ExplosionHigh, Explosion-High, Siren...
		player.play(sound.replace('-', ''));
	});
	return () => {
		removeEventListener('pointerdown', unlock, { capture: true });
		removeEventListener('keydown', unlock, { capture: true });
		micropolisReactive.registerSound(null);
	};
}

export function toolUsed(tool: ToolId): void {
	const s = USED[tool];
	if (s) player.play(s[0], { speed: s[1] / 100 });
}

export function toolChosen(tool: ToolId): void {
	const s = NAMED[tool];
	if (s) player.play(s);
}

/** Lowest and highest playback rate for "Sorry": five octaves, from a groan to a squeak. */
const SORRY_LOW = 0.18;
const SORRY_HIGH = 5.5;

/** A tool was refused: "Sorry", at a pitch picked evenly in octaves across a ridiculous range. */
export function toolRefused(): void {
	const speed = SORRY_LOW * (SORRY_HIGH / SORRY_LOW) ** Math.random();
	player.play('Sorry', { speed });
}

/** The pointer moved to another pie item: a quiet whoosh, and its label read aloud if asked. */
export function pieHighlight(label: string | undefined): void {
	player.play('woosh', { volume: 0.4 });
	if (!soundPrefs.speakPies || !label || !globalThis.speechSynthesis) return;
	speechSynthesis.cancel();
	speechSynthesis.speak(utterance(label));
}
