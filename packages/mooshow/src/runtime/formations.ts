/**
 * Formations: where each of any number of Sims stands, as a function of its place in the line-up.
 *
 * A formation places dancer `i` of `n` at (x, z) facing `direction` degrees, from a few named
 * parameters. Parameters can bounce between their limits on their own, like the sliders in Dave
 * Tristram's Electropaint, so a formation keeps moving with nobody touching it. The stage eases each
 * Sim toward its place, so changing formation, count or a parameter glides instead of jumping.
 *
 * Every formation also reports a group (ring, row, arm) and a distance from the centre, 0 to 1, which
 * choreography uses to give groups different dances and to send ripples outward.
 */

export interface FormationParamDef {
    key: string;
    label: string;
    min: number;
    max: number;
    step: number;
    value: number;
    about: string;
}

export interface Place {
    x: number;
    z: number;
    direction: number;
    /** Ring, row or arm: which group the dancer is in, for choreography. */
    group: number;
    /** 0 at the centre to 1 at the edge. */
    reach: number;
}

export interface Formation {
    id: string;
    label: string;
    about: string;
    params: FormationParamDef[];
    /** Where dancer `i` of `n` stands; `t` is seconds, for formations that move by themselves. */
    place(i: number, n: number, p: Record<string, number>, t: number): Place;
}

const GOLDEN_ANGLE = 137.50776405;
const deg = (r: number) => (r * 180) / Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;
/** Facing: 0 all face the camera's side, 1 all face outward, -1 all face inward, between blends. */
function facing(x: number, z: number, outward: number, turn: number): number {
    const out = deg(Math.atan2(x, z));
    const toward = outward >= 0 ? out : out + 180;
    return toward * Math.abs(outward) + turn;
}
/** A repeatable random number from an integer seed. */
function hash(i: number, seed: number): number {
    let h = (i * 374761393 + seed * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export const FORMATIONS: Formation[] = [
    {
        id: 'sunflower',
        label: 'Sunflower spiral',
        about: 'Each dancer a golden angle round from the last, further out each time: the seeds of a sunflower',
        params: [
            { key: 'spacing', label: 'Spacing', min: 0.3, max: 2.5, step: 0.05, value: 0.9, about: 'How far apart the dancers stand' },
            { key: 'angle', label: 'Angle', min: 130, max: 145, step: 0.01, value: GOLDEN_ANGLE, about: 'Degrees between one dancer and the next: 137.5 makes the sunflower; a little off makes arms' },
            { key: 'spin', label: 'Spin', min: -40, max: 40, step: 1, value: 0, about: 'Degrees a second the whole spiral turns' },
            { key: 'outward', label: 'Facing', min: -1, max: 1, step: 0.05, value: 0, about: 'Inward, to the front, or outward' },
        ],
        place(i, n, p, t) {
            const a = rad(i * p.angle + p.spin * t);
            const r = p.spacing * Math.sqrt(i + 0.5);
            const x = r * Math.sin(a), z = r * Math.cos(a);
            return { x, z, direction: facing(x, z, p.outward, 0), group: Math.floor(Math.sqrt(i)), reach: Math.sqrt((i + 0.5) / Math.max(1, n)) };
        },
    },
    {
        id: 'rings',
        label: 'Rings',
        about: 'Circles inside circles, each turning the other way from the one inside it',
        params: [
            { key: 'gap', label: 'Ring gap', min: 0.8, max: 4, step: 0.05, value: 1.6, about: 'Distance between rings' },
            { key: 'elbow', label: 'Elbow room', min: 0.6, max: 3, step: 0.05, value: 1.1, about: 'Space between neighbours on a ring' },
            { key: 'spin', label: 'Spin', min: -60, max: 60, step: 1, value: 12, about: 'Degrees a second; alternate rings turn the other way' },
            { key: 'outward', label: 'Facing', min: -1, max: 1, step: 0.05, value: -1, about: 'Inward, to the front, or outward' },
        ],
        place(i, n, p, t) {
            // Ring k holds about 2πk·gap/elbow dancers; the centre holds one.
            let ring = 0, start = 0, size = 1;
            while (i >= start + size) {
                start += size;
                ring++;
                size = Math.max(1, Math.floor((2 * Math.PI * ring * p.gap) / p.elbow));
            }
            const last = n - start < size ? n - start : size;
            const a = rad(((i - start) / Math.max(1, last)) * 360 + (ring % 2 ? -1 : 1) * p.spin * t);
            const r = ring * p.gap;
            const x = r * Math.sin(a), z = r * Math.cos(a);
            let rings = 0, s = 0, sz = 1;
            while (s + sz < n) { s += sz; rings++; sz = Math.max(1, Math.floor((2 * Math.PI * rings * p.gap) / p.elbow)); }
            return { x, z, direction: facing(x, z, p.outward, 0), group: ring, reach: rings ? ring / rings : 0 };
        },
    },
    {
        id: 'block',
        label: 'Block',
        about: 'Rows and columns, like a marching band',
        params: [
            { key: 'columns', label: 'Columns', min: 1, max: 40, step: 1, value: 0, about: 'Dancers a row (0 makes it square)' },
            { key: 'spacing', label: 'Spacing', min: 0.6, max: 3, step: 0.05, value: 1.2, about: 'Distance between dancers' },
            { key: 'shear', label: 'Shear', min: -1, max: 1, step: 0.05, value: 0, about: 'Slide each row sideways' },
            { key: 'turn', label: 'Turn', min: -180, max: 180, step: 5, value: 0, about: 'Which way everyone faces' },
        ],
        place(i, n, p) {
            const cols = p.columns >= 1 ? Math.round(p.columns) : Math.ceil(Math.sqrt(n));
            const rows = Math.ceil(n / cols);
            const c = i % cols, r = Math.floor(i / cols);
            const x = (c - (cols - 1) / 2 + p.shear * (r - (rows - 1) / 2)) * p.spacing;
            const z = ((rows - 1) / 2 - r) * p.spacing;
            return { x, z, direction: p.turn, group: r, reach: Math.hypot(c / cols - 0.5, r / rows - 0.5) * 1.41 };
        },
    },
    {
        id: 'chorus',
        label: 'Chorus line',
        about: 'Long lines across the stage, bowed into an arc if you like',
        params: [
            { key: 'lines', label: 'Lines', min: 1, max: 12, step: 1, value: 3, about: 'How many lines' },
            { key: 'spacing', label: 'Spacing', min: 0.5, max: 2.5, step: 0.05, value: 0.9, about: 'Shoulder to shoulder distance' },
            { key: 'bow', label: 'Bow', min: -1, max: 1, step: 0.05, value: 0.3, about: 'Straight, or curved toward or away from the front' },
            { key: 'gap', label: 'Line gap', min: 0.8, max: 4, step: 0.05, value: 1.6, about: 'Distance between lines' },
        ],
        place(i, n, p) {
            const lines = Math.max(1, Math.round(p.lines));
            const per = Math.ceil(n / lines);
            const line = i % lines, k = Math.floor(i / lines);
            const u = per > 1 ? k / (per - 1) - 0.5 : 0;
            const x = u * per * p.spacing;
            const z = ((lines - 1) / 2 - line) * p.gap - p.bow * (u * u * 4 - 1) * per * p.spacing * 0.15;
            return { x, z, direction: 0, group: line, reach: Math.abs(u) * 2 };
        },
    },
    {
        id: 'wave',
        label: 'Wave',
        about: 'A block whose rows rise and fall in a travelling wave across the floor',
        params: [
            { key: 'spacing', label: 'Spacing', min: 0.6, max: 3, step: 0.05, value: 1.2, about: 'Distance between dancers' },
            { key: 'height', label: 'Swell', min: 0, max: 4, step: 0.05, value: 1.2, about: 'How far the wave pushes them forward and back' },
            { key: 'length', label: 'Wavelength', min: 2, max: 30, step: 0.5, value: 9, about: 'Dancers from crest to crest' },
            { key: 'speed', label: 'Speed', min: -3, max: 3, step: 0.05, value: 1, about: 'How fast the wave travels' },
        ],
        place(i, n, p, t) {
            const cols = Math.ceil(Math.sqrt(n));
            const c = i % cols, r = Math.floor(i / cols);
            const ph = (2 * Math.PI * c) / p.length - p.speed * t;
            const x = (c - (cols - 1) / 2) * p.spacing;
            const z = ((Math.ceil(n / cols) - 1) / 2 - r) * p.spacing + p.height * Math.sin(ph);
            return { x, z, direction: deg(Math.atan2(p.height * Math.cos(ph) * 0.4, 1)) * 0.6, group: c, reach: (Math.sin(ph) + 1) / 2 };
        },
    },
    {
        id: 'kaleidoscope',
        label: 'Kaleidoscope',
        about: 'One spiral arm, mirrored round the centre like a kaleidoscope seen from above',
        params: [
            { key: 'folds', label: 'Mirrors', min: 2, max: 12, step: 1, value: 6, about: 'How many times the arm repeats round the circle' },
            { key: 'spacing', label: 'Spacing', min: 0.3, max: 2, step: 0.05, value: 0.8, about: 'How far apart the dancers stand' },
            { key: 'curl', label: 'Curl', min: -180, max: 180, step: 1, value: 60, about: 'How much each arm curls' },
            { key: 'spin', label: 'Spin', min: -60, max: 60, step: 1, value: 10, about: 'Degrees a second the pattern turns' },
        ],
        place(i, n, p, t) {
            const folds = Math.max(2, Math.round(p.folds));
            const arm = i % folds, k = Math.floor(i / folds);
            const per = Math.ceil(n / folds);
            const u = per > 1 ? k / (per - 1) : 0;
            const mirror = arm % 2 ? -1 : 1;
            const a = rad((arm * 360) / folds + mirror * p.curl * u + p.spin * t);
            const r = (k + 1) * p.spacing;
            const x = r * Math.sin(a), z = r * Math.cos(a);
            return { x, z, direction: deg(a) + 90 * mirror, group: arm, reach: u };
        },
    },
    {
        id: 'scatter',
        label: 'Scatter',
        about: 'Everyone somewhere at random in a circle; change the seed for a new crowd',
        params: [
            { key: 'radius', label: 'Radius', min: 2, max: 40, step: 0.5, value: 10, about: 'How wide the crowd spreads' },
            { key: 'seed', label: 'Seed', min: 1, max: 999, step: 1, value: 7, about: 'Which random crowd' },
            { key: 'drift', label: 'Drift', min: 0, max: 2, step: 0.05, value: 0.3, about: 'How much they wander' },
            { key: 'turn', label: 'Turn', min: -180, max: 180, step: 5, value: 0, about: 'Which way everyone faces, on average' },
        ],
        place(i, _n, p, t) {
            const s = Math.round(p.seed);
            const r = p.radius * Math.sqrt(hash(i, s));
            const a = 2 * Math.PI * hash(i, s + 1);
            const w = p.drift * Math.sin(t * (0.3 + hash(i, s + 2)) + 6 * hash(i, s + 3));
            const x = r * Math.sin(a) + w, z = r * Math.cos(a) + w * 0.7;
            return { x, z, direction: p.turn + (hash(i, s + 4) - 0.5) * 90, group: Math.floor(hash(i, s + 5) * 4), reach: r / p.radius };
        },
    },
];

/** A parameter that can bounce between its limits by itself, Electropaint style. */
export interface LiveParam {
    def: FormationParamDef;
    value: number;
    bouncing: boolean;
    /** Units a second while bouncing, signed. */
    velocity: number;
}

export function liveParams(f: Formation): LiveParam[] {
    return f.params.map((def) => ({
        def,
        value: def.value,
        bouncing: false,
        velocity: (def.max - def.min) / (6 + 6 * hash(def.key.length, def.max | 0)),
    }));
}

/** Move bouncing parameters on by `dt` seconds, reflecting at the limits. */
export function bounceParams(params: LiveParam[], dt: number): boolean {
    let moved = false;
    for (const p of params) {
        if (!p.bouncing) continue;
        p.value += p.velocity * dt;
        if (p.value > p.def.max) { p.value = 2 * p.def.max - p.value; p.velocity = -Math.abs(p.velocity); }
        if (p.value < p.def.min) { p.value = 2 * p.def.min - p.value; p.velocity = Math.abs(p.velocity); }
        moved = true;
    }
    return moved;
}

export function paramValues(params: LiveParam[]): Record<string, number> {
    const v: Record<string, number> = {};
    for (const p of params) v[p.def.key] = p.value;
    return v;
}

/** Who dances what, and when. */
export type ChoreographyId = 'keep' | 'unison' | 'groups' | 'alternate' | 'shuffle';

export const CHOREOGRAPHIES: { id: ChoreographyId; label: string; about: string }[] = [
    { id: 'keep', label: 'As they are', about: 'Everyone keeps dancing what they dance now' },
    { id: 'unison', label: 'In unison', about: 'Everyone the same dance' },
    { id: 'groups', label: 'By group', about: 'Each ring, row or arm its own dance' },
    { id: 'alternate', label: 'Alternating', about: 'Neighbours take turns between dances' },
    { id: 'shuffle', label: 'Shuffled', about: 'Each dancer a dance at random' },
];
