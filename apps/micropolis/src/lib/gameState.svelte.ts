/**
 * The game as it is being played, gathered into a MicropolisGame (gameFile.ts) and put back from
 * one: the city's facts, the map's camera, the tool, the speed, the tile set, the minimap's
 * overlay, the panels and the tool palette, and the messages so far. Sound settings stay the
 * player's own: they are not part of a game.
 */
import { commandBus } from './commands';
import { messageText } from './engineMessages';
import type { GameInterface, MicropolisGame } from './gameFile';
import { mapOverlay, setMapOverlay } from './mapOverlay.svelte';
import { micropolisReactive } from './MicropolisReactive.svelte';
import { exportStack, importStack } from './panels/stack.svelte';
import { speedById } from './speeds';
import { saveTileSet } from './tileSets';
import { setToolPaletteWidth, toggleToolPalette, toolPalette } from './toolPalette.svelte';
import { toolState } from './ToolState.svelte';
import type { ToolId } from './gameTools';

export const EDITION = "Micropolis City - Don Hopkins' Web Edition";

/** How many of the latest messages a game keeps. */
const MESSAGES_KEPT = 500;

/** The game now, under a name; `id` keeps a game's identity across saves. */
export function currentGame(name: string, id: string = crypto.randomUUID(), previous?: MicropolisGame | null): MicropolisGame {
	const r = micropolisReactive;
	const m = r.simulator?.micropolis;
	const camera = r.mapCamera;
	const ui: GameInterface = {
		...(camera ? { view: { panX: round(camera.panX), panY: round(camera.panY), zoom: round(camera.zoom, 4) } } : {}),
		tool: toolState.activeToolId,
		speed: r.speedId,
		paused: r.simPaused,
		tile_set: r.tileSet,
		overlay: mapOverlay.id || undefined,
		panels: JSON.parse(exportStack()),
		tool_palette: { shown: toolPalette.shown, width: toolPalette.width },
	};
	const messages = r.messageLog.slice(-MESSAGES_KEPT).map((m) => ({
		year: m.year,
		month: m.month,
		index: m.index,
		text: messageText(m.index),
		...(m.x >= 0 && m.y >= 0 ? { x: m.x, y: m.y } : {}),
		...(m.important ? { important: true } : {}),
	}));
	return {
		// Whatever an earlier save carried that this one does not know about stays.
		...(previous ?? {}),
		inherits: ['skills/micropolis-game'],
		type: 'micropolis-game',
		version: 1,
		id,
		name,
		saved: new Date().toISOString(),
		saved_by: EDITION,
		city: {
			file: 'city.cty',
			tiles: 'city.mop',
			year: r.cityYear,
			month: r.cityMonth,
			// From the engine itself: the panels' copies update only now and then.
			population: Number(m?.cityPop ?? r.cityPop),
			funds: Number(m?.totalFunds ?? r.totalFunds),
			score: Number(m?.cityScore ?? r.cityScore),
			level: r.gameLevel,
		},
		music: previous?.music ?? null,
		ui,
		messages,
		recordings: previous?.recordings ?? [],
		snapshots: previous?.snapshots ?? [],
		journal: previous?.journal ?? [],
	};
}

const round = (n: number, places = 2) => Math.round(n * 10 ** places) / 10 ** places;

/** Put a game's interface back, after its city has been loaded. Missing fields leave things as they are. */
export function applyGame(game: MicropolisGame): void {
	const ui = game.ui ?? {};
	const sim = micropolisReactive.simulator;
	if (ui.panels) {
		try {
			importStack(JSON.stringify(ui.panels));
		} catch {
			/* a stack we cannot read: keep the panels as they are */
		}
	}
	if (ui.tool_palette) {
		if (ui.tool_palette.shown !== toolPalette.shown) toggleToolPalette();
		setToolPaletteWidth(ui.tool_palette.width ?? null);
	}
	if (typeof ui.tile_set === 'number' && sim) {
		sim.setTileSet(ui.tile_set);
		saveTileSet(ui.tile_set);
	}
	if (ui.overlay !== undefined) setMapOverlay(ui.overlay ?? '');
	if (ui.tool) toolState.setActiveTool(ui.tool as ToolId);
	if (ui.speed && speedById(ui.speed).id === ui.speed) void commandBus.dispatch(`sim.speed.${ui.speed}`, { source: 'panel' });
	if (typeof ui.paused === 'boolean' && sim) sim.setPaused(ui.paused);
	if (ui.view) micropolisReactive.setMapCamera(ui.view);
}
