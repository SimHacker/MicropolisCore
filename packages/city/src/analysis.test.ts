import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { census, cityMetadata, citySummary, emptyCity, FileCity, glyph, readCity, setTile, textMap, TileBits, writeCity, zoneCounts, ZoneTiles } from "./index.js";

const CITIES = join(import.meta.dirname, "../../../content/micropolis/cities");

describe("Micropolis's own cities", () => {
	const files = readdirSync(CITIES).filter((f) => /\.(cty|mop)$/.test(f));

	it("are all here, and each reads and writes back byte for byte", () => {
		expect(files.length).toBeGreaterThan(20);
		for (const f of files) {
			const bytes = new Uint8Array(readFileSync(join(CITIES, f)));
			expect(writeCity(readCity(bytes)), f).toEqual(bytes);
		}
	});

	it("have zones, and a city's census adds up to the map", () => {
		const c = readCity(new Uint8Array(readFileSync(join(CITIES, "haight.cty"))));
		const z = zoneCounts(c);
		expect(z.residential + z.commercial + z.industrial).toBeGreaterThan(50);
		expect(Object.values(census(c)).reduce((a, b) => a + (b ?? 0), 0)).toBe(120 * 100);
		expect(cityMetadata(c).cityYear).toBeGreaterThanOrEqual(1900);
	});
});

describe("analysis", () => {
	it("draws a zone center by power, and its edge", () => {
		const t = TileBits.ZONEBIT | ZoneTiles.FREEZ;
		expect(glyph(t | TileBits.PWRBIT, "ascii")).toBe("RR");
		expect(glyph(t, "ascii")).toBe("rr");
		expect(glyph(ZoneTiles.FREEZ, "ascii")).toBe(".r");
		expect(glyph(t | TileBits.PWRBIT, "emoji")).toBe("🏠");
		expect(glyph(0, "emoji")).toBe("  ");
		expect(glyph(2, "mono")).toBe("░░");
	});

	it("maps a region a row a line, and counts its zones", () => {
		const c = emptyCity();
		setTile(c, 3, 2, TileBits.ZONEBIT | ZoneTiles.NUCLEAR);
		expect(textMap(c, "mono", { x: 2, y: 2, w: 3, h: 1 })).toBe("  NP  \n");
		expect(textMap(c, "ascii", { x: 200, y: 0 })).toBe("(Empty region)\n");
		expect(zoneCounts(c).nuclearPower).toBe(1);
		const s = citySummary(c, { includeMap: true, region: { x: 3, y: 2, w: 1, h: 1 } });
		expect(s.map).toEqual([[TileBits.ZONEBIT | ZoneTiles.NUCLEAR]]);
		expect(s.zoneCount).toBe(1);
	});

	it("takes the engine's clamps on a file's settings", () => {
		const c = emptyCity();
		c.tax = 99;
		c.speed = 9;
		c.funding.fire = 3;
		const m = cityMetadata(c);
		expect([m.cityTax, m.cityTaxClamped, m.simSpeed, m.funding.fire]).toEqual([7, true, 3, null]);
	});
});

describe("FileCity", () => {
	it("is the shared API over a file", async () => {
		const f = new FileCity(undefined, "Dusty");
		await f.set("year", 1955);
		await f.set("tax", 12);
		await f.set("roadFund", 50);
		await f.set("autoBudget", true);
		await f.tile(5, 6, 0x8000 | ZoneTiles.FREEZ);
		const s = await f.state();
		expect([s.name, s.year, s.date, s.tax, s.funding.road, s.autoBudget]).toEqual(["Dusty", 1955, "Jan 1955", 12, 50, true]);
		const t = await f.tiles(5, 6, 2, 1);
		expect([...t.tiles]).toEqual([0x8000 | ZoneTiles.FREEZ, 0]);
		const g = new FileCity();
		await g.load(await f.save(), "Again");
		expect((await g.state()).year).toBe(1955);
		await expect(g.set("tax", 21)).rejects.toThrow(/0 to 20/);
		await expect(g.set("level", 1)).rejects.toThrow(/does not keep level/);
		await expect(g.tile(120, 0)).rejects.toThrow(/off the map/);
	});
});
