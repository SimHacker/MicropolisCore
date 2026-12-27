/**
 * Every panel a stack can hold: its id, its title, and its body. A body is plain content with no
 * frame, so any host (a tiled column, a dialog, an outliner node, a window) can show it.
 */
import type { Component } from 'svelte';
import BudgetBody from './BudgetBody.svelte';
import CityBody from './CityBody.svelte';
import DisastersBody from './DisastersBody.svelte';
import OptionsBody from './OptionsBody.svelte';
import SpeedBody from './SpeedBody.svelte';
import DemandBody from './DemandBody.svelte';
import EvaluationBody from './EvaluationBody.svelte';
import GraphBody from './GraphBody.svelte';
import MessagesBody from './MessagesBody.svelte';
import MapBody from './MapBody.svelte';
import NoticeBody from './NoticeBody.svelte';
import SoundSettings from '$lib/SoundSettings.svelte';
import JukeboxBody from './JukeboxBody.svelte';
import AboutBody from './AboutBody.svelte';
import EggBody from './EggBody.svelte';
import JukeboxSummary from './summaries/JukeboxSummary.svelte';
import BudgetSummary from './summaries/BudgetSummary.svelte';
import EvaluationSummary from './summaries/EvaluationSummary.svelte';
import DemandSummary from './summaries/DemandSummary.svelte';
import MapSummary from './summaries/MapSummary.svelte';
import NoticeSummary from './summaries/NoticeSummary.svelte';
import type { PanelId } from './panelIds';

export { PANEL_IDS, isPanelId, type PanelId } from './panelIds';

export interface PanelInfo {
	id: PanelId;
	title: string;
	/** What it is, in a line: for the menus that offer it. */
	about: string;
	body: Component;
	/** What the panel shows in its header when folded: a line, or a tiny picture. */
	summary?: Component;
}

export const PANELS: Record<PanelId, PanelInfo> = {
	map: { id: 'map', title: 'Map', about: 'The whole city small, with overlays', body: MapBody, summary: MapSummary },
	city: { id: 'city', title: 'City', about: 'Save, load, download and start cities', body: CityBody },
	speed: { id: 'speed', title: 'Speed', about: 'How fast time goes, and pause', body: SpeedBody },
	demand: { id: 'demand', title: 'Demand', about: 'What the city wants built next', body: DemandBody as Component, summary: DemandSummary },
	budget: { id: 'budget', title: 'Budget', about: 'Taxes and what the city spends', body: BudgetBody, summary: BudgetSummary },
	evaluation: { id: 'evaluation', title: 'Evaluation', about: 'How the city is doing,\nand what people think', body: EvaluationBody, summary: EvaluationSummary },
	graph: { id: 'graph', title: 'Graphs', about: 'The city over ten or 120 years', body: GraphBody },
	notice: { id: 'notice', title: 'Notice', about: 'The latest news, with a live view of it', body: NoticeBody, summary: NoticeSummary },
	messages: { id: 'messages', title: 'Messages', about: 'Everything the city has said', body: MessagesBody },
	options: { id: 'options', title: 'Options', about: 'The city options, tile set and level', body: OptionsBody },
	disasters: { id: 'disasters', title: 'Disasters', about: 'Make one happen, if you dare', body: DisastersBody },
	sound: { id: 'sound', title: 'Sound', about: 'Sounds, speech and the voice', body: SoundSettings },
	jukebox: { id: 'jukebox', title: 'Infinite Jukebox', about: 'Music to play: our pieces, each with its own credits, your own files, and any YouTube or Bandcamp link', body: JukeboxBody, summary: JukeboxSummary },
	egg: { id: 'egg', title: 'Eggs', about: 'Hidden things: zaps, money cheats, mayhem', body: EggBody },
	about: { id: 'about', title: 'About', about: 'Who made Micropolis, and where to read more', body: AboutBody },
};
