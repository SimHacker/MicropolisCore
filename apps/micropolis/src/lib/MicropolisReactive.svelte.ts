/**
 * Reactive façade over the Micropolis WASM engine: Embind callbacks update `$state`
 * here; UI and tooling import this module instead of touching `Micropolis` / heap views.
 *
 * Callbacks carry most context handlers need; use **peek** / **poke** / **memory** when you
 * must read authoritative WASM state, edit tiles, or scan linear map buffers.
 *
 * Attach once per shared simulator (`attach` / `detach` around the MicropolisView lifecycle).
 */

import { DISASTER_MESSAGES, STARTED_PLAYING, setMessageCityName } from './engineMessages';
import type { EditingTool, GameLevel, Micropolis, JSCallback, ToolResult } from '../types/micropolisengine.d.js';
import type { MicropolisSimulator } from './MicropolisSimulator';
import { heapU16FromEmscriptenModule } from './wasm/heap';
import { DEFAULT_SPEED_ID } from './speeds';
import { saveTileSet } from './tileSets';

// --- Attached simulator (not exported; drives sync + optional actions) ---
let attachedSimulator = $state<MicropolisSimulator | null>(null);

function requireMicropolis(): Micropolis {
	const m = attachedSimulator?.micropolis;
	if (!m) {
		throw new Error('micropolisReactive: attach MicropolisSimulator before engine access');
	}
	return m;
}

// --- Reactive city / sim snapshot (callback-fed + syncFromEngine) ---
let totalFunds = $state(0);
let cityYear = $state(0);
let cityMonth = $state(0);
let cityName = $state('');
let cityFileName = $state('');
let demandR = $state(0);
let demandC = $state(0);
let demandI = $state(0);
let gameLevel = $state(0);
let simSpeed = $state(0);
let simPasses = $state(1);
let simPaused = $state(false);
/** The speed chosen (speeds.ts), by id. */
let speedId = $state(DEFAULT_SPEED_ID);
let optionsRevision = $state(0);
/** The tile set the city is drawn in (tileSets.ts). */
let tileSet = $state(0);
let cityTax = $state(0);
let mapRevision = $state(0);
let mapCameraRevision = $state(0);
/** What the main map view shows, in tiles: its centre and its size. Views like the minimap read it. */
let mapView = $state({ x: 0, y: 0, w: 0, h: 0 });
let budgetRevision = $state(0);
let evaluationRevision = $state(0);
let historyRevision = $state(0);

/** Last engine advisory (sendMessage). */
let messageIndex = $state(-1);
let messageX = $state(0);
let messageY = $state(0);
let messagePicture = $state(false);
let messageImportant = $state(false);

let budgetModalRequested = $state(false);

export type MicropolisZoneStatus =
	| { visible: false }
	| {
			visible: true;
			tileCategory: number;
			populationDensity: number;
			landValue: number;
			crimeRate: number;
			pollution: number;
			growthRate: number;
			x: number;
			y: number;
	  };

let zoneStatus = $state<MicropolisZoneStatus>({ visible: false });

/** Optional headline stats refreshed from the engine object (pull). */
let cityPop = $state(0);
let cityScore = $state(0);
let cityTime = $state(0);

function syncFromEngine(): void {
	const m = attachedSimulator?.micropolis;
	if (!m) return;
	totalFunds = m.totalFunds;
	cityYear = m.cityYear;
	cityMonth = m.cityMonth;
	cityName = m.cityName;
	setMessageCityName(cityName);
	cityFileName = m.cityFileName;
	gameLevel = (m.gameLevel as unknown as { value: number })?.value ?? Number(m.gameLevel as unknown);
	simSpeed = m.simSpeed;
	simPasses = m.simPasses;
	simPaused = m.simPaused;
	cityTax = m.cityTax;
	cityPop = m.cityPop;
	cityScore = m.cityScore;
	cityTime = m.cityTime;
}

/**
 * Embind callback object — pass to `new micropolisengine.JSCallback(...)`.
 * Singleton so the simulator always feeds the same reactive store.
 * (Embind adds ClassHandle methods on the wrapped object; plain TS class matches call surface.)
 */
/** The big map's camera, for a saved game: its centre in tiles and its zoom. */
export interface MapCamera {
	panX: number;
	panY: number;
	zoom: number;
}
let cameraIO: { get(): MapCamera | null; set(c: MapCamera): void } | null = null;
let mapPanHandler = $state<((x: number, y: number, slide: boolean) => void) | null>(null);

/** Who plays the engine's sounds (micropolisSound.svelte.ts), if anyone. */
let soundHandler: ((channel: string, sound: string, x: number, y: number) => void) | null = null;
let budgetWaitHandler: (() => void) | null = null;
let earthquakeHandler: ((strength: number) => void) | null = null;
/** Told whenever the whole city is replaced: loaded, generated, a scenario, a snapshot put back. */
const replacedListeners = new Set<() => void>();
/** A city was just loaded, generated or started: its first month says so (STARTED_PLAYING). */
let startPending = false;

function cityReplaced(): void {
	startPending = true;
	for (const fn of replacedListeners) {
		try {
			fn();
		} catch (e) {
			console.warn('a city-replaced listener failed:', e);
		}
	}
}
/** Told of each city message as it comes, once each (the port's onMessage). */
const messageListeners = new Set<(m: { index: number; x: number; y: number; important: boolean; year: number; month: number }) => void>();
/** The last earthquake: its strength and when it started (performance.now), for every view to shake. */
let quake = $state({ strength: 0, at: 0 });

/** A message the engine sent, kept for the messages panel: newest last. */
export interface LoggedMessage {
	index: number;
	x: number;
	y: number;
	picture: boolean;
	important: boolean;
	year: number;
	month: number;
}
const MESSAGE_LOG_LENGTH = 2000;

let messageLog = $state<LoggedMessage[]>([]);

class MicropolisReactiveCallback {
	autoGoto(_micropolis: Micropolis | null, _callbackVal: unknown, x: number, y: number, _message: string): void {
		// The engine's auto-goto: the map slides there, so you see where it went.
		mapPanHandler?.(x, y, true);
	}

	didGenerateMap(_micropolis: Micropolis | null, _callbackVal: unknown, _seed: number): void {
		syncFromEngine();
		mapRevision++;
		cityReplaced();
	}

	didLoadCity(_micropolis: Micropolis | null, _callbackVal: unknown, _filename: string): void {
		syncFromEngine();
		mapRevision++;
		cityReplaced();
	}

	didLoadScenario(_micropolis: Micropolis | null, _callbackVal: unknown, _name: string, _fname: string): void {
		syncFromEngine();
		cityReplaced();
	}

	didLoseGame(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		syncFromEngine();
	}

	didSaveCity(_micropolis: Micropolis | null, _callbackVal: unknown, _filename: string): void {
		syncFromEngine();
	}

	didTool(_micropolis: Micropolis | null, _callbackVal: unknown, _name: string, _x: number, _y: number): void {
		mapRevision++;
	}

	didWinGame(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		syncFromEngine();
	}

	didntLoadCity(_micropolis: Micropolis | null, _callbackVal: unknown, _filename: string): void {
		/* keep prior snapshot */
	}

	didntSaveCity(_micropolis: Micropolis | null, _callbackVal: unknown, _filename: string): void {
		/* keep prior snapshot */
	}

	makeSound(
		_micropolis: Micropolis | null,
		_callbackVal: unknown,
		channel: string,
		sound: string,
		x: number,
		y: number
	): void {
		soundHandler?.(channel, sound, x, y);
	}

	newGame(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		syncFromEngine();
		mapRevision++;
	}

	saveCityAs(_micropolis: Micropolis | null, _callbackVal: unknown, _filename: string): void {
		syncFromEngine();
	}

	sendMessage(
		_micropolis: Micropolis | null,
		_callbackVal: unknown,
		index: number,
		x: number,
		y: number,
		picture: boolean,
		important: boolean
	): void {
		messageIndex = index;
		messageX = x;
		messageY = y;
		messagePicture = picture;
		messageImportant = important;
		const last = messageLog[messageLog.length - 1];
		if (index > 0 && !(last && last.index === index && last.year === cityYear && last.month === cityMonth)) {
			messageLog.push({ index, x, y, picture, important, year: cityYear, month: cityMonth });
			for (const fn of messageListeners) {
				try {
					fn({ index, x, y, important, year: cityYear, month: cityMonth });
				} catch (e) {
					console.warn('a city message listener failed:', e);
				}
			}
			// Auto-goto: the engine has the option but never acts on it, so the page does. News about a
			// disaster or crash slides the map there (DISASTER_MESSAGES); everyday news does not.
			if (x >= 0 && y >= 0 && DISASTER_MESSAGES.has(index) && attachedSimulator?.micropolis?.autoGoto) {
				mapPanHandler?.(x, y, true);
			}
			if (messageLog.length > MESSAGE_LOG_LENGTH) messageLog.splice(0, messageLog.length - MESSAGE_LOG_LENGTH);
		}
	}

	showBudgetAndWait(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		budgetModalRequested = true;
		budgetRevision++;
		budgetWaitHandler?.();
	}

	showZoneStatus(
		_micropolis: Micropolis | null,
		_callbackVal: unknown,
		tileCategoryIndex: number,
		populationDensityIndex: number,
		landValueIndex: number,
		crimeRateIndex: number,
		pollutionIndex: number,
		growthRateIndex: number,
		x: number,
		y: number
	): void {
		zoneStatus = {
			visible: true,
			tileCategory: tileCategoryIndex,
			populationDensity: populationDensityIndex,
			landValue: landValueIndex,
			crimeRate: crimeRateIndex,
			pollution: pollutionIndex,
			growthRate: growthRateIndex,
			x,
			y
		};
	}

	simulateRobots(_micropolis: Micropolis | null, _callbackVal: unknown): void {}

	simulateChurch(
		_micropolis: Micropolis | null,
		_callbackVal: unknown,
		_posX: number,
		_posY: number,
		_churchNumber: number
	): void {}

	startEarthquake(_micropolis: Micropolis | null, _callbackVal: unknown, strength: number): void {
		mapRevision++;
		quake = { strength, at: performance.now() };
		earthquakeHandler?.(strength);
	}

	startGame(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		syncFromEngine();
	}

	startScenario(_micropolis: Micropolis | null, _callbackVal: unknown, _scenario: number): void {
		syncFromEngine();
	}

	updateBudget(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		budgetRevision++;
	}

	updateCityName(_micropolis: Micropolis | null, _callbackVal: unknown, name: string): void {
		cityName = name;
		setMessageCityName(name);
	}

	updateDate(_micropolis: Micropolis | null, _callbackVal: unknown, year: number, month: number): void {
		cityYear = year;
		cityMonth = month;
		// The first month of a city just loaded, generated or started: it has started playing.
		if (startPending) {
			startPending = false;
			// At the city's center (120 by 100 tiles), so its notice has a view: the whole city.
			this.sendMessage(_micropolis, _callbackVal, STARTED_PLAYING, 60, 50, false, true);
		}
	}

	updateDemand(_micropolis: Micropolis | null, _callbackVal: unknown, r: number, c: number, i: number): void {
		demandR = r;
		demandC = c;
		demandI = i;
	}

	updateEvaluation(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		evaluationRevision++;
	}

	updateFunds(_micropolis: Micropolis | null, _callbackVal: unknown, funds: number): void {
		totalFunds = funds;
	}

	updateGameLevel(_micropolis: Micropolis | null, _callbackVal: unknown, level: number): void {
		gameLevel = level;
	}

	updateHistory(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		historyRevision++;
	}

	updateMap(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		mapRevision++;
	}

	updateOptions(_micropolis: Micropolis | null, _callbackVal: unknown): void {
		optionsRevision++;
		syncFromEngine();
	}

	updatePasses(_micropolis: Micropolis | null, _callbackVal: unknown, passes: number): void {
		simPasses = passes;
	}

	updatePaused(_micropolis: Micropolis | null, _callbackVal: unknown, paused: boolean): void {
		simPaused = paused;
	}

	updateSpeed(_micropolis: Micropolis | null, _callbackVal: unknown, speed: number): void {
		simSpeed = speed;
	}

	updateTaxRate(_micropolis: Micropolis | null, _callbackVal: unknown, tax: number): void {
		cityTax = tax;
	}

	delete(): void {}
}

const engineCallbackSingleton = new MicropolisReactiveCallback() as unknown as JSCallback;

/** Fresh scalar read from the live `Micropolis` object (authoritative vs reactive mirror). */
export interface MicropolisEnginePeekScalars {
	totalFunds: number;
	cityYear: number;
	cityMonth: number;
	cityTime: number;
	cityPop: number;
	cityScore: number;
	cityYes: number;
	cityClass: number;
	gameLevel: number;
	simSpeed: number;
	simPasses: number;
	simPaused: boolean;
	cityTax: number;
	mapSerial: number;
	trafficAverage: number;
	pollutionAverage: number;
	crimeAverage: number;
	landValueAverage: number;
	generatedCitySeed: number;
	resPop: number;
	comPop: number;
	indPop: number;
	cashFlow: number;
	poweredZoneCount: number;
	unpoweredZoneCount: number;
}

export interface MicropolisReactiveSnapshot {
	totalFunds: number;
	cityYear: number;
	cityMonth: number;
	cityName: string;
	cityFileName: string;
	demandR: number;
	demandC: number;
	demandI: number;
	gameLevel: number;
	simSpeed: number;
	simPasses: number;
	simPaused: boolean;
	cityTax: number;
	mapRevision: number;
	budgetRevision: number;
	evaluationRevision: number;
	historyRevision: number;
	messageIndex: number;
	messageX: number;
	messageY: number;
	messagePicture: boolean;
	messageImportant: boolean;
	budgetModalRequested: boolean;
	zoneStatus: MicropolisZoneStatus;
	cityPop: number;
	cityScore: number;
	cityTime: number;
	worldWidth: number;
	worldHeight: number;
}

function peekEngineScalars(): MicropolisEnginePeekScalars | null {
	const m = attachedSimulator?.micropolis;
	if (!m) return null;
	return {
		totalFunds: m.totalFunds,
		cityYear: m.cityYear,
		cityMonth: m.cityMonth,
		cityTime: m.cityTime,
		cityPop: m.cityPop,
		cityScore: m.cityScore,
		cityYes: m.cityYes,
		cityClass: (m.cityClass as unknown as { value: number })?.value ?? Number(m.cityClass as unknown),
		gameLevel: (m.gameLevel as unknown as { value: number })?.value ?? Number(m.gameLevel as unknown),
		simSpeed: m.simSpeed,
		simPasses: m.simPasses,
		simPaused: m.simPaused,
		cityTax: m.cityTax,
		mapSerial: m.mapSerial,
		trafficAverage: m.trafficAverage,
		pollutionAverage: m.pollutionAverage,
		crimeAverage: m.crimeAverage,
		landValueAverage: m.landValueAverage,
		generatedCitySeed: m.generatedCitySeed,
		resPop: m.resPop,
		comPop: m.comPop,
		indPop: m.indPop,
		cashFlow: m.cashFlow,
		poweredZoneCount: m.poweredZoneCount,
		unpoweredZoneCount: m.unpoweredZoneCount
	};
}

function memoryBounds(): { w: number; h: number } | null {
	const eng = attachedSimulator?.micropolisengine;
	if (!eng) return null;
	return { w: eng.WORLD_W as number, h: eng.WORLD_H as number };
}

function tileLinearIndex(x: number, y: number): number | null {
	const b = memoryBounds();
	if (!b) return null;
	if (x < 0 || y < 0 || x >= b.w || y >= b.h) return null;
	return y * b.w + x;
}

export const micropolisReactive = {
	get engineCallback(): JSCallback {
		return engineCallbackSingleton as JSCallback;
	},

	attach(sim: MicropolisSimulator): void {
		attachedSimulator = sim;
		sim.onPausedChange = (paused) => {
			simPaused = paused;
		};
		sim.onSpeedChange = (speed) => {
			speedId = speed.id;
		};
		sim.onTileSetChange = (index) => {
			tileSet = index;
			saveTileSet(index);
		};
		tileSet = sim.tileSet ?? 0;
		speedId = sim.speed?.id ?? DEFAULT_SPEED_ID;
		syncFromEngine();
	},

	detach(): void {
		if (attachedSimulator) {
			attachedSimulator.onPausedChange = null;
			attachedSimulator.onSpeedChange = null;
			attachedSimulator.onTileSetChange = null;
		}
		attachedSimulator = null;
	},

	syncFromEngine,

	/**
	 * Embind module (`WORLD_W`, `MapTileBits`, `EditingTool`, `Tiles`, …).
	 * Prefer callback context for UI; use this for tools and typed constants.
	 */
	/** The last earthquake, for views that shake: strength 0 before any. */
	get quake(): { strength: number; at: number } {
		return quake;
	},

	/** The simulator the views draw, for a view of its own (the notice's live view). */
	get simulator(): MicropolisSimulator | null {
		return attachedSimulator;
	},

	get wasmModule(): MicropolisSimulator['micropolisengine'] | null {
		return attachedSimulator?.micropolisengine ?? null;
	},

	/**
	 * Direct WASM heap / layer views. Map and mop are the primary UI layers; `heapU16` is the
	 * full linear memory view — only touch word ranges you understand.
	 */
	memory: {
		get mapU16(): Uint16Array | null {
			return attachedSimulator?.mapData ?? null;
		},
		get mopU16(): Uint16Array | null {
			return attachedSimulator?.mopData ?? null;
		},
		get heapU16(): Uint16Array | null {
			const eng = attachedSimulator?.micropolisengine;
			return eng ? heapU16FromEmscriptenModule(eng) : null;
		},
		get mapWordLength(): number {
			const m = attachedSimulator?.micropolis;
			return m ? m.getMapSize() / 2 : 0;
		},
		get mopWordLength(): number {
			const m = attachedSimulator?.micropolis;
			return m ? m.getMopSize() / 2 : 0;
		},
		bounds: memoryBounds,
		tileLinearIndex,
		/** Byte addresses into linear WASM memory (for native tooling). */
		mapByteAddress(): number {
			return attachedSimulator?.micropolis?.getMapAddress() ?? 0;
		},
		mopByteAddress(): number {
			return attachedSimulator?.micropolis?.getMopAddress() ?? 0;
		}
	},

	/** Read-only accessors — synchronous pulls from the engine when callbacks are not enough. */
	peek: {
		scalars: peekEngineScalars,
		tile(x: number, y: number): number | null {
			const m = attachedSimulator?.micropolis;
			if (!m || tileLinearIndex(x, y) === null) return null;
			return m.getTile(x, y);
		}
	},

	/** Mutations through supported Embind APIs; bumps `mapRevision` when the map may change. */
	poke: {
		setTile(x: number, y: number, value: number): void {
			const m = requireMicropolis();
			if (tileLinearIndex(x, y) === null) return;
			m.setTile(x, y, value);
			mapRevision++;
		},
		setFunds(amount: number): void {
			requireMicropolis().setFunds(amount);
			syncFromEngine();
		},
		setCityTax(rate: number): void {
			requireMicropolis().setCityTax(rate);
			syncFromEngine();
		},
		setPasses(passes: number): void {
			requireMicropolis().setPasses(passes);
			syncFromEngine();
		},
		setSpeed(speed: number): void {
			requireMicropolis().setSpeed(speed);
			syncFromEngine();
		},
		setGameLevel(level: GameLevel): void {
			requireMicropolis().setGameLevel(level);
			syncFromEngine();
		},
		pause(): void {
			requireMicropolis().pause();
			syncFromEngine();
		},
		resume(): void {
			requireMicropolis().resume();
			syncFromEngine();
		},
		doTool(tool: EditingTool, x: number, y: number): ToolResult {
			const r = requireMicropolis().doTool(tool, x, y);
			mapRevision++;
			return r;
		},
		loadCity(path: string): boolean {
			const ok = requireMicropolis().loadCity(path);
			syncFromEngine();
			mapRevision++;
			return ok;
		},
		generateSomeRandomCity(): void {
			requireMicropolis().generateSomeRandomCity();
			syncFromEngine();
			mapRevision++;
		},
		clearMap(): void {
			requireMicropolis().clearMap();
			syncFromEngine();
			mapRevision++;
		},
		generateMap(seed: number): void {
			requireMicropolis().generateMap(seed);
			syncFromEngine();
			mapRevision++;
		},
		updateMaps(): void {
			requireMicropolis().updateMaps();
			mapRevision++;
		},
		updateEvaluation(): void {
			requireMicropolis().updateEvaluation();
			evaluationRevision++;
		},
		updateFundsFromEngine(): void {
			requireMicropolis().updateFunds();
			syncFromEngine();
		},
		doBudget(): void {
			requireMicropolis().doBudget();
			syncFromEngine();
			budgetModalRequested = false;
		},
		setAutoBudget(enabled: boolean): void {
			requireMicropolis().setAutoBudget(enabled);
			syncFromEngine();
		},
		/** After raw writes into `memory.mapU16`, bump observers. */
		bumpMap(): void {
			mapRevision++;
		}
	},

	registerMapPan(handler: ((x: number, y: number, slide: boolean) => void) | null): void {
		mapPanHandler = handler;
	},

	/** The engine's sounds (explosions, sirens, horns, the monster) go to this handler. */
	/** Called when an earthquake starts, with its strength, so views can shake. */
	registerEarthquake(handler: ((strength: number) => void) | null): void {
		earthquakeHandler = handler;
	},
	/** Be told whenever the whole city is replaced (loaded, generated, a scenario, a snapshot); returns the function that stops it. */
	onCityReplaced(fn: () => void): () => void {
		replacedListeners.add(fn);
		return () => void replacedListeners.delete(fn);
	},
	/** Be told of each new city message; returns the function that stops it. */
	onCityMessage(fn: (m: { index: number; x: number; y: number; important: boolean; year: number; month: number }) => void): () => void {
		messageListeners.add(fn);
		return () => void messageListeners.delete(fn);
	},
	/** Shake every view as an earthquake of this strength does, without the engine's damage. */
	shakeFor(strength: number): void {
		mapRevision++;
		quake = { strength, at: performance.now() };
		earthquakeHandler?.(strength);
	},
	/** Called when the engine asks for the year's budget (showBudgetAndWait). */
	registerBudgetWait(handler: (() => void) | null): void {
		budgetWaitHandler = handler;
	},
	/** The messages the engine has sent, newest last. */
	get messageLog(): readonly LoggedMessage[] {
		return messageLog;
	},
	/** The big map registers how to read and set its camera (TileView). */
	registerMapCamera(io: { get(): MapCamera | null; set(c: MapCamera): void } | null): void {
		cameraIO = io;
	},
	get mapCamera(): MapCamera | null {
		return cameraIO?.get() ?? null;
	},
	setMapCamera(c: MapCamera): void {
		cameraIO?.set(c);
	},
	/** Pan the map views to a tile: sliding there (as auto-goto does), or at once (a drag on the minimap). */
	panMapTo(x: number, y: number, slide = false): void {
		mapPanHandler?.(x, y, slide);
	},
	registerSound(handler: ((channel: string, sound: string, x: number, y: number) => void) | null): void {
		soundHandler = handler;
	},

	clearBudgetModalRequest(): void {
		budgetModalRequested = false;
	},

	clearZoneStatus(): void {
		zoneStatus = { visible: false };
	},

	get attachedSimulator(): MicropolisSimulator | null {
		return attachedSimulator;
	},

	get totalFunds() {
		return totalFunds;
	},
	get cityYear() {
		return cityYear;
	},
	get cityMonth() {
		return cityMonth;
	},
	get cityName() {
		return cityName;
	},
	get cityFileName() {
		return cityFileName;
	},
	get demandR() {
		return demandR;
	},
	get demandC() {
		return demandC;
	},
	get demandI() {
		return demandI;
	},
	get gameLevel() {
		return gameLevel;
	},
	get simSpeed() {
		return simSpeed;
	},
	get simPasses() {
		return simPasses;
	},
	get simPaused() {
		return simPaused;
	},
	/** The speed chosen, by id from SPEEDS. */
	get speedId() {
		return speedId;
	},
	/** The tile set the city is drawn in, by index into TILE_SETS. */
	get tileSet() {
		return tileSet;
	},
	/** Bumped when the city's options change. */
	get optionsRevision() {
		return optionsRevision;
	},
	bumpOptions(): void {
		optionsRevision++;
	},
	get cityTax() {
		return cityTax;
	},
	get mapRevision() {
		return mapRevision;
	},
	get mapCameraRevision() {
		return mapCameraRevision;
	},
	bumpMapCameraRevision() {
		mapCameraRevision++;
	},
	get mapView(): { x: number; y: number; w: number; h: number } {
		return mapView;
	},
	setMapView(x: number, y: number, w: number, h: number): void {
		mapView = { x, y, w, h };
	},
	get budgetRevision() {
		return budgetRevision;
	},
	get evaluationRevision() {
		return evaluationRevision;
	},
	get historyRevision() {
		return historyRevision;
	},
	get messageIndex() {
		return messageIndex;
	},
	get messageX() {
		return messageX;
	},
	get messageY() {
		return messageY;
	},
	get messagePicture() {
		return messagePicture;
	},
	get messageImportant() {
		return messageImportant;
	},
	get budgetModalRequested() {
		return budgetModalRequested;
	},
	get zoneStatus() {
		return zoneStatus;
	},
	get cityPop() {
		return cityPop;
	},
	get cityScore() {
		return cityScore;
	},
	get cityTime() {
		return cityTime;
	},
	get worldWidth() {
		return attachedSimulator?.micropolisengine?.WORLD_W ?? 0;
	},
	get worldHeight() {
		return attachedSimulator?.micropolisengine?.WORLD_H ?? 0;
	},

	/** Plain object for JSON / MCP / tests — no WASM handles. */
	getSnapshot(): MicropolisReactiveSnapshot {
		return {
			totalFunds,
			cityYear,
			cityMonth,
			cityName,
			cityFileName,
			demandR,
			demandC,
			demandI,
			gameLevel,
			simSpeed,
			simPasses,
			simPaused,
			cityTax,
			mapRevision,
			budgetRevision,
			evaluationRevision,
			historyRevision,
			messageIndex,
			messageX,
			messageY,
			messagePicture,
			messageImportant,
			budgetModalRequested,
			zoneStatus,
			cityPop,
			cityScore,
			cityTime,
			worldWidth: attachedSimulator?.micropolisengine?.WORLD_W ?? 0,
			worldHeight: attachedSimulator?.micropolisengine?.WORLD_H ?? 0
		};
	}
};
