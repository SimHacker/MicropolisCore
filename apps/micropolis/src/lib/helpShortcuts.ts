import { GAME_TOOL_GROUPS, toolMenuLabel } from '$lib/gameTools';

export type HelpSection = {
	title: string;
	rows: { keys: string; action: string }[];
};

export const HELP_SECTIONS: HelpSection[] = [
	{
		title: 'Tools',
		rows: GAME_TOOL_GROUPS.flatMap((group) =>
			group.tools.filter((tool) => tool.shortcut).map((tool) => ({
				keys: tool.shortcut,
				action: toolMenuLabel(tool),
			})),
		),
	},
	{
		title: 'View',
		rows: [
			{ keys: 'Right button', action: 'Tool pie: Zone and Build open from it' },
			{ keys: 'Panel title', action: 'Press for the panel pie: up, down, top, bottom, fit, close' },
			{ keys: 'Middle drag', action: 'Pan map' },
			{ keys: 'Shift+drag', action: 'Pan map' },
			{ keys: 'Wheel', action: 'Zoom in / out' },
			{ keys: '← → ↑ ↓', action: 'Pan map' },
			{ keys: ', .', action: 'Zoom in / out' },
		],
	},
	{
		title: 'Simulation',
		rows: [
			{ keys: 'Space or 0', action: 'Pause / resume' },
			{ keys: '1–9', action: 'Speed, from Super Slow (1) through Normal (3) to Flat Out (9)' },
			{ keys: '[ ]', action: 'Lower / raise tax rate' },
		],
	},
	{
		title: 'Appearance',
		rows: [
			{ keys: '= −', action: 'Next / previous tile set (also in Options)' },
		],
	},
	{
		title: 'Other',
		rows: [
			{ keys: 'Ctrl+\\', action: 'New random city (replaces this one)' },
			{ keys: 'Ctrl+Space', action: 'Cellular automata toy (rewrites the map)' },
			{ keys: '?', action: 'Show / hide this help' },
			{ keys: 'Esc', action: 'Close this help' },
		],
	},
];
