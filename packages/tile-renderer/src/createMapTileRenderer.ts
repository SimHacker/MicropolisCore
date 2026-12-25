import { CanvasTileRenderer } from './CanvasTileRenderer';
import { TileRenderer } from './TileRenderer';
import { WebGLTileRenderer, WEBGL_CONTEXT_OPTIONS } from './WebGLTileRenderer';
import { WebGPUTileRenderer } from './WebGPUTileRenderer';

export type MapTileRendererBackend = 'webgpu' | 'webgl' | 'canvas';

export interface CreateMapTileRendererOptions {
	/** Try backends in order; default `['webgpu', 'webgl', 'canvas']`. */
	prefer?: MapTileRendererBackend[];
}

export interface CreatedMapTileRenderer {
	backend: MapTileRendererBackend;
	renderer: TileRenderer<unknown>;
	context: unknown;
	webglContext: WebGL2RenderingContext | null;
}

export const DEFAULT_PREFER: MapTileRendererBackend[] = ['webgpu', 'webgl', 'canvas'];

/**
 * Create a map tile renderer for a canvas: the first backend in `prefer` the browser offers.
 * Default chain: WebGPU, then WebGL 2 (the same shaders in GLSL), then canvas (software pixels).
 * A canvas gives out one kind of context, so a backend that fails to start after this (WebGPU
 * with no adapter) needs a fresh canvas for the next one.
 * @see documentation/designs/map-compositing-and-measurement.md §1.1
 */
export function createMapTileRenderer(
	canvas: HTMLCanvasElement,
	options: CreateMapTileRendererOptions = {},
): CreatedMapTileRenderer | null {
	const order = options.prefer ?? DEFAULT_PREFER;

	for (const backend of order) {
		if (backend === 'webgpu' && typeof navigator !== 'undefined' && navigator.gpu) {
			const ctx = canvas.getContext('webgpu');
			if (ctx) {
				return {
					backend: 'webgpu',
					renderer: new WebGPUTileRenderer(),
					context: ctx,
					webglContext: null,
				};
			}
		}
		if (backend === 'webgl') {
			const gl = canvas.getContext('webgl2', WEBGL_CONTEXT_OPTIONS);
			if (gl) {
				return {
					backend: 'webgl',
					renderer: new WebGLTileRenderer(),
					context: gl,
					webglContext: gl,
				};
			}
		}
		if (backend === 'canvas') {
			const ctx2d = canvas.getContext('2d');
			if (ctx2d) {
				return {
					backend: 'canvas',
					renderer: new CanvasTileRenderer(),
					context: ctx2d,
					webglContext: null,
				};
			}
		}
	}

	return null;
}
