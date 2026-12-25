/**
 * Rigs: wirings from values to values. A rig is a list of wires; each reads a source (the music's
 * analysis, the show's beat, or any value in the namespace), maps its range through a curve to an
 * output, and writes that onto a target value, setting it, adding to it or scaling it. Rigs are
 * layered in order, each with a weight from 0 to 1 that fades it in and out; with every weight at 0
 * the values are exactly as the controls (or their own bouncing) put them.
 */

export type RigCurve = 'linear' | 'smooth' | 'step' | 'pulse' | 'sine';

export interface RigWire {
    /** A source path: music.energy, music.brightness, music.density, beat.phase, beat.bar, or any value's path. */
    from: string;
    /** A target path: formation.spacing, show.speed, camera.rotY, … */
    to: string;
    /** The source's range (0 to 1 when not given). */
    in?: [number, number];
    /** What the bottom and top of that range become. */
    out: [number, number];
    /** linear; smooth (eased); step (half way); pulse (the top at 0, falling away: for a beat); sine (one swing over the range). */
    curve?: RigCurve;
    /** set the target to the output; add the output to it; or scale it by the output. */
    mode?: 'set' | 'add' | 'scale';
    /** Seconds to ease toward a new output, so a jumpy source moves smoothly. */
    smooth?: number;
}

export interface Rig {
    id: string;
    label: string;
    about: string;
    wires: RigWire[];
}

export function shape(curve: RigCurve | undefined, x: number): number {
    const u = Math.max(0, Math.min(1, x));
    switch (curve) {
        case 'smooth': return u * u * (3 - 2 * u);
        case 'step': return u < 0.5 ? 0 : 1;
        case 'pulse': return (1 - u) ** 3;
        case 'sine': return 0.5 - 0.5 * Math.cos(2 * Math.PI * u);
        default: return u;
    }
}

/** Rigs to start from: each a way music can move the dancers. */
export const RIGS: Rig[] = [
    {
        id: 'breathe',
        label: 'Breathe with the energy',
        about: 'Louder passages spread the dancers out and speed them up; quiet ones draw them in and slow them',
        wires: [
            { from: 'music.energy', to: 'formation.spacing', out: [0.8, 1.25], mode: 'scale', curve: 'smooth', smooth: 0.6 },
            { from: 'music.energy', to: 'show.speed', out: [0.7, 1.35], mode: 'set', curve: 'smooth', smooth: 0.8 },
        ],
    },
    {
        id: 'pulse',
        label: 'Pulse on the beat',
        about: 'Every beat the crowd swells a little and settles',
        wires: [
            { from: 'beat.phase', to: 'formation.spacing', out: [1, 1.07], mode: 'scale', curve: 'pulse' },
            { from: 'beat.phase', to: 'formation.gap', out: [1, 1.15], mode: 'scale', curve: 'pulse' },
        ],
    },
    {
        id: 'bright-spin',
        label: 'Brightness spins',
        about: 'Brighter sound turns the pattern faster',
        wires: [
            { from: 'music.brightness', to: 'formation.spin', out: [-8, 24], mode: 'add', curve: 'smooth', smooth: 1.2 },
            { from: 'music.brightness', to: 'formation.twirl', out: [0, 60], mode: 'add', curve: 'smooth', smooth: 1.2 },
        ],
    },
    {
        id: 'bar-sway',
        label: 'The camera sways with the bar',
        about: 'The camera swings a few degrees left and right over each bar',
        wires: [{ from: 'beat.bar', to: 'camera.rotY', out: [-5, 5], mode: 'add', curve: 'sine' }],
    },
    {
        id: 'busy-tilt',
        label: 'Busy music looks down',
        about: 'The more notes a second, the more the camera rises to look down on the pattern',
        wires: [{ from: 'music.density', to: 'camera.rotX', in: [1, 8], out: [0, 25], mode: 'add', curve: 'smooth', smooth: 2 }],
    },
];

/**
 * Directions in conceptual space: "more exciting", "funkier", "less ringy". Each is a direction over
 * the rigs' weights; nudging along it moves every weight a step that way at once, and the show
 * crossfades there. Steering by what you want, not by which slider: ECG's push, through the rigs.
 */
export interface Concept {
    id: string;
    more: string;
    less: string;
    about: string;
    /** How much each rig's weight moves for one step toward `more` (the opposite for `less`). */
    toward: Record<string, number>;
    /** Values it moves too, by path, as a fraction of their range for one step. */
    values?: Record<string, number>;
}

export const CONCEPTS: Concept[] = [
    {
        id: 'exciting', more: 'More exciting', less: 'Calmer',
        about: 'More of everything that moves with the music: the breathing, the pulse, the spin; calmer draws it all back',
        toward: { breathe: 0.2, pulse: 0.25, 'bright-spin': 0.2, 'busy-tilt': 0.1 },
        values: { 'show.speed': 0.04 },
    },
    {
        id: 'funky', more: 'Funkier', less: 'Straighter',
        about: 'Funkier leans on the beat and the bar: more pulse, more sway; straighter lets the pattern move on its own',
        toward: { pulse: 0.3, 'bar-sway': 0.3, breathe: -0.1 },
    },
    {
        id: 'ringy', more: 'Ringier', less: 'Drier',
        about: 'Ringier lets things linger: longer glides and longer trails; drier makes every move crisp',
        toward: { 'bar-sway': 0.1 },
        values: { 'show.glide': 0.06, 'show.trails.fade': -0.03 },
    },
];
