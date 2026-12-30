/**
 * The tool pie menus, laid out as the Tcl/Tk SimCity laid them out (micropolis-activity/res/
 * weditor.tcl: toolpie, zonepie, buildpie). Tk measured angles counterclockwise from east, from each
 * pie's -initialangle; @hyperties/pie measures clockwise from north, so `first` is 90 minus the Tk
 * angle and the slices run counterclockwise.
 *
 * Tool (from east): Road E, Bulldozer NE, Zone N, Wire NW, Rail W, Ink SW, Build S, Eraser SE.
 * Zone (from south): Query, Police, Industrial, Commercial, Residential, Fire.
 * Build (from south): Airport, Nuclear, Seaport, Park, Stadium, Coal.
 */
import { pie, type Item, type Pie } from '@hyperties/pie';
import { TOOL_BY_ID, toolPrice, type ToolId } from './gameTools';

/** What each tool does, in a line, for the pie's description of the item pointed at. */
const DOES: Partial<Record<ToolId, string>> = {
	query: 'Click a tile to see what is there\nand how it is doing',
	bulldoze: 'Clears land, rubble and buildings;\non a building, click its centre',
	wire: 'Carries power from plants to zones;\nzones need it to grow',
	road: 'Joins zones so people and goods\ncan get about; traffic runs on it',
	rail: 'Moves people without traffic jams;\ncosts more than road',
	res: 'Homes: people move in\nwhen there are jobs and services',
	com: 'Shops and offices:\njobs, and somewhere to spend',
	ind: 'Factories: jobs, and pollution',
	police: 'Brings crime down around it;\nneeds funding',
	fire: 'Puts fires out around it;\nneeds funding',
	park: 'Raises land value around it',
	stadium: 'A big city wants one;\nresidents grow restless without',
	coal: 'Power for many zones, cheap,\nbut it pollutes',
	nuclear: 'More power, clean,\nbut it can melt down',
	seaport: 'Lets industry grow;\nbuild on the shore',
	airport: 'Lets commerce grow;\nneeds a lot of room',
	chalk: 'Drawing on the map is still being built;\nit turns on in a later version',
	eraser: 'Rubbing drawings out comes with Ink;\nit turns on in a later version',
};

function toolItem(id: ToolId): Item {
	const tool = TOOL_BY_ID[id];
	return {
		label: tool.label,
		about: tool.disabled ? [`${tool.label}: not ready yet`, DOES[id]].filter(Boolean).join('\n') : [`${tool.label}, ${toolPrice(tool)}`, DOES[id]].filter(Boolean).join('\n'),
		action: id,
		...(tool.disabled ? { disabled: true, whyDisabled: [`${tool.label}: not ready yet`, DOES[id]].filter(Boolean).join('\n') } : {}),
	};
}

/** Tk's angle (counterclockwise from east) as @hyperties/pie's (clockwise from north). */
const fromTk = (initialAngle: number) => (((90 - initialAngle) % 360) + 360) % 360;

export function makeToolPies(): Pie {
	const zone = pie({ count: 6, first: fromTk(270), clockwise: false, label: 'Zone', note: 'Zones, stations and the query:\npoint at one, let go' }, (['query', 'police', 'ind', 'com', 'res', 'fire'] as ToolId[]).map(toolItem));
	const build = pie({ count: 6, first: fromTk(270), clockwise: false, label: 'Build', note: 'Power, ports, stadium and park:\npoint at one, let go' }, (['airport', 'nuclear', 'seaport', 'park', 'stadium', 'coal'] as ToolId[]).map(toolItem));
	return pie({ count: 8, first: fromTk(0), clockwise: false, label: 'Tools', note: 'Every tool, around the pointer:\npoint at one and let go,\nor flick without looking' }, [
		toolItem('road'),
		toolItem('bulldoze'),
		{ label: 'Zone', about: 'Zones, police, fire, query', submenu: zone },
		toolItem('wire'),
		toolItem('rail'),
		toolItem('chalk'),
		{ label: 'Build', about: 'Power, ports, stadium, park', submenu: build },
		toolItem('eraser'),
	]);
}
