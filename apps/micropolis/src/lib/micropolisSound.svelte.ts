/**
 * Micropolis's sounds and speech, as the Tcl/Tk SimCity made them (micropolis-activity/res/
 * micropolis.tcl).
 *
 * Effects:
 * - using a tool plays a vowel at a pitch (UIDidTool*: Residential "O" at 140, Road "E" at 100,
 *   Airport "A" at 50...), the bulldozer a rumble;
 * - moving between pie slices whooshes, quietly (the toolpie's -preview), unless names are spoken;
 * - choosing a pie item clicks (Bop); cancelling a pie says "Oop", as the Tk CancelPie did;
 * - a refusal says "Sorry", at a random pitch;
 * - the engine's own sounds (explosions, sirens, horns, the monster) play when it asks.
 *
 * Speech, instead of the whoosh: names are spoken as you point at pie items, and when a tool is
 * chosen another way (a key, the palette), unless it was just said. Each name is a translation
 * token (`tools.res.label`). The source is either custom recordings, falling back to the speech
 * synthesizer where a token has none, or the synthesizer for everything, in the voice chosen
 * with the shared voice picker (@hyperties/ui VoicePicker). Preferences are kept.
 */
import { SamplePlayer } from '@hyperties/ui';
import { startVoices, utterance, voice } from '@hyperties/ui/voice.svelte.js';
import { micropolisReactive } from './MicropolisReactive.svelte';
import type { Item } from '@hyperties/pie';
import { TOOL_BY_ID, type ToolId } from './gameTools';

const KEY = 'micropolis-sound';

export type SpeechSource = 'custom' | 'synth';

interface SoundPrefs {
	/** Sound effects. */
	effects: boolean;
	/** 0 to 1, for effects. Speech, recorded or synthesized, takes the room's voice volume. */
	volume: number;
	/** Speak names: pie items as they are pointed at, tools as they are chosen. */
	speech: boolean;
	/** Custom recordings where a name has one, else the synthesizer; or the synthesizer only. */
	speechSource: SpeechSource;
	/** 0 to 1: how loud a disabled item's name is, against an enabled one's. */
	disabledVolume: number;
	/** A refusal says "Sorry", at a random pitch; off, a quiet boop instead. */
	sorry: boolean;
}

function load(): SoundPrefs {
	const fallback: SoundPrefs = { effects: true, volume: 0.7, speech: true, speechSource: 'custom', disabledVolume: 0.3, sorry: true };
	try {
		const saved = JSON.parse(globalThis.localStorage?.getItem(KEY) ?? '{}');
		if (typeof saved.speakPies === 'boolean' && saved.speech === undefined) saved.speech = saved.speakPies;
		delete saved.speakPies;
		return { ...fallback, ...saved };
	} catch {
		return fallback;
	}
}

export const soundPrefs = $state<SoundPrefs>(load());

/** The sample files, served at /sounds/ (copied from content/micropolis/sounds). */
const player = new SamplePlayer((name) => `/sounds/${name}.mp3`);
/** Recorded speech: a path under /sounds/, from `recordingOf`. */
const voicePlayer = new SamplePlayer((path) => `/sounds/${path}.mp3`);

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

/** The interface's language. It is English until @hyperties/i18n (I18N.md) chooses one. */
const LOCALE = 'en-US';

/**
 * The English recordings the Tk version played for names (EditorPalletSounds), by token. Other
 * languages' recordings are found by token at /sounds/speech/<locale>/<token>.mp3.
 */
const EN_RECORDINGS: Record<string, string> = {
	'tools.res.label': 'res',
	'tools.com.label': 'com',
	'tools.ind.label': 'ind',
	'tools.fire.label': 'fire',
	'tools.query.label': 'query',
	'tools.police.label': 'police',
	'tools.wire.label': 'wire',
	'tools.bulldoze.label': 'bulldozer',
	'tools.rail.label': 'rail',
	'tools.road.label': 'road',
	'tools.eraser.label': 'eraser',
	'tools.stadium.label': 'stadium',
	'tools.park.label': 'park',
	'tools.seaport.label': 'seaport',
	'tools.coal.label': 'coal',
	'tools.nuclear.label': 'nuclear',
	'tools.airport.label': 'airport',
	'pies.zone.label': 'zone',
	'pies.build.label': 'build',
};

function recordingOf(token: string): string | null {
	if (LOCALE === 'en-US') return EN_RECORDINGS[token] ?? null;
	return `speech/${LOCALE}/${token}`;
}

/** The translation token naming a tool. */
export const toolToken = (tool: ToolId): string => `tools.${tool}.label`;

/** The translation token naming a pie item: its tool's, or its submenu's. */
export function pieItemToken(item: Item): string | null {
	if (typeof item.action === 'string' && item.action in TOOL_BY_ID) return toolToken(item.action as ToolId);
	if (item.submenu && item.label) return `pies.${item.label.toLowerCase()}.label`;
	return null;
}

/** What the speech last did, for the Sound panel: said, or why not. */
export const speechStatus = $state({ last: '' });

/** Say a name as the pies would, to try the voice: "Road". */
export function tryVoice(): void {
	if (!soundPrefs.speech) {
		speechStatus.last = 'Speech is off';
		return;
	}
	if (soundPrefs.speechSource === 'synth' && !globalThis.speechSynthesis) {
		speechStatus.last = 'This browser has no speech synthesizer';
		return;
	}
	speechStatus.last = 'Trying…';
	lastSaid = { token: '', at: 0, heard: false };
	say(toolToken('road'), 'Road');
	setTimeout(() => {
		if (speechStatus.last === 'Trying…') speechStatus.last = 'Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.';
	}, 2000);
}

/**
 * What was said last, when, and whether it was heard: choosing the item just spoken does not
 * say it twice, but a name cut off before it started (a mouse-ahead pie) is said on choosing.
 */
let lastSaid = { token: '', at: 0, heard: false };
const REPEAT_MS = 2000;

/**
 * Whether this browser's synthesizer is known not to speak: it has no voices, or it took an
 * utterance and never started it, twice. Some browsers (an editor's built-in browser, say) offer
 * speechSynthesis and say nothing. Then names are spoken with the recordings where there are
 * some, whatever the speech source.
 */
let synthMute = false;
function noteSynthMute(): void {
	if (synthMute) return;
	synthMute = true;
	speechStatus.last = "This browser's synthesizer does not speak: using the recordings instead";
}

/**
 * Find out, at the first press or key, whether the synthesizer speaks at all: a silent word, which
 * a working one starts and ends at once. One that does neither in two seconds, or refuses, is
 * mute, and names are spoken with the recordings from then on.
 */
let probed = false;
function probeSynth(): void {
	const synth = globalThis.speechSynthesis;
	if (probed || !synth) return;
	probed = true;
	if (!synth.getVoices().length && voiceListLoaded()) return noteSynthMute();
	const u = new SpeechSynthesisUtterance('.');
	u.volume = 0;
	let answered = false;
	u.onstart = u.onend = () => {
		answered = true;
	};
	u.onerror = (e) => {
		answered = true;
		if (e.error !== 'interrupted' && e.error !== 'canceled') noteSynthMute();
	};
	probeUtterance = u;
	synth.speak(u);
	setTimeout(() => {
		if (!answered) {
			synth.cancel();
			noteSynthMute();
		}
		probeUtterance = null;
	}, 2000);
}
/** Held until the probe is answered, so it is not collected first. */
let probeUtterance: SpeechSynthesisUtterance | null = null;

/** Say a name: its recording if the source is custom and it has one, else the synthesizer. */
function say(token: string | null, text: string, loudness = 1): void {
	if (!soundPrefs.speech || !text) return;
	voicePlayer.stopCut();
	const asked = { token: token ?? text, at: performance.now(), heard: false };
	lastSaid = asked;
	if (!synthMute && globalThis.speechSynthesis && voiceListLoaded() && speechSynthesis.getVoices().length === 0) noteSynthMute();
	const useRecording = (soundPrefs.speechSource === 'custom' || synthMute) && token;
	const recording = useRecording ? recordingOf(token) : null;
	if (!recording) return synthesize(text, loudness, asked);
	hushSynth();
	void voicePlayer.play(recording, { cut: true, volume: voice.volume * loudness }).then((played) => {
		if (lastSaid !== asked) return;
		if (played) {
			asked.heard = true;
			speechStatus.last = `Recording said "${text}"`;
		}
		else synthesize(text, loudness, asked);
	});
}

/** Stop the synthesizer, if it has anything to stop. */
function hushSynth(): boolean {
	const synth = globalThis.speechSynthesis;
	if (!synth || !(synth.speaking || synth.pending)) return false;
	synth.cancel();
	return true;
}

/**
 * Speak with the synthesizer, latest call winning. Chrome drops an utterance spoken in the same
 * turn as a cancel, so after a cancel the speaking waits a moment; a stuck paused synthesizer
 * is resumed.
 */
function synthesize(text: string, loudness: number, asked: typeof lastSaid): void {
	const synth = globalThis.speechSynthesis;
	if (!synth) return;
	const speak = (retry = true) => {
		if (lastSaid !== asked) return;
		const u = utterance(text);
		// Held until it is done: Chrome drops an utterance collected before it starts.
		speaking = u;
		u.onend = () => {
			if (speaking === u) speaking = null;
		};
		u.volume *= loudness;
		u.onstart = () => {
			asked.heard = true;
			speechStatus.last = `Synthesizer said "${text}"${u.voice ? ` (${u.voice.name})` : ''}`;
		};
		u.onerror = (e) => {
			// Cut off by the next name is normal; anything else is worth showing.
			if (e.error !== 'interrupted' && e.error !== 'canceled') speechStatus.last = `Synthesizer could not say "${text}": ${e.error}`;
		};
		if (synth.paused) synth.resume();
		synth.speak(u);
		// Chrome's synthesizer can stick, taking utterances and never starting them: if this one
		// has not started in a moment, clear it out and say it once more.
		setTimeout(() => {
			if (lastSaid !== asked || asked.heard) return;
			synth.cancel();
			if (retry) setTimeout(() => speak(false), 30);
			else noteSynthMute();
		}, 900);
	};
	if (hushSynth()) setTimeout(() => speak(), 30);
	else speak();
}

function apply(): void {
	player.enabled = soundPrefs.effects;
	player.volume = soundPrefs.volume;
	voicePlayer.enabled = soundPrefs.speech;
	try {
		globalThis.localStorage?.setItem(KEY, JSON.stringify(soundPrefs));
	} catch {
		/* private mode */
	}
}

export function setSoundPrefs(change: Partial<SoundPrefs>): void {
	Object.assign(soundPrefs, change);
	apply();
	if (change.speech === false || change.speechSource) {
		globalThis.speechSynthesis?.cancel();
		voicePlayer.stopCut();
	}
}

/** Start audio from a user gesture, and hear the engine. Call once, from the page. */
export function startSound(): () => void {
	apply();
	startVoices();
	const unlock = () => {
		player.unlock();
		voicePlayer.unlock();
		probeSynth();
	};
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

/** A tool was chosen: its name, unless it was the last thing said (pointed at in the pie). */
export function toolChosen(tool: ToolId): void {
	const token = toolToken(tool);
	if (lastSaid.token === token && lastSaid.heard && performance.now() - lastSaid.at < REPEAT_MS) return;
	say(token, TOOL_BY_ID[tool]?.label ?? tool);
}

/** Lowest and highest playback rate for "Sorry": about an octave and a half. */
const SORRY_LOW = 0.6;
const SORRY_HIGH = 1.8;

/** A tool was refused: "Sorry", each time at a pitch picked evenly in octaves across that range. */
export function toolRefused(): void {
	if (!soundPrefs.sorry) {
		player.play('bop', { volume: 0.5, speed: 0.6 });
		return;
	}
	const speed = SORRY_LOW * (SORRY_HIGH / SORRY_LOW) ** Math.random();
	player.play('Sorry', { speed });
}

/** The pointer moved to another pie item: its name spoken, or with speech off a quiet whoosh. */
export function pieHighlight(item: Item | null | undefined): void {
	if (!item) return;
	if (!soundPrefs.speech) {
		player.play('woosh', { volume: 0.4 });
		return;
	}
	// A submenu's title asks, rising as the Tk recordings of "Zone" and "Build" rise, so the item
	// chosen in it answers.
	const label = item.label ?? '';
	// A disabled item is named quietly: it is there, but not to be chosen.
	say(pieItemToken(item), item.submenu && label ? `${label}?` : label, item.disabled ? soundPrefs.disabledVolume : 1);
}

/** Voices load a moment after the page: before then, an empty list means nothing. */
let voicesSeen = false;
function voiceListLoaded(): boolean {
	return voicesSeen || performance.now() > 3000;
}
if (globalThis.speechSynthesis) {
	speechSynthesis.addEventListener?.('voiceschanged', () => {
		voicesSeen = true;
	});
}

/** The utterance being spoken, held so Chrome does not collect it before it starts. */
let speaking: SpeechSynthesisUtterance | null = null;

/** The Support Free Software button: "Thank you!", in the synthesizer's voice, whatever the speech settings. */
export function sayThanks(): void {
	const asked = { token: 'thanks', at: performance.now(), heard: false };
	lastSaid = asked;
	voicePlayer.stopCut();
	synthesize('Thank you!', 1, asked);
}

/** Asked for what is already going (a second monster or tornado): a low boop, not a Sorry. */
export function stillGoing(): void {
	player.play('bop', { volume: 0.8, speed: 0.7 });
}

/** A pie item was chosen: a short click, before the tool's name (if spoken). */
export function pieChosen(): void {
	player.play('bop', { volume: 0.6 });
}

/** A pie was cancelled: "Oop", as the Tk version's CancelPie played. */
export function pieCancelled(): void {
	player.play('oop', { volume: 0.8 });
}
