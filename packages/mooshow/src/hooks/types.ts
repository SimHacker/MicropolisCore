export type KeyAction =
    | 'stepSceneNext' | 'stepScenePrev'
    | 'stepActorNext' | 'stepActorPrev'
    | 'stepCharacterNext' | 'stepCharacterPrev'
    | 'stepAnimationNext' | 'stepAnimationPrev'
    | 'togglePause'
    | 'setSpeed';

export interface OrbitViewState {
    rotY: number;
    rotX: number;
    zoom: number;
}

export interface MooShowHooks {
    onPick?: (actorIndex: number, x: number, y: number) => void;
    /**
     * The right button was pressed: open a menu. `actor` is the Sim under the pointer, or -1 for the
     * background. When given, the right button opens menus; the middle button pans, and Alt with the left button orbits the camera.
     */
    onMenu?: (info: { actor: number; clientX: number; clientY: number }) => void;
    onHover?: (actorIndex: number | null) => void;
    onSelectionChange?: (actorIndex: number | null) => void;
    onHighlight?: (actorIndex: number | null) => void;
    onPlumbBobChange?: (actorIndex: number | null, visible: boolean) => void;
    onSceneIdChange?: (sceneId: string | null) => void;
    onAnimationTick?: (time: number) => void;
    onKeyAction?: (action: KeyAction, value?: number) => void;
    /** The production number changed: people, formation, its parameters (as they bounce), or choreography. */
    onProductionChange?: () => void;
    /** Some Sims changed dance (a crossfade began): the host can show what they dance now. */
    onDancesChange?: () => void;
    /** The camera moved between orbiting the stage, looking out of a Sim's eyes, and following a Sim. */
    onCameraModeChange?: (mode: { kind: 'orbit' } | { kind: 'eyes'; actor: number } | { kind: 'follow'; actor: number }) => void;
    /** Canvas / wheel / drag changed stage orbit (sync sliders in the host UI). */
    onOrbitViewChange?: (state: OrbitViewState) => void;
}
