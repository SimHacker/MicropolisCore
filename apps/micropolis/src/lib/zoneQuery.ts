/**
 * The words the zone query shows, from the Tcl/Tk version's string resources: the kinds of tile
 * (stri.219) and the levels of density, land value, crime, pollution and growth (stri.202). The
 * engine reports each as a 1-based line number. English, with the tokens `zone.kind.<n>` and
 * `zone.level.<n>` for translation (I18N.md).
 */
export const ZONE_KINDS: readonly string[] = [
	'Clear',
	'Water',
	'Trees',
	'Rubble',
	'Flood',
	'Radioactive Waste',
	'Fire',
	'Road',
	'Power',
	'Rail',
	'Residential',
	'Commercial',
	'Industrial',
	'Seaport',
	'Airport',
	'Coal Power',
	'Fire Department',
	'Police Department',
	'Stadium',
	'Nuclear Power',
	'Draw Bridge',
	'Radar Dish',
	'Fountain',
	'Industrial',
	'Steelers 38  Bears 3',
	'Draw Bridge',
	'Ur 238'
];

/**
 * From stri.202, but land value in single words, as the other rows are: the Tk version said
 * Slum, Lower Class, Middle Class and High.
 */
export const ZONE_LEVELS: readonly string[] = [
	'Low',
	'Medium',
	'High',
	'Very High',
	'Slum',
	'Low',
	'Medium',
	'High',
	'Safe',
	'Light',
	'Moderate',
	'Dangerous',
	'None',
	'Moderate',
	'Heavy',
	'Very Heavy',
	'Declining',
	'Stable',
	'Slow Growth',
	'Fast Growth'
];

/** The kind of tile at a 1-based category; bare ground comes back past the end, as Clear. */
export const zoneKind = (category: number): string => ZONE_KINDS[category - 1] ?? ZONE_KINDS[0]!;

/** A level's word at a 1-based index, or the number when there is none. */
export const zoneLevel = (index: number): string => ZONE_LEVELS[index - 1] ?? String(index);
