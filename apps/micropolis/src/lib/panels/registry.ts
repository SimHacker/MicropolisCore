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
import type { PanelId } from './panelIds';

export { PANEL_IDS, isPanelId, type PanelId } from './panelIds';

export interface PanelInfo {
	id: PanelId;
	title: string;
	body: Component;
}

export const PANELS: Record<PanelId, PanelInfo> = {
	map: { id: 'map', title: 'Map', body: MapBody },
	city: { id: 'city', title: 'City', body: CityBody },
	speed: { id: 'speed', title: 'Speed', body: SpeedBody },
	demand: { id: 'demand', title: 'Demand', body: DemandBody as Component },
	budget: { id: 'budget', title: 'Budget', body: BudgetBody },
	evaluation: { id: 'evaluation', title: 'Evaluation', body: EvaluationBody },
	graph: { id: 'graph', title: 'Graphs', body: GraphBody },
	notice: { id: 'notice', title: 'Notice', body: NoticeBody },
	messages: { id: 'messages', title: 'Messages', body: MessagesBody },
	options: { id: 'options', title: 'Options', body: OptionsBody },
	disasters: { id: 'disasters', title: 'Disasters', body: DisastersBody },
	sound: { id: 'sound', title: 'Sound', body: SoundSettings },
};
