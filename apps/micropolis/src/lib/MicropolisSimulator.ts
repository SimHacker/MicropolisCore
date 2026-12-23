/// <reference path="../types/micropolisengine.d.ts" />

import type { MainModule } from '../types/micropolisengine.d.js';
import { DEFAULT_SPEED_ID, speedById, type SpeedSetting } from './speeds';
import type { Micropolis, Callback, JSCallback } from '../types/micropolisengine.d.js';
import { loadMicropolisBrowserModule } from '$lib/wasm/browser';
import { createMapMopViews } from '$lib/wasm/views';

export let micropolisengine: MainModule | null = null;
let sharedSimulator: MicropolisSimulator | null = null;
let viewCount = 0;
const GLOBAL_KEY = '__MICROPOLIS_SINGLETON__';

interface GlobalStore {
	simulator?: MicropolisSimulator | null;
	engine?: MainModule | null;
	viewCount?: number;
}

function getGlobalStore(): GlobalStore {
	const g = globalThis as Record<string, unknown>;
	if (!g[GLOBAL_KEY]) g[GLOBAL_KEY] = { simulator: null, engine: null, viewCount: 0 };
	return g[GLOBAL_KEY] as GlobalStore;
}


export async function loadMicropolisEngine(): Promise<MainModule> {
	const store = getGlobalStore();
	if (store.engine) {
		micropolisengine = store.engine;
		return micropolisengine;
	}

	if (micropolisengine) {
		store.engine = micropolisengine;
		return micropolisengine;
	}

	micropolisengine = await loadMicropolisBrowserModule();
	store.engine = micropolisengine;
	return micropolisengine;
}

export class MicropolisSimulator {

	micropolisengine: MainModule | null = null;
    micropolis: Micropolis | null = null;
    callback: JSCallback | null = null;
    mapData: Uint16Array | null = null;
    mopData: Uint16Array | null = null;
    cityFileName = '/cities/haight.cty';
    cityFileNames = [
      "/cities/about.cty",
      "/cities/badnews.cty",
      "/cities/bluebird.cty",
      "/cities/bruce.cty",
      "/cities/deadwood.cty",
      "/cities/finnigan.cty",
      "/cities/freds.cty",
      "/cities/haight.cty",
      "/cities/happisle.cty",
      "/cities/joffburg.cty",
      "/cities/kamakura.cty",
      "/cities/kobe.cty",
      "/cities/kowloon.cty",
      "/cities/kyoto.cty",
      "/cities/linecity.cty",
      "/cities/med_isle.cty",
      "/cities/ndulls.cty",
      "/cities/neatmap.cty",
      "/cities/radial.cty",
      "/cities/scenario_bern.cty",
      "/cities/scenario_boston.cty",
      "/cities/scenario_detroit.cty",
      "/cities/scenario_dullsville.cty",
      "/cities/scenario_hamburg.cty",
      "/cities/scenario_rio_de_janeiro.cty",
      "/cities/scenario_san_francisco.cty",
      "/cities/scenario_tokyo.cty",
      "/cities/senri.cty",
      "/cities/southpac.cty",
      "/cities/splats.cty",
      "/cities/wetcity.cty",
      "/cities/yokohama.cty",
    ];
    /** The speed chosen, from SPEEDS: it sets the engine's speed, its passes and the tick rate together. */
    speed: SpeedSetting = speedById(DEFAULT_SPEED_ID);
    /** The tile set every tile is drawn from (tileSets.ts). */
    tileSet = 0;
    /** Told whenever the tile set changes. */
    onTileSetChange: ((index: number) => void) | null = null;
    /** Told whenever the speed changes, so views can show it. */
    onSpeedChange: ((speed: SpeedSetting) => void) | null = null;
    tickIntervalId: number | NodeJS.Timeout | null = null;
    /** Simulator ticks since this simulator was made: the clock commands are recorded in. */
    ticks = 0;
    framesPerSecond: number = 0;
    pausedFramesPerSecond: number = 0;
    paused: boolean = false;
    render: (() => void) = () => {};
    private disposed: boolean = false;
    private isInitialized: boolean = false;
    private hasLoadedCity: boolean = false;
    private renderCallbacks: Set<() => void> = new Set();
  
    constructor() {
    }

    async initialize(callback: Callback | null = null, render: (() => void) | null) {
		// If this instance was previously used, clean it up defensively
		if (this.micropolis || this.callback || this.tickIntervalId) {
			try { this.dispose(); } catch { /* ignore */ }
		}
		this.disposed = false;

		this.micropolisengine = await loadMicropolisEngine();
		if (this.micropolisengine === null) {
			console.warn('MicropolisSimulator: error loading engine module.');
			return;
		}

		this.micropolis = new micropolisengine!.Micropolis();
		if (this.micropolis === null) {
			console.warn('MicropolisSimulator: error creating Micropolis instance.');
			return;
		}

        if (!callback) {
            this.callback = null;
        } else {
            this.callback = new this.micropolisengine.JSCallback(callback);
            this.micropolis.setCallback(this.callback!, this);
        }

        this.render = render || (() => {});

        const views = createMapMopViews(this.micropolisengine, this.micropolis);
        if (views) {
            this.mapData = views.mapData;
            this.mopData = views.mopData;
        } else {
            console.warn('MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null');
        }

        this.micropolis.init();
        this.isInitialized = true;
    }

	/** Re-bind map/mop views after WASM heap growth (loadCity, etc. detaches old subarrays). */
	syncMapViews(): boolean {
		if (!this.micropolisengine || !this.micropolis) return false;
		const views = createMapMopViews(this.micropolisengine, this.micropolis);
		if (!views) return false;
		this.mapData = views.mapData;
		this.mopData = views.mopData;
		return true;
	}

	fillMopTiles(value: number) {
		if (!this.mopData) return;

        for (let i = 0; i < this.mopData.length; i++) {
            this.mopData[i] = value;
        }
    }

	rotateMapTiles(rotation: number) {
		if (!this.mapData || !this.micropolisengine) return;

		const lomask = 0x3ff;
		const tileCount = this.micropolisengine.WORLD_W * this.micropolisengine.WORLD_H;

        for (let i = 0; i < this.mapData.length; i++) {
            let cell = this.mapData[i];
            let tile = cell & lomask;
            tile += rotation + (10 * tileCount);
            tile %= tileCount;
            cell = (cell & ~lomask) | (tile & lomask);
            this.mapData[i] = cell;
        }
    }

    /** Told whenever the simulation pauses or resumes, so views can show it. */
    onPausedChange: ((paused: boolean) => void) | null = null;

    tick() {
        //console.log("MicropolisSimulator: tick");
        if (this.disposed) return;
        // The slowest speeds tick the engine on one page tick in `every`; tiles animate on all.
        if (this.ticks % (this.speed?.every ?? 1) === 0) this.micropolis?.simTick();
        this.ticks += 1;
        this.micropolis?.animateTiles();
        this.drawViews();
    }

    /** Draw every registered view (or the default one) as the city now stands. */
    drawViews() {
        if (this.renderCallbacks.size > 0) {
            for (const fn of this.renderCallbacks) {
                try { fn(); } catch (e) { console.warn('MicropolisSimulator: view render failed:', e); }
            }
        } else {
            try {
                this.render();
            } catch {}
        }
    }
    
    /** Draw every tile from one tile set. */
    setTileSet(index: number) {
        this.tileSet = index;
        this.fillMopTiles(index);
        this.render();
        this.onTileSetChange?.(index);
    }

    /** Go at a speed: the engine's speed and passes, and the page's tick rate, all at once. */
    setSpeed(speed: SpeedSetting) {
        this.speed = speed;
        const m = this.micropolis;
        if (m) {
            // The engine parks its speed while it thinks it is paused; set it as running.
            const wasPaused = m.simPaused;
            m.simPaused = false;
            m.setSpeed(speed.engineSpeed);
            m.simPaused = wasPaused;
            m.setPasses(speed.passes);
        }
        if (this.paused) this.pausedFramesPerSecond = speed.ticksPerSecond;
        else this.setFramesPerSecond(speed.ticksPerSecond);
        this.onSpeedChange?.(speed);
    }

    resetFramesPerSecond() {
        const lastFramesPerSecond = this.framesPerSecond;
        this.setFramesPerSecond(0);
        this.setFramesPerSecond(lastFramesPerSecond);
      }
    
	setFramesPerSecond(fps: number): void {
        if (this.disposed) return;
        this.framesPerSecond = fps;
    
        if (this.tickIntervalId !== null) {
            clearInterval(this.tickIntervalId);
        }
    
        if (fps <= 0) {
          return;
        }
    
        const delay = 1000 / fps;
        this.tickIntervalId = setInterval(() => this.tick(), delay);
      }
    
      setPaused(nowPaused: boolean) {
    
        const wasPaused = this.paused;
        this.paused = nowPaused;
        this.micropolis!.simPaused = nowPaused;
        this.onPausedChange?.(nowPaused);
    
        if (!wasPaused && nowPaused) {
          if (this.framesPerSecond !== 0) {
            this.pausedFramesPerSecond = this.framesPerSecond;
          }
          this.setFramesPerSecond(0);
        } else if (wasPaused && !nowPaused) {
          this.framesPerSecond = this.pausedFramesPerSecond;
          this.setFramesPerSecond(this.framesPerSecond);
        } else {
            this.resetFramesPerSecond();
        }
    
        this.tick();
      }

      dispose() {
        // Stop ticking and prevent further work
        if (this.tickIntervalId !== null) {
            clearInterval(this.tickIntervalId);
            this.tickIntervalId = null;
        }
        this.disposed = true;
        // Make render a no-op to avoid stale closures
        this.render = () => {};
        // Release wasm/embind objects
        try { this.callback?.delete?.(); } catch {}
        try { this.micropolis?.delete?.(); } catch {}
        this.callback = null;
        this.micropolis = null;
        this.mapData = null;
        this.mopData = null;
        this.isInitialized = false;
        this.hasLoadedCity = false;
        this.renderCallbacks.clear();
      }

      registerRenderCallback(fn: () => void) {
        if (fn) this.renderCallbacks.add(fn);
      }
      unregisterRenderCallback(fn: () => void) {
        if (fn) this.renderCallbacks.delete(fn);
      }
	loadDefaultCityOnce() {
		if (this.micropolis && !this.hasLoadedCity) {
			this.micropolis.loadCity(this.cityFileName);
			this.hasLoadedCity = true;
			this.syncMapViews();
		}
	}
}

export async function getSharedSimulator(callback: Callback | null, render: (() => void) | null): Promise<MicropolisSimulator> {
    const store = getGlobalStore();
    if (store.simulator) {
        sharedSimulator = store.simulator;
    }

    if (!sharedSimulator) {
        sharedSimulator = new MicropolisSimulator();
        await sharedSimulator.initialize(callback, render);
        sharedSimulator.registerRenderCallback(render || (() => {}));
        sharedSimulator.loadDefaultCityOnce();
        sharedSimulator.micropolis!.enableDisasters = true;
        sharedSimulator.setSpeed(sharedSimulator.speed);
        sharedSimulator.setPaused(false);
        store.simulator = sharedSimulator;
    } else {
        // Keep existing wasm/callbacks; just attach this view's render
        sharedSimulator.registerRenderCallback(render || (() => {}));
    }

    // Attach view and resume ticking if needed
    viewCount += 1;
    store.viewCount = (store.viewCount || 0) + 1;
    if (store.viewCount === 1) {
        try { sharedSimulator.setPaused(false); } catch {}
    }
    return sharedSimulator;
}

export function releaseSharedSimulator(render?: () => void) {
    const store = getGlobalStore();
    if (store.simulator) {
        if (render) store.simulator.unregisterRenderCallback(render);
        store.viewCount = Math.max(0, (store.viewCount || 0) - 1);
        viewCount = store.viewCount;
        if (store.viewCount === 0) {
            try { store.simulator.setPaused(true); } catch {}
        }
    }
}

