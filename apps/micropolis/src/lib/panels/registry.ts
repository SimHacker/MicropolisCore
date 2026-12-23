/**
 * Every panel a stack can hold: its id, its title, and its body. A body is plain content with no
 * frame, so any host (a tiled column, a dialog, an outliner node, a window) can show it.
 */
import type { Component } from 'svelte';
import BudgetBody from './BudgetBody.svelte';
import DemandBody from './DemandBody.svelte';
import EvaluationBody from './EvaluationBody.svelte';
import GraphBody from './GraphBody.svelte';
import MessagesBody from './MessagesBody.svelte';
import SoundSettings from '$lib/SoundSettings.svelte';
import type { PanelId } from './panelIds';

export { PANEL_IDS, isPanelId, type PanelId } from './panelIds';

export interface PanelInfo {
	id: PanelId;
	title: string;
	body: Component;
}

export const PANELS: Record<PanelId, PanelInfo> = {
	demand: { id: 'demand', title: 'Demand', body: DemandBody as Component },
	budget: { id: 'budget', title: 'Budget', body: BudgetBody },
	evaluation: { id: 'evaluation', title: 'Evaluation', body: EvaluationBody },
	graph: { id: 'graph', title: 'Graphs', body: GraphBody },
	messages: { id: 'messages', title: 'Messages', body: MessagesBody },
	sound: { id: 'sound', title: 'Sound', body: SoundSettings },
};
