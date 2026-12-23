/**
 * The city's histories, as a model any view can show: residential, commercial and industrial
 * populations, cash flow, crime and pollution, over ten years or over 120, as the Tcl/Tk
 * version's graph window showed them.
 *
 * The engine keeps 120 values a series, newest first. Every line is drawn on one scale of 0 to
 * 255, as the Tk version drew them (w_graph.c): cash flow, crime and pollution are kept in that
 * range, cash flow centred on 128 for none; residential, commercial and industrial share one
 * factor, scaled down so their largest is 128 once it passes 128, so their sizes compare.
 */
import { micropolisReactive } from '$lib/MicropolisReactive.svelte';

export type SeriesId = 'res' | 'com' | 'ind' | 'money' | 'crime' | 'pollution';
export type HistoryScale = 'ten' | 'hundred-twenty';

export interface SeriesInfo {
	id: SeriesId;
	label: string;
	/** The engine's HistoryType. */
	type: number;
	colour: string;
}

/** In the order and colours of the Tk graph window (HistName, HistColor; w_x.c's RGB). */
export const SERIES: readonly SeriesInfo[] = [
	{ id: 'res', label: 'Residential', type: 0, colour: '#00e600' },
	{ id: 'com', label: 'Commercial', type: 1, colour: '#0000e6' },
	{ id: 'ind', label: 'Industrial', type: 2, colour: '#ffff00' },
	{ id: 'money', label: 'Cash flow', type: 3, colour: '#007f00' },
	{ id: 'crime', label: 'Crime', type: 4, colour: '#ff0000' },
	{ id: 'pollution', label: 'Pollution', type: 5, colour: '#997f4c' },
];

export const SCALE_LABEL: Record<HistoryScale, string> = { ten: '10 years', 'hundred-twenty': '120 years' };
const SCALE_INDEX: Record<HistoryScale, number> = { ten: 0, 'hundred-twenty': 1 };
const RCI: readonly SeriesId[] = ['res', 'com', 'ind'];

/** A series, oldest first, each value 0 to 1 of the graph's height. */
export type Series = { info: SeriesInfo; values: number[] };

export function readHistory(scale: HistoryScale): Series[] {
	void micropolisReactive.historyRevision;
	void micropolisReactive.cityTime;
	const m = micropolisReactive.attachedSimulator?.micropolis ?? null;
	if (!m) return [];
	const raw = new Map<SeriesId, number[]>();
	for (const info of SERIES) {
		const newestFirst = m.getHistorySeries(info.type, SCALE_INDEX[scale]) as number[];
		raw.set(info.id, newestFirst.slice().reverse());
	}
	const rciMax = Math.max(...RCI.flatMap((id) => raw.get(id)!));
	const rciScale = rciMax > 128 ? 128 / rciMax : 1;
	return SERIES.map((info) => {
		const scale = RCI.includes(info.id) ? rciScale : 1;
		return { info, values: raw.get(info.id)!.map((v) => Math.max(0, Math.min(255, v * scale)) / 256) };
	});
}
