/** Which renderer draws the map, for the Options panel: set by TileView once one has started. */

export type RendererName = 'webgpu' | 'webgl' | 'canvas';

export const RENDERER_LABELS: Record<RendererName, string> = {
	webgpu: 'WebGPU',
	webgl: 'WebGL 2',
	canvas: 'Canvas 2D',
};

/** The `?renderer=` value for each: the name a tester types. */
export const RENDERER_PARAMS: Record<RendererName, string> = {
	webgpu: 'webgpu',
	webgl: 'webgl',
	canvas: 'canvas2d',
};

class RendererInfo {
	/** The renderer drawing the map, or null before one has started. */
	backend = $state<RendererName | null>(null);
	/** Asked for with `?renderer=`, with no fallback. */
	forced = $state(false);
}

export const rendererInfo = new RendererInfo();
