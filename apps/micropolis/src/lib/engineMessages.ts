/** The engine's messages by number, as its MESSAGE_* list gives them (emscripten.cpp). */
export const ENGINE_MESSAGES: Record<number, string> = {
	1: "More residential zones needed.",
	2: "More commercial zones needed.",
	3: "More industrial zones needed.",
	4: "More roads required.",
	5: "Inadequate rail system.",
	6: "Build a Power Plant.",
	7: "Residents demand a Stadium.",
	8: "Industry requires a Sea Port.",
	9: "Commerce requires an Airport.",
	10: "Pollution very high.",
	11: "Crime very high.",
	12: "Frequent traffic jams reported.",
	13: "Citizens demand a Fire Department.",
	14: "Citizens demand a Police Department.",
	15: "Blackouts reported. Check power map.",
	16: "Citizens upset. The tax rate is too high.",
	17: "Roads deteriorating, due to lack of funds.",
	18: "Fire departments need funding.",
	19: "Police departments need funding.",
	20: "Fire reported!",
	21: "A Monster has been sighted!!",
	22: "Tornado reported!!",
	23: "Major earthquake reported!!!",
	24: "A plane has crashed!",
	25: "Shipwreck reported!",
	26: "A train crashed!",
	27: "A helicopter crashed!",
	28: "Unemployment rate is high.",
	29: "YOUR CITY HAS GONE BROKE!",
	30: "Firebombing reported!",
	31: "Need more parks.",
	32: "Explosion detected!",
	33: "Insufficient funds to build that.",
	34: "Area must be bulldozed first.",
	35: "Population has reached 2,000.",
	36: "Population has reached 10,000.",
	37: "Population has reached 50,000.",
	38: "Population has reached 100,000.",
	39: "Population has reached 500,000.",
	40: "Brownouts, build another Power Plant.",
	41: "Heavy Traffic reported.",
	42: "Flooding reported!!",
	43: "A Nuclear Meltdown has occurred!!!",
	44: "They're rioting in the streets!!",
	45: "Started a New City.",
	46: "Restored a Saved City.",
	47: "You won the scenario.",
	48: "You lose the scenario.",
	49: "About Micropolis.",
	50: "Dullsville scenario.",
	51: "San Francisco scenario.",
	52: "Hamburg scenario.",
	53: "Bern scenario.",
	54: "Tokyo scenario.",
	55: "Detroit scenario.",
	56: "Boston scenario.",
	57: "Rio de Janeiro scenario.",
};

/**
 * A message the page sends, not the engine: the city has started playing. Sent once when a city
 * is loaded, generated or started, at its first month, so the Notice always has something and a
 * city's start is said once (unpausing is not a start). Its notice shows the whole city.
 */
export const STARTED_PLAYING = 1000;

/** The city's name, for the page's messages; MicropolisReactive keeps it as the engine says. */
let cityNameForMessages = '';
export function setMessageCityName(name: string): void {
	cityNameForMessages = name;
}

export function messageText(index: number): string {
	if (index < 0) return '';
	if (index === STARTED_PLAYING) return `You have started playing ${cityNameForMessages || 'your city'}.`;
	return ENGINE_MESSAGES[index] ?? `City message #${index}`;
}

/**
 * The start of a disaster or a crash. These, and only these, take over the notice when they come
 * and slide the map there with auto-goto: everyday news (traffic, a demand for parks) and the
 * explosions a disaster sets off as it goes do not.
 */
export const DISASTER_MESSAGES: ReadonlySet<number> = new Set([20, 21, 22, 23, 24, 25, 26, 27, 30, 42, 43]);

/**
 * Messages the engine sends as plain ones that are notices all the same: the starts of a fire, an
 * earthquake and a flood, and the traffic helicopter's report (its notice follows the helicopter).
 */
export const UNMARKED_NOTICES: ReadonlySet<number> = new Set([20, 23, 41, 42]);
