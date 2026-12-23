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
			{ keys: '0', action: 'Pause / resume' },
			{ keys: '1–6', action: 'Speed: Super Slow, Slow, Normal, Fast, Super Fast, Flat Out' },
			{ keys: '[ ]', action: 'Lower / raise tax rate' },
		],
	},
	{
		title: 'Appearance',
		rows: [
			{ keys: '= −', action: 'Next / previous tile set' },
			{ keys: '+ _', action: 'Next / previous tile layer' },
		],
	},
	{
		title: 'Other',
		rows: [
			{ keys: '\\', action: 'Generate random city' },
			{ keys: '?', action: 'Show / hide this help' },
			{ keys: 'Esc', action: 'Close this help' },
		],
	},
];
