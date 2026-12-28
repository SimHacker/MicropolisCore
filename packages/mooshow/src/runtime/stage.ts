/// <reference types="@webgpu/types" />
import {
    Renderer,
    GlRenderer,
    ObjectIdType,
    updateTransforms,
    deformMesh,
    loadGltfMeshes,
    MESH_FRAGMENT_DEBUG_MODE_MAX,
    mergeCharacterPipelineStages,
    mergePipelineValidationSettings,
    effectivePipelineBackend,
    gpuStageFallbackWarnings,
    defaultGpuCharacterPipelineCaps,
    packBoneTransforms,
    createBoneTransformBuffer,
    compareBoneTransforms,
    compareDeformedVertices,
    DEFORMED_VERTEX_FLOATS,
    BONE_TRANSFORM_FLOATS,
    RepeatMode,
    Practice,
    applyPractices,
    skeletonGpuBindingKey,
    findBone,
    quatRotateVec3,
} from 'vitamoo';
import type {
    CharacterPipelineStages,
    PipelineValidationSettings,
    GpuCharacterPipelineCaps,
    GpuInstrumentationCallbacks,
    PipelineBuffer,
    CachedSkillGpuData,
    WorldTransformParams,
    PracticeGpuParams,
    GpuMeshBoneBindContext,
    MeshData,
    VitaMooRenderer,
} from 'vitamoo';
import { MOO_SHOW_VERTICAL_FOV_DEG } from '../camera-defaults.js';

type ResolvedRenderer = VitaMooRenderer | null;

/** How the camera looks: around the scene, out of a Sim's eyes, or following a Sim. */
export type CameraMode = { kind: 'orbit' } | { kind: 'eyes'; actor: number } | { kind: 'follow'; actor: number };

function sameCameraMode(a: CameraMode, b: CameraMode): boolean {
    return a.kind === b.kind && (a.kind === 'orbit' || (b.kind !== 'orbit' && a.actor === b.actor));
}
type RendererBackendName = VitaMooRenderer['backend'];

/** `?renderer=` (or `?vitamooRenderer=`) names: webgpu (gpu), webgl (webgl2, gl). */
function rendererFromUrl(): RendererBackendName | null {
    if (typeof window === 'undefined') return null;
    const q = new URLSearchParams(window.location.search);
    switch ((q.get('vitamooRenderer') ?? q.get('renderer') ?? '').toLowerCase()) {
        case 'webgpu': case 'gpu': return 'webgpu';
        case 'webgl': case 'webgl2': case 'gl': return 'webgl';
        default: return null;
    }
}
type RendererWithDebug = NonNullable<ResolvedRenderer> & { setDebugSlice(mode: number): void };

/** Dances fading out at once on one Sim, during a crossfade; any more and the quietest stop. */
const MAX_FADING_PRACTICES = 2;

const SPEED_KEY_SLIDER: Record<string, number> = {
    '1': 25,
    '2': 50,
    '3': 100,
    '4': 150,
    '5': 200,
    '6': 300,
    '7': 500,
    '8': 750,
    '9': 1000,
};
import type { MooShowHooks } from '../hooks/types.js';
import { defaultHooks } from '../hooks/defaults.js';
import { ContentLoader } from './content-loader.js';
import type { ContentIndex, CharacterDef, SceneDef } from './content-loader.js';
import type { Body, Vec3 } from './types.js';
import { SpinController, ZOOM_MIN, ZOOM_MAX, zoomBy } from '@hyperties/ui';
import { tickTopPhysics, applyTopTransform, applyTopRotation, topPhysicsToPreRotation, TOP_MAX_TILT } from '../interaction/top-physics.js';
import { SoundEngine } from '../audio/sound-engine.js';
import {
    FORMATIONS, CHOREOGRAPHIES, PARAM_MOTIONS, PARAM_SAMPLE_SECONDS,
    liveParams, bounceParams, paramValues, sampleParams, paramHistory, smoothPhaseFor,
    type Formation, type LiveParam, type ChoreographyId, type Place, type ParamMotion,
} from './formations.js';
import { RIGS, CONCEPTS, shape, type Rig } from './rigs.js';

/**
 * How the sequence choreography deals its dances out: by arm (dancer number modulo the count; in
 * the sunflower, 8, 13 or 21 arms trace its spirals), in runs (the count of one dance, then the
 * count of the next), or in bands from the center out (the count of rings).
 */
export type SequenceRule = 'arms' | 'runs' | 'bands';

/** The most dancers a production number can have. */
export const MAX_DANCERS = 1024;

/** A whole production as one document (see `MooShowStage.snapshot`). */
export interface ProductionSnapshot {
    version: 1;
    scene: number | null;
    sceneIntact: boolean;
    count: number;
    formation: string | null;
    params: { key: string; value: number; motion: ParamMotion; lo: number; hi: number; rate: number }[];
    choreography: ChoreographyId;
    sequence: { dances: string[]; rule: SequenceRule; count: number; offset: number };
    glide: number;
    ripple: number;
    trails: { on: boolean; fade: number };
    scramble: { on: boolean; every: number };
    camera: { mode: CameraMode; orbit: { rotY: number; rotX: number; zoom: number }; speed: number; paused: boolean };
    selection: { actor: number; group: number[] | null };
    rigs?: { weights: Record<string, number>; defined: Rig[]; concepts?: { key: string; value: number; motion: ParamMotion; lo: number; hi: number; rate: number }[] };
    dancers: { character: string; name: string; dance: string | null; scale: number; tempo: number; x: number; z: number; direction: number }[];
}

/** What the host shows of the production number. */
export interface ProductionState {
    /** Dancers on stage, and how many are built (dialing back up to that is instant). */
    count: number;
    built: number;
    /** Still building dancers toward this count. */
    growingTo: number | null;
    /** Null while the stage is as a scene placed it. */
    formation: { id: string; label: string; about: string } | null;
    params: {
        key: string; label: string; about: string; min: number; max: number; step: number; value: number;
        /** True unless still. */
        bouncing: boolean;
        motion: ParamMotion;
        /** The limits it moves between, inside min and max. */
        lo: number;
        hi: number;
        /** Fraction of the way between the limits it travels a second. */
        rate: number;
    }[];
    /** Sequence choreography: the dances dealt out, how, by how many, and from where. */
    sequence: { dances: string[]; rule: SequenceRule; count: number; offset: number };
    /** Do not erase the picture between frames: trails. Fade is how much of the old picture goes each frame. */
    trails: { on: boolean; fade: number };
    /** The show's beat: tempo (0 before one is tapped) and whether moving parameters follow it. */
    beat: { bpm: number; lock: boolean };
    /** The rigs, each with the weight set and the weight the concepts make of it. */
    rigs: MooShowStage['rigs'];
    /** Where the show is in conceptual space, each concept a moving parameter. */
    concepts: MooShowStage['conceptState'];
    /** Scramble suits: every selected Sim a different character every `every` frames. */
    scramble: { on: boolean; every: number };
    /** Which parameter the keyboard and controller adjust. */
    paramFocus: number;
    choreography: ChoreographyId;
    /** Seconds to glide into place. */
    glide: number;
    /** Fraction of a dance loop the edge runs behind the center: a ripple outward. */
    ripple: number;
    /** True while the stage is exactly as its scene placed it. */
    sceneIntact: boolean;
}

let _stagePickLogCount = 0;
const DEBUG_STAGE_PICK_LOGS = 5;

export interface ValidationAnimRecord {
    bodyIndex: number;
    boneCount: number;
    posMaxErr: number;
    rotMaxErr: number;
    posExceedCount: number;
    rotExceedCount: number;
    ok: boolean;
}

export interface ValidationDeformRecord {
    bodyIndex: number;
    meshIndex: number;
    meshName: string;
    vertexCount: number;
    posMaxErr: number;
    normMaxErr: number;
    posExceedCount: number;
    normExceedCount: number;
    ok: boolean;
}

export interface ValidationSnapshot {
    frame: number;
    animation: ValidationAnimRecord[];
    deformation: ValidationDeformRecord[];
}

export interface StageGpuLimits {
    maxBufferSize: number;
    maxStorageBufferBindingSize: number;
    maxUniformBufferBindingSize: number;
    maxComputeInvocationsPerWorkgroup: number;
    maxComputeWorkgroupSizeX: number;
    maxComputeWorkgroupsPerDimension: number;
}

export interface StageConfig {
    canvas: HTMLCanvasElement;
    hooks?: MooShowHooks;
    assetsBaseUrl?: string;
    /** If set, load this glTF URL as the plumb-bob; all meshes in the file are used. */
    plumbBobUrl?: string;
    /** Scale multiplier for the plumb-bob. Default 1. */
    plumbBobScale?: number;
    /** RGB tint for the plumb-bob (simulation / UI). Default Sims-style green. */
    plumbBobColor?: { r: number; g: number; b: number };
    /**
     * Plumb-bob uses the same light direction as characters but its own ambient/diffuse.
     * Defaults: ambient 0.25, diffuse 1.0 (per ui-overlay-encyclopedia §1.5-1.6).
     */
    plumbBobUiLighting?: { ambient: number; diffuse: number };
    /**
     * Verbose console logging for renderer, texture loads, deformMesh stats, and pick resolution.
     * Default false. Also enable in the browser with URL query `?vitamooVerbose=1` (overridden if this is set).
     */
    verbose?: boolean;
    /** Main character pass: ambient and directional scale (see `Renderer.setSceneLighting`). */
    sceneLighting?: { ambient: number; diffuseFactor: number };
    /** RGBA tint mixed toward selection / hover (see `Renderer.setHighlight`). */
    selectionHighlight?: { r: number; g: number; b: number; a: number };
    hoverHighlight?: { r: number; g: number; b: number; a: number };
    /**
     * Per-stage CPU vs GPU backend for `animation` and `deformation`.
     * Rasterization is always WebGPU (no CPU/WebGL path).
     * Unsupported GPU stages fall back to CPU with a one-time console warning.
     */
    characterPipeline?: Partial<CharacterPipelineStages>;
    /**
     * Optional CPU↔GPU validation (e.g. read back GPU deformation and compare to `deformMesh`).
     * URL `?vitamooPipelineValidation=1` merges `{ enabled: true, compareDeformation: true }`.
     */
    pipelineValidation?: Partial<PipelineValidationSettings>;
    /** Forwarded to `Renderer.create` for GPU allocation telemetry (see vitamoo `gpu-instrumentation.ts`). */
    gpuInstrumentation?: GpuInstrumentationCallbacks;
}

export class MooShowStage {
    readonly canvas: HTMLCanvasElement;
    readonly hooks: MooShowHooks;
    readonly loader: ContentLoader;
    readonly spin: SpinController;
    readonly sound: SoundEngine;

    private _renderer: ResolvedRenderer | Promise<ResolvedRenderer> | null = null;
    private _running = false;
    private _rafId = 0;
    private _animTime = 0;
    private _lastFrameTime = 0;
    private _paused = false;
    private _speedScale = 1.0;
    private _keysHeld = { up: false, down: false, left: false, right: false, leftStart: 0, rightStart: 0 };
    /** Motion trail (fadeScreen): auto = spin+top; off = always clear; force = always fade. */
    private _trailMode: 'auto' | 'off' | 'force' = 'auto';

    private _bodies: Body[] = [];
    private _selectedActor = -1;
    private _activeScene: string | null = null;
    private _activeSceneId: string | null = null;
    private _cameraTarget: Vec3 = { x: 0, y: 2.5, z: 0 };
    private _plumbBobUrl: string | undefined;
    private _plumbBobScale: number;
    private _plumbBobThrobStart = 0;
    private _plumbBobSelectionTime = 0;
    private _plumbBobColor: { r: number; g: number; b: number };
    private _plumbBobUiAmbient: number;
    private _plumbBobUiDiffuse: number;
    private readonly _verbose: boolean;
    private _hoverActor = -1;
    private _lastHoverPickMs = 0;
    private readonly _selHi: { r: number; g: number; b: number; a: number };
    private readonly _hovHi: { r: number; g: number; b: number; a: number };
    private readonly _sceneLighting: StageConfig['sceneLighting'];
    private readonly _gpuInstrumentation: GpuInstrumentationCallbacks | undefined;

    private _characterPipeline: CharacterPipelineStages;
    private _pipelineValidation: PipelineValidationSettings;
    private _gpuCapsCache: GpuCharacterPipelineCaps;
    private _gpuLimitsCache: StageGpuLimits | null = null;
    private readonly _pipelineFallbackKeys = new Set<string>();
    private _validationFrameCounter = 0;
    private _boneTransformBuffers = new Map<number, PipelineBuffer>();
    /** Each body's own deformed copy of each mesh it wears: bodies sharing a mesh must not share these. */
    private _deformedOutputBuffers = new Map<number, Map<number, GPUBuffer>>();
    private _localPosesBuffers = new Map<number, GPUBuffer>();
    private _prioritiesBuffers = new Map<number, GPUBuffer>();
    private _lastValidation: { anim: string | null; deform: string | null; frame: number } = { anim: null, deform: null, frame: 0 };
    private _lastValidationStructured: ValidationSnapshot = { frame: 0, animation: [], deformation: [] };

    constructor(config: StageConfig) {
        this.canvas = config.canvas;
        const urlVerbose =
            typeof window !== 'undefined' &&
            new URLSearchParams(window.location.search).get('vitamooVerbose') === '1';
        const urlPipelineVal =
            typeof window !== 'undefined' &&
            new URLSearchParams(window.location.search).get('vitamooPipelineValidation') === '1';
        const urlDeformGpu =
            typeof window !== 'undefined' &&
            new URLSearchParams(window.location.search).get('vitamooDeformGpu') === '1';
        const urlAnimGpu =
            typeof window !== 'undefined' &&
            new URLSearchParams(window.location.search).get('vitamooAnimGpu') === '1';
        this._verbose = config.verbose ?? urlVerbose;
        this._characterPipeline = mergeCharacterPipelineStages({
            ...config.characterPipeline,
            ...(urlDeformGpu ? { deformation: 'gpu' as const } : {}),
            ...(urlAnimGpu ? { animation: 'gpu' as const } : {}),
        });
        this._pipelineValidation = mergePipelineValidationSettings({
            ...config.pipelineValidation,
            ...(urlPipelineVal ? { enabled: true, compareDeformation: true, compareAnimation: true } : {}),
        });
        this._gpuCapsCache = defaultGpuCharacterPipelineCaps();
        this.hooks = { ...defaultHooks, ...config.hooks };
        this.loader = new ContentLoader(config.assetsBaseUrl ?? '');
        this.spin = new SpinController();
        this.sound = new SoundEngine();
        this._plumbBobUrl = config.plumbBobUrl;
        this._plumbBobScale = config.plumbBobScale ?? 1;
        this._plumbBobColor = config.plumbBobColor ?? { r: 0.2, g: 1.0, b: 0.2 };
        const ui = config.plumbBobUiLighting;
        this._plumbBobUiAmbient = ui?.ambient ?? 0.25;
        this._plumbBobUiDiffuse = ui?.diffuse ?? 1.0;
        this._selHi = config.selectionHighlight ?? { r: 0.25, g: 0.35, b: 0.55, a: 0.28 };
        this._hovHi = config.hoverHighlight ?? { r: 0.2, g: 0.45, b: 0.28, a: 0.18 };
        this._sceneLighting = config.sceneLighting;
        this._gpuInstrumentation = config.gpuInstrumentation;

        this._initRenderer();
        this._bindCanvasEvents();
    }

    private _initRenderer(): void {
        this.canvas.width = this.canvas.clientWidth;
        this.canvas.height = this.canvas.clientHeight;
        const plumbBobUrl = this._plumbBobUrl;
        this._renderer = this._createRenderer().then(async (r) => {
            if (r) {
                r.onFailure = (why) => void this._recoverRenderer(r, why);
                this._gpuCapsCache = r.getGpuCharacterPipelineCaps();
                this.loader.setTextureFactory(r.getTextureFactory());
                r.setViewport(0, 0, this.canvas.width, this.canvas.height);
                if (plumbBobUrl) {
                    const url = /^https?:\/\//i.test(plumbBobUrl) ? plumbBobUrl : this.loader.baseUrl + plumbBobUrl;
                    try {
                        const meshes = await loadGltfMeshes(url);
                        this._plumbBobMeshes = meshes.length > 0 ? meshes : null;
                        r.setPlumbBobMeshes(this._plumbBobMeshes);
                    } catch (e) {
                        console.warn('Failed to load plumb-bob glTF:', url, e);
                    }
                }
                r.setPlumbBobScale(this._plumbBobScale);
                r.setPlumbBobUiLighting(this._plumbBobUiAmbient, this._plumbBobUiDiffuse);
                const sl = this._sceneLighting;
                if (sl) r.setSceneLighting(sl.ambient, sl.diffuseFactor);
                const ds = new URLSearchParams(window.location.search).get('debugSlice');
                if (ds !== null) {
                    const m = parseInt(ds, 10);
                    if (m >= 0 && m <= MESH_FRAGMENT_DEBUG_MODE_MAX) {
                        (r as RendererWithDebug).setDebugSlice(m);
                        if (this._verbose) console.log('[stage] debugSlice from URL', m);
                    }
                }
            }
            return r;
        });
    }

    /**
     * WebGPU, else WebGL 2: the first that starts. `?renderer=webgpu` or `webgl` uses that one only,
     * for testing. Every renderer that does not start is logged, with why.
     */
    private async _createRenderer(): Promise<VitaMooRenderer | null> {
        const forced = rendererFromUrl();
        const order: RendererBackendName[] = forced ? [forced] : ['webgpu', 'webgl'];
        const options = { verbose: this._verbose, instrumentation: this._gpuInstrumentation };
        for (let i = 0; i < order.length; i++) {
            const backend = order[i];
            try {
                const r: VitaMooRenderer = backend === 'webgpu'
                    ? await Renderer.create(this.canvas, options)
                    : await GlRenderer.create(this.canvas, options);
                console.log(`[stage] drawing with ${backend}${forced ? ', as the address asks' : ''}`);
                this._rendererBackend = backend;
                return r;
            } catch (e) {
                const next = order[i + 1];
                console.warn(`[stage] the ${backend} renderer did not start${next ? `; trying ${next}` : ''}:`, e);
            }
        }
        console.error(forced
            ? `[stage] no renderer: ?renderer=${forced} was asked for, and this browser can't run it`
            : '[stage] no renderer: this browser offers neither WebGPU nor WebGL 2');
        return null;
    }

    /** Which renderer draws: 'webgpu', 'webgl', or null before one has started. */
    get rendererBackend(): RendererBackendName | null {
        return this._rendererBackend;
    }

    private _rendererBackend: RendererBackendName | null = null;
    /** The plumb-bob's meshes from glTF, kept to hand to a renderer started after a failure. */
    private _plumbBobMeshes: MeshData[] | null = null;
    private _recovering = false;

    /**
     * The renderer can no longer draw (WebGPU lost its device: a driver reset, the GPU taken away).
     * Start another on the same canvas, WebGPU first, and load the textures again through it; the
     * scene and its Sims stay as they are.
     */
    private async _recoverRenderer(failed: VitaMooRenderer, why: string): Promise<void> {
        if (this._recovering || this._renderer !== failed) return;
        this._recovering = true;
        console.warn(`[stage] the ${failed.backend} renderer failed (${why}); starting another`);
        try {
            this._destroyBodyGpuScratch();
            this._renderer = null;
            const r = await this._createRenderer();
            if (!r) {
                console.error('[stage] no renderer would start again; the stage is blank');
                return;
            }
            r.onFailure = (w) => void this._recoverRenderer(r, w);
            this.loader.setTextureFactory(r.getTextureFactory());
            r.setViewport(0, 0, this.canvas.width, this.canvas.height);
            r.setPlumbBobMeshes(this._plumbBobMeshes);
            r.setPlumbBobScale(this._plumbBobScale);
            r.setPlumbBobUiLighting(this._plumbBobUiAmbient, this._plumbBobUiDiffuse);
            const sl = this._sceneLighting;
            if (sl) r.setSceneLighting(sl.ambient, sl.diffuseFactor);
            await this.loader.reloadTextures(this._bodies);
            this._gpuCapsCache = r.getGpuCharacterPipelineCaps();
            this._renderer = r;
            console.log(`[stage] drawing again, with ${r.backend}`);
            this._renderFrame();
        } finally {
            this._recovering = false;
        }
    }

    private async _getRenderer(): Promise<ResolvedRenderer | null> {
        if (this._renderer === null) return null;
        if (this._renderer instanceof Promise) {
            this._renderer = await this._renderer;
            if (this._renderer) {
                this._gpuCapsCache = this._renderer.getGpuCharacterPipelineCaps();
                this.loader.setTextureFactory(this._renderer.getTextureFactory());
                this._renderer.setViewport(0, 0, this.canvas.width, this.canvas.height);
                const ds = new URLSearchParams(window.location.search).get('debugSlice');
                if (ds !== null) {
                    const m = parseInt(ds, 10);
                    if (m >= 0 && m <= MESH_FRAGMENT_DEBUG_MODE_MAX)
                        (this._renderer as RendererWithDebug).setDebugSlice(m);
                }
            }
        }
        return this._renderer;
    }

    get contentIndex(): ContentIndex | null { return this.loader.index; }
    get bodies(): Body[] { return this._bodies; }
    get selectedActor(): number { return this._selectedActor; }

    setCharacterPipelineStages(partial: Partial<CharacterPipelineStages>): void {
        this._characterPipeline = mergeCharacterPipelineStages({ ...this._characterPipeline, ...partial });
    }

    setPipelineValidation(partial: Partial<PipelineValidationSettings>): void {
        this._pipelineValidation = mergePipelineValidationSettings({ ...this._pipelineValidation, ...partial });
    }

    getCharacterPipelineStages(): CharacterPipelineStages {
        return { ...this._characterPipeline };
    }

    getPipelineValidation(): PipelineValidationSettings {
        return { ...this._pipelineValidation };
    }

    /** Live pipeline status for debug panel display. */
    getPipelineStatus(): {
        effectiveAnimation: string;
        effectiveDeformation: string;
        gpuCaps: { animation: boolean; deformation: boolean };
        /** WebGPU `Renderer.create()` promise not settled yet. */
        webgpuPending: boolean;
        /** Init finished without a renderer (unsupported GPU, limits, or error). */
        webgpuFailed: boolean;
        gpuLimits: StageGpuLimits | null;
        validationFrame: number;
        validationCadence: number;
        bodyCount: number;
        skillName: string | null;
        elapsed: number;
        animFrame: number;
        animFrames: number;
        lastValidation: { anim: string | null; deform: string | null; frame: number };
        lastValidationStructured: ValidationSnapshot;
    } {
        const practice = this._bodies[0]?.practices?.[0] as any;
        const skill = practice?.skill;
        const frames = skill?.motions?.[0]?.frames ?? 0;
        const elapsed = practice?.elapsed ?? 0;
        const r = this._renderer;
        const webgpuPending = r instanceof Promise;
        const webgpuFailed = r === null;
        return {
            effectiveAnimation: effectivePipelineBackend(this._characterPipeline.animation, this._gpuCapsCache.animation),
            effectiveDeformation: effectivePipelineBackend(this._characterPipeline.deformation, this._gpuCapsCache.deformation),
            gpuCaps: { animation: this._gpuCapsCache.animation, deformation: this._gpuCapsCache.deformation },
            webgpuPending,
            webgpuFailed,
            gpuLimits: this._gpuLimitsCache ? { ...this._gpuLimitsCache } : null,
            validationFrame: this._validationFrameCounter,
            validationCadence: this._pipelineValidation.everyNFrames,
            bodyCount: this._bodies.length,
            skillName: skill?.name ?? null,
            elapsed,
            animFrame: Math.floor(elapsed * frames),
            animFrames: frames,
            lastValidation: { ...this._lastValidation },
            lastValidationStructured: {
                frame: this._lastValidationStructured.frame,
                animation: [...this._lastValidationStructured.animation],
                deformation: [...this._lastValidationStructured.deformation],
            },
        };
    }

    /** Set plumb-bob scale at runtime (default 1). */
    async setPlumbBobScale(scale: number): Promise<void> {
        this._plumbBobScale = scale;
        const r = await this._getRenderer();
        if (r) r.setPlumbBobScale(scale);
    }

    /** RGB tint for the plumb-bob from simulation or UI (applied next frame). */
    setPlumbBobColor(r: number, g: number, b: number): void {
        this._plumbBobColor = { r, g, b };
    }

    get plumbBobColor(): { r: number; g: number; b: number } {
        return { ...this._plumbBobColor };
    }

    /**
     * Bright UI-style plumb-bob shading: same light direction as the scene (`setCamera`), separate ambient/diffuse.
     */
    async setPlumbBobUiLighting(ambient: number, diffuse: number): Promise<void> {
        this._plumbBobUiAmbient = ambient;
        this._plumbBobUiDiffuse = diffuse;
        const ren = await this._getRenderer();
        if (ren) ren.setPlumbBobUiLighting(ambient, diffuse);
    }
    get activeScene(): string | null { return this._activeScene; }
    get activeSceneId(): string | null { return this._activeSceneId; }
    get paused(): boolean { return this._paused; }
    get running(): boolean { return this._running; }

    get scenes(): SceneDef[] { return this.loader.index?.scenes || []; }
    get characters(): CharacterDef[] { return this.loader.index?.characters || []; }
    get skillNames(): string[] { return Object.keys(this.loader.store.skills); }

    async loadContentIndex(url: string, onProgress?: (msg: string) => void): Promise<ContentIndex> {
        const snapshot = this.loader.snapshotState();
        try {
            const idx = await this.loader.loadIndex(url);
            await this.loader.loadAllContent(onProgress);
            return idx;
        } catch (error) {
            this.loader.restoreState(snapshot);
            throw error;
        }
    }

    async setScene(sceneIndex: number): Promise<void> {
        const scenes = this.loader.index?.scenes;
        if (!scenes?.[sceneIndex]) return;

        const newBodies = await this.loader.loadScene(sceneIndex);
        this._destroyBodyGpuScratch();
        this._clearHover();
        this._bodies = newBodies;
        // A scene is a production number as authored: its own places, its own dances.
        this._pool = newBodies.slice();
        this._growTarget = null;
        this._formation = null;
        this._formationParams = [];
        this._sceneIntact = true;
        this._activeScene = scenes[sceneIndex].name;
        this._activeSceneId = scenes[sceneIndex].id;
        this._sceneIndex = sceneIndex;
        this._selectedActor = newBodies.length === 1 ? 0 : -1;

        if (newBodies.length > 0) {
            let cx = 0, cz = 0;
            for (const b of newBodies) { cx += b.x; cz += b.z; }
            cx /= newBodies.length; cz /= newBodies.length;
            this._cameraTarget = { x: cx, y: 2.5, z: cz };
            // Pull back far enough to see the whole cast, when the camera is closer than that; a small
            // cast keeps the view it has.
            let radius = 0;
            for (const b of newBodies) radius = Math.max(radius, Math.hypot(b.x - cx, b.z - cz));
            const halfFov = (MOO_SHOW_VERTICAL_FOV_DEG / 2) * Math.PI / 180;
            const fit = ((radius + 2) / Math.tan(halfFov)) * 10;
            if (fit > this.spin.zoom) this.spin.zoom = Math.min(ZOOM_MAX, Math.ceil(fit));
        }

        this.hooks.onSceneIdChange?.(this._activeSceneId);
        this.hooks.onSelectionChange?.(this._selectedActor);
        this._productionChanged();
        this._renderFrame();
    }

    async setCharacterSolo(charIndex: number): Promise<void> {
        const chars = this.loader.index?.characters;
        if (!chars?.[charIndex]) return;
        this._activeScene = null;
        this._activeSceneId = null;
        const body = await this.loader.loadCharacterBody(chars[charIndex]);
        this._destroyBodyGpuScratch();
        this._clearHover();
        this._bodies = body ? [body] : [];
        this._pool = this._bodies.slice();
        this._growTarget = null;
        this._formation = null;
        this._formationParams = [];
        this._sceneIntact = true;
        this._selectedActor = this._bodies.length === 1 ? 0 : -1;
        if (body) {
            this._computeCameraTarget(body.skeleton);
            this.sound.simlishGreet(0, this._bodies);
        }
        this.hooks.onSceneIdChange?.(null);
        this.hooks.onSelectionChange?.(this._selectedActor);
        this._renderFrame();
    }

    async replaceActorCharacter(actorIndex: number, charIndex: number): Promise<void> {
        const chars = this.loader.index?.characters;
        const prev = this._bodies[actorIndex];
        if (!chars?.[charIndex] || !prev) return;
        const next = await this.loader.loadCharacterBodyReplacing(chars[charIndex], prev);
        if (!next) return;
        this._clearHover();
        this._bodies[actorIndex] = next;
        if (this._pool[actorIndex] === prev) this._pool[actorIndex] = next;
        this.hooks.onSelectionChange?.(this._selectedActor);
        this.sound.simlishGreet(actorIndex, this._bodies);
        this._renderFrame();
    }

    // ---- Driving Sims like a Logo turtle, and the moonwalk ----

    /** The way a Sim faces, in degrees: its own direction plus any spin. */
    private _heading(b: Body): number {
        return (b.direction || 0) + (b.spinOffset || 0);
    }

    private _leaveFormationForHands(): void {
        if (this._formation) this.setFormation(null);
    }

    /** Move a Sim (or the selection) `distance` units the way it faces, as Logo's FORWARD. */
    turtleForward(actor: number, distance: number): void {
        this._leaveFormationForHands();
        for (const b of this._targets(actor)) {
            const h = this._heading(b) * Math.PI / 180;
            b.x += Math.sin(h) * distance;
            b.z += Math.cos(h) * distance;
        }
        this._renderFrame();
    }

    /** Turn a Sim (or the selection) `degrees` to the right (negative left), as Logo's RIGHT. */
    turtleTurn(actor: number, degrees: number): void {
        for (const b of this._targets(actor)) b.direction = ((((b.direction || 0) - degrees) % 360) + 360) % 360;
        this._renderFrame();
    }

    /** Keep a Sim (or the selection) moving: units a second forward (negative back), degrees a second right. */
    setDrive(actor: number, speed: number, turn: number): void {
        if (speed) this._leaveFormationForHands();
        for (const b of this._targets(actor)) b.drive = speed || turn ? { speed, turn } : undefined;
        this._renderFrame();
    }

    /** The walking loop the moonwalk plays forward while the Sim glides back. */
    private _walkSkill(): string | null {
        const names = this.skillNames;
        return names.find((n) => /walk/i.test(n) && /loop/i.test(n) && /frantic/i.test(n))
            ?? names.find((n) => /walk/i.test(n) && /loop/i.test(n)) ?? null;
    }

    /**
     * The moonwalk: the Sim walks forward while gliding backward. On, each target remembers its dance
     * and walks; off, it goes back to that dance and stops.
     */
    moonwalk(actor: number, on: boolean, speed = 1.4): void {
        const walk = this._walkSkill();
        const idx = actor >= 0 ? [actor] : this.selection;
        const dances: (string | null)[] = [];
        for (const i of idx) {
            const b = this._bodies[i];
            if (!b) continue;
            if (on) {
                if (b.moonPrev === undefined) b.moonPrev = this.danceOf(i);
                dances[i] = walk;
                b.drive = { speed: -Math.abs(speed), turn: b.drive?.turn ?? 0 };
            } else {
                dances[i] = b.moonPrev ?? null;
                b.moonPrev = undefined;
                b.drive = undefined;
            }
        }
        if (on) this._leaveFormationForHands();
        void this.setDances(dances, on ? 200 : 250);
    }

    /**
     * Many Sims' dances at once: `dances[i]` for Sim i (null or missing: as it is). Grouped by dance
     * and crossfaded together, said and drawn once, so a thousand Sims change as fast as one.
     */
    async setDances(dances: (string | null | undefined)[], ms = 300): Promise<void> {
        const byDance = new Map<string, number[]>();
        dances.forEach((d, i) => {
            if (!d || !this._bodies[i] || d === this.danceOf(i)) return;
            let l = byDance.get(d);
            if (!l) byDance.set(d, (l = []));
            l.push(i);
        });
        if (!byDance.size) { this._renderFrame(); return; }
        await Promise.all([...byDance].map(([d, list]) => this._crossfadeQuiet(d, list, ms)));
        this._dancesChanged();
    }

    /** Move every driven Sim on by `dt` seconds. */
    private _tickDrive(dt: number): boolean {
        if (dt <= 0 || this._paused) return false;
        let moved = false;
        for (const b of this._bodies) {
            const d = b.drive;
            if (!d) continue;
            b.direction = ((((b.direction || 0) - d.turn * dt) % 360) + 360) % 360;
            const h = this._heading(b) * Math.PI / 180;
            b.x += Math.sin(h) * d.speed * dt;
            b.z += Math.cos(h) * d.speed * dt;
            moved = true;
        }
        return moved;
    }

    /** Drive mode: the arrow keys drive the selected Sims instead of moving the camera. */
    private _driveMode = false;
    private _driveKeys = { up: false, down: false, left: false, right: false, moon: false };

    get driving(): boolean {
        return this._driveMode;
    }

    setDriveMode(on: boolean): void {
        this._driveMode = on;
        if (!on) {
            const v = this._via();
            if (this._driveKeys.moon) v.moonwalk(-1, false);
            v.setDrive(-1, 0, 0);
            this._driveKeys = { up: false, down: false, left: false, right: false, moon: false };
        }
        this._productionChanged();
    }

    /** Arrow keys in drive mode, down and up: forward, back, turn; Shift with back is the moonwalk. */
    private _driveKey(e: KeyboardEvent, down: boolean): boolean {
        if (!this._driveMode) return false;
        const k = this._driveKeys;
        const map: Record<string, keyof typeof k> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
        const which = map[e.key];
        if (!which) return false;
        if (down && e.repeat) return true;
        k[which] = down;
        const v = this._via();
        const moon = k.down && e.shiftKey;
        if (moon !== k.moon) {
            k.moon = moon;
            v.moonwalk(-1, moon);
        }
        if (!k.moon) v.setDrive(-1, (k.up ? 2.2 : 0) - (k.down ? 1.6 : 0), (k.right ? 120 : 0) - (k.left ? 120 : 0));
        else v.setDrive(-1, -1.4, (k.right ? 90 : 0) - (k.left ? 90 : 0));
        return true;
    }

    // ---- Snapshots and the command path ----

    private _sceneIndex: number | null = null;

    /**
     * What the keys and the game controller act through. The host can set it to a stand-in for the
     * stage that sends each change through its command bus (so it is recorded and can be replayed);
     * without one they act on the stage itself.
     */
    commander: MooShowStage | null = null;

    private _via(): MooShowStage {
        return this.commander ?? this;
    }

    /**
     * The whole production as one document: the scene or the crowd, formation and its parameters,
     * choreography, trails, scramble suits, camera, selection, and each dancer's character, dance,
     * size, tempo and place. `restore` puts it all back.
     */
    snapshot(): ProductionSnapshot {
        return {
            version: 1,
            scene: this._sceneIndex,
            sceneIntact: this._sceneIntact,
            count: this._bodies.length,
            formation: this._formation?.id ?? null,
            params: this._formationParams.map((p) => ({ key: p.def.key, value: p.value, motion: p.motion, lo: p.lo, hi: p.hi, rate: p.rate })),
            choreography: this._choreography,
            sequence: { ...this._sequence, dances: [...this._sequence.dances] },
            glide: this._glideSeconds,
            ripple: this._ripple,
            trails: { on: this._trailMode === 'force', fade: this._trailFade },
            scramble: this.scramble,
            camera: { mode: this._cameraMode, orbit: this.cameraOrbit, speed: this._speedScale, paused: this._paused },
            selection: { actor: this._selectedActor, group: this._group ? [...this._group] : null },
            rigs: { weights: { ...this._rigWeights }, defined: this._rigs.filter((r) => !RIGS.some((b) => b.id === r.id)), concepts: this._conceptParams.map((p) => ({ key: p.def.key, value: p.value, motion: p.motion, lo: p.lo, hi: p.hi, rate: p.rate })) },
            dancers: this._bodies.map((b, i) => ({
                character: b.personData?.name ?? '',
                name: b.actorName,
                dance: this.danceOf(i),
                scale: b.scale ?? 1,
                tempo: b.tempo ?? 1,
                x: b.x, z: b.z, direction: b.direction,
            })),
        };
    }

    /** Put a production back as `snapshot` took it. */
    async restore(s: ProductionSnapshot): Promise<void> {
        if (!s || s.version !== 1) return;
        const chars = this.characters;
        if (s.scene !== null && s.scene !== undefined) await this.setScene(s.scene);
        if (!s.sceneIntact || s.scene === null) {
            if (s.count !== this._bodies.length) {
                // Build the crowd without a formation placing it; the snapshot's places come below.
                this._formation = null;
                this._formationParams = [];
                await this.setCrowdSize(s.count);
            }
        }
        // Each dancer's character, then dance, size, tempo and place.
        for (let i = 0; i < Math.min(s.dancers.length, this._bodies.length); i++) {
            const d = s.dancers[i];
            if (d.character && this._bodies[i].personData?.name !== d.character) {
                const ci = chars.findIndex((c) => c.name === d.character);
                if (ci >= 0) await this.replaceActorCharacter(i, ci);
            }
        }
        await Promise.all(s.dancers.slice(0, this._bodies.length).map((d, i) =>
            d.dance && d.dance !== this.danceOf(i) ? this._crossfadeQuiet(d.dance, [i], 1) : Promise.resolve()));
        this._dancesChanged();
        s.dancers.slice(0, this._bodies.length).forEach((d, i) => {
            const b = this._bodies[i];
            b.scale = d.scale;
            b.tempo = d.tempo;
            for (const p of b.practices) p.scale = d.tempo;
            b.x = d.x; b.z = d.z; b.direction = d.direction;
        });
        if (!s.sceneIntact) this._breakScene();
        const f = s.formation ? FORMATIONS.find((x) => x.id === s.formation) ?? null : null;
        this._formation = f;
        this._formationParams = f ? liveParams(f) : [];
        for (const sp of s.params) {
            const p = this._param(sp.key);
            if (p) Object.assign(p, { value: sp.value, motion: sp.motion, lo: sp.lo, hi: sp.hi, rate: sp.rate });
        }
        this._choreography = s.choreography;
        this._sequence = { ...s.sequence, dances: [...s.sequence.dances] };
        this._glideSeconds = s.glide;
        this._ripple = s.ripple;
        this._trailMode = s.trails.on ? 'force' : 'auto';
        this._trailFade = s.trails.fade;
        await this.setScramble(s.scramble.on, s.scramble.every);
        this.setCameraOrbit(s.camera.orbit);
        this._speedScale = s.camera.speed;
        if (s.camera.paused !== this._paused) this.togglePause();
        this.setCameraMode(s.camera.mode);
        if (s.rigs) {
            for (const r of s.rigs.defined) this.defineRig(r);
            this._rigWeights = { ...s.rigs.weights };
            for (const c of s.rigs.concepts ?? []) {
                const p = this._param(c.key);
                if (p) Object.assign(p, { value: c.value, motion: c.motion, lo: c.lo, hi: c.hi, rate: c.rate });
            }
        }
        if (s.selection.group) this._setGroup(new Set(s.selection.group));
        else this.selectActor(s.selection.actor);
        this._productionChanged();
        this._renderFrame();
    }

    // ---- Scramble suits: every selected Sim a different whole character every frame ----

    private _scramble = { on: false, every: 1, frame: 0 };
    /** Costumes by skeleton, so a child is never dressed as an adult. */
    private _suits = new Map<string, { mesh: any; texture: any }[][]>();
    /** Each Sim's own costume, to give back when scrambling stops. */
    private _ownMeshes = new WeakMap<Body, Body['meshes']>();

    get scramble(): { on: boolean; every: number } {
        return { on: this._scramble.on, every: this._scramble.every };
    }

    /**
     * Scramble suits, after the suits in A Scanner Darkly: each selected Sim wears a different
     * character, whole (body, head, hands), every `every` frames. Off gives everyone their own back.
     */
    async setScramble(on: boolean, every?: number): Promise<void> {
        if (every !== undefined) this._scramble.every = Math.max(1, Math.min(120, Math.round(every)));
        if (on && !this._suits.size) {
            const chars = this.loader.index?.characters ?? [];
            for (const c of chars) {
                const skel = c.skeleton || 'adult';
                const parts = await this.loader.costume(c);
                if (!parts.length) continue;
                const list = this._suits.get(skel) ?? [];
                list.push(parts);
                this._suits.set(skel, list);
            }
        }
        this._scramble.on = on;
        if (!on) {
            for (const b of this._pool.length ? this._pool : this._bodies) {
                const own = this._ownMeshes.get(b);
                if (own) b.meshes = own;
            }
        }
        this._productionChanged();
        this._renderFrame();
    }

    private _tickScramble(): boolean {
        if (!this._scramble.on || this._paused) return false;
        if (++this._scramble.frame % this._scramble.every !== 0) return false;
        for (const i of this.selection) {
            const b = this._bodies[i];
            if (!b?.skeleton) continue;
            const suits = this._suits.get(b.personData?.skeleton || 'adult');
            if (!suits?.length) continue;
            if (!this._ownMeshes.has(b)) this._ownMeshes.set(b, b.meshes);
            const boneMap = this._ownMeshes.get(b)![0]?.boneMap ?? new Map(b.skeleton.map((bone: any) => [bone.name, bone]));
            const suit = suits[Math.floor(Math.random() * suits.length)];
            b.meshes = suit.map((p) => ({ mesh: p.mesh, boneMap, texture: p.texture }));
        }
        return true;
    }

    /** Turn the stage camera to look at Sim `actor`, from where it is. */
    lookAtActor(actor: number): void {
        const b = this._bodies[actor];
        if (!b) return;
        this.setCameraMode({ kind: 'orbit' });
        this._cameraTarget = { x: b.x, y: this._cameraTarget.y, z: b.z };
        this._renderFrame();
    }

    // ---- Panning the view across the screen ----

    private _pan: { x: number; y: number; moved: boolean } | null = null;

    /**
     * Move the view by (dx, dy) pixels in the screen's own plane: what was under the pointer stays
     * under it. The orbit camera's target moves along the camera's right and up.
     */
    panScreen(dx: number, dy: number): void {
        const r = this.canvas.getBoundingClientRect();
        const { eye, target } = this._cameraView();
        let fx = target.x - eye.x, fy = target.y - eye.y, fz = target.z - eye.z;
        const dist = Math.hypot(fx, fy, fz) || 1;
        fx /= dist; fy /= dist; fz /= dist;
        let rx = -fz, rz = fx;
        const rl = Math.hypot(rx, rz) || 1;
        rx /= rl; rz /= rl;
        const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
        const perPixel = (2 * dist * Math.tan((MOO_SHOW_VERTICAL_FOV_DEG / 2) * Math.PI / 180)) / (r.height || 1);
        const t = this._cameraTarget;
        this._cameraTarget = {
            x: t.x - (rx * dx - ux * dy) * perPixel,
            y: t.y + uy * dy * perPixel,
            z: t.z - (rz * dx - uz * dy) * perPixel,
        };
        this._renderFrame();
    }

    // ---- Sliding Sims across the floor ----

    /** The Sim being slid (with the rest of the selection, when it is in it), or -1. */
    private _slideActor = -1;
    private _slideLast: { x: number; z: number } | null = null;

    get sliding(): boolean {
        return this._slideActor >= 0;
    }

    /** Where the floor is under a point on the screen, or null when the point looks above the horizon. */
    floorAt(clientX: number, clientY: number): { x: number; z: number } | null {
        const r = this.canvas.getBoundingClientRect();
        const nx = ((clientX - r.left) / (r.width || 1)) * 2 - 1;
        const ny = 1 - ((clientY - r.top) / (r.height || 1)) * 2;
        const { eye, target } = this._cameraView();
        let fx = target.x - eye.x, fy = target.y - eye.y, fz = target.z - eye.z;
        const fl = Math.hypot(fx, fy, fz) || 1;
        fx /= fl; fy /= fl; fz /= fl;
        // right = forward × up, up' = right × forward
        let rx = -fz, rz = fx;
        const rl = Math.hypot(rx, rz) || 1;
        rx /= rl; rz /= rl;
        const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
        const th = Math.tan((MOO_SHOW_VERTICAL_FOV_DEG / 2) * Math.PI / 180);
        const aspect = (r.width || 1) / (r.height || 1);
        const dx = fx + rx * nx * th * aspect + ux * ny * th;
        const dy = fy + uy * ny * th;
        const dz = fz + rz * nx * th * aspect + uz * ny * th;
        if (dy >= -1e-4) return null;
        const k = -eye.y / dy;
        return { x: eye.x + dx * k, z: eye.z + dz * k };
    }

    /**
     * Pick a Sim up and slide it across the floor with the pointer, until the next click (or Esc).
     * When it is in the selection, the whole selection slides with it. A formation stops placing
     * them, so they stay where they are put.
     */
    startSlide(actor: number, clientX?: number, clientY?: number): void {
        if (!this._bodies[actor]) return;
        if (this._formation) this.setFormation(null);
        this._slideActor = actor;
        this._slideLast = clientX !== undefined && clientY !== undefined ? this.floorAt(clientX, clientY) : null;
        this._productionChanged();
    }

    stopSlide(): void {
        this._slideActor = -1;
        this._slideLast = null;
    }

    private _slideTo(clientX: number, clientY: number): void {
        const at = this.floorAt(clientX, clientY);
        if (!at) return;
        const lead = this._bodies[this._slideActor];
        if (!lead) { this.stopSlide(); return; }
        const last = this._slideLast ?? { x: lead.x, z: lead.z };
        const dx = at.x - last.x, dz = at.z - last.z;
        this._slideLast = at;
        const movers = this.isSelected(this._slideActor) ? this.selection : [this._slideActor];
        for (const i of movers) {
            const b = this._bodies[i];
            if (b) { b.x += dx; b.z += dz; }
        }
        this._renderFrame();
    }

    // ---- Selection: one Sim, everyone, or a set of them ----

    /** With the selection -1, the set of Sims selected; null means everyone. */
    private _group: Set<number> | null = null;

    /** True when Sim `i` is selected: the one, a member of the set, or anyone when all are. */
    isSelected(i: number): boolean {
        if (this._selectedActor >= 0) return i === this._selectedActor;
        return this._group ? this._group.has(i) : true;
    }

    /** The selected Sims' numbers. */
    get selection(): number[] {
        if (this._selectedActor >= 0) return [this._selectedActor];
        if (this._group) return [...this._group].filter((i) => i < this._bodies.length).sort((a, b) => a - b);
        return this._bodies.map((_, i) => i);
    }

    /** 'one', 'all', or 'some' (a set, possibly empty). */
    get selectionKind(): 'one' | 'all' | 'some' {
        return this._selectedActor >= 0 ? 'one' : this._group ? 'some' : 'all';
    }

    private _setGroup(group: Set<number> | null): void {
        const n = this._bodies.length;
        if (group) for (const i of [...group]) if (i < 0 || i >= n) group.delete(i);
        if (group && group.size === 1) {
            this._group = null;
            this.selectActor([...group][0]);
            return;
        }
        if (group && group.size === n) group = null;
        this._group = group;
        this._selectedActor = -1;
        this._plumbBobThrobStart = performance.now();
        this.hooks.onSelectionChange?.(-1);
        this._renderFrame();
    }

    /** Add Sim `i` to the selection, or take it out (Shift- or Ctrl-click). */
    toggleSelected(i: number): void {
        if (i < 0 || i >= this._bodies.length) return;
        const now = new Set(this.selectionKind === 'all' ? [] : this.selection);
        if (now.has(i)) now.delete(i);
        else now.add(i);
        this._setGroup(now);
    }

    selectAll(): void {
        this._group = null;
        this.selectActor(-1);
        this.hooks.onSelectionChange?.(-1);
    }

    /** Nobody selected: commands for the selection go to nobody until some are chosen. */
    selectNone(): void {
        this._setGroup(new Set());
    }

    /** Everyone not selected becomes the selection (two teams, partners, the other half). */
    invertSelection(): void {
        const now = new Set(this.selection);
        const kind = this.selectionKind;
        this._setGroup(kind === 'all' ? new Set() : new Set(this._bodies.map((_, i) => i).filter((i) => !now.has(i))));
    }

    /** Select by pattern: every `every`th from `from` (so 2 and 0, 2 and 1 are the two teams). */
    selectEvery(every: number, from = 0): void {
        const k = Math.max(1, Math.round(every));
        this._setGroup(new Set(this._bodies.map((_, i) => i).filter((i) => ((i - from) % k + k) % k === 0)));
    }

    selectActor(idx: number): void {
        if (idx < -1 || idx >= this._bodies.length) return;
        if (idx >= 0) this._group = null;
        // Looking out of someone's eyes or following them, the camera goes with the selection, as
        // The Sims moves its camera to the person you switch to.
        const mode = this._cameraMode;
        if (idx >= 0 && mode.kind !== 'orbit' && mode.actor !== idx) this.setCameraMode({ kind: mode.kind, actor: idx });
        const prev = this._selectedActor;
        if (prev === idx) {
            this.sound.simlishGreet(idx, this._bodies);
            return;
        }

        const rotYDeg = this.spin.rotY;
        if (prev >= 0 && prev < this._bodies.length) {
            this._bodies[prev].spinOffset += rotYDeg;
        } else if (prev < 0) {
            for (const b of this._bodies) b.spinOffset += rotYDeg;
        }
        if (idx >= 0 && idx < this._bodies.length) {
            this._bodies[idx].spinOffset -= rotYDeg;
        } else if (idx < 0) {
            for (const b of this._bodies) b.spinOffset -= rotYDeg;
        }

        for (let i = 0; i < this._bodies.length; i++) {
            const shouldBeActive = (idx < 0 || i === idx);
            if (!shouldBeActive && this._bodies[i].top.active) {
                this._bodies[i].top.tiltTarget = 0;
            }
        }

        const now = performance.now();
        this._plumbBobThrobStart = now;
        if (idx >= 0) this._plumbBobSelectionTime = now;
        this._selectedActor = idx;
        this.hooks.onSelectionChange?.(idx);
        this.sound.simlishGreet(idx, this._bodies);
    }

    /** Put Sim `actorIndex` (a list of Sims, or everyone) straight into `animName`, drawn once. */
    async setAnimation(animName: string, actorIndex?: number | number[]): Promise<void> {
        const targets = Array.isArray(actorIndex) ? actorIndex
            : (actorIndex !== undefined && actorIndex >= 0) ? [actorIndex]
            : this._bodies.map((_, i) => i);
        for (const i of targets) {
            const body = this._bodies[i];
            if (!body?.skeleton) continue;
            const practice = await this.loader._loadAnimation(animName, body.skeleton);
            if (practice) body.practices = [practice];
            if (body.practices.length > 0 && body.skeleton) {
                this._applyAnimationTick(body, this._animTime > 0 ? this._animTime : 1);
            }
        }
        this._renderFrame();
    }

    /**
     * Add a practice to a body (multi-practice layering).
     * Higher priority practices are applied on top of lower ones.
     * Set opaque=true to occlude lower-priority practices on the same bones.
     */
    async addPractice(
        animName: string,
        actorIndex: number,
        options?: { priority?: number; weight?: number; opaque?: boolean; scale?: number },
    ): Promise<any> {
        const body = this._bodies[actorIndex];
        if (!body?.skeleton) return null;
        const practice = await this.loader._loadAnimation(animName, body.skeleton);
        if (!practice) return null;
        if (options) {
            if (options.priority !== undefined) practice.priority = options.priority;
            if (options.weight !== undefined) practice.weight = options.weight;
            if (options.opaque !== undefined) practice.opaque = options.opaque;
            if (options.scale !== undefined) practice.scale = options.scale;
        }
        body.practices.push(practice);
        this._renderFrame();
        return practice;
    }

    /** Remove a specific practice from a body. */
    removePractice(actorIndex: number, practice: Practice): void {
        const body = this._bodies[actorIndex];
        if (!body) return;
        const idx = body.practices.indexOf(practice);
        if (idx >= 0) body.practices.splice(idx, 1);
    }

    /** Remove all practices from a body. */
    clearPractices(actorIndex: number): void {
        const body = this._bodies[actorIndex];
        if (body) body.practices = [];
    }

    // ---------------------------------------------------------------- direct control (pie menus)

    private _menusOn(): boolean {
        return typeof this.hooks.onMenu === 'function';
    }

    private _cameraMode: CameraMode = { kind: 'orbit' };
    /** Eye camera's lean: 0 inside the head, 1 just over the shoulder. */
    private _eyeLean = 0.15;

    /** Where the orbit camera is: around the scene's center, in degrees and tenths of a unit. */
    get cameraOrbit(): { rotY: number; rotX: number; zoom: number } {
        return { rotY: this.spin.rotY, rotX: this.spin.rotX, zoom: this.spin.zoom };
    }

    /** Move the orbit camera; any part left out stays. */
    setCameraOrbit(o: { rotY?: number; rotX?: number; zoom?: number }): void {
        if (o.rotY !== undefined) this.spin.rotY = ((o.rotY % 360) + 360) % 360;
        if (o.rotX !== undefined) this.spin.rotX = Math.max(-89, Math.min(89, o.rotX));
        if (o.zoom !== undefined) this.spin.zoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, o.zoom));
        this._emitOrbitViewSync();
        this._renderFrame();
    }

    get cameraMode(): CameraMode {
        return this._cameraMode;
    }

    /** Orbit the scene, look out of a Sim's eyes, or follow a Sim from behind. */
    setCameraMode(mode: CameraMode, eyeLean?: number): void {
        const before = this._cameraMode;
        this._cameraMode = mode;
        if (eyeLean !== undefined) this._eyeLean = Math.max(0, Math.min(1, eyeLean));
        if (!sameCameraMode(before, mode)) this.hooks.onCameraModeChange?.(mode);
        this._renderFrame();
    }

    /**
     * The performance keys: camera, size, spin and copy, for playing the stage live to music.
     * They act on the selected Sim, or everyone when All persons is selected; none of them loses
     * anything (Escape, backslash, and pressing V or F again put things back). True when the key was one of them.
     */
    private _performanceKey(e: KeyboardEvent): boolean {
        const v = this._via();
        const n = this._bodies.length;
        const sel = this._selectedActor;
        const who = sel >= 0 && sel < n ? sel : -1;
        const one = who >= 0 ? who : 0;
        const mode = this._cameraMode;
        switch (e.key) {
            case 'Escape':
                if (this._slideActor >= 0) { v.stopSlide(); return true; }
                if (mode.kind === 'orbit') return false;
                v.setCameraMode({ kind: 'orbit' });
                (document.activeElement as HTMLElement | null)?.blur?.();
                return true;
            case 'v': case 'V':
                if (n === 0) return true;
                if (mode.kind === 'eyes' && mode.actor === one) v.setCameraMode({ kind: 'orbit' });
                else v.setCameraMode({ kind: 'eyes', actor: one }, e.shiftKey ? 0.6 : 0.15);
                return true;
            case 'f': case 'F':
                if (n === 0) return true;
                if (mode.kind === 'follow' && mode.actor === one) v.setCameraMode({ kind: 'orbit' });
                else v.setCameraMode({ kind: 'follow', actor: one });
                return true;
            case 'c': case 'C': {
                const dance = this.danceOf(one);
                if (dance) void v.crossfadeAnimation(dance, -1, 500);
                return true;
            }
            case 'r': case 'R':
                v.kickSpin(who, e.shiftKey ? -12 : 12);
                return true;
            case ']':
                v.setActorScale(who, this.actorScale(one) * 1.15);
                return true;
            case '[':
                v.setActorScale(who, this.actorScale(one) / 1.15);
                return true;
            case '\\':
                v.setActorScale(who, 1);
                return true;
            // Production numbers: people, formation, its parameters, choreography.
            case '-': case '_': case '=': case '+': {
                const by = (e.key === '-' || e.key === '_' ? -1 : 1) * (e.shiftKey ? 10 : 1);
                void v.setCrowdSize((this._growTarget ?? n) + by);
                return true;
            }
            case 'g': case 'G':
                v.stepFormation(e.shiftKey ? -1 : 1);
                return true;
            case 'b': case 'B':
                v.toggleBounceAll();
                return true;
            case 't': case 'T':
                v.setTrails(this._trailMode !== 'force');
                return true;
            case ';': case ':':
                this.tapBeat();
                return true;
            case 'h': case 'H':
                void v.setScramble(!this._scramble.on);
                return true;
            case 'i': case 'I': v.focusParam(-1); return true;
            case 'k': case 'K': v.focusParam(1); return true;
            case 'j': case 'J': v.nudgeParam(e.shiftKey ? -0.25 : -1); return true;
            case 'l': case 'L': v.nudgeParam(e.shiftKey ? 0.25 : 1); return true;
            case 'm': case 'M':
                v.stepChoreography(e.shiftKey ? -1 : 1);
                return true;
            case 'x': case 'X':
                void v.setChoreography('shuffle');
                return true;
            case 'u': case 'U': v.setRipple(this._ripple - 0.125); return true;
            case 'o': case 'O': v.setRipple(this._ripple + 0.125); return true;
            case '.': case '>': void v.stepEveryoneDance(1); return true;
            case ',': case '<': void v.stepEveryoneDance(-1); return true;
            case 'y': case 'Y':
                this.setDriveMode(!this._driveMode);
                return true;
            case 'ArrowUp': case 'ArrowDown':
                if (this._driveKey(e, true)) return true;
                if (!e.shiftKey) return false;
                v.setCameraOrbit({ rotX: Math.max(-20, Math.min(85, this.spin.rotX + (e.key === 'ArrowUp' ? 5 : -5))) });
                return true;
            case 'ArrowLeft': case 'ArrowRight':
                return this._driveKey(e, true);
            default:
                return false;
        }
    }

    /** What the Sim `actor` dances, or is crossfading into: its newest layer not fading out. */
    danceOf(actor: number): string | null {
        const ps = this._bodies[actor]?.practices ?? [];
        for (let i = ps.length - 1; i >= 0; i--) if (!ps[i].stopWhenFaded) return ps[i].skill?.name ?? null;
        return ps[ps.length - 1]?.skill?.name ?? null;
    }


    // ---- Production numbers: any number of dancers, in formations, with choreography ----

    /** Every dancer built so far; the first `count` are on stage. */
    private _pool: Body[] = [];
    private _formation: Formation | null = null;
    private _formationParams: LiveParam[] = [];
    private _paramFocus = 0;
    private _choreography: ChoreographyId = 'keep';
    private _glideSeconds = 0.8;
    private _ripple = 0;
    private _sceneIntact = true;
    private _growTarget: number | null = null;
    private _formationClock = 0;
    private _lastProductionTick = 0;
    private _lastProductionNotice = 0;
    private _paramSampleClock = 0;
    /** Each speed parameter's phase, integrated a frame at a time (see FormationParamDef.rate). */
    private _paramPhase: Record<string, number> = {};
    /** The sequence choreography's settings. */
    private _sequence: { dances: string[]; rule: SequenceRule; count: number; offset: number } = { dances: [], rule: 'arms', count: 13, offset: 0 };
    private _gamepadButtons: boolean[] = [];
    private _gamepadCountCarry = 0;

    get production(): ProductionState {
        return {
            count: this._bodies.length,
            built: this._pool.length,
            growingTo: this._growTarget,
            formation: this._formation ? { id: this._formation.id, label: this._formation.label, about: this._formation.about } : null,
            params: this._formationParams.map((p) => ({
                ...p.def, value: p.value, bouncing: p.motion !== 'still', motion: p.motion, lo: p.lo, hi: p.hi, rate: p.rate,
            })),
            sequence: { ...this._sequence, dances: [...this._sequence.dances] },
            scramble: this.scramble,
            beat: this.beat,
            rigs: this.rigs,
            concepts: this.conceptState,
            trails: { on: this._trailMode === 'force', fade: this._trailFade },
            paramFocus: this._paramFocus,
            choreography: this._choreography,
            glide: this._glideSeconds,
            ripple: this._ripple,
            sceneIntact: this._sceneIntact,
        };
    }

    get formations(): { id: string; label: string; about: string }[] {
        return FORMATIONS.map((f) => ({ id: f.id, label: f.label, about: f.about }));
    }

    get choreographies(): { id: ChoreographyId; label: string; about: string }[] {
        return CHOREOGRAPHIES;
    }

    private _productionChanged(): void {
        this.hooks.onProductionChange?.();
    }

    private _breakScene(): void {
        if (!this._sceneIntact) return;
        this._sceneIntact = false;
        this._activeSceneId = null;
        this.hooks.onSceneIdChange?.(null);
    }

    /**
     * Put `n` dancers on stage. Fewer hides the newest, like shortening Electropaint's trail, and
     * more brings them back at once; past what is built, new dancers are built a few at a time and
     * step on as they are ready, in their places in the formation.
     */
    async setCrowdSize(n: number): Promise<void> {
        n = Math.max(1, Math.min(MAX_DANCERS, Math.round(n)));
        if (n === this._bodies.length && this._growTarget === null) return;
        this._breakScene();
        if (!this._formation && this._pool.length < n) this.setFormation('sunflower');
        if (n <= this._pool.length) {
            this._growTarget = null;
            this._showDancers(n);
            return;
        }
        const growing = this._growTarget !== null;
        this._growTarget = n;
        this._showDancers(this._pool.length);
        if (growing) return;
        const chars = this.loader.index?.characters ?? [];
        if (chars.length === 0) { this._growTarget = null; return; }
        const dances = this._danceNames();
        try {
            while (this._growTarget !== null && this._pool.length < this._growTarget) {
                const batch: Promise<Body | null>[] = [];
                const from = this._pool.length;
                const to = Math.min(this._growTarget, from + 8);
                const total = this._growTarget;
                for (let i = from; i < to; i++) {
                    const char = chars[i % chars.length];
                    const at = this._formation ? this._placeOf(i, total) : { x: 0, z: 0, direction: 0, group: 0, reach: 0 };
                    batch.push(this.loader.loadDancer(char, {
                        actorName: `${char.name} ${i + 1}`,
                        x: at.x, z: at.z, direction: at.direction,
                        animation: this._danceFor(i, at, dances) ?? char.animation,
                    }));
                }
                for (const b of await Promise.all(batch)) {
                    if (b) this._pool.push(b);
                    else { this._growTarget = this._pool.length; break; }
                }
                if (this._growTarget !== null) this._showDancers(Math.min(this._growTarget, this._pool.length));
                this._productionChanged();
            }
        } finally {
            if (this._growTarget !== null) this._showDancers(Math.min(this._growTarget, this._pool.length));
            this._growTarget = null;
            this._fitCameraToCrowd();
            this._productionChanged();
        }
    }

    private _showDancers(n: number): void {
        const before = this._bodies.length;
        this._bodies = this._pool.slice(0, n);
        if (this._selectedActor >= n) this._selectedActor = n > 1 ? -1 : 0;
        if (n !== before) {
            this._clearHover();
            this.hooks.onSelectionChange?.(this._selectedActor);
        }
        this._productionChanged();
        this._renderFrame();
    }

    /** Change formation (null puts nobody anywhere new: they stay where they are). */
    setFormation(id: string | null): void {
        const f = id ? FORMATIONS.find((x) => x.id === id) ?? null : null;
        if (f === this._formation) return;
        this._breakScene();
        if (!this._pool.length) this._pool = this._bodies.slice();
        this._formation = f;
        this._formationParams = f ? liveParams(f) : [];
        this._paramPhase = {};
        this._paramFocus = 0;
        if (f) this._cameraTarget = { x: 0, y: this._cameraTarget.y, z: 0 };
        this._productionChanged();
        this._renderFrame();
    }

    /** Next or previous formation; from none, ‹ goes to the first and › to the last. */
    stepFormation(dir: number): void {
        const n = FORMATIONS.length;
        const i = this._formation ? FORMATIONS.indexOf(this._formation) : -1;
        const next = i < 0 ? (dir < 0 ? 0 : n - 1) : (((i + dir) % n) + n) % n;
        this.setFormation(FORMATIONS[next].id);
    }

    setFormationParam(key: string, value: number): void {
        const p = this._param(key);
        if (!p) return;
        p.value = Math.max(p.def.min, Math.min(p.def.max, value));
        this._productionChanged();
    }

    private _param(key: string): LiveParam | undefined {
        return this._formationParams.find((x) => x.def.key === key) ?? this._conceptParams.find((x) => x.def.key === key);
    }

    /**
     * Bounce a parameter gently, or stop it: on, when its limits are still its whole range, they close
     * in around where it is (its `wander`), so a small swing makes a small change in the crowd.
     */
    setParamBouncing(key: string, on: boolean): void {
        const p = this._param(key);
        if (on && p && p.lo === p.def.min && p.hi === p.def.max) this._gentle(p);
        this.setParamMotion(key, on ? 'bounce' : 'still');
    }

    /** Close a parameter's limits in around its value, and slow it, for a gentle swing. */
    private _gentle(p: LiveParam): void {
        const span = (p.def.max - p.def.min) * (p.def.wander ?? 0.15);
        p.lo = Math.max(p.def.min, p.value - span);
        p.hi = Math.min(p.def.max, p.value + span);
        p.rate = Math.min(p.rate, 0.12);
    }

    /** How a parameter moves by itself: still, bounce, wrap, smooth or drift. */
    setParamMotion(key: string, motion: ParamMotion): void {
        const p = this._param(key);
        if (!p) return;
        const wasStill = p.motion === 'still';
        p.motion = motion;
        if (motion === 'smooth') p.phase = smoothPhaseFor(p);
        if (motion === 'drift') p.drift = Math.random() * 100;
        // A parameter that starts moving while the show has a locked beat joins it.
        if (wasStill && motion !== 'still' && this._beat.lock && this._beat.bpm) this._syncToBeat(p);
        this._productionChanged();
    }

    /** The limits a parameter moves between, kept inside its full range and in order. */
    setParamRange(key: string, lo: number, hi: number): void {
        const p = this._param(key);
        if (!p) return;
        const a = Math.max(p.def.min, Math.min(p.def.max, Math.min(lo, hi)));
        const b = Math.max(p.def.min, Math.min(p.def.max, Math.max(lo, hi)));
        p.lo = a;
        p.hi = b;
        p.value = Math.max(a, Math.min(b, p.value));
        if (p.motion === 'smooth') p.phase = smoothPhaseFor(p);
        this._productionChanged();
    }

    /** How fast a parameter moves: the fraction of the way between its limits it travels a second. */
    setParamRate(key: string, rate: number): void {
        const p = this._param(key);
        if (!p) return;
        p.rate = Math.max(0.005, Math.min(4, rate));
        this._productionChanged();
    }

    /** Hold a parameter still while the pointer has it (Electropaint stopped a slider you grabbed). */
    holdParam(key: string, held: boolean): void {
        const p = this._param(key);
        if (!p) return;
        p.held = held;
        if (!held && p.motion === 'smooth') p.phase = smoothPhaseFor(p);
    }

    /**
     * Set a parameter's speed from a beat: one full swing (low to high and back; one rise for wrap)
     * every `beatSeconds`, starting it moving if it was still. `downbeat` also puts the swing back at
     * its start, so it lands on the beat being tapped.
     */
    setParamBeat(key: string, beatSeconds: number, downbeat = true): void {
        const p = this._param(key);
        if (!p || !(beatSeconds > 0.05)) return;
        if (p.motion === 'still') p.motion = 'bounce';
        p.rate = Math.max(0.005, Math.min(4, (p.motion === 'wrap' || p.motion === 'drift' ? 1 : 2) / beatSeconds));
        if (downbeat) {
            p.value = p.lo;
            p.sense = 1;
            p.phase = 0;
        }
        this._productionChanged();
    }

    // ---- The show's beat: one tempo everything can lock to ----

    private _beat = { bpm: 0, origin: 0, lock: true };
    private _beatTaps: number[] = [];

    /** The show's tempo in beats a minute (0 before one is set), when its last downbeat was, and whether moving parameters follow it. */
    get beat(): { bpm: number; lock: boolean } {
        return { bpm: this._beat.bpm, lock: this._beat.lock };
    }

    /**
     * Tap the show's beat (the ; key, or a Tap button): after two taps or more, the tempo is the
     * average of the last few, and the last tap is a downbeat. A pause of two seconds starts again.
     */
    tapBeat(): void {
        const now = performance.now();
        const taps = this._beatTaps;
        if (taps.length && now - taps[taps.length - 1]! > 2000) taps.length = 0;
        taps.push(now);
        if (taps.length > 6) taps.shift();
        if (taps.length < 2) return;
        const beat = (taps[taps.length - 1]! - taps[0]!) / (taps.length - 1);
        this._via().setBeat(60000 / beat);
    }

    /** Set the show's tempo, with a downbeat now; locked, every moving parameter follows it. */
    setBeat(bpm: number): void {
        this._beat.bpm = Math.max(20, Math.min(300, bpm));
        this._beat.origin = performance.now();
        if (this._beat.lock) this._syncToBeat();
        this._productionChanged();
    }

    /** Whether moving parameters follow the show's beat. */
    setBeatLock(on: boolean): void {
        this._beat.lock = on;
        if (on && this._beat.bpm) this._syncToBeat();
        this._productionChanged();
    }

    /**
     * Each moving parameter to the beat: one swing every ¼, ½, 1, 2, 4, 8 or 16 beats, whichever is
     * nearest its own speed, all starting their swings on the downbeat together.
     */
    private _syncToBeat(only?: LiveParam): void {
        if (!this._beat.bpm) return;
        const beatLen = 60 / this._beat.bpm;
        for (const p of only ? [only] : [...this._formationParams, ...this._conceptParams]) {
            if (p.motion === 'still') continue;
            const period = (p.motion === 'wrap' || p.motion === 'drift' ? 1 : 2) / p.rate;
            const want = period / beatLen;
            const mult = [0.25, 0.5, 1, 2, 4, 8, 16].reduce((a, b) => (Math.abs(Math.log(b / want)) < Math.abs(Math.log(a / want)) ? b : a));
            this.setParamBeat(p.def.key, beatLen * mult, true);
        }
    }

    // ---- The namespace of values, and the rigs that modulate them ----

    /** What rigs have made of each value this frame: the value the show uses instead of its own. */
    private _mod = new Map<string, number>();
    /** Live inputs the page feeds in each frame: the music's analysis (music.energy, …). */
    private _inputs: Record<string, number> = {};
    private _rigs: Rig[] = RIGS.map((r) => ({ ...r, wires: r.wires.map((w) => ({ ...w })) }));
    private _rigWeights: Record<string, number> = {};
    /**
     * Where the show is in conceptual space: one moving parameter for each concept, from -2 (calmer,
     * straighter, drier) to 2 (more exciting, funkier, ringier). Like a formation's parameters they
     * can bounce, wrap, swing smoothly or drift, and lock to the beat.
     */
    private _conceptParams: LiveParam[] = liveParams({
        id: 'concepts', label: 'Concepts', about: '',
        params: CONCEPTS.map((c) => ({ key: c.id, label: c.more, min: -2, max: 2, step: 0.01, value: 0, about: c.about, wander: 0.25 })),
        place: () => ({ x: 0, z: 0, direction: 0, group: 0, reach: 0 }),
    });
    /** Each wire's eased output, for wires with `smooth`. */
    private _rigEased = new Map<string, number>();
    /** Each rig's weight as last used: its own, moved by the concepts. */
    private _rigEffective: Record<string, number> = {};

    /** A value as the show uses it: its own, or what the rigs have made of it. */
    private _eff(path: string, base: number): number {
        const m = this._mod.get(path);
        return m === undefined ? base : m;
    }

    /**
     * Every value the show has, by path, with its range: what Snap! programs, scripts, rigs and the
     * journal can read and write. `value` is as the show uses it now, rigs included; `base` is its own.
     */
    valuePaths(): { path: string; label: string; min: number; max: number; value: number; base: number; modulated: boolean }[] {
        const out: { path: string; label: string; min: number; max: number; value: number; base: number; modulated: boolean }[] = [];
        const add = (path: string, label: string, min: number, max: number, base: number) =>
            out.push({ path, label, min, max, base, value: this._eff(path, base), modulated: this._mod.has(path) });
        for (const p of this._formationParams) add(`formation.${p.def.key}`, p.def.label, p.def.min, p.def.max, p.value);
        for (const p of this._conceptParams) add(`concept.${p.def.key}`, p.def.label, p.def.min, p.def.max, p.value);
        add('show.speed', 'Dance speed', 0, 3, this._speedScale);
        add('show.glide', 'Glide', 0, 5, this._glideSeconds);
        add('show.trails.fade', 'Trails fade', 0, 0.5, this._trailFade);
        add('show.people', 'People', 1, MAX_DANCERS, this._bodies.length);
        add('camera.zoom', 'Camera distance', ZOOM_MIN, ZOOM_MAX, this.spin.zoom);
        add('camera.rotY', 'Camera around', 0, 360, this.spin.rotY);
        add('camera.rotX', 'Camera tilt', -89, 89, this.spin.rotX);
        for (const [k, v] of Object.entries(this.inputs())) out.push({ path: k, label: k, min: 0, max: 1, value: v, base: v, modulated: false });
        return out;
    }

    /** The sources rigs read: the music fed in, and the show's own beat. */
    inputs(): Record<string, number> {
        const v: Record<string, number> = { ...this._inputs };
        if (v['music.beatPhase'] !== undefined) {
            v['beat.phase'] = v['music.beatPhase'];
            v['beat.bar'] = v['music.barPhase'] ?? v['music.beatPhase'];
        } else if (this._beat.bpm) {
            const beats = ((performance.now() - this._beat.origin) / 1000) * (this._beat.bpm / 60);
            v['beat.phase'] = ((beats % 1) + 1) % 1;
            v['beat.bar'] = (((beats / 4) % 1) + 1) % 1;
        }
        return v;
    }

    getValue(path: string): number | undefined {
        const p = this.valuePaths().find((x) => x.path === path);
        return p?.value;
    }

    /** Write a value by its path (its own value; rigs still modulate it). */
    setValue(path: string, v: number): void {
        if (path.startsWith('formation.')) this.setFormationParam(path.slice(10), v);
        else if (path.startsWith('concept.')) this.setFormationParam(path.slice(8), v);
        else if (path === 'show.speed') this._speedScale = Math.max(0, Math.min(3, v));
        else if (path === 'show.glide') this.setGlide(v);
        else if (path === 'show.trails.fade') this.setTrails(this._trailMode === 'force', v);
        else if (path === 'show.people') void this.setCrowdSize(v);
        else if (path === 'camera.zoom') this.setCameraOrbit({ zoom: v });
        else if (path === 'camera.rotY') this.setCameraOrbit({ rotY: v });
        else if (path === 'camera.rotX') this.setCameraOrbit({ rotX: v });
        this._productionChanged();
    }

    /** The page feeds in live values each frame (the music's analysis); null clears them. */
    setInputs(v: Record<string, number> | null): void {
        this._inputs = v ?? {};
    }

    get rigs(): { id: string; label: string; about: string; weight: number; effective: number; wires: Rig['wires'] }[] {
        return this._rigs.map((r) => ({ id: r.id, label: r.label, about: r.about, weight: this._rigWeights[r.id] ?? 0, effective: this._rigEffective[r.id] ?? this._rigWeights[r.id] ?? 0, wires: r.wires }));
    }

    /** Fade a rig in or out: 0 is off, 1 is fully on (at once; crossfadeRigs fades). */
    setRigWeight(id: string, weight: number): void {
        this._rigWeights[id] = Math.max(0, Math.min(1, weight));
        delete this._rigFade[id];
        this._productionChanged();
    }

    /** Rigs on their way to new weights: from, to, start, seconds. */
    private _rigFade: Record<string, { from: number; to: number; start: number; seconds: number }> = {};

    /**
     * Crossfade to a set of rig weights over `seconds`, as a dance crossfades: rigs not named fade to
     * 0 when `exclusive`, else keep theirs. A song's mapping, a preset, or a step through conceptual space.
     */
    crossfadeRigs(weights: Record<string, number>, seconds = 2, exclusive = true): void {
        const now = performance.now();
        const ids = new Set([...Object.keys(weights), ...(exclusive ? this._rigs.map((r) => r.id) : [])]);
        for (const id of ids) {
            const to = Math.max(0, Math.min(1, weights[id] ?? 0));
            const from = this._rigWeights[id] ?? 0;
            if (Math.abs(to - from) < 1e-4) continue;
            this._rigFade[id] = { from, to, start: now, seconds: Math.max(0.01, seconds) };
        }
        this._productionChanged();
    }

    get concepts(): { id: string; more: string; less: string; about: string }[] {
        return CONCEPTS.map(({ id, more, less, about }) => ({ id, more, less, about }));
    }

    /** Half a step toward a concept (`steps` positive: more exciting; negative: calmer). */
    nudgeConcept(id: string, steps = 1): void {
        const p = this._param(id);
        if (!p || !this._conceptParams.includes(p)) return;
        this.setFormationParam(id, p.value + 0.5 * steps);
    }

    /** Each concept's position, motion and limits, for the panel. */
    get conceptState(): { key: string; more: string; less: string; about: string; value: number; motion: ParamMotion; bouncing: boolean; lo: number; hi: number; rate: number; min: number; max: number; step: number; label: string }[] {
        return this._conceptParams.map((p) => {
            const c = CONCEPTS.find((x) => x.id === p.def.key)!;
            return { ...p.def, key: p.def.key, more: c.more, less: c.less, about: c.about, value: p.value, motion: p.motion, bouncing: p.motion !== 'still', lo: p.lo, hi: p.hi, rate: p.rate };
        });
    }

    /** The weights now, or where they are fading to: what to keep as a song's mapping. */
    rigTargets(): Record<string, number> {
        const out: Record<string, number> = {};
        for (const r of this._rigs) out[r.id] = this._rigFade[r.id]?.to ?? this._rigWeights[r.id] ?? 0;
        return out;
    }

    /** Add a rig, or replace the one with its id (from Snap!, a script, a saved production). */
    defineRig(rig: Rig): void {
        const i = this._rigs.findIndex((r) => r.id === rig.id);
        if (i >= 0) this._rigs[i] = rig;
        else this._rigs.push(rig);
        this._productionChanged();
    }

    /** Each frame: run the rigs, layered in order, into what the show uses for each value. */
    private _tickRigs(dt: number): void {
        const now = performance.now();
        for (const [id, f] of Object.entries(this._rigFade)) {
            const u = Math.min(1, (now - f.start) / (f.seconds * 1000));
            const e = u * u * (3 - 2 * u);
            this._rigWeights[id] = f.from + (f.to - f.from) * e;
            if (u >= 1) { this._rigWeights[id] = f.to; delete this._rigFade[id]; }
        }
        this._mod.clear();
        bounceParams(this._conceptParams, dt * (this._paused ? 0 : 1));
        // Each rig's weight as the show uses it: its own, moved along each concept by where the show is.
        const eff: Record<string, number> = {};
        for (const r of this._rigs) {
            let w = this._rigWeights[r.id] ?? 0;
            for (const cp of this._conceptParams) w += cp.value * (CONCEPTS.find((c) => c.id === cp.def.key)?.toward[r.id] ?? 0);
            eff[r.id] = Math.max(0, Math.min(1, w));
        }
        this._rigEffective = eff;
        const moving = Object.keys(this._rigFade).length > 0 || this._conceptParams.some((cp) => cp.motion !== 'still');
        if (moving && now - this._lastProductionNotice > 100) {
            this._lastProductionNotice = now;
            this._productionChanged();
        }
        const conceptValues = this._conceptParams.filter((cp) => Math.abs(cp.value) > 1e-3);
        const active = this._rigs.filter((r) => eff[r.id]! > 0);
        if (!active.length && !conceptValues.length) return;
        const src = this.inputs();
        const paths = this.valuePaths();
        const bases = new Map(paths.map((p) => [p.path, p.base]));
        for (const cp of conceptValues) {
            for (const [path, frac] of Object.entries(CONCEPTS.find((c) => c.id === cp.def.key)?.values ?? {})) {
                const info = paths.find((x) => x.path === path);
                if (!info) continue;
                const now = this._mod.get(path) ?? info.base;
                this._mod.set(path, Math.max(info.min, Math.min(info.max, now + cp.value * frac * (info.max - info.min))));
            }
        }
        for (const rig of active) {
            const w = eff[rig.id]!;
            rig.wires.forEach((wire, wi) => {
                const base = bases.get(wire.to);
                if (base === undefined) return;
                const x = src[wire.from] ?? bases.get(wire.from);
                if (x === undefined) return;
                const [i0, i1] = wire.in ?? [0, 1];
                let out = wire.out[0] + (wire.out[1] - wire.out[0]) * shape(wire.curve, (x - i0) / (i1 - i0 || 1));
                if (wire.smooth && wire.smooth > 0) {
                    const key = `${rig.id}:${wi}`;
                    const prev = this._rigEased.get(key) ?? out;
                    out = prev + (out - prev) * (1 - Math.exp(-dt / wire.smooth));
                    this._rigEased.set(key, out);
                }
                const now = this._mod.get(wire.to) ?? base;
                const target = wire.mode === 'add' ? now + out : wire.mode === 'scale' ? now * out : out;
                this._mod.set(wire.to, now + (target - now) * w);
            });
        }
    }

    /** Back to how the formation started it: its first value, still, full range, first speed. */
    resetParam(key: string): void {
        const p = this._param(key);
        const f = this._formation;
        if (!p || !f) return;
        const fresh = liveParams(f).find((x) => x.def.key === key)!;
        Object.assign(p, { value: fresh.value, motion: fresh.motion, lo: fresh.lo, hi: fresh.hi, rate: fresh.rate, sense: 1 });
        this._productionChanged();
    }

    /** A parameter's recent values, oldest first, for its graph. */
    paramHistory(key: string): number[] {
        const p = this._param(key);
        return p ? paramHistory(p) : [];
    }

    get paramMotions(): { id: ParamMotion; label: string; about: string }[] {
        return PARAM_MOTIONS;
    }

    /**
     * Every smooth parameter swinging gently, or (when any already moves) all still. Gently: each
     * within a little of where it is, easing into its limits, slowly; parameters that reshuffle who
     * stands where (`jumpy`) are left as they are.
     */
    toggleBounceAll(): void {
        const any = this._formationParams.some((p) => p.motion !== 'still');
        for (const p of this._formationParams) {
            if (any) { this.setParamMotion(p.def.key, 'still'); continue; }
            if (p.def.jumpy) continue;
            this._gentle(p);
            this.setParamMotion(p.def.key, 'smooth');
        }
        this._productionChanged();
    }

    // ---- Trails: do not erase the picture, Electropaint's smear ----

    private _trailFade = 0.08;

    /** Trails on (the picture is faded instead of erased each frame) or off; fade 0 keeps everything. */
    setTrails(on: boolean, fade?: number): void {
        this._trailMode = on ? 'force' : 'auto';
        if (fade !== undefined) this._trailFade = Math.max(0, Math.min(1, fade));
        this._productionChanged();
        this._renderFrame();
    }

    focusParam(dir: number): void {
        const n = this._formationParams.length;
        if (!n) return;
        this._paramFocus = (((this._paramFocus + dir) % n) + n) % n;
        this._productionChanged();
    }

    /** Nudge the focused parameter by `steps` fortieths of its range. */
    nudgeParam(steps: number): void {
        const p = this._formationParams[this._paramFocus];
        if (!p) return;
        this.setFormationParam(p.def.key, p.value + ((p.def.max - p.def.min) / 40) * steps);
    }

    setGlide(seconds: number): void {
        this._glideSeconds = Math.max(0, Math.min(10, seconds));
        this._productionChanged();
    }

    /** Offset each dancer's place in the loop by its distance from the center. */
    setRipple(fraction: number): void {
        this._ripple = Math.max(0, Math.min(1, fraction));
        const lead = this._bodies[0]?.practices.find((p) => !p.stopWhenFaded);
        const base = lead?.elapsed ?? 0;
        const n = this._bodies.length;
        this._bodies.forEach((b, i) => {
            const reach = this._formation ? this._placeOf(i, n).reach : Math.hypot(b.x, b.z) / 20;
            for (const p of b.practices) if (!p.stopWhenFaded) p.elapsed = (base + reach * this._ripple) % 1;
        });
        this._productionChanged();
        this._renderFrame();
    }

    /** The dances a production uses: every skill except entrances and exits, loops first. */
    private _danceNames(): string[] {
        const names = this.skillNames.filter((n) => !/walkon|start|stop|censor/i.test(n));
        return names.sort((a, b) => Number(/loop/i.test(b)) - Number(/loop/i.test(a)) || a.localeCompare(b));
    }

    private _danceFor(i: number, at: Place, dances: string[], lead?: string | null): string | null {
        if (!dances.length) return null;
        const leadDance = lead ?? this.danceOf(this._selectedActor >= 0 ? this._selectedActor : 0) ?? dances[0];
        const k = Math.max(0, dances.indexOf(leadDance));
        switch (this._choreography) {
            case 'unison': return leadDance;
            case 'groups': return dances[(k + at.group) % dances.length];
            case 'alternate': return dances[(k + (i % 2)) % dances.length];
            case 'shuffle': return dances[Math.floor(Math.random() * dances.length)];
            case 'sequence': {
                const list = this._sequence.dances.length ? this._sequence.dances : [leadDance];
                const c = Math.max(1, Math.round(this._sequence.count));
                const off = Math.round(this._sequence.offset);
                let slot: number;
                if (this._sequence.rule === 'runs') slot = Math.floor((i + off) / c);
                else if (this._sequence.rule === 'bands') slot = Math.min(c - 1, Math.floor(at.reach * c)) + off;
                else slot = (((i + off) % c) + c) % c;
                return list[((slot % list.length) + list.length) % list.length];
            }
            default: return leadDance;
        }
    }

    /** Choose who dances what, and crossfade everyone into it. "As they are" changes nothing. */
    async setChoreography(id: ChoreographyId): Promise<void> {
        this._choreography = id;
        if (id === 'sequence' && !this._sequence.dances.length) {
            await this.setSequence({});
            return;
        }
        this._productionChanged();
        if (id === 'keep') return;
        const dances = this._danceNames();
        const lead = this.danceOf(this._selectedActor >= 0 ? this._selectedActor : 0);
        const n = this._bodies.length;
        const byDance = new Map<string, number[]>();
        for (let i = 0; i < n; i++) {
            const d = this._danceFor(i, this._formation ? this._placeOf(i, n) : { x: 0, z: 0, direction: 0, group: i % 4, reach: 0 }, dances, lead);
            if (!d || d === this.danceOf(i)) continue;
            const list = byDance.get(d) ?? [];
            list.push(i);
            byDance.set(d, list);
        }
        await Promise.all([...byDance].map(([d, list]) => this._crossfadeQuiet(d, list, 400)));
        this._dancesChanged();
        if (this._ripple > 0) this.setRipple(this._ripple);
    }

    /** Set the sequence choreography's dances, rule, count or offset, and deal them out again. */
    async setSequence(s: Partial<{ dances: string[]; rule: SequenceRule; count: number; offset: number }>): Promise<void> {
        if (s.dances) this._sequence.dances = s.dances.filter(Boolean);
        if (s.rule) this._sequence.rule = s.rule;
        if (s.count !== undefined) this._sequence.count = Math.max(1, Math.min(MAX_DANCERS, Math.round(s.count)));
        if (s.offset !== undefined) this._sequence.offset = Math.round(s.offset);
        if (!this._sequence.dances.length) {
            const dances = this._danceNames();
            const lead = this.danceOf(this._selectedActor >= 0 ? this._selectedActor : 0) ?? dances[0];
            const k = Math.max(0, dances.indexOf(lead));
            this._sequence.dances = [lead, dances[(k + 1) % dances.length]].filter(Boolean);
        }
        await this.setChoreography('sequence');
    }

    /** Every dance a production can use, for the host's lists. */
    get danceNames(): string[] {
        return this._danceNames();
    }

    stepChoreography(dir: number): void {
        const ids = CHOREOGRAPHIES.map((c) => c.id);
        const n = ids.length;
        const i = ids.indexOf(this._choreography);
        void this.setChoreography(ids[(((i + dir) % n) + n) % n]);
    }

    /** Everyone moves on to the next dance in the list, keeping the choreography's pattern. */
    async stepEveryoneDance(dir: number): Promise<void> {
        const dances = this._danceNames();
        if (!dances.length) return;
        const lead = this.danceOf(this._selectedActor >= 0 ? this._selectedActor : 0);
        const k = Math.max(0, dances.indexOf(lead ?? ''));
        const next = dances[(((k + dir) % dances.length) + dances.length) % dances.length];
        if (this._choreography === 'keep' || this._choreography === 'unison') {
            await this.crossfadeAnimation(next, -1, 400);
            return;
        }
        const n = this._bodies.length;
        const byDance = new Map<string, number[]>();
        this._bodies.forEach((_, i) => {
            const d = this._danceFor(i, this._formation ? this._placeOf(i, n) : { x: 0, z: 0, direction: 0, group: i % 4, reach: 0 }, dances, next);
            if (d) byDance.set(d, [...(byDance.get(d) ?? []), i]);
        });
        await Promise.all([...byDance].map(([d, list]) => this._crossfadeQuiet(d, list, 400)));
        this._dancesChanged();
    }

    /** The parameters as a formation reads them: values, and the speeds' integrated phases. */
    private _placeValues(): Record<string, number> {
        const v = paramValues(this._formationParams);
        for (const k of Object.keys(v)) v[k] = this._eff(`formation.${k}`, v[k]!);
        for (const [k, ph] of Object.entries(this._paramPhase)) v[`${k}Phase`] = ph;
        return v;
    }

    private _placeOf(i: number, n: number): Place {
        return this._formation!.place(i, n, this._placeValues(), this._formationClock);
    }

    /** Pull back far enough to see everyone, when closer than that. */
    private _fitCameraToCrowd(): void {
        if (!this._bodies.length) return;
        const t = this._cameraTarget;
        let radius = 0;
        for (const b of this._bodies) radius = Math.max(radius, Math.hypot(b.x - t.x, b.z - t.z));
        const halfFov = (MOO_SHOW_VERTICAL_FOV_DEG / 2) * Math.PI / 180;
        const fit = ((radius + 2) / Math.tan(halfFov)) * 10;
        if (fit > this.spin.zoom) {
            this.spin.zoom = Math.min(ZOOM_MAX, Math.ceil(fit));
            this._emitOrbitViewSync();
        }
    }

    /** Each frame: bounce the parameters, and ease every dancer toward its place. */
    private _tickProduction(timestamp: number): boolean {
        const last = this._lastProductionTick || timestamp;
        this._lastProductionTick = timestamp;
        const dt = Math.min(0.1, (timestamp - last) / 1000);
        this._pollGamepad(dt);
        const drove = this._tickDrive(dt * (this._paused ? 0 : 1));
        this._tickRigs(dt);
        const f = this._formation;
        if (!f || !this._bodies.length) return drove;
        const live = this._paused ? 0 : this._eff('show.speed', this._speedScale);
        this._formationClock += dt * live;
        const bounced = bounceParams(this._formationParams, dt * live);
        for (const lp of this._formationParams) {
            if (lp.def.rate) this._paramPhase[lp.def.key] = (this._paramPhase[lp.def.key] ?? 0) + lp.value * dt * live;
        }
        this._paramSampleClock += dt;
        while (this._paramSampleClock >= PARAM_SAMPLE_SECONDS) {
            this._paramSampleClock -= PARAM_SAMPLE_SECONDS;
            sampleParams(this._formationParams);
        }
        if (bounced && timestamp - this._lastProductionNotice > 100) {
            this._lastProductionNotice = timestamp;
            this._productionChanged();
        }
        const n = this._bodies.length;
        const p = this._placeValues();
        const glide = this._eff('show.glide', this._glideSeconds);
        const k = glide <= 0 ? 1 : 1 - Math.exp((-dt * 3) / glide);
        let moved = false;
        for (let i = 0; i < n; i++) {
            const b = this._bodies[i];
            const at = f.place(i, n, p, this._formationClock);
            const dx = at.x - b.x, dz = at.z - b.z;
            let dd = ((at.direction - b.direction) % 360 + 540) % 360 - 180;
            if (Math.abs(dx) + Math.abs(dz) + Math.abs(dd) < 1e-4) continue;
            b.x += dx * k;
            b.z += dz * k;
            b.direction += dd * k;
            moved = true;
        }
        return moved;
    }

    /**
     * A game controller, if one is plugged in. Left stick: the focused parameter (across) and the
     * number of dancers (up and down). Right stick: orbit and tilt. D-pad: formation (left, right)
     * and which parameter (up, down). A next dance, B everyone copies, X eyes, Y follow, bumpers
     * choreography, back bounces every parameter, start pauses, left stick press back to the stage.
     */
    private _pollGamepad(dt: number): void {
        const v = this._via();
        if (typeof navigator === 'undefined' || !navigator.getGamepads) return;
        const pad = [...navigator.getGamepads()].find((g) => g && g.connected);
        if (!pad) return;
        const dead = (v: number) => (Math.abs(v) < 0.18 ? 0 : v);
        const lx = dead(pad.axes[0] ?? 0), ly = dead(pad.axes[1] ?? 0);
        const rx = dead(pad.axes[2] ?? 0), ry = dead(pad.axes[3] ?? 0);
        if (lx) {
            const p = this._formationParams[this._paramFocus];
            if (p) v.setFormationParam(p.def.key, p.value + lx * (p.def.max - p.def.min) * 0.5 * dt);
        }
        if (ly) {
            this._gamepadCountCarry += -ly * ly * Math.sign(ly) * 60 * dt;
            const whole = Math.trunc(this._gamepadCountCarry);
            if (whole) {
                this._gamepadCountCarry -= whole;
                void v.setCrowdSize(Math.max(1, (this._growTarget ?? this._bodies.length) + whole));
            }
        }
        if (rx || ry) v.setCameraOrbit({ rotY: this.spin.rotY + rx * 120 * dt, rotX: this.spin.rotX + ry * 60 * dt });
        const pressed = (i: number) => {
            const now = !!pad.buttons[i]?.pressed;
            const was = this._gamepadButtons[i] ?? false;
            this._gamepadButtons[i] = now;
            return now && !was;
        };
        const one = this._selectedActor >= 0 ? this._selectedActor : 0;
        const mode = this._cameraMode;
        if (pressed(0)) void v.stepEveryoneDance(1);
        if (pressed(1)) { const d = this.danceOf(one); if (d) void v.crossfadeAnimation(d, -1, 500); }
        if (pressed(2)) v.setCameraMode(mode.kind === 'eyes' && mode.actor === one ? { kind: 'orbit' } : { kind: 'eyes', actor: one });
        if (pressed(3)) v.setCameraMode(mode.kind === 'follow' && mode.actor === one ? { kind: 'orbit' } : { kind: 'follow', actor: one });
        if (pressed(4)) v.stepChoreography(-1);
        if (pressed(5)) v.stepChoreography(1);
        if (pressed(8)) v.toggleBounceAll();
        if (pressed(9)) v.togglePause();
        if (pressed(10)) v.setCameraMode({ kind: 'orbit' });
        if (pressed(12)) v.focusParam(-1);
        if (pressed(13)) v.focusParam(1);
        if (pressed(14)) v.stepFormation(-1);
        if (pressed(15)) v.stepFormation(1);
    }

    // ---- One Sim's settings, or everyone's (actor -1): the land between the menus ----

    /** One Sim, or (with -1) the selected ones: everyone unless a set is selected. */
    private _targets(actor: number): Body[] {
        return actor >= 0 ? (this._bodies[actor] ? [this._bodies[actor]] : []) : this.selection.map((i) => this._bodies[i]);
    }

    /** How fast a Sim dances: 1 as authored. */
    actorTempo(actor: number): number {
        return this._bodies[actor]?.tempo ?? 1;
    }

    setActorTempo(actor: number, tempo: number): void {
        const t = Math.max(0, Math.min(4, tempo));
        for (const b of this._targets(actor)) {
            b.tempo = t;
            for (const p of b.practices) p.scale = t;
        }
        this._renderFrame();
    }

    /** Where a Sim is in its dance loop, 0 to 1. */
    actorPhase(actor: number): number {
        const p = this._bodies[actor]?.practices.find((x) => !x.stopWhenFaded);
        return p ? ((p.elapsed % 1) + 1) % 1 : 0;
    }

    /** Put a Sim (or everyone, in step) at a point in its dance loop. */
    setActorPhase(actor: number, phase: number): void {
        const f = ((phase % 1) + 1) % 1;
        for (const b of this._targets(actor)) for (const p of b.practices) if (!p.stopWhenFaded) p.elapsed = f;
        this._renderFrame();
    }

    /** Which way a Sim faces, in degrees. A formation sets this every frame while one is on. */
    setActorDirection(actor: number, degrees: number): void {
        for (const b of this._targets(actor)) b.direction = degrees;
        this._renderFrame();
    }

    /** Where a Sim stands. A formation sets this every frame while one is on. */
    setActorPosition(actor: number, x: number, z: number): void {
        const b = this._bodies[actor];
        if (!b) return;
        b.x = x;
        b.z = z;
        this._renderFrame();
    }

    /** How fast a Sim spins like a top, in degrees a frame (it slows by itself). */
    setActorSpin(actor: number, degreesPerFrame: number): void {
        for (const b of this._targets(actor)) b.spinVelocity = degreesPerFrame;
        this._renderFrame();
    }

    /** A Sim's size: 1 as made. */
    actorScale(actor: number): number {
        return this._bodies[actor]?.scale ?? 1;
    }

    setActorScale(actor: number, scale: number): void {
        const targets = this._targets(actor);
        for (const b of targets) if (b) b.scale = Math.max(0.05, Math.min(20, scale));
        this._renderFrame();
    }

    /** Spin a Sim (or everyone, with -1) like a top: degrees a frame, slowing as it goes. */
    kickSpin(actor: number, degreesPerFrame: number): void {
        const targets = this._targets(actor);
        for (const b of targets) if (b) b.spinVelocity += degreesPerFrame;
        this._renderFrame();
    }

    /**
     * Change a Sim's dance (or everyone's, with -1) by crossfading: the new animation fades in over
     * `ms` while the ones playing fade out and are dropped when silent.
     */
    async crossfadeAnimation(animName: string, actor: number, ms = 400): Promise<void> {
        await this._crossfadeQuiet(animName, actor >= 0 ? [actor] : this.selection, ms);
        this.hooks.onDancesChange?.();
        this._renderFrame();
    }

    /**
     * Crossfade Sims `targets` into `animName`, telling nobody and drawing nothing: a choreography
     * changes hundreds of Sims at once, then says so once (`_dancesChanged`).
     */
    private async _crossfadeQuiet(animName: string, targets: number[], ms = 400): Promise<void> {
        const ticks = Math.max(1, ms);
        await Promise.all(targets.map(async (i) => {
            const body = this._bodies[i];
            if (!body?.skeleton) return;
            const practice = await this.loader._loadAnimation(animName, body.skeleton);
            if (!practice) return;
            const now = this._animTime;
            // Fade out only what is still playing at full strength. Restarting the fade of a dance
            // already on its way out kept it from ever reaching silence, so sweeping across a pie's
            // dances piled up two dozen layers a Sim and dropped Stadium from 120 to 80 frames a
            // second. And keep at most two on their way out: the quietest go at once.
            for (const p of body.practices) if (!p.stopWhenFaded) p.fadeOut(now, ticks);
            const leaving = body.practices.filter((p) => p.stopWhenFaded).sort((x, y) => y.weight - x.weight);
            if (leaving.length > MAX_FADING_PRACTICES) {
                const drop = new Set(leaving.slice(MAX_FADING_PRACTICES));
                body.practices = body.practices.filter((p) => !drop.has(p));
            }
            practice.fadeIn(now, ticks, 1);
            practice.scale = body.tempo ?? 1;
            body.practices.push(practice);
        }));
    }

    private _dancesChanged(): void {
        this.hooks.onDancesChange?.();
        this._renderFrame();
    }

    /** The head of a Sim in the world: where it is, and which way it faces. */
    private _headInWorld(actor: number): { pos: Vec3; forward: Vec3; up: Vec3; scale: number } | null {
        const body = this._bodies[actor];
        if (!body?.skeleton) return null;
        const head = findBone(body.skeleton, 'HEAD');
        if (!head) return null;
        const s = body.scale || 1;
        const dir = ((body.direction || 0) + (body.spinOffset || 0)) * Math.PI / 180;
        const cosD = Math.cos(dir), sinD = Math.sin(dir);
        const turn = (v: Vec3): Vec3 => ({ x: v.x * cosD - v.z * sinD, y: v.y, z: v.x * sinD + v.z * cosD });
        // Tipped as a spinning top, then scaled about the feet: the world transform's order.
        let p: Vec3 = { x: head.worldPosition.x, y: head.worldPosition.y, z: head.worldPosition.z };
        if (body.top.active) p = applyTopTransform(p, body.top, this._cameraTarget.y);
        const wp = turn({ x: p.x * s, y: p.y * s, z: p.z * s });
        // The head bone's local +z is the way the face looks, and +x is up through the skull, as the
        // Sims' skeletons have them; without a rotation, the body's facing (+z).
        const f = head.worldRotation ? quatRotateVec3(head.worldRotation, { x: 0, y: 0, z: 1 }) : { x: 0, y: 0, z: 1 };
        const u = head.worldRotation ? quatRotateVec3(head.worldRotation, { x: 1, y: 0, z: 0 }) : { x: 0, y: 1, z: 0 };
        return { pos: { x: wp.x + body.x, y: wp.y, z: wp.z + body.z }, forward: turn(f), up: turn(u), scale: s };
    }

    /** Where the camera is and what it looks at, this frame. */
    private _cameraView(): { eye: Vec3; target: Vec3 } {
        const mode = this._cameraMode;
        if (mode.kind !== 'orbit') {
            const h = this._headInWorld(mode.actor);
            if (h) {
                const f = h.forward;
                const flat = Math.hypot(f.x, f.z) || 1;
                if (mode.kind === 'eyes') {
                    // The head bone sits at the base of the skull: the eyes are up the skull and just in
                    // front of the face, so the camera is not inside the head. Leaning moves it back
                    // and up, over the shoulder. It looks where the face looks, nodding with the dance.
                    const s = h.scale;
                    const u = h.up;
                    const fwd = (0.22 - this._eyeLean * 1.6) * s;
                    const upBy = (0.32 + this._eyeLean * 0.5) * s;
                    const eye = { x: h.pos.x + u.x * upBy + f.x * fwd, y: h.pos.y + u.y * upBy + f.y * fwd, z: h.pos.z + u.z * upBy + f.z * fwd };
                    return { eye, target: { x: eye.x + f.x * 6, y: eye.y + f.y * 6, z: eye.z + f.z * 6 } };
                }
                // Follow: behind and above, looking at the head, facing the way the Sim faces.
                const dist = this.spin.zoom / 25;
                const eye = { x: h.pos.x - (f.x / flat) * dist, y: h.pos.y + dist * 0.45, z: h.pos.z - (f.z / flat) * dist };
                return { eye, target: h.pos };
            }
            // The Sim it was on is gone (a new scene, fewer Sims): back to the stage, and say so.
            this._cameraMode = { kind: 'orbit' };
            this.hooks.onCameraModeChange?.(this._cameraMode);
        }
        const zoom = this._eff('camera.zoom', this.spin.zoom) / 10;
        const rotYRad = this._eff('camera.rotY', this.spin.rotY) * Math.PI / 180;
        const rotXRad = Math.max(-89, Math.min(89, this._eff('camera.rotX', this.spin.rotX))) * Math.PI / 180;
        const cosX = Math.cos(rotXRad);
        const t = this._cameraTarget;
        return {
            eye: { x: t.x + Math.sin(rotYRad) * cosX * zoom, y: t.y + Math.sin(rotXRad) * zoom, z: t.z + Math.cos(rotYRad) * cosX * zoom },
            target: t,
        };
    }

    async pick(screenX: number, screenY: number): Promise<number> {
        const renderer = await this._getRenderer();
        if (!renderer || this._bodies.length === 0) return -1;
        const rect = this.canvas.getBoundingClientRect();
        const localX = screenX - rect.left;
        const localY = screenY - rect.top;
        const scaleX = this.canvas.width / (rect.width || 1);
        const scaleY = this.canvas.height / (rect.height || 1);
        const bufferX = localX * scaleX;
        const bufferY = localY * scaleY;
        const { type, objectId } = await renderer.readObjectIdAt(bufferX, bufferY);
        if (type === ObjectIdType.CHARACTER || type === ObjectIdType.PLUMB_BOB) return objectId;
        return -1;
    }

    set speedScale(v: number) { this._speedScale = v; }
    get speedScale(): number { return this._speedScale; }

    togglePause(): void {
        this._paused = !this._paused;
        if (!this._paused) this._lastFrameTime = 0;
    }

    /** Advance one animation tick while paused (single-frame step). */
    stepFrame(ms = 33): void {
        this._paused = true;
        this._animTime += ms * this._speedScale;
        for (const body of this._bodies) {
            if (body.practices.length > 0 && body.skeleton) {
                this._applyAnimationTick(body, this._animTime);
            }
        }
        this._renderFrame();
    }

    start(): void {
        if (this._running) return;
        this._running = true;
        this._lastFrameTime = 0;
        this._rafId = requestAnimationFrame(this._loop);
    }

    stop(): void {
        this._running = false;
        if (this._rafId) cancelAnimationFrame(this._rafId);
        this._rafId = 0;
    }

    render(): void {
        this._renderFrame();
    }

    destroy(): void {
        this.stop();
        this._destroyBodyGpuScratch();
    }

    private _loop = (timestamp: number): void => {
        if (!this._running) return;
        let needsRender = this._tickProduction(timestamp);
        if (this._tickScramble()) needsRender = true;

        if (!this._paused) {
            if (this._lastFrameTime === 0) this._lastFrameTime = timestamp;
            const dt = timestamp - this._lastFrameTime;
            this._lastFrameTime = timestamp;
            this._animTime += dt * this._eff('show.speed', this._speedScale);

            for (const body of this._bodies) {
                if (body.practices.length > 0 && body.skeleton) {
                    this._applyAnimationTick(body, this._animTime);
                    needsRender = true;
                }
            }
        }

        if (this.spin.tickMomentum()) {
            if (this._bodies.length > 0) {
                this._bodies.forEach((b, i) => { if (this.isSelected(i)) b.spinOffset += this.spin.rotationVelocity; });
            } else {
                this.spin.rotY += this.spin.rotationVelocity;
                if (this.spin.rotY > 360) this.spin.rotY -= 360;
                if (this.spin.rotY < 0) this.spin.rotY += 360;
            }
            needsRender = true;
        }

        for (const b of this._bodies) {
            if (Math.abs(b.spinVelocity) > 0.001) {
                b.spinOffset += b.spinVelocity;
                b.spinVelocity *= 0.993;
                needsRender = true;
            }
        }

        const rv = this.spin.rotationVelocity;
        const saved = this.spin.rotationVelocity;
        for (let i = 0; i < this._bodies.length; i++) {
            if (this.isSelected(i)) {
                tickTopPhysics(this._bodies[i].top, rv);
            } else if (this._bodies[i].top.active) {
                tickTopPhysics(this._bodies[i].top, 0);
            }
        }
        this.spin.rotationVelocity = saved;

        const anyTopActive = this._bodies.some(b => b.top.active);
        if (anyTopActive) needsRender = true;

        if (this._keysHeld.up || this._keysHeld.down) {
            // The arrow keys zoom by a share of the distance too: about 1% a frame.
            this.spin.zoom = zoomBy(this.spin.zoom, this._keysHeld.down ? 0.011 : -0.011);
            this._emitOrbitViewSync();
            needsRender = true;
        }
        if (this._keysHeld.left || this._keysHeld.right) {
            const now = performance.now();
            const dir = this._keysHeld.left ? 1 : -1;
            const holdTime = this._keysHeld.left
                ? (now - this._keysHeld.leftStart) / 1000
                : (now - this._keysHeld.rightStart) / 1000;
            const speed = 0.5 + Math.min(holdTime * 5.0, 16.0);
            this.spin.rotationVelocity = dir * speed;
            needsRender = true;
        }

        this.sound.updateSpinSound(this.spin.rotationVelocity, this._bodies, this._selectedActor);

        this.hooks.onAnimationTick?.(this._animTime);
        if (needsRender) this._renderFrame();

        this._rafId = requestAnimationFrame(this._loop);
    };

    private _parseDebugSliceFromUrl(): number | null {
        const ds = new URLSearchParams(window.location.search).get('debugSlice');
        if (ds === null) return null;
        const m = parseInt(ds, 10);
        return m >= 0 && m <= MESH_FRAGMENT_DEBUG_MODE_MAX ? m : null;
    }

    private _effectiveDebugSlice(): number {
        return this._parseDebugSliceFromUrl() ?? 0;
    }

    private _emitOrbitViewSync(): void {
        this.hooks.onOrbitViewChange?.({
            rotY: this.spin.rotY,
            rotX: this.spin.rotX,
            zoom: this.spin.zoom,
        });
    }

    private _clearHover(): void {
        if (this._hoverActor === -1) return;
        this._hoverActor = -1;
        this.hooks.onHover?.(null);
        this.hooks.onHighlight?.(null);
    }

    private _applyActorHighlight(renderer: NonNullable<ResolvedRenderer>, bi: number): void {
        const h = this._hoverActor;
        if (h >= 0 && bi === h) {
            const t = (bi === this._selectedActor) ? this._selHi : this._hovHi;
            renderer.setHighlight(t.r, t.g, t.b, t.a);
        } else {
            renderer.setHighlight(0, 0, 0, 0);
        }
    }

    private _scheduleHoverPick(e: MouseEvent): void {
        const now = performance.now();
        if (now - this._lastHoverPickMs < 90) return;
        this._lastHoverPickMs = now;
        void this._updateHoverAtClient(e.clientX, e.clientY);
    }

    private _logPipelineFallbackOnce(key: string, message: string): void {
        if (this._pipelineFallbackKeys.has(key)) return;
        this._pipelineFallbackKeys.add(key);
        console.warn('[MooShowStage pipeline]', message);
    }

    private _destroyBodyGpuScratch(): void {
        for (const buf of this._boneTransformBuffers.values()) buf.destroy();
        this._boneTransformBuffers.clear();
        for (const buf of this._localPosesBuffers.values()) buf.destroy();
        this._localPosesBuffers.clear();
        for (const buf of this._prioritiesBuffers.values()) buf.destroy();
        this._prioritiesBuffers.clear();
        for (const byMesh of this._deformedOutputBuffers.values()) for (const buf of byMesh.values()) buf.destroy();
        this._deformedOutputBuffers.clear();
    }

    /** Body `bi`'s own buffer for its deformed copy of `mesh`, made or grown as needed. */
    /** Scratch for a character's packed bones on the WebGL path, grown as skeletons need. */
    private _glBones = new Float32Array(0);

    /** Hand GlRenderer one character's bones and placement; the binding to skin its meshes by, or null to deform them on the CPU. */
    private _beginGlSkinnedBody(renderer: GlRenderer, body: Body, cosD: number, sinD: number): GpuMeshBoneBindContext | null {
        const skeleton = body.skeleton!;
        const floats = skeleton.length * BONE_TRANSFORM_FLOATS;
        if (this._glBones.length < floats) this._glBones = new Float32Array(floats);
        packBoneTransforms(skeleton, this._glBones);
        if (!body.boneNameToIndex) {
            body.boneNameToIndex = new Map(skeleton.map((b, i) => [b.name, i]));
        }
        const pre = topPhysicsToPreRotation(body.top, this._cameraTarget.y);
        const ok = renderer.beginSkinnedBody(this._glBones, skeleton.length, {
            bodyRotCos: cosD,
            bodyRotSin: sinD,
            bodyX: body.x,
            bodyZ: body.z,
            preActive: pre.active,
            pivotY: pre.pivotY,
            preTransX: pre.transX,
            preTransZ: pre.transZ,
            preRotation: pre.rotation,
            scale: body.scale,
            vertexCount: 0,
        });
        if (!ok) return null;
        return {
            cacheKey: skeletonGpuBindingKey(skeleton, body.boneNameToIndex),
            boneNameToSkeletonIndex: body.boneNameToIndex,
        };
    }

    /**
     * A Sim's deformed-vertex buffer for its `slot`th body part (body, head, hands). Kept by slot, not
     * by mesh, so a Sim that changes costume (an outfit, or scramble suits every frame) reuses its
     * buffers, growing one only when a larger mesh needs it.
     */
    private _deformedOutputFor(renderer: VitaMooRenderer, bi: number, slot: number, mesh: MeshData, bind: GpuMeshBoneBindContext): GPUBuffer {
        let bySlot = this._deformedOutputBuffers.get(bi);
        if (!bySlot) {
            bySlot = new Map();
            this._deformedOutputBuffers.set(bi, bySlot);
        }
        const bytes = renderer.deformedOutputBytes(mesh, bind);
        let buf = bySlot.get(slot);
        if (!buf || buf.size < bytes) {
            buf?.destroy();
            buf = renderer.createDeformedOutputBuffer(bytes, `deformed-body${bi}:part${slot}`);
            bySlot.set(slot, buf);
        }
        return buf;
    }

    private _applyAnimationTick(body: Body, animTime: number): void {
        if (!body.skeleton || body.practices.length === 0) return;
        applyPractices(body.practices, body.skeleton, animTime);
        updateTransforms(body.skeleton);
    }

    private async _updateHoverAtClient(clientX: number, clientY: number): Promise<void> {
        const renderer = await this._getRenderer();
        if (!renderer || this._bodies.length === 0) return;
        const rect = this.canvas.getBoundingClientRect();
        const localX = clientX - rect.left;
        const localY = clientY - rect.top;
        const scaleX = this.canvas.width / (rect.width || 1);
        const scaleY = this.canvas.height / (rect.height || 1);
        const bufferX = localX * scaleX;
        const bufferY = localY * scaleY;
        const { type, objectId } = await renderer.readObjectIdAt(bufferX, bufferY);
        const picked =
            type === ObjectIdType.CHARACTER || type === ObjectIdType.PLUMB_BOB ? objectId : -1;
        if (picked === this._hoverActor) return;
        this._hoverActor = picked;
        this.hooks.onHover?.(picked >= 0 ? picked : null);
        this.hooks.onHighlight?.(picked >= 0 ? picked : null);
        this._renderFrame();
    }

    private async _renderFrame(): Promise<void> {
        const renderer = await this._getRenderer();
        if (!renderer) return;

        this._gpuCapsCache = renderer.getGpuCharacterPipelineCaps();
        this._gpuLimitsCache = renderer.getGpuLimits();
        for (const w of gpuStageFallbackWarnings(this._characterPipeline, this._gpuCapsCache)) {
            this._logPipelineFallbackOnce(w, w);
        }
        // One validation at a time: its tap buffers stay mapped until it has read them.
        const validateThisFrame = this._pipelineValidation.enabled && !this._validationPending &&
            (++this._validationFrameCounter % Math.max(1, this._pipelineValidation.everyNFrames)) === 0;
        const tapAnim = validateThisFrame && this._pipelineValidation.compareAnimation;
        const tapDeform = validateThisFrame && this._pipelineValidation.compareDeformation;
        const slice = this._effectiveDebugSlice();
        (renderer as RendererWithDebug).setDebugSlice(slice);

        const spinSpeed = Math.abs(this.spin.rotationVelocity);
        const anyActive = this._bodies.some(b => b.top.active);
        const useFadeTrail =
            this._trailMode === 'force' ||
            (this._trailMode === 'auto' && anyActive && spinSpeed > 1.0 && slice === 0);

        if (useFadeTrail) {
            const trailLength = this._trailMode === 'force'
                ? Math.max(0, this._eff('show.trails.fade', this._trailFade))
                : Math.max(0.08, 0.4 - spinSpeed * 0.02);
            renderer.fadeScreen(0, 0, 0, trailLength);
        } else {
            renderer.clear();
        }

        const view = this._cameraView();
        renderer.setCamera(MOO_SHOW_VERTICAL_FOV_DEG, this.canvas.width / this.canvas.height, 0.01, 800,
            view.eye.x, view.eye.y, view.eye.z,
            view.target.x, view.target.y, view.target.z);

        const deformBackend = effectivePipelineBackend(
            this._characterPipeline.deformation,
            this._gpuCapsCache.deformation,
        );
        const animBackend = effectivePipelineBackend(
            this._characterPipeline.animation,
            this._gpuCapsCache.animation,
        );

        type AnimWork = {
            bi: number;
            boneCount: number;
            hierarchyBuffer: GPUBuffer;
            depthOrderBuffer: GPUBuffer;
            depthOffsetsBuffer: GPUBuffer;
            depthLayerCount: number;
            localPosesBuffer: GPUBuffer;
            prioritiesBuffer: GPUBuffer;
            worldBuffer: GPUBuffer;
            practices: { cached: CachedSkillGpuData; params: PracticeGpuParams }[];
        };
        type GpuBodyWork = {
            bi: number;
            body: Body;
            bTop: Body['top'];
            cosD: number;
            sinD: number;
            boneGpuBuffer: GPUBuffer;
            meshBoneBind: GpuMeshBoneBindContext;
            gpuDeformedBuffers: (GPUBuffer | null)[];
        };

        const animWorks: AnimWork[] = [];
        const gpuBodyWorks: GpuBodyWork[] = [];
        const gpuDeformedByBody = new Map<number, (GPUBuffer | null)[]>();
        const gpuMeshBoneBindByBody = new Map<number, GpuMeshBoneBindContext>();

        if (deformBackend === 'gpu') {
            // Only a renderer with GPU compute (WebGPU) is asked for its device.
            const device = renderer.getDevice();
            const queue = renderer.getQueue();
            for (let bi = 0; bi < this._bodies.length; bi++) {
                const body = this._bodies[bi];
                if (!body.skeleton) continue;

                const bTop = body.top;
                const spinDeg = (body.direction || 0) + (body.spinOffset || 0);
                const bodyDir = spinDeg * Math.PI / 180;
                const cosD = Math.cos(bodyDir);
                const sinD = Math.sin(bodyDir);

                let btBuf = this._boneTransformBuffers.get(bi);
                if (!btBuf || btBuf.floatCount < body.skeleton.length * BONE_TRANSFORM_FLOATS) {
                    btBuf?.destroy();
                    btBuf = createBoneTransformBuffer(
                        body.skeleton.length,
                        `bones-body${bi}`,
                        this._gpuInstrumentation,
                    );
                    this._boneTransformBuffers.set(bi, btBuf);
                }

                const boneCount = body.skeleton.length;
                let boneGpuBuffer: GPUBuffer | null = null;
                const useGpuAnim = animBackend === 'gpu'
                    && body.practices.length > 0
                    && body.skeletonBoneData;

                if (useGpuAnim) {
                    const skillCache = renderer.getGpuSkillCache();
                    if (skillCache) {
                        if (!body.boneNameToIndex) {
                            const map = new Map<string, number>();
                            for (let i = 0; i < boneCount; i++) {
                                map.set(body.skeleton[i].name, i);
                            }
                            body.boneNameToIndex = map;
                        }
                        const boneNameToIndex = body.boneNameToIndex;

                        const gpuPractices: { cached: CachedSkillGpuData; params: PracticeGpuParams }[] = [];
                        let firstCached: CachedSkillGpuData | null = null;
                        for (const p of body.practices) {
                            if (!p.skill) continue;
                            const cached = skillCache.getOrCreate(p.skill, body.skeletonBoneData!, boneNameToIndex);
                            if (!firstCached) firstCached = cached;
                            gpuPractices.push({
                                cached,
                                params: {
                                    elapsed: p.elapsed,
                                    weight: p.weight,
                                    priority: p.priority,
                                    opaque: p.opaque,
                                    motionCount: cached.motionCount,
                                    boneCount,
                                    mixRootTranslation: p.mixRootTranslation,
                                    mixRootRotation: p.mixRootRotation,
                                },
                            });
                        }

                        if (gpuPractices.length > 0 && firstCached) {
                            gpuPractices.sort((a, b) => a.params.priority - b.params.priority);
                            const localBytes = boneCount * BONE_TRANSFORM_FLOATS * 4;
                            let localBuf = this._localPosesBuffers.get(bi);
                            if (!localBuf || localBuf.size < localBytes) {
                                localBuf?.destroy();
                                localBuf = device.createBuffer({
                                    label: `local-poses-${bi}`,
                                    size: Math.max(localBytes, 16),
                                    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
                                });
                                this._localPosesBuffers.set(bi, localBuf);
                            }

                            const priBytes = boneCount * 4;
                            let priBuf = this._prioritiesBuffers.get(bi);
                            if (!priBuf || priBuf.size < priBytes) {
                                priBuf?.destroy();
                                priBuf = device.createBuffer({
                                    label: `priorities-${bi}`,
                                    size: Math.max(priBytes, 16),
                                    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
                                });
                                this._prioritiesBuffers.set(bi, priBuf);
                            }

                            const gpuBuf = btBuf.ensureGpu(device, queue);
                            btBuf.gpuDidWrite();
                            boneGpuBuffer = gpuBuf;
                            animWorks.push({
                                bi,
                                boneCount,
                                hierarchyBuffer: firstCached.hierarchyBuffer,
                                depthOrderBuffer: firstCached.depthOrderBuffer,
                                depthOffsetsBuffer: firstCached.depthOffsetsBuffer,
                                depthLayerCount: firstCached.depthLayerCount,
                                localPosesBuffer: localBuf,
                                prioritiesBuffer: priBuf,
                                worldBuffer: gpuBuf,
                                practices: gpuPractices,
                            });
                        }
                    }
                }

                if (!boneGpuBuffer) {
                    packBoneTransforms(body.skeleton, btBuf.cpu);
                    btBuf.cpuDidWrite();
                    boneGpuBuffer = btBuf.ensureGpu(device, queue);
                }

                if (!body.boneNameToIndex) {
                    const map = new Map<string, number>();
                    for (let i = 0; i < boneCount; i++) {
                        map.set(body.skeleton[i].name, i);
                    }
                    body.boneNameToIndex = map;
                }
                const meshBoneBind: GpuMeshBoneBindContext = {
                    cacheKey: skeletonGpuBindingKey(body.skeleton, body.boneNameToIndex),
                    boneNameToSkeletonIndex: body.boneNameToIndex,
                };
                gpuMeshBoneBindByBody.set(bi, meshBoneBind);

                gpuBodyWorks.push({
                    bi,
                    body,
                    bTop,
                    cosD,
                    sinD,
                    boneGpuBuffer,
                    meshBoneBind,
                    gpuDeformedBuffers: [],
                });
            }

            if (gpuBodyWorks.length > 0) {
                const computeEncoder = renderer.createComputeEncoder();

                // Phase-batched animation pass:
                //   init all bodies -> apply layer N across all bodies -> propagate all.
                for (const work of animWorks) {
                    renderer.encodeMultiPracticeGpuInit(
                        computeEncoder,
                        work.hierarchyBuffer,
                        work.localPosesBuffer,
                        work.prioritiesBuffer,
                        work.boneCount,
                    );
                }

                let maxPracticeLayers = 0;
                for (const work of animWorks) {
                    if (work.practices.length > maxPracticeLayers) maxPracticeLayers = work.practices.length;
                }
                for (let layer = 0; layer < maxPracticeLayers; layer++) {
                    // Bucket by CachedSkillGpuData identity so bodies sharing
                    // a skill dispatch together, maximizing bind-group cache
                    // hits and GPU data-cache locality for keyframe buffers.
                    const buckets = new Map<CachedSkillGpuData, AnimWork[]>();
                    for (const work of animWorks) {
                        const practice = work.practices[layer];
                        if (!practice) continue;
                        let bucket = buckets.get(practice.cached);
                        if (!bucket) {
                            bucket = [];
                            buckets.set(practice.cached, bucket);
                        }
                        bucket.push(work);
                    }
                    for (const [cached, works] of buckets) {
                        for (const work of works) {
                            const practice = work.practices[layer]!;
                            renderer.encodeMultiPracticeGpuApply(
                                computeEncoder,
                                cached,
                                practice.params,
                                work.localPosesBuffer,
                                work.prioritiesBuffer,
                            );
                        }
                    }
                }

                for (const work of animWorks) {
                    renderer.encodeMultiPracticeGpuPropagate(
                        computeEncoder,
                        work.localPosesBuffer,
                        work.hierarchyBuffer,
                        work.depthOrderBuffer,
                        work.depthOffsetsBuffer,
                        work.worldBuffer,
                        work.boneCount,
                        work.depthLayerCount,
                    );
                }

                if (tapAnim) {
                    for (const work of gpuBodyWorks) {
                        const bytes = work.body.skeleton ? work.body.skeleton.length * BONE_TRANSFORM_FLOATS * 4 : 0;
                        if (bytes <= 0) continue;
                        const tap = renderer.getTapBuffer(`bones-${work.bi}`, bytes);
                        computeEncoder.copyBufferToBuffer(work.boneGpuBuffer, 0, tap, 0, bytes);
                    }
                }

                for (const work of gpuBodyWorks) {
                    try {
                        const pre = topPhysicsToPreRotation(work.bTop, this._cameraTarget.y);
                        let mi = 0;
                        for (const { mesh } of work.body.meshes) {
                            const wtp: WorldTransformParams = {
                                bodyRotCos: work.cosD,
                                bodyRotSin: work.sinD,
                                bodyX: work.body.x,
                                bodyZ: work.body.z,
                                preActive: pre.active,
                                pivotY: pre.pivotY,
                                preTransX: pre.transX,
                                preTransZ: pre.transZ,
                                preRotation: pre.rotation,
                                scale: work.body.scale,
                                vertexCount: mesh.vertices.length,
                            };
                            // One dispatch deforms and places the mesh; validation taps the
                            // skeleton-space result in between, so it places it after.
                            const deformedBuf = renderer.encodeDeformMeshGpu(
                                computeEncoder,
                                mesh,
                                work.boneGpuBuffer,
                                work.meshBoneBind,
                                this._deformedOutputFor(renderer, work.bi, mi, mesh, work.meshBoneBind),
                                tapDeform ? undefined : wtp,
                            );
                            work.gpuDeformedBuffers.push(deformedBuf);

                            if (tapDeform && deformedBuf) {
                                const bytes = mesh.vertices.length * DEFORMED_VERTEX_FLOATS * 4;
                                const tap = renderer.getTapBuffer(`deform-${work.bi}-${mi}`, bytes);
                                computeEncoder.copyBufferToBuffer(deformedBuf, 0, tap, 0, bytes);
                                renderer.encodeWorldTransformGpu(computeEncoder, deformedBuf, wtp);
                            }
                            mi++;
                        }
                    } catch (e) {
                        console.warn(`[stage] GPU deform encode failed: body ${work.bi}`, e);
                    }
                    gpuDeformedByBody.set(work.bi, work.gpuDeformedBuffers);
                }

                try {
                    renderer.submitComputeEncoder(computeEncoder);
                } catch (e) {
                    console.warn('[stage] GPU compute submit failed — bodies may fall back to CPU', e);
                }
            }
        }

        for (let bi = 0; bi < this._bodies.length; bi++) {
            this._applyActorHighlight(renderer, bi);
            const body = this._bodies[bi];
            const bTop = body.top;
            const spinDeg = (body.direction || 0) + (body.spinOffset || 0);
            const bodyDir = spinDeg * Math.PI / 180;
            const cosD = Math.cos(bodyDir);
            const sinD = Math.sin(bodyDir);
            const gpuDeformedBuffers = gpuDeformedByBody.get(bi) ?? [];
            const gpuMeshBoneBind = gpuMeshBoneBindByBody.get(bi);
            // WebGL skins in its vertex shader: the bones once a character, then each mesh from
            // vertex data it keeps (any mesh it cannot take is deformed below, on the CPU).
            const glRenderer = renderer instanceof GlRenderer ? renderer : null;
            const glSkin = glRenderer && body.skeleton
                ? this._beginGlSkinnedBody(glRenderer, body, cosD, sinD)
                : null;

            let meshIndex = 0;
            for (const { mesh, boneMap, texture } of body.meshes) {
                try {
                    const gpuDeformedBuffer = gpuDeformedBuffers[meshIndex] ?? null;
                    const id = { type: ObjectIdType.CHARACTER, objectId: bi, subObjectId: meshIndex };
                    if (gpuDeformedBuffer && gpuMeshBoneBind) {
                        renderer.drawMeshFromGpuDeformed(mesh, gpuDeformedBuffer, texture || null, id, gpuMeshBoneBind);
                    } else if (glRenderer && glSkin && glRenderer.drawSkinnedMesh(mesh, glSkin.boneNameToSkeletonIndex, glSkin.cacheKey, texture || null, id)) {
                        // drawn by the vertex shader
                    } else {
                        let verts: any[];
                        let norms: any[];
                        if (body.skeleton) {
                            const deformed = deformMesh(mesh, body.skeleton, boneMap, { verbose: this._verbose });
                            verts = deformed.vertices;
                            norms = deformed.normals;
                        } else {
                            verts = mesh.vertices;
                            norms = mesh.normals;
                        }

                        if (bTop.active) {
                            verts = verts.map((v: any) => applyTopTransform(v, bTop, this._cameraTarget.y));
                            norms = norms.map((v: any) => applyTopRotation(v, bTop));
                        }

                        const s = body.scale;
                        if (s !== 1) {
                            verts = verts.map((v: any) => v ? { x: v.x * s, y: v.y * s, z: v.z * s } : v);
                        }

                        if (body.x !== 0 || body.z !== 0 || bodyDir !== 0) {
                            verts = verts.map((v: any) => {
                                if (!v) return v;
                                const rx = v.x * cosD - v.z * sinD;
                                const rz = v.x * sinD + v.z * cosD;
                                return { x: rx + body.x, y: v.y, z: rz + body.z };
                            });
                            if (bodyDir !== 0) {
                                norms = norms.map((v: any) => {
                                    if (!v) return v;
                                    return { x: v.x * cosD - v.z * sinD, y: v.y, z: v.x * sinD + v.z * cosD };
                                });
                            }
                        }

                        renderer.drawMesh(mesh, verts, norms, texture || null, {
                            type: ObjectIdType.CHARACTER,
                            objectId: bi,
                            subObjectId: meshIndex,
                        });
                    }
                } catch (e) {
                    console.warn(`[stage] mesh draw failed: body ${bi} mesh ${meshIndex}`, mesh?.name, e);
                }
                meshIndex++;
            }
        }

        // The CPU reference is taken now, on the frame the GPU computed; the GPU's results are read
        // back after the frame is submitted, since reading waits on the GPU and later frames move
        // the skeletons on meanwhile.
        let validation: (() => Promise<void>) | null = null;
        if (tapAnim || tapDeform) {
            const refs = this._bodies.map((body) => {
                if (!body.skeleton) return null;
                const bones = body.skeleton.map((b) => ({
                    name: b.name,
                    worldPosition: { ...b.worldPosition },
                    worldRotation: { ...b.worldRotation },
                }));
                const deformed = tapDeform
                    ? body.meshes.map(({ mesh, boneMap }) => ({ mesh, ...deformMesh(mesh, body.skeleton!, boneMap, { verbose: false }) }))
                    : [];
                return { bones, deformed };
            });
            validation = () => this._compareValidationTaps(renderer, refs, tapAnim, tapDeform);
        }

        if (this._bodies.length > 0) {
            renderer.setHighlight(0, 0, 0, 0);
            const now = performance.now();
            // Plumb-bob spin is wall-clock UI (Sims-style diamond keeps rotating); pause only freezes sim bob.
            const plumbRot = now * 0.001 * Math.PI;
            const bob = this._paused ? 0 : Math.sin(now * 0.002) * 0.12;
            const RISE_MS = 120;
            const THROB_MS = 220;
            const THROB_AMP = 0.18;
            const riseT = this._plumbBobSelectionTime
                ? Math.min(1, (now - this._plumbBobSelectionTime) / RISE_MS)
                : 1;
            const riseFactor = 1 - (1 - riseT) * (1 - riseT);
            const throbElapsed = now - this._plumbBobThrobStart;
            const throbScale = throbElapsed < THROB_MS
                ? 1 + THROB_AMP * Math.sin((throbElapsed / THROB_MS) * Math.PI)
                : 1;
            const basePlumbSize = 0.18;
            const indicesToDraw = this.selection;

            const drawPlumbBob = (bi: number, body: Body) => {
                if (!body.skeleton) return;
                // Looking out of this Sim's eyes, its own plumb bob would hang in front of them.
                if (this._cameraMode.kind === 'eyes' && this._cameraMode.actor === bi) return;
                const headBone = findBone(body.skeleton, 'HEAD');
                if (!headBone) return;
                const bTop = body.top;
                const sd = (body.direction || 0) + (body.spinOffset || 0);
                const dir = sd * Math.PI / 180;
                const cosD = Math.cos(dir), sinD = Math.sin(dir);
                // The head where the body is drawn: tipped as a spinning top, then scaled about the
                // feet, in the world transform's order, so a giant's plumb bob stays over her head.
                let hx = headBone.worldPosition.x, hy = headBone.worldPosition.y, hz = headBone.worldPosition.z;
                if (bTop.active) {
                    const t = applyTopTransform({ x: hx, y: hy, z: hz }, bTop, this._cameraTarget.y);
                    hx = t.x; hy = t.y; hz = t.z;
                }
                const s = body.scale || 1;
                hx *= s; hy *= s; hz *= s;
                const rx = hx * cosD - hz * sinD;
                const rz = hx * sinD + hz * cosD;
                const isSelected = bi === this._selectedActor;
                const yOffset = (1.5 + bob) * (isSelected ? riseFactor : 1);
                const size = basePlumbSize * (isSelected ? throbScale : 1);
                const c = this._plumbBobColor;
                // Diamond verts are world-up Y; only plumbRot (Y spin) applies. headBone.worldRotation inverse
                // is for bone-local meshes and tipped the bob 90°.
                renderer.drawDiamond(
                    rx + body.x, hy + yOffset, rz + body.z, size, plumbRot, c.r, c.g, c.b, 0.9,
                    { type: ObjectIdType.PLUMB_BOB, objectId: bi },
                );
                this.hooks.onPlumbBobChange?.(bi, true);
            };

            for (const bi of indicesToDraw) {
                drawPlumbBob(bi, this._bodies[bi]);
            }
        }

        renderer.endFrame();

        if (validation) {
            this._validationPending = true;
            try {
                await validation();
            } finally {
                this._validationPending = false;
            }
        }
    }

    private _validationPending = false;

    /** Read back one validation frame's GPU taps and compare them with the CPU reference taken on that frame. */
    private async _compareValidationTaps(
        renderer: VitaMooRenderer,
        refs: ReadonlyArray<{
            bones: { worldPosition: Vec3; worldRotation: { x: number; y: number; z: number; w: number } }[];
            deformed: { mesh: MeshData; vertices: Vec3[]; normals: Vec3[] }[];
        } | null>,
        tapAnim: boolean,
        tapDeform: boolean,
    ): Promise<void> {
        this._lastValidation.frame = this._validationFrameCounter;
        this._lastValidation.anim = null;
        this._lastValidation.deform = null;
        const structured: ValidationSnapshot = {
            frame: this._validationFrameCounter,
            animation: [],
            deformation: [],
        };
        this._lastValidationStructured = structured;
        const shouldThrow = this._pipelineValidation.throwOnMismatch;

        for (let bi = 0; bi < refs.length; bi++) {
            const ref = refs[bi];
            if (!ref) continue;

            if (tapAnim) {
                const gpuData = await renderer.readbackTap(`bones-${bi}`);
                if (gpuData) {
                    const cmp = compareBoneTransforms(ref.bones, gpuData, this._pipelineValidation.maxAbsError);
                    const msg = cmp.posExceedCount > 0 || cmp.rotExceedCount > 0
                        ? `body${bi}: pos ${cmp.posExceedCount}/${cmp.boneCount} rot ${cmp.rotExceedCount}/${cmp.boneCount} maxP=${cmp.posMaxErr.toExponential(2)} maxR=${cmp.rotMaxErr.toExponential(2)}`
                        : `body${bi}: OK maxP=${cmp.posMaxErr.toExponential(2)} maxR=${cmp.rotMaxErr.toExponential(2)}`;
                    this._lastValidation.anim = msg;
                    const animOk = cmp.posExceedCount === 0 && cmp.rotExceedCount === 0;
                    structured.animation.push({
                        bodyIndex: bi,
                        boneCount: cmp.boneCount,
                        posMaxErr: cmp.posMaxErr,
                        rotMaxErr: cmp.rotMaxErr,
                        posExceedCount: cmp.posExceedCount,
                        rotExceedCount: cmp.rotExceedCount,
                        ok: animOk,
                    });
                    if (!animOk) {
                        console.warn(`[tap:anim] ${msg}`);
                        if (shouldThrow) throw new Error(`[tap:anim] ${msg}`);
                    } else if (this._verbose) {
                        console.log(`[tap:anim] ${msg}`);
                    }
                }
            }

            if (tapDeform) {
                let mi = 0;
                for (const deformed of ref.deformed) {
                    const mesh = deformed.mesh;
                    const gpuData = await renderer.readbackTap(`deform-${bi}-${mi}`);
                    if (gpuData) {
                        const cmp = compareDeformedVertices(deformed.vertices, deformed.normals, gpuData, this._pipelineValidation.maxAbsError);
                        const msg = cmp.posExceedCount > 0 || cmp.normExceedCount > 0
                            ? `body${bi}/${mesh.name}: pos ${cmp.posExceedCount}/${cmp.vertexCount} norm ${cmp.normExceedCount}/${cmp.vertexCount} maxP=${cmp.posMaxErr.toExponential(2)} maxN=${cmp.normMaxErr.toExponential(2)}`
                            : `body${bi}/${mesh.name}: OK maxP=${cmp.posMaxErr.toExponential(2)} maxN=${cmp.normMaxErr.toExponential(2)}`;
                        this._lastValidation.deform = msg;
                        const deformOk = cmp.posExceedCount === 0 && cmp.normExceedCount === 0;
                        structured.deformation.push({
                            bodyIndex: bi,
                            meshIndex: mi,
                            meshName: mesh.name,
                            vertexCount: cmp.vertexCount,
                            posMaxErr: cmp.posMaxErr,
                            normMaxErr: cmp.normMaxErr,
                            posExceedCount: cmp.posExceedCount,
                            normExceedCount: cmp.normExceedCount,
                            ok: deformOk,
                        });
                        if (!deformOk) {
                            console.warn(`[tap:deform] ${msg}`);
                            if (shouldThrow) throw new Error(`[tap:deform] ${msg}`);
                        } else if (this._verbose) {
                            console.log(`[tap:deform] ${msg}`);
                        }
                    }
                    mi++;
                }
            }
        }
    }

    private _computeCameraTarget(skeleton: any[] | null): void {
        if (!skeleton || skeleton.length === 0) {
            this._cameraTarget = { x: 0, y: 2.5, z: 0 };
            return;
        }
        let minY = Infinity, maxY = -Infinity;
        for (const bone of skeleton) {
            const y = bone.worldPosition.y;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
        }
        this._cameraTarget = { x: 0, y: (minY + maxY) / 2, z: 0 };
    }

    private _bindCanvasEvents(): void {
        const c = this.canvas;
        c.addEventListener('contextmenu', e => e.preventDefault());
        c.style.cursor = 'grab';

        c.addEventListener('mousedown', async (e: MouseEvent) => {
            this.sound.ensureAudio();
            const menus = this._menusOn();
            if (menus && e.button === 2) {
                e.preventDefault();
                const actor = await this.pick(e.clientX, e.clientY);
                this.hooks.onMenu!({ actor, clientX: e.clientX, clientY: e.clientY });
                return;
            }
            // Shift and the left button pans the view across the screen; a Shift-click that does not
            // move adds the Sim under it to the selection or takes it out, when the button comes up.
            if (e.button === 0 && e.shiftKey) {
                this._pan = { x: e.clientX, y: e.clientY, moved: false };
                c.style.cursor = 'move';
                e.preventDefault();
                return;
            }
            // With menus on the right button, the middle button orbits, as the right one did; so does
            // Alt with the left button, for a mouse or trackpad without a middle button.
            this.spin.startDrag(e.clientX, e.clientY, (menus && e.button === 1) || (e.button === 0 && e.altKey) ? 2 : e.button, false);
            c.style.cursor = 'grabbing';

            if (e.button === 0 && this._bodies.length > 0) {
                const renderer = await this._getRenderer();
                if (renderer) {
                    const rect = this.canvas.getBoundingClientRect();
                    const localX = e.clientX - rect.left;
                    const localY = e.clientY - rect.top;
                    const scaleX = this.canvas.width / (rect.width || 1);
                    const scaleY = this.canvas.height / (rect.height || 1);
                    const bufferX = localX * scaleX;
                    const bufferY = localY * scaleY;
                    const { type, objectId, subObjectId } = await renderer.readObjectIdAt(bufferX, bufferY);
                    const picked = (type === ObjectIdType.CHARACTER || type === ObjectIdType.PLUMB_BOB) ? objectId : -1;
                    if (this._verbose) {
                        console.log('[stage] pick', {
                            type,
                            objectId,
                            subObjectId,
                            picked,
                            character: ObjectIdType.CHARACTER,
                            plumbBob: ObjectIdType.PLUMB_BOB,
                            action: picked >= 0 ? 'selectActor' : (this._bodies.length > 1 ? 'clearSelection' : 'miss'),
                        });
                        if (_stagePickLogCount < DEBUG_STAGE_PICK_LOGS) {
                            _stagePickLogCount++;
                            console.log('[stage] mousedown pick detail', {
                                rectW: rect.width, rectH: rect.height,
                                canvasW: this.canvas.width, canvasH: this.canvas.height,
                                localX, localY, scaleX, scaleY, bufferX, bufferY,
                            });
                        }
                    }
                    const v = this._via();
                    if (picked >= 0 && (e.shiftKey || e.ctrlKey || e.metaKey)) {
                        // Shift- or Ctrl-click adds a Sim to the selection or takes it out.
                        v.toggleSelected(picked);
                    } else if (this._slideActor >= 0) {
                        // Put the slid Sims down where they are, as one recorded change.
                        const movers = this.isSelected(this._slideActor) ? this.selection : [this._slideActor];
                        this.stopSlide();
                        for (const i of movers) { const b = this._bodies[i]; if (b) v.setActorPosition(i, b.x, b.z); }
                    } else if (picked >= 0) {
                        v.selectActor(picked);
                        this.hooks.onPick?.(picked, e.clientX, e.clientY);
                    } else if (this._bodies.length > 1 && !(e.shiftKey || e.ctrlKey || e.metaKey)) {
                        v.selectAll();
                    }
                } else if (this._bodies.length > 1) {
                    this.selectActor(-1);
                }
            }
            e.preventDefault();
        });

        c.addEventListener('mousemove', (e: MouseEvent) => {
            if (this._slideActor >= 0) {
                this._slideTo(e.clientX, e.clientY);
                return;
            }
            if (this.spin.isDragging) return;
            if (this._bodies.length === 0) return;
            this._scheduleHoverPick(e);
        });

        c.addEventListener('mouseleave', () => {
            if (this._hoverActor === -1) return;
            this._clearHover();
            this._renderFrame();
        });

        window.addEventListener('mousemove', (e: MouseEvent) => {
            if (this._pan) {
                const dx = e.clientX - this._pan.x, dy = e.clientY - this._pan.y;
                if (Math.abs(dx) + Math.abs(dy) > 3) this._pan.moved = true;
                if (this._pan.moved) {
                    this._pan.x = e.clientX;
                    this._pan.y = e.clientY;
                    this.panScreen(dx, dy);
                }
                return;
            }
            if (!this.spin.isDragging) return;
            const { spinDelta, zoomDelta, tiltDelta, isOrbit } = this.spin.drag(e.clientX, e.clientY);

            if (this._bodies.length > 0 && !isOrbit) {
                this._bodies.forEach((b, i) => { if (this.isSelected(i)) b.spinOffset += spinDelta; });
            } else {
                this.spin.rotY += spinDelta;
                if (this.spin.rotY > 360) this.spin.rotY -= 360;
                if (this.spin.rotY < 0) this.spin.rotY += 360;
            }

            // Dragging zooms by a share of the distance, as the wheel does.
            this.spin.zoom = zoomBy(this.spin.zoom, zoomDelta / 140);
            this.spin.rotX = Math.max(-89, Math.min(89, this.spin.rotX + tiltDelta));
            this._emitOrbitViewSync();
            this._renderFrame();
        });

        window.addEventListener('mouseup', (e: MouseEvent) => {
            const pan = this._pan;
            this._pan = null;
            if (pan && !pan.moved) void this.pick(e.clientX, e.clientY).then((i) => { if (i >= 0) this._via().toggleSelected(i); });
            this.spin.endDrag();
            c.style.cursor = 'grab';
        });

        c.addEventListener('wheel', (e: WheelEvent) => {
            e.preventDefault();
            this.spin.applyWheel(e.deltaY, e.deltaMode, e.ctrlKey);
            this._emitOrbitViewSync();
            this._renderFrame();
        }, { passive: false });

        // The canvas's size can change without the window's: a page that mounts the show may
        // resize its box (Snap! with VitaMoo's bar), and the side panel opens and closes. So watch
        // the canvas itself, and keep its pixels and the viewport to its size, or the dancers
        // stretch.
        const fit = () => {
            const w = c.clientWidth, h = c.clientHeight;
            if (!w || !h || (c.width === w && c.height === h)) return;
            c.width = w;
            c.height = h;
            if (this._renderer && !(this._renderer instanceof Promise)) {
                this._renderer.setViewport(0, 0, c.width, c.height);
            }
            this._renderFrame();
        };
        if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fit).observe(c);
        else window.addEventListener('resize', fit);

        c.tabIndex = 0;
        c.addEventListener('mouseenter', () => c.focus());

        const isInputFocused = () => {
            const tag = document.activeElement?.tagName;
            return tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA';
        };

        window.addEventListener('keydown', (e: KeyboardEvent) => {
            // An open pie menu takes its keys first (Escape cancels it, arrows step it).
            if (e.defaultPrevented || isInputFocused()) return;
            // A focused button or tab takes Space and Enter for itself (the sidebar's ‹ › steppers
            // repeat on them); every other key still reaches the stage, so a performer can keep a
            // button focused and play the stage from the keyboard.
            const focusTag = document.activeElement?.tagName;
            if ((e.key === ' ' || e.key === 'Enter') && (focusTag === 'BUTTON' || focusTag === 'SUMMARY')) return;

            if (!e.ctrlKey && !e.metaKey && !e.altKey && this._performanceKey(e)) {
                e.preventDefault();
                return;
            }

            if (!e.ctrlKey && !e.metaKey && !e.altKey) {
                const sliderVal = SPEED_KEY_SLIDER[e.key];
                if (sliderVal !== undefined) {
                    this._paused = false;
                    this.speedScale = sliderVal / 100;
                    this._lastFrameTime = 0;
                    this.hooks.onKeyAction?.('setSpeed', sliderVal);
                    e.preventDefault();
                    this._renderFrame();
                    return;
                }
            }

            if (
                (e.key === '0' || e.key === 'z' || e.key === 'Z') &&
                !e.ctrlKey &&
                !e.metaKey &&
                !e.altKey
            ) {
                this.togglePause();
                this.hooks.onKeyAction?.('togglePause');
                e.preventDefault();
                return;
            }

            if (e.key === ' ') {
                this.sound.ensureAudio();
                if (this._bodies.length > 0) {
                    if (Math.abs(this.spin.rotationVelocity) > 0.01 &&
                        this._selectedActor >= 0 && this._selectedActor < this._bodies.length) {
                        this._bodies[this._selectedActor].spinVelocity = this.spin.rotationVelocity;
                        this.spin.rotationVelocity = 0;
                    }
                    // All persons has no eyes to look out of: through someone's eyes, step person to person.
                    const minIdx = this._bodies.length > 1 && this._cameraMode.kind === 'orbit' ? -1 : 0;
                    const dir = e.shiftKey ? -1 : 1;
                    let idx = this._selectedActor + dir;
                    if (idx >= this._bodies.length) idx = minIdx;
                    if (idx < minIdx) idx = this._bodies.length - 1;
                    this._via().selectActor(idx);
                }
                e.preventDefault();
            }

            if (e.key === 'n') { this.hooks.onKeyAction?.('stepSceneNext'); e.preventDefault(); }
            if (e.key === 'p') { this.hooks.onKeyAction?.('stepScenePrev'); e.preventDefault(); }
            if (e.key === 'a') { this.hooks.onKeyAction?.('stepActorPrev'); e.preventDefault(); }
            if (e.key === 'd') { this.hooks.onKeyAction?.('stepActorNext'); e.preventDefault(); }
            if (e.key === 'w') { this.hooks.onKeyAction?.('stepCharacterPrev'); e.preventDefault(); }
            if (e.key === 's') { this.hooks.onKeyAction?.('stepCharacterNext'); e.preventDefault(); }
            if (e.key === 'q') { this.hooks.onKeyAction?.('stepAnimationPrev'); e.preventDefault(); }
            if (e.key === 'e') { this.hooks.onKeyAction?.('stepAnimationNext'); e.preventDefault(); }

            if (e.key === 'ArrowUp') { this._keysHeld.up = true; e.preventDefault(); }
            if (e.key === 'ArrowDown') { this._keysHeld.down = true; e.preventDefault(); }
            if (e.key === 'ArrowLeft') { this._keysHeld.left = true; this._keysHeld.leftStart = this._keysHeld.leftStart || performance.now(); e.preventDefault(); }
            if (e.key === 'ArrowRight') { this._keysHeld.right = true; this._keysHeld.rightStart = this._keysHeld.rightStart || performance.now(); e.preventDefault(); }
        });

        window.addEventListener('keyup', (e: KeyboardEvent) => {
            if (this._driveKey(e, false)) { e.preventDefault(); return; }
            if (e.key === 'ArrowUp') { this._keysHeld.up = false; e.preventDefault(); }
            if (e.key === 'ArrowDown') { this._keysHeld.down = false; e.preventDefault(); }
            if (e.key === 'ArrowLeft') { this._keysHeld.left = false; this._keysHeld.leftStart = 0; e.preventDefault(); }
            if (e.key === 'ArrowRight') { this._keysHeld.right = false; this._keysHeld.rightStart = 0; e.preventDefault(); }
        });
    }
}

export function createMooShowStage(config: StageConfig): MooShowStage {
    return new MooShowStage(config);
}
