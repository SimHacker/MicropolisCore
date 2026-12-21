/**
 * Colour profiles: a pie's colours by name, each any CSS colour (rgba included). A profile can be
 * given to the renderer for every pie, to one pie (tinting a submenu), or to one item (a colour
 * coded item, paired with the tint of the submenu it opens); each fills in only what it names.
 */
export interface ColorProfile {
	/** The shadow behind the pie: dark to make light labels stand out, or light for a pale pie. */
	shadow?: string;
	/** The short lines between slices, and the centre's ring. */
	line?: string;
	/** The current slice, lit just outside the centre. */
	lit?: string;
	/** A choice's text and background. */
	text?: string;
	back?: string;
	/** The current choice's text and background. */
	currentText?: string;
	currentBack?: string;
	/** Information (the title, the description, `info` and `readout` items): text, background and rule. */
	infoText?: string;
	infoBack?: string;
	infoRule?: string;
}

/** The names a profile can set, in the order an editor lists them. */
export const COLOR_KEYS: (keyof ColorProfile)[] = ["shadow", "line", "lit", "text", "back", "currentText", "currentBack", "infoText", "infoBack", "infoRule"];

/** Profiles that come with the library. `noir` is the default. */
export const COLOR_PROFILES: Record<string, Required<ColorProfile>> = {
	noir: {
		shadow: "rgb(16 14 11)",
		line: "rgb(245 239 227 / 0.8)",
		lit: "rgb(245 198 106 / 0.7)",
		text: "#111",
		back: "#fff",
		currentText: "#111",
		currentBack: "rgb(245 198 106)",
		infoText: "#111",
		infoBack: "rgb(232 230 224)",
		infoRule: "rgb(17 17 17 / 0.55)"
	},
	paper: {
		shadow: "rgb(250 247 238)",
		line: "rgb(40 36 30 / 0.6)",
		lit: "rgb(40 90 160 / 0.35)",
		text: "#1a1a1a",
		back: "#fff",
		currentText: "#fff",
		currentBack: "rgb(40 90 160)",
		infoText: "#1a1a1a",
		infoBack: "rgb(236 233 224)",
		infoRule: "rgb(26 26 26 / 0.45)"
	},
	pastel: {
		shadow: "rgb(214 226 240)",
		line: "rgb(70 80 110 / 0.55)",
		lit: "rgb(240 170 200 / 0.6)",
		text: "#2a2d3a",
		back: "rgb(255 250 240)",
		currentText: "#2a2d3a",
		currentBack: "rgb(250 200 220)",
		infoText: "#2a2d3a",
		infoBack: "rgb(226 236 226)",
		infoRule: "rgb(42 45 58 / 0.4)"
	},
	deep: {
		shadow: "rgb(10 14 40)",
		line: "rgb(150 190 255 / 0.7)",
		lit: "rgb(90 200 255 / 0.55)",
		text: "rgb(225 235 255)",
		back: "rgb(28 40 90)",
		currentText: "rgb(10 14 40)",
		currentBack: "rgb(120 220 255)",
		infoText: "rgb(200 210 240)",
		infoBack: "rgb(18 24 56)",
		infoRule: "rgb(150 190 255 / 0.5)"
	}
};

const VARS: Record<keyof ColorProfile, string> = {
	shadow: "--pie-shadow",
	line: "--pie-edge",
	lit: "--pie-hot",
	text: "--pie-label",
	back: "--pie-label-bg",
	currentText: "--pie-label-current",
	currentBack: "--pie-label-current-bg",
	infoText: "--pie-info",
	infoBack: "--pie-info-bg",
	infoRule: "--pie-info-rule"
};

/** A profile as CSS custom properties, for a `style` attribute: only the colours it names. */
export function colorVars(profile: ColorProfile | undefined): string {
	if (!profile) return "";
	return (Object.keys(VARS) as (keyof ColorProfile)[])
		.filter((k) => profile[k])
		.map((k) => `${VARS[k]}:${profile[k]}`)
		.join(";");
}
