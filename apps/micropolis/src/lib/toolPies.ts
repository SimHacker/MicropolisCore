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
	query: 'Click a tile to see what is there and how it is doing',
	bulldoze: 'Clears land, rubble and buildings; on a building, click its centre',
	wire: 'Carries power from plants to zones; zones need it to grow',
	road: 'Joins zones so people and goods can get about; traffic runs on it',
	rail: 'Moves people without traffic jams; costs more than road',
	res: 'Homes: people move in when there are jobs and services',
	com: 'Shops and offices: jobs, and somewhere to spend',
	ind: 'Factories: jobs, and pollution',
	police: 'Brings crime down around it; needs funding',
	fire: 'Puts fires out around it; needs funding',
	park: 'Raises land value around it',
	stadium: 'A big city wants one; residents grow restless without',
	coal: 'Power for many zones, cheap, but it pollutes',
	nuclear: 'More power, clean, but it can melt down',
	seaport: 'Lets industry grow; build on the shore',
	airport: 'Lets commerce grow; needs a lot of room',
	chalk: 'Drawing on the map: coming',
	eraser: 'Rubbing drawings out: coming',
};

function toolItem(id: ToolId): Item {
	const tool = TOOL_BY_ID[id];
	return {
		label: tool.label,
		about: tool.disabled ? `${tool.label}: not yet` : `${tool.label}, ${toolPrice(tool)}: ${DOES[id] ?? ''}`.replace(/: $/, ''),
		action: id,
		...(tool.disabled ? { disabled: true } : {}),
	};
}

/** Tk's angle (counterclockwise from east) as @hyperties/pie's (clockwise from north). */
const fromTk = (initialAngle: number) => (((90 - initialAngle) % 360) + 360) % 360;

export function makeToolPies(): Pie {
	const zone = pie({ count: 6, first: fromTk(270), clockwise: false, label: 'Zone', note: 'Point at one, let go' }, (['query', 'police', 'ind', 'com', 'res', 'fire'] as ToolId[]).map(toolItem));
	const build = pie({ count: 6, first: fromTk(270), clockwise: false, label: 'Build', note: 'Point at one, let go' }, (['airport', 'nuclear', 'seaport', 'park', 'stadium', 'coal'] as ToolId[]).map(toolItem));
	return pie({ count: 8, first: fromTk(0), clockwise: false, label: 'Tools', note: 'Point at a tool, let go' }, [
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
