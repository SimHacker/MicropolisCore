import { describe, expect, it } from "vitest";
import { census, cityMonth, cityYear, emptyCity, kindOf, mapPixels, readCity, SaveFile, setTile, tileAt, TileBits, writeCity, ZoneTiles } from "./index.js";

describe("city file", () => {
	it("puts each field where saveFile does, and the map a column at a time", () => {
		const c = emptyCity();
		c.funds = 123456;
		c.cityTime = 48 * 4 + 4 * 2;
		c.tax = 9;
		c.autoBudget = true;
		c.funding.road = 0.5;
		setTile(c, 1, 0, TileBits.PWRBIT | ZoneTiles.FREEZ);
		c.history.money[3] = -5;
		const bytes = writeCity(c);
		expect(bytes.length).toBe(SaveFile.STANDARD_FILE_SIZE);
		const v = new DataView(bytes.buffer);
		const misc = 6 * 480;
		expect(v.getInt32(misc + 50 * 2)).toBe(123456);
		expect(v.getInt16(misc + 56 * 2)).toBe(9);
		expect(v.getInt32(misc + 62 * 2)).toBe(32768);
		expect(v.getUint16(misc + 240 + (1 * 100 + 0) * 2)).toBe(0x8000 | 0xf4);
		expect(v.getInt16(5 * 480 + 3 * 2)).toBe(-5);
		const back = readCity(bytes);
		expect(back.funds).toBe(123456);
		expect(cityYear(back)).toBe(1904);
		expect(cityMonth(back)).toBe(2);
		expect(back.autoBudget).toBe(true);
		expect(back.funding.road).toBe(0.5);
		expect(tileAt(back, 1, 0)).toBe(0x8000 | 0xf4);
		expect(back.overlay).toBe(null);
		expect(writeCity(back)).toEqual(bytes);
	});

	it("reads and writes a .mop file's overlay", () => {
		const c = emptyCity();
		c.overlay = new Uint16Array(120 * 100);
		c.overlay[5] = 7;
		const bytes = writeCity(c);
		expect(bytes.length).toBe(SaveFile.EXTENDED_FILE_SIZE);
		expect(readCity(bytes).overlay?.[5]).toBe(7);
		expect(() => readCity(new Uint8Array(10))).toThrow(/27120 bytes/);
	});

	it("names tiles by kind, counts them, and colors them", () => {
		const c = emptyCity();
		setTile(c, 0, 0, 2);
		setTile(c, 1, 0, TileBits.CONDBIT | ZoneTiles.FREEZ);
		expect(kindOf(TileBits.PWRBIT | ZoneTiles.NUCLEAR)).toBe("nuclear power");
		expect(kindOf(ZoneTiles.FIRESTATION)).toBe("fire station");
		expect(kindOf(ZoneTiles.HOSPITAL)).toBe("hospital");
		expect(kindOf(0x3b5)).toBe("bridge");
		expect(kindOf(0x3a8)).toBe("stadium");
		const n = census(c);
		expect(n.water).toBe(1);
		expect(n.residential).toBe(1);
		expect(n.dirt).toBe(120 * 100 - 2);
		expect([...mapPixels(c).slice(0, 4)]).toEqual([51, 102, 204, 255]);
	});
});
