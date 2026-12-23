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

function toolItem(id: ToolId): Item {
	const tool = TOOL_BY_ID[id];
	return {
		label: tool.label,
		about: tool.disabled ? `${tool.label}: not yet` : `${tool.label}, ${toolPrice(tool)}`,
		action: id,
		...(tool.disabled ? { disabled: true } : {}),
	};
}

/** Tk's angle (counterclockwise from east) as @hyperties/pie's (clockwise from north). */
const fromTk = (initialAngle: number) => (((90 - initialAngle) % 360) + 360) % 360;

export function makeToolPies(): Pie {
	const zone = pie({ count: 6, first: fromTk(270), clockwise: false, label: 'Zone', note: 'Point at a zone or service and let go to build it. Let go in the middle to go back.' }, (['query', 'police', 'ind', 'com', 'res', 'fire'] as ToolId[]).map(toolItem));
	const build = pie({ count: 6, first: fromTk(270), clockwise: false, label: 'Build', note: 'Point at a building and let go to place it. Let go in the middle to go back.' }, (['airport', 'nuclear', 'seaport', 'park', 'stadium', 'coal'] as ToolId[]).map(toolItem));
	return pie({ count: 8, first: fromTk(0), clockwise: false, label: 'Tools', note: 'Point at a tool and let go to use it. Zone and Build hold more. Let go in the middle to cancel.' }, [
		toolItem('road'),
		toolItem('bulldoze'),
		{ label: 'Zone', about: 'Zones and services: residential, commercial, industrial, police, fire, query', submenu: zone },
		toolItem('wire'),
		toolItem('rail'),
		toolItem('chalk'),
		{ label: 'Build', about: 'Buildings: power plants, seaport, airport, stadium, park', submenu: build },
		toolItem('eraser'),
	]);
}
