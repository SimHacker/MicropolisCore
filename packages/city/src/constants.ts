/**
 * The city file's layout and the map's tile numbers and bits, as SimCity and Micropolis have them
 * (sim.h, micropolis.h). The CLI's constants.js re-exports these.
 */

/** World dimensions and derived sizes. */
export const World = {
	WIDTH: 120,
	HEIGHT: 100,

	// Derived dimensions for multi-resolution maps
	WIDTH_2: 120 / 2,
	HEIGHT_2: 100 / 2,
	WIDTH_4: 120 / 4,
	HEIGHT_4: 100 / 4,
	WIDTH_8: 120 / 8,
	HEIGHT_8: Math.ceil(100 / 8),

	TILE_COUNT: 120 * 100,
	TILE_SIZE_BYTES: 2,
	MAP_SIZE_BYTES: 120 * 100 * 2,

	/** The largest tile number, in the low 10 bits. */
	MAX_TILE_VALUE: 1023,

	CENTER_X: Math.floor(120 / 2),
	CENTER_Y: Math.floor(100 / 2),

	/** cityYear = cityTime / 48 + STARTING_YEAR */
	STARTING_YEAR: 1900,
} as const;

/** The histories, and the words of the misc history that hold the city's settings. */
export const History = {
	LENGTH_SHORTS: 240,
	LENGTH_BYTES: 240 * 2,
	MISC_LENGTH_SHORTS: 120,
	MISC_LENGTH_BYTES: 120 * 2,

	// Two-word fields are high word first.
	CITY_TIME_INDEX: 8,
	FUNDS_INDEX: 50,
	AUTO_BULLDOZE_INDEX: 52,
	AUTO_BUDGET_INDEX: 53,
	AUTO_GOTO_INDEX: 54,
	SOUND_ENABLE_INDEX: 55,
	TAX_RATE_INDEX: 56,
	SIM_SPEED_INDEX: 57,
	// 16.16 fixed point, two words each
	POLICE_FUNDING_INDEX: 58,
	FIRE_FUNDING_INDEX: 60,
	ROAD_FUNDING_INDEX: 62,
} as const;

export const SaveFile = {
	HISTORY_SECTION_SIZE: History.LENGTH_BYTES * 6 + History.MISC_LENGTH_BYTES,
	MAP_SECTION_SIZE: World.MAP_SIZE_BYTES,
	/** A .cty file: 27,120 bytes. */
	STANDARD_FILE_SIZE: 3120 + 24000,
	/** A .mop file, with Micropolis's overlay map after the map: 51,120 bytes. */
	EXTENDED_FILE_SIZE: 3120 + 24000 + 24000,

	SECTIONS: [
		{ name: "Residential History", size: History.LENGTH_BYTES },
		{ name: "Commercial History", size: History.LENGTH_BYTES },
		{ name: "Industrial History", size: History.LENGTH_BYTES },
		{ name: "Crime History", size: History.LENGTH_BYTES },
		{ name: "Pollution History", size: History.LENGTH_BYTES },
		{ name: "Money History", size: History.LENGTH_BYTES },
		{ name: "Miscellaneous History", size: History.MISC_LENGTH_BYTES },
		{ name: "Map Data", size: World.MAP_SIZE_BYTES },
		{ name: "Map Overlay Data", size: World.MAP_SIZE_BYTES, optional: true },
	],
} as const;

/** A tile's number is its low 10 bits; the bits above say what it is doing. */
export const TileBits = {
	LOMASK: 0x03ff,
	ZONEBIT: 0x0400,
	ANIMBIT: 0x0800,
	BULLBIT: 0x1000,
	BURNBIT: 0x2000,
	CONDBIT: 0x4000,
	PWRBIT: 0x8000,
} as const;

export const TerrainTiles = {
	DIRT: 0x00,
	RIVER_START: 0x02,
	RIVER: 0x02,
	REDGE: 0x03,
	CHANNEL: 0x04,
	RIVEDGE: 0x05,
	LASTRIVEDGE: 0x14,
	TREEBASE: 0x15,
	WOODS_LOW: 0x15,
	WOODS_HIGH: 0x25,
	WOODS: 0x25,
	/** The park tool's trees, WOODS2 to WOODS5, picked at random. */
	WOODS2: 0x28,
	WOODS5: 0x2b,
	RUBBLE_START: 0x2c,
	RUBBLE_END: 0x2f,
	FLOOD_START: 0x30,
	FLOOD_END: 0x33,
	RADTILE: 0x34,

	FIREBASE: 0x38,
	LASTFIRE: 0x3f,
} as const;

export const TransportTiles = {
	HBRIDGE: 0x40,
	VBRIDGE: 0x41,
	ROADS: 0x42,
	ROADS2: 0x43,
	ROADS_END: 0x4c,
	INTERSECTION: 0x4d,
	HROADPOWER: 0x4e,
	VROADPOWER: 0x4f,
	LIGHT_TRAFFIC_START: 0x50,
	LIGHT_TRAFFIC_END: 0x6e,
	HEAVY_TRAFFIC_START: 0x90,
	HEAVY_TRAFFIC_END: 0xae,
	LASTROAD: 0xce,

	HPOWER: 0xd0,
	VPOWER: 0xd1,
	POWER_START: 0xd0,
	POWER_END: 0xde,

	HRAIL: 0xe0,
	VRAIL: 0xe1,
	RAIL_START: 0xe0,
	RAIL_END: 0xec,
	HRAILROAD: 0xed,
	VRAILROAD: 0xee,
} as const;

export const ZoneTiles = {
	RESBASE: 0xf0,
	RESZONE_START: 0xf0,
	RESZONE_END: 0xf8,
	FREEZ: 0xf4,
	HOUSE_START: 0xf9,
	HOUSE_END: 0x104,
	RES_POPULATED_START: 0x109,
	RES_POPULATED_END: 0x194,

	HOSPITALBASE: 0x195,
	HOSPITAL_START: 0x195,
	HOSPITAL_END: 0x19d,
	HOSPITAL: 0x199,

	CHURCHBASE: 0x19e,
	CHURCH_START: 0x19e,
	CHURCH_END: 0x1a6,
	CHURCH: 0x1a2,

	COMBASE: 0x1a7,
	COMZONE_START: 0x1a7,
	COMZONE_END: 0x1af,
	COMCLR: 0x1ab,
	COM_POPULATED_START: 0x1b0,
	COM_POPULATED_END: 0x261,

	INDBASE: 0x264,
	INDZONE_START: 0x264,
	INDZONE_END: 0x26c,
	INDCLR: 0x268,
	IND_POPULATED_START: 0x26d,
	IND_POPULATED_END: 0x2b4,

	PORTBASE: 0x2b5,
	PORT_START: 0x2b5,
	PORT_END: 0x2c4,
	PORT: 0x2ba,

	AIRPORTBASE: 0x2c5,
	AIRPORT_START: 0x2c5,
	AIRPORT_END: 0x2e8,
	AIRPORT: 0x2cc,

	COALBASE: 0x2e9,
	POWERPLANT_START: 0x2e9,
	POWERPLANT_END: 0x2fc,
	POWERPLANT: 0x2ee,

	FIRESTBASE: 0x2fd,
	FIRESTATION_START: 0x2fd,
	FIRESTATION_END: 0x305,
	FIRESTATION: 0x301,

	POLICESTBASE: 0x306,
	POLICESTATION_START: 0x306,
	POLICESTATION_END: 0x30e,
	POLICESTATION: 0x30a,

	STADIUMBASE: 0x30f,
	STADIUM_START: 0x30f,
	STADIUM_END: 0x31a,
	STADIUM: 0x314,
	FULLSTADIUM_START: 0x320,
	FULLSTADIUM_END: 0x32e,

	NUCLEARBASE: 0x32f,
	NUCLEAR_START: 0x32f,
	NUCLEAR_END: 0x33a,
	NUCLEAR: 0x334,
} as const;

export const AnimationTiles = {
	LIGHTNINGBOLT: 0x33b,
	BRIDGE_ANIMATION_START: 0x33c,
	BRIDGE_ANIMATION_END: 0x33f,
	RADAR_ANIMATION_START: 0x340,
	RADAR_ANIMATION_END: 0x347,
	FOUNTAIN_ANIMATION_START: 0x348,
	FOUNTAIN_ANIMATION_END: 0x34b,
	EXPLOSION_START: 0x35c,
	EXPLOSION_END: 0x367,
	COALSMOKE_START: 0x394,
	COALSMOKE_END: 0x3a3,
	FOOTBALL_GAME_START: 0x3a4,
	FOOTBALL_GAME_END: 0x3b3,
	BRIDGE_ANIM2_START: 0x3b4,
	BRIDGE_ANIM2_END: 0x3b7,
	NUKESWIRL_START: 0x3b8,
	NUKESWIRL_END: 0x3bb,
} as const;

/**
 * Game difficulty levels
 */
export const GameLevels = {
	EASY: 0,
	MEDIUM: 1,
	HARD: 2
} as const;

/**
 * Map overlay types
 */
export const MapOverlays = {
	ALL: 'all',
	RESIDENTIAL: 'residential',
	COMMERCIAL: 'commercial',
	INDUSTRIAL: 'industrial',
	POWERGRID: 'powergrid',
	TRANSPORTATION: 'transportation',
	POPULATION_DENSITY: 'populationdensity',
	RATE_OF_GROWTH: 'rateofgrowth',
	TRAFFIC_DENSITY: 'trafficdensity',
	POLLUTION_DENSITY: 'pollutiondensity',
	CRIME_RATE: 'crimerate',
	LAND_VALUE: 'landvalue',
	FIRE_COVERAGE: 'firecoverage',
	POLICE_COVERAGE: 'policecoverage'
} as const;

/**
 * Disaster types
 */
export const Disasters = {
	MONSTER: 'monster',
	FIRE: 'fire',
	FLOOD: 'flood',
	MELTDOWN: 'meltdown',
	TORNADO: 'tornado',
	EARTHQUAKE: 'earthquake'
} as const;

/**
 * String tables from resource files (derived from stri.*.txt files)
 */
export const StringTables = {
	// Density strings (stri.202.txt)
	DENSITY_LEVEL: [
		"Low",
		"Medium",
		"High",
		"Very High"
	],
	
	RESIDENTIAL_CLASS: [
		"Slum",
		"Lower Class",
		"Middle Class",
		"High"
	],
	
	CRIME_LEVEL: [
		"Safe",
		"Light",
		"Moderate",
		"Dangerous"
	],
	
	POLLUTION_LEVEL: [
		"None",
		"Moderate",
		"Heavy",
		"Very Heavy"
	],
	
	GROWTH_RATE: [
		"Declining",
		"Stable",
		"Slow Growth",
		"Fast Growth"
	],
	
	// Tile types (stri.219.txt)
	TILE_DESCRIPTIONS: [
		"Clear",
		"Water",
		"Trees",
		"Rubble",
		"Flood",
		"Radioactive Waste",
		"Fire",
		"Road",
		"Power",
		"Rail",
		"Residential",
		"Commercial",
		"Industrial",
		"Seaport",
		"Airport",
		"Coal Power",
		"Fire Department",
		"Police Department",
		"Stadium",
		"Nuclear Power",
		"Draw Bridge",
		"Radar Dish",
		"Fountain",
		"Industrial",
		"Steelers 38  Bears 3",
		"Draw Bridge",
		"Ur 238"
	],
	
	// Message strings (stri.301.txt)
	MESSAGES: [
		"More residential zones needed.",
		"More commercial zones needed.",
		"More industrial zones needed.",
		"More roads required.",
		"Inadequate rail system.",
		"Build a Power Plant.",
		"Residents demand a Stadium.",
		"Industry requires a Sea Port.",
		"Commerce requires an Airport.",
		"Pollution very high.",
		"Crime very high.",
		"Frequent traffic jams reported.",
		"Citizens demand a Fire Department.",
		"Citizens demand a Police Department.",
		"Blackouts reported. Check power map.",
		"Citizens upset. The tax rate is too high.",
		"Roads deteriorating, due to lack of funds.",
		"Fire departments need funding.",
		"Police departments need funding.",
		"Fire reported !",
		"A Monster has been sighted !!",
		"Tornado reported !!",
		"Major earthquake reported !!!",
		"A plane has crashed !",
		"Shipwreck reported !",
		"A train crashed !",
		"A helicopter crashed !",
		"Unemployment rate is high.",
		"YOUR CITY HAS GONE BROKE!",
		"Firebombing reported !",
		"Need more parks.",
		"Explosion detected !",
		"Insufficient funds to build that.",
		"Area must be bulldozed first.",
		"Population has reached 2,000.",
		"Population has reached 10,000.",
		"Population has reached 50,000.",
		"Population has reached 100,000.",
		"Population has reached 500,000.",
		"Brownouts, build another Power Plant.",
		"Heavy Traffic reported.",
		"Flooding reported !!",
		"A Nuclear Meltdown has occurred !!!",
		"They're rioting in the streets !!"
	],
	
	// Tool names (stri.356.txt)
	TOOLS: [
		"Residential Zone",
		"Commercial Zone",
		"Industrial Zone",
		"Fire Station",
		"Query",
		"Police Station",
		"Wire Power",
		"Bulldozer",
		"Rail",
		"Road",
		"Chalk",
		"Eraser",
		"Stadium",
		"Park",
		"Seaport",
		"Coal Power",
		"Nuclear Power",
		"Airport"
	]
} as const;
