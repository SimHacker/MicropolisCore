/**
 * A city file on disk for the CLI: Node file I/O and console warnings around @micropolis/city,
 * which reads, writes and analyses the file (documentation/designs/one-simcity-api.md).
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  SaveFile,
  World,
  cityMetadata,
  citySummary,
  clipRegion,
  countBits,
  readCity,
  textMap,
  writeCity,
  zoneCounts,
} from '@micropolis/city';

/** The CLI's bounds {row, col, width, height} as the package's region {x, y, w, h}. */
const regionOf = (b = {}) => ({ x: b.col, y: b.row, w: b.width, h: b.height });

export class CityFile {
    constructor(filename) {
        this.filename = filename;
        this.city = null;
        this.bytes = null;
        this.fileSize = 0;
    }

    /** Reads the file, or stdin when the name is '-'. False, with the reason on stderr, if it cannot. */
    load() {
        let bytes;
        try {
            if (this.filename === '-') {
                if (process.stdin.isTTY) {
                    console.error('Error: Cannot read from stdin in interactive mode');
                    return false;
                }
                bytes = fs.readFileSync(0);
                this.filename = 'stdin';
            } else {
                bytes = fs.readFileSync(this.filename);
            }
        } catch (e) {
            console.error(`Error loading file: ${e.message}`);
            return false;
        }
        if (bytes.length !== SaveFile.STANDARD_FILE_SIZE && bytes.length !== SaveFile.EXTENDED_FILE_SIZE) {
            console.error(`Error: Invalid file size ${bytes.length} bytes. ` +
                `Expected ${SaveFile.STANDARD_FILE_SIZE} (.cty) or ${SaveFile.EXTENDED_FILE_SIZE} (.mop).`);
            return false;
        }
        /** The file as read, for dumps; edits go to `city` and reach the disk through `save`. */
        this.bytes = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.length);
        this.city = readCity(this.bytes);
        this.fileSize = bytes.length;
        return true;
    }

    get hasMopData() {
        return this.city?.overlay != null;
    }

    getMetadata() {
        if (!this.city) return null;
        const m = cityMetadata(this.city);
        return { filename: path.basename(this.filename), hasMopData: m.hasMopData, fileSize: this.fileSize, ...m };
    }

    /**
     * Sets the fields present in `updates`: cityTime, funds, cityTax, simSpeed, autoBulldoze,
     * autoBudget, autoGoto, soundEnabled, policePercent, firePercent, roadPercent (0 to 1).
     */
    setMetadata(updates) {
        const c = this.city;
        if (!c) throw new Error('No file loaded');
        if (updates.cityTime !== undefined) c.cityTime = updates.cityTime;
        if (updates.funds !== undefined) c.funds = updates.funds;
        if (updates.cityTax !== undefined) c.tax = updates.cityTax;
        if (updates.simSpeed !== undefined) c.speed = updates.simSpeed;
        if (updates.autoBulldoze !== undefined) c.autoBulldoze = !!updates.autoBulldoze;
        if (updates.autoBudget !== undefined) c.autoBudget = !!updates.autoBudget;
        if (updates.autoGoto !== undefined) c.autoGoto = !!updates.autoGoto;
        if (updates.soundEnabled !== undefined) c.sound = !!updates.soundEnabled;
        if (updates.policePercent !== undefined) c.funding.police = updates.policePercent;
        if (updates.firePercent !== undefined) c.funding.fire = updates.firePercent;
        if (updates.roadPercent !== undefined) c.funding.road = updates.roadPercent;
    }

    save(filename) {
        fs.writeFileSync(filename, writeCity(this.city));
    }

    getTile(x, y) {
        if (x < 0 || x >= World.WIDTH || y < 0 || y >= World.HEIGHT) return 0;
        return this.city.map[y * World.WIDTH + x];
    }

    /** The bounds cut to the map: {startRow, startCol, endRow, endCol, width, height, isEmpty}. */
    calculateRegion(bounds = {}) {
        const r = clipRegion(regionOf(bounds));
        const isEmpty = r.w <= 0 || r.h <= 0;
        if (isEmpty) console.warn('Warning: Requested region has zero size after clipping to map boundaries');
        else if (r.clipped) console.warn('Warning: Requested region was clipped to map boundaries');
        return { startRow: r.y, startCol: r.x, endRow: r.y + r.h, endCol: r.x + r.w, width: r.w, height: r.h, isEmpty };
    }

    getZoneCountsInRegion(bounds = {}) {
        return zoneCounts(this.city, regionOf(bounds));
    }

    getZoneCounts() {
        return zoneCounts(this.city);
    }

    countTilesWithAttributeInRegion(mask, bounds = {}) {
        return countBits(this.city, mask, regionOf(bounds));
    }

    countTilesWithAttribute(mask) {
        return countBits(this.city, mask);
    }

    generateAsciiMapForRegion(bounds = {}) {
        return textMap(this.city, 'ascii', regionOf(bounds));
    }

    generateMonoMapForRegion(bounds = {}) {
        return textMap(this.city, 'mono', regionOf(bounds));
    }

    generateEmojiMapForRegion(bounds = {}) {
        return textMap(this.city, 'emoji', regionOf(bounds));
    }

    generateAsciiMap() {
        return textMap(this.city, 'ascii');
    }

    generateEmojiMap() {
        return textMap(this.city, 'emoji');
    }

    generateMonoMap() {
        return textMap(this.city, 'mono');
    }

    toJSONForRegion(includeMap = false, bounds = {}) {
        const { metadata, map, ...rest } = citySummary(this.city, { includeMap, region: regionOf(bounds) });
        return { metadata: this.getMetadata(), ...rest, ...(includeMap ? { map } : {}) };
    }

    toJSON(includeMap = false) {
        return this.toJSONForRegion(includeMap, {});
    }
}
