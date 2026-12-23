/** The panels a stack can hold, by id, in their usual order. */
export const PANEL_IDS = ['demand', 'budget', 'evaluation', 'graph', 'messages', 'sound'] as const;

export type PanelId = (typeof PANEL_IDS)[number];

export const isPanelId = (id: unknown): id is PanelId => typeof id === 'string' && (PANEL_IDS as readonly string[]).includes(id);
