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
    /**
     * A speed (units a second). The stage integrates it into `<key>Phase`, which the formation reads
     * instead of speed × time, so changing the speed changes how fast the pattern moves from now on
     * instead of jumping it to where it would be had it always moved at the new speed.
     */
    rate?: boolean;
    /**
     * Changing it changes who stands where (a row more, a mirror fewer, a new random crowd), so the
     * crowd reshuffles: Bounce them all leaves it alone, though it can still bounce on its own.
     */
    jumpy?: boolean;
    /**
     * How far either side of where it is it wanders when bounced gently, as a fraction of its range
     * (0.15 when not given). Small for a parameter whose small changes move dancers far.
     */
    wander?: number;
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

/**
 * A dancer in a couple: dancers 2k and 2k+1 are partners. Their couple stands at (cx, cz) along
 * `axis` degrees, `gap` apart, facing each other: the lead (even) on one side, the follow (odd) on
 * the other. Leads are group 0 and follows group 1, so a choreography can give each its own dance.
 */
function partner(i: number, cx: number, cz: number, axis: number, gap: number, reach: number): Place {
    const lead = i % 2 === 0;
    const a = rad(axis);
    const ux = Math.sin(a), uz = Math.cos(a);
    const s = (lead ? -1 : 1) * gap / 2;
    return { x: cx + ux * s, z: cz + uz * s, direction: lead ? axis : axis + 180, group: lead ? 0 : 1, reach };
}

export const FORMATIONS: Formation[] = [
    {
        id: 'sunflower',
        label: 'Sunflower spiral',
        about: 'Each dancer a golden angle round from the last, further out each time: the seeds of a sunflower',
        params: [
            { key: 'spacing', label: 'Spacing', min: 0.3, max: 2.5, step: 0.05, value: 0.9, about: 'How far apart the dancers stand' },
            { key: 'angle', label: 'Angle', min: 130, max: 145, step: 0.01, value: GOLDEN_ANGLE, wander: 0.07, about: 'Degrees between one dancer and the next: 137.5 makes the sunflower; a little off makes arms' },
            { key: 'spin', label: 'Spin', min: -40, max: 40, step: 1, value: 0, about: 'Degrees a second the whole spiral turns', rate: true },
            { key: 'outward', label: 'Facing', min: -1, max: 1, step: 0.05, value: 0, about: 'Inward, to the front, or outward' },
        ],
        place(i, n, p, t) {
            const a = rad(i * p.angle + (p.spinPhase ?? 0));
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
            { key: 'elbow', label: 'Elbow room', min: 0.6, max: 3, step: 0.05, value: 1.1, jumpy: true, about: 'Space between neighbours on a ring' },
            { key: 'spin', label: 'Spin', min: -60, max: 60, step: 1, value: 12, about: 'Degrees a second; alternate rings turn the other way', rate: true },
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
            const a = rad(((i - start) / Math.max(1, last)) * 360 + (ring % 2 ? -1 : 1) * (p.spinPhase ?? 0));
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
            { key: 'columns', label: 'Columns', min: 1, max: 40, step: 1, value: 0, jumpy: true, about: 'Dancers a row (0 makes it square)' },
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
            { key: 'lines', label: 'Lines', min: 1, max: 12, step: 1, value: 3, jumpy: true, about: 'How many lines' },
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
            { key: 'length', label: 'Wavelength', min: 2, max: 30, step: 0.5, value: 9, wander: 0.1, about: 'Dancers from crest to crest' },
            { key: 'speed', label: 'Speed', min: -3, max: 3, step: 0.05, value: 1, about: 'How fast the wave travels', rate: true },
        ],
        place(i, n, p, t) {
            const cols = Math.ceil(Math.sqrt(n));
            const c = i % cols, r = Math.floor(i / cols);
            const ph = (2 * Math.PI * c) / p.length - (p.speedPhase ?? 0);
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
            { key: 'folds', label: 'Mirrors', min: 2, max: 12, step: 1, value: 6, jumpy: true, about: 'How many times the arm repeats round the circle' },
            { key: 'spacing', label: 'Spacing', min: 0.15, max: 2, step: 0.05, value: 0.4, about: 'How far apart the dancers stand' },
            { key: 'curl', label: 'Curl', min: -180, max: 180, step: 1, value: 60, about: 'How much each arm curls' },
            { key: 'spin', label: 'Spin', min: -60, max: 60, step: 1, value: 10, about: 'Degrees a second the pattern turns', rate: true },
        ],
        place(i, n, p, t) {
            const folds = Math.max(2, Math.round(p.folds));
            const arm = i % folds, k = Math.floor(i / folds);
            const per = Math.ceil(n / folds);
            const u = per > 1 ? k / (per - 1) : 0;
            const mirror = arm % 2 ? -1 : 1;
            const a = rad((arm * 360) / folds + mirror * p.curl * u + (p.spinPhase ?? 0));
            const r = (k + 0.6) * p.spacing;
            const x = r * Math.sin(a), z = r * Math.cos(a);
            return { x, z, direction: deg(a) + 90 * mirror, group: arm, reach: u };
        },
    },
    {
        id: 'couples',
        label: 'Couples',
        about: 'A ballroom: partners face each other in pairs (dancers 0 and 1, 2 and 3, …), the couples spread over the floor',
        params: [
            { key: 'spacing', label: 'Spacing', min: 0.8, max: 4, step: 0.05, value: 1.8, about: 'How far apart the couples are' },
            { key: 'gap', label: 'Partners', min: 0.3, max: 2.5, step: 0.05, value: 0.8, about: 'How far apart partners stand' },
            { key: 'twirl', label: 'Twirl', min: -120, max: 120, step: 1, value: 0, about: 'Degrees a second each couple turns round each other', rate: true },
            { key: 'spin', label: 'Floor spin', min: -30, max: 30, step: 1, value: 0, about: 'Degrees a second the whole floor turns', rate: true },
        ],
        place(i, n, p) {
            const k = Math.floor(i / 2);
            const a = rad(k * GOLDEN_ANGLE + (p.spinPhase ?? 0));
            const r = p.spacing * Math.sqrt(k + 0.5);
            return partner(i, r * Math.sin(a), r * Math.cos(a), deg(a) + 90 + (p.twirlPhase ?? 0), p.gap, Math.sqrt((k + 0.5) / Math.max(1, n / 2)));
        },
    },
    {
        id: 'contra',
        label: 'Contra lines',
        about: 'Line dancing: leads in one line, follows facing them in the other, and the lines slide along each other as a contra dance progresses',
        params: [
            { key: 'sets', label: 'Sets', min: 1, max: 8, step: 1, value: 1, jumpy: true, about: 'How many pairs of lines' },
            { key: 'spacing', label: 'Spacing', min: 0.6, max: 2.5, step: 0.05, value: 1, about: 'Distance between neighbours in a line' },
            { key: 'gap', label: 'Across', min: 0.6, max: 4, step: 0.05, value: 1.6, about: 'Distance between the facing lines' },
            { key: 'slide', label: 'Progress', min: -1.5, max: 1.5, step: 0.05, value: 0, about: 'Places a second the lines slide along each other', rate: true },
        ],
        place(i, n, p) {
            const sets = Math.max(1, Math.round(p.sets));
            const pairs = Math.ceil(n / 2);
            const per = Math.ceil(pairs / sets);
            const k = Math.floor(i / 2), set = k % sets, j = Math.floor(k / sets);
            const lead = i % 2 === 0;
            // Each line slides its own way, wrapping at its ends.
            const shift = (p.slidePhase ?? 0) * (lead ? 1 : -1);
            const along = ((((j + shift) % per) + per) % per) - (per - 1) / 2;
            const x = along * p.spacing;
            const z = ((sets - 1) / 2 - set) * (p.gap + 1.5) * 1.6 + (lead ? -p.gap / 2 : p.gap / 2);
            return { x, z, direction: lead ? 0 : 180, group: lead ? 0 : 1, reach: Math.abs(along) / Math.max(1, per / 2) };
        },
    },
    {
        id: 'square',
        label: 'Square dance',
        about: 'Sets of four couples, one couple on each side of a square, facing in; they can promenade round it',
        params: [
            { key: 'size', label: 'Square', min: 1.5, max: 6, step: 0.05, value: 2.8, about: 'How big each square is' },
            { key: 'spacing', label: 'Between', min: 1, max: 6, step: 0.05, value: 2.5, about: 'Space between the squares' },
            { key: 'gap', label: 'Partners', min: 0.3, max: 1.5, step: 0.05, value: 0.7, about: 'How far apart partners stand, side by side' },
            { key: 'promenade', label: 'Promenade', min: -60, max: 60, step: 1, value: 0, about: 'Degrees a second the couples go round their square', rate: true },
        ],
        place(i, n, p) {
            const k = Math.floor(i / 2);
            const sq = Math.floor(k / 4), side = k % 4;
            const squares = Math.ceil(n / 8);
            const cols = Math.ceil(Math.sqrt(squares));
            const cx = ((sq % cols) - (cols - 1) / 2) * (p.size + p.spacing);
            const cz = ((Math.ceil(squares / cols) - 1) / 2 - Math.floor(sq / cols)) * (p.size + p.spacing);
            const a = rad(side * 90 + (p.promenadePhase ?? 0));
            const r = p.size / 2;
            // The couple stands side by side on their side of the square, both facing its centre.
            const sx = Math.cos(a), sz = -Math.sin(a);
            const off = (i % 2 === 0 ? -1 : 1) * p.gap / 2;
            const x = cx + r * Math.sin(a) + sx * off, z = cz + r * Math.cos(a) + sz * off;
            return { x, z, direction: deg(a) + 180, group: i % 2, reach: squares > 1 ? Math.hypot(cx, cz) / ((cols * (p.size + p.spacing)) / 2) : 0.5 };
        },
    },
    {
        id: 'circle-couples',
        label: 'Circle of couples',
        about: 'One ring of couples, partners facing each other round it; the ring can turn',
        params: [
            { key: 'radius', label: 'Radius', min: 2, max: 30, step: 0.1, value: 6, about: 'How big the ring is' },
            { key: 'gap', label: 'Partners', min: 0.3, max: 2.5, step: 0.05, value: 0.8, about: 'How far apart partners stand' },
            { key: 'spin', label: 'Ring spin', min: -40, max: 40, step: 1, value: 0, about: 'Degrees a second the ring turns', rate: true },
            { key: 'twirl', label: 'Twirl', min: -120, max: 120, step: 1, value: 0, about: 'Degrees a second each couple turns round each other', rate: true },
        ],
        place(i, n, p) {
            const pairs = Math.max(1, Math.ceil(n / 2));
            const k = Math.floor(i / 2);
            const a = rad((k / pairs) * 360 + (p.spinPhase ?? 0));
            const r = Math.max(p.radius, (pairs * (p.gap + 0.8)) / (2 * Math.PI));
            return partner(i, r * Math.sin(a), r * Math.cos(a), deg(a) + 90 + (p.twirlPhase ?? 0), p.gap, 1);
        },
    },
    {
        id: 'soul-train',
        label: 'Soul Train line',
        about: 'Two facing lines with an aisle between them, and one couple at a time dancing down the aisle, then the next, as at a wedding',
        params: [
            { key: 'aisle', label: 'Aisle', min: 1, max: 6, step: 0.05, value: 3.4, about: 'How wide the aisle is' },
            { key: 'spacing', label: 'Spacing', min: 0.6, max: 2, step: 0.05, value: 0.9, about: 'Distance between neighbours in a line' },
            { key: 'speed', label: 'Down the aisle', min: 0, max: 1, step: 0.01, value: 0.15, about: 'Couples a second: how fast each couple travels the aisle', rate: true },
            { key: 'gap', label: 'Partners', min: 0.3, max: 1.5, step: 0.05, value: 0.7, about: 'How far apart the travelling partners are' },
        ],
        place(i, n, p) {
            const pairs = Math.max(1, Math.ceil(n / 2));
            const k = Math.floor(i / 2);
            const lead = i % 2 === 0;
            const len = (pairs - 1) * p.spacing;
            const phase = p.speedPhase ?? 0;
            const active = ((Math.floor(phase) % pairs) + pairs) % pairs;
            if (k === active) {
                // Down the aisle from the head of the lines to the foot, facing each other as they go.
                const u = phase - Math.floor(phase);
                const x = len / 2 - u * len;
                return { x, z: lead ? -p.gap / 2 : p.gap / 2, direction: lead ? 0 : 180, group: 2, reach: 0 };
            }
            const x = len / 2 - k * p.spacing;
            return { x, z: lead ? -p.aisle / 2 : p.aisle / 2, direction: lead ? 0 : 180, group: lead ? 0 : 1, reach: Math.abs(x) / Math.max(1, len / 2) };
        },
    },
    {
        id: 'scatter',
        label: 'Scatter',
        about: 'Everyone somewhere at random in a circle; change the seed for a new crowd',
        params: [
            { key: 'radius', label: 'Radius', min: 2, max: 40, step: 0.5, value: 10, about: 'How wide the crowd spreads' },
            { key: 'seed', label: 'Seed', min: 1, max: 999, step: 1, value: 7, jumpy: true, about: 'Which random crowd' },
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

/**
 * How a parameter moves by itself, after Electropaint's modulated sliders: still; bounce between
 * its limits (a triangle wave); wrap from one limit back to the other (a sawtooth); smooth, easing
 * at the limits like a pendulum; or drift, wandering at random between them.
 */
export type ParamMotion = 'still' | 'bounce' | 'wrap' | 'smooth' | 'drift';

export const PARAM_MOTIONS: { id: ParamMotion; label: string; about: string }[] = [
    { id: 'still', label: 'Still', about: 'Stays where you put it' },
    { id: 'bounce', label: 'Bounce', about: 'Back and forth between its limits, turning sharply at each' },
    { id: 'wrap', label: 'Wrap', about: 'Up to the top limit, then straight back to the bottom, and on' },
    { id: 'smooth', label: 'Smooth', about: 'Back and forth, slowing into each limit like a pendulum' },
    { id: 'drift', label: 'Drift', about: 'Wanders at random between its limits' },
];

/** Samples of a parameter kept for its graph: eight seconds at 30 a second. */
export const PARAM_HISTORY = 240;
export const PARAM_SAMPLE_SECONDS = 1 / 30;

/**
 * A parameter that can move by itself. As in Electropaint, it has its own lower and upper limits
 * inside the full range, and a speed: the fraction of the way between the limits it travels a second.
 */
export interface LiveParam {
    def: FormationParamDef;
    value: number;
    motion: ParamMotion;
    lo: number;
    hi: number;
    rate: number;
    /** Direction of travel for bounce and wrap. */
    sense: 1 | -1;
    /** Where it is in a smooth cycle, 0 to 1. */
    phase: number;
    /** Drift's clock and seed. */
    drift: number;
    seed: number;
    /** Held by the pointer (dragging its graph or slider): it does not move by itself meanwhile. */
    held: boolean;
    history: Float32Array;
    historyAt: number;
    historyCount: number;
}

export function liveParams(f: Formation): LiveParam[] {
    return f.params.map((def, k) => ({
        def,
        value: def.value,
        motion: 'still' as ParamMotion,
        lo: def.min,
        hi: def.max,
        rate: 1 / (6 + 6 * hash(k + def.key.length, def.max | 0)),
        sense: 1 as const,
        phase: 0,
        drift: 0,
        seed: Math.floor(hash(k, def.key.charCodeAt(0)) * 1000),
        held: false,
        history: new Float32Array(PARAM_HISTORY),
        historyAt: 0,
        historyCount: 0,
    }));
}

/** Smooth's phase for a value, so changing to smooth starts from where the value is. */
export function smoothPhaseFor(p: LiveParam): number {
    const span = p.hi - p.lo;
    const u = span > 0 ? Math.max(0, Math.min(1, (p.value - p.lo) / span)) : 0;
    const a = Math.acos(1 - 2 * u) / (2 * Math.PI);
    return p.sense > 0 ? a : 1 - a;
}

function smoothNoise(x: number, seed: number): number {
    const i = Math.floor(x), f = x - i;
    const a = hash(i, seed), b = hash(i + 1, seed);
    return a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * f));
}

/** Move every parameter that is not still on by `dt` seconds. True when any moved. */
export function bounceParams(params: LiveParam[], dt: number): boolean {
    let moved = false;
    for (const p of params) {
        if (p.motion === 'still' || p.held || dt <= 0) continue;
        const span = p.hi - p.lo;
        if (span <= 0) { p.value = p.lo; continue; }
        const step = p.rate * span * dt;
        switch (p.motion) {
            case 'bounce':
                p.value += p.sense * step;
                if (p.value > p.hi) { p.value = 2 * p.hi - p.value; p.sense = -1; }
                if (p.value < p.lo) { p.value = 2 * p.lo - p.value; p.sense = 1; }
                break;
            case 'wrap':
                p.value += p.sense * step;
                if (p.value > p.hi) p.value = p.lo + (p.value - p.hi);
                if (p.value < p.lo) p.value = p.hi - (p.lo - p.value);
                break;
            case 'smooth':
                // One trip from limit to limit takes as long as bounce's at the same speed.
                p.phase = (p.phase + (p.rate * dt) / 2) % 1;
                p.value = p.lo + span * (0.5 - 0.5 * Math.cos(2 * Math.PI * p.phase));
                break;
            case 'drift':
                p.drift += p.rate * dt * 2;
                p.value = p.lo + span * smoothNoise(p.drift, p.seed);
                break;
        }
        p.value = Math.max(p.lo, Math.min(p.hi, p.value));
        moved = true;
    }
    return moved;
}

/** Keep each parameter's latest value for its graph. */
export function sampleParams(params: LiveParam[]): void {
    for (const p of params) {
        p.history[p.historyAt] = p.value;
        p.historyAt = (p.historyAt + 1) % PARAM_HISTORY;
        p.historyCount = Math.min(PARAM_HISTORY, p.historyCount + 1);
    }
}

/** A parameter's history, oldest first. */
export function paramHistory(p: LiveParam): number[] {
    const out: number[] = [];
    for (let k = 0; k < p.historyCount; k++) {
        out.push(p.history[(p.historyAt - p.historyCount + k + PARAM_HISTORY) % PARAM_HISTORY]);
    }
    return out;
}

export function paramValues(params: LiveParam[]): Record<string, number> {
    const v: Record<string, number> = {};
    for (const p of params) v[p.def.key] = p.value;
    return v;
}

/** Who dances what, and when. */
export type ChoreographyId = 'keep' | 'unison' | 'groups' | 'alternate' | 'shuffle' | 'sequence';

export const CHOREOGRAPHIES: { id: ChoreographyId; label: string; about: string }[] = [
    { id: 'keep', label: 'As they are', about: 'Everyone keeps dancing what they dance now' },
    { id: 'unison', label: 'In unison', about: 'Everyone the same dance' },
    { id: 'groups', label: 'By group', about: 'Each ring, row or arm its own dance' },
    { id: 'alternate', label: 'Alternating', about: 'Neighbours take turns between dances' },
    { id: 'shuffle', label: 'Shuffled', about: 'Each dancer a dance at random' },
    { id: 'sequence', label: 'Sequence', about: 'A list of dances dealt out by spiral arm, in runs, or in bands from the centre' },
];
