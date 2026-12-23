import type { EditingTool, MainModule } from '../types/micropolisengine.d.js';

export type ToolId =
	| 'query'
	| 'bulldoze'
	| 'wire'
	| 'road'
	| 'rail'
	| 'park'
	| 'res'
	| 'com'
	| 'ind'
	| 'police'
	| 'fire'
	| 'seaport'
	| 'coal'
	| 'stadium'
	| 'nuclear'
	| 'airport'
	| 'chalk'
	| 'eraser';

export interface ToolDef {
	id: ToolId;
	/** Title-case name shown in the palette (after the shortcut). */
	label: string;
	shortcut: string;
	/** Engine cost per placement (from `gCostOf[]` in tool.cpp). */
	cost: number;
	/** Shown, in its place, but not usable yet (chalk and eraser, until the chalk layer exists). */
	disabled?: boolean;
}

export interface ToolGroup {
	id: string;
	/** Optional muted group heading in the palette. */
	label?: string;
	tools: ToolDef[];
}

/**
 * Similar tools side by side, named in parallel, one word each: wire, road and rail; residential,
 * commercial and industrial; police and fire; coal and nuclear; seaport and airport.
 */
export const GAME_TOOL_GROUPS: ToolGroup[] = [
	{
		id: 'inspect',
		// Over Query and the Bulldozer both: the next group has no label of its own.
		label: 'Query & Clear',
		tools: [{ id: 'query', label: 'Query', shortcut: 'Q', cost: 0 }],
	},
	{
		id: 'clear',
		tools: [{ id: 'bulldoze', label: 'Bulldozer', shortcut: 'B', cost: 1 }],
	},
	{
		id: 'transport',
		label: 'Transport',
		tools: [
			{ id: 'wire', label: 'Wire', shortcut: 'W', cost: 5 },
			{ id: 'road', label: 'Road', shortcut: 'D', cost: 10 },
			{ id: 'rail', label: 'Rail', shortcut: 'L', cost: 20 },
		],
	},
	{
		id: 'zones',
		label: 'Zones',
		tools: [
			{ id: 'res', label: 'Residential', shortcut: 'R', cost: 100 },
			{ id: 'com', label: 'Commercial', shortcut: 'C', cost: 100 },
			{ id: 'ind', label: 'Industrial', shortcut: 'I', cost: 100 },
		],
	},
	{
		id: 'civic',
		label: 'Civic',
		tools: [
			{ id: 'park', label: 'Park', shortcut: 'P', cost: 10 },
			{ id: 'police', label: 'Police Station', shortcut: 'K', cost: 500 },
			{ id: 'fire', label: 'Fire Station', shortcut: 'F', cost: 500 },
		],
	},
	{
		id: 'major',
		label: 'Major',
		tools: [
			{ id: 'stadium', label: 'Stadium', shortcut: 'S', cost: 5000 },
			{ id: 'coal', label: 'Coal Power', shortcut: 'Y', cost: 3000 },
			{ id: 'nuclear', label: 'Nuclear Power', shortcut: 'N', cost: 5000 },
			{ id: 'seaport', label: 'Seaport', shortcut: 'H', cost: 3000 },
			{ id: 'airport', label: 'Airport', shortcut: 'A', cost: 10000 },
		],
	},
	{
		id: 'draw',
		label: 'Draw',
		tools: [
			{ id: 'chalk', label: 'Ink', shortcut: '', cost: 0, disabled: true },
			{ id: 'eraser', label: 'Eraser', shortcut: '', cost: 0, disabled: true },
		],
	},
];

export const GAME_TOOLS: ToolDef[] = GAME_TOOL_GROUPS.flatMap((g) => g.tools);

/** Each tool by its id. */
export const TOOL_BY_ID: Record<ToolId, ToolDef> = Object.fromEntries(GAME_TOOLS.map((t) => [t.id, t])) as Record<ToolId, ToolDef>;

export const TOOL_BY_SHORTCUT: Record<string, ToolId> = Object.fromEntries(
	GAME_TOOLS.filter((t) => t.shortcut && !t.disabled).map((t) => [t.shortcut.toLowerCase(), t.id]),
);

/** A tool's price as the palette shows it: dollars, with commas, no parentheses. */
export function toolPrice(tool: ToolDef): string {
	return '$' + tool.cost.toLocaleString('en-US');
}

export function toolMenuLabel(tool: ToolDef): string {
	return `${tool.label} ${toolPrice(tool)}`;
}

export function resolveEditingTool(module: MainModule, id: ToolId): EditingTool {
	const t = module.EditingTool;
	switch (id) {
		case 'query':
			return t.TOOL_QUERY;
		case 'bulldoze':
			return t.TOOL_BULLDOZER;
		case 'wire':
			return t.TOOL_WIRE;
		case 'road':
			return t.TOOL_ROAD;
		case 'rail':
			return t.TOOL_RAILROAD;
		case 'park':
			return t.TOOL_PARK;
		case 'res':
			return t.TOOL_RESIDENTIAL;
		case 'com':
			return t.TOOL_COMMERCIAL;
		case 'ind':
			return t.TOOL_INDUSTRIAL;
		case 'police':
			return t.TOOL_POLICESTATION;
		case 'fire':
			return t.TOOL_FIRESTATION;
		case 'seaport':
			return t.TOOL_SEAPORT;
		case 'coal':
			return t.TOOL_COALPOWER;
		case 'stadium':
			return t.TOOL_STADIUM;
		case 'nuclear':
			return t.TOOL_NUCLEARPOWER;
		case 'airport':
			return t.TOOL_AIRPORT;
		default:
			return t.TOOL_ROAD;
	}
}

/** Tile footprint per tool — mirrors `gToolSize[]` in micropolis-engine `tool.cpp`. */
const TOOL_FOOTPRINT_SIZE: Record<ToolId, number> = {
	query: 1,
	bulldoze: 1,
	wire: 1,
	road: 1,
	rail: 1,
	park: 1,
	res: 3,
	com: 3,
	ind: 3,
	police: 3,
	fire: 3,
	seaport: 4,
	coal: 4,
	stadium: 4,
	nuclear: 4,
	airport: 6,
	chalk: 1,
	eraser: 1,
};

/**
 * The tiles each building tool's buildings are made of, first and last inclusive (the engine's
 * Tiles: RESBASE 240 to the church's 422, COMBASE 423, INDBASE 612, PORTBASE 693, AIRPORTBASE
 * 709, COALBASE 745, FIRESTBASE 761, POLICESTBASE 770, STADIUMBASE 779 with the full stadium,
 * NUCLEARBASE 811 to LASTZONE 826).
 */
const BUILDING_TILES: Partial<Record<ToolId, readonly [number, number]>> = {
	res: [240, 422],
	com: [423, 611],
	ind: [612, 692],
	seaport: [693, 708],
	airport: [709, 744],
	coal: [745, 760],
	fire: [761, 769],
	police: [770, 778],
	stadium: [779, 810],
	nuclear: [811, 826],
};

/**
 * Whether a building tool at a tile would overlap a building of its own kind: dragging out
 * residential zones lands each new one partly on the last, which is not worth a complaint.
 * `tileAt` gives the tile number (low ten bits) at a map position, or null off the map.
 */
export function overlapsSameKind(tool: ToolId, x: number, y: number, tileAt: (x: number, y: number) => number | null): boolean {
	const range = BUILDING_TILES[tool];
	if (!range) return false;
	const f = toolFootprintAtCenter(x, y, tool);
	for (let ty = f.y; ty < f.y + f.h; ty++) {
		for (let tx = f.x; tx < f.x + f.w; tx++) {
			const t = tileAt(tx, ty);
			if (t !== null && t >= range[0] && t <= range[1]) return true;
		}
	}
	return false;
}

/** How many tiles across a tool's footprint is. */
export const toolSize = (id: ToolId): number => TOOL_FOOTPRINT_SIZE[id] ?? 1;

export interface ToolFootprint {
	x: number;
	y: number;
	w: number;
	h: number;
}

/**
 * Screen footprint for the active tool at the hovered tile.
 * Multi-tile buildings use engine `buildBuilding` anchor: top-left = center − (1, 1).
 */
export function toolFootprintAtCenter(centerX: number, centerY: number, id: ToolId): ToolFootprint {
	const size = TOOL_FOOTPRINT_SIZE[id];
	if (size <= 1) {
		return { x: centerX, y: centerY, w: 1, h: 1 };
	}
	return {
		x: centerX - 1,
		y: centerY - 1,
		w: size,
		h: size,
	};
}

export function toolCursor(id: ToolId, panning: boolean, shiftPanHeld = false): string {
	if (panning) return 'grabbing';
	if (shiftPanHeld) return 'grab';
	switch (id) {
		case 'query':
			return 'crosshair';
		case 'bulldoze':
			return 'cell';
		default:
			return 'default';
	}
}

/**
 * What a tool's result means to a person, or null when there is nothing to say. The engine answers
 * "failed" for every refusal, so what to say depends on the tool and on what was under it
 * (`tileBefore`, the tile number before the tool acted): the bulldozer on bare dirt has nothing to
 * clear, and on a building's tile other than its centre it does nothing, neither one an error; on
 * water it cannot bulldoze; the query tool never complains; and a building tool says nothing when
 * its footprint overlaps a building of its own kind (`sameKindUnder`, from `overlapsSameKind`).
 */
export function toolResultMessage(
	module: MainModule,
	result: { value: number } | number,
	tool?: ToolId,
	tileBefore?: number,
	sameKindUnder = false,
): string | null {
	const v = typeof result === 'number' ? result : result.value;
	const tr = module.ToolResult;
	if (sameKindUnder && v !== tr.TOOLRESULT_NO_MONEY.value) return null;
	if (v === tr.TOOLRESULT_NO_MONEY.value) return 'Not enough money';
	if (v === tr.TOOLRESULT_NEED_BULLDOZE.value) return 'Bulldoze first';
	if (v !== tr.TOOLRESULT_FAILED.value) return null;
	if (tool === 'query') return null;
	if (tool === 'bulldoze') {
		const t = module.Tiles;
		if (tileBefore === undefined || tileBefore === t.DIRT.value) return null;
		if (tileBefore >= t.WATER_LOW.value && tileBefore <= t.WATER_HIGH.value) return "Can't bulldoze water";
		// A building is bulldozed from its centre; any other tile of it, quietly, does nothing.
		return null;
	}
	return "Can't build here";
}
