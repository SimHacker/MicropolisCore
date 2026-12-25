export {
	TileRenderer,
	type TileLayerSpec,
	type ResolvedTileLayerSpec,
	type TileLayerSource,
	resolveTileLayerSource,
} from './TileRenderer.js';
export { CanvasTileRenderer } from './CanvasTileRenderer.js';
export { WebGLTileRenderer, WEBGL_CONTEXT_OPTIONS } from './WebGLTileRenderer.js';
export { ErrorTally, warnSheetFailed } from './diagnostics.js';
export { WebGPUTileRenderer } from './WebGPUTileRenderer.js';
export { OverlayGpu, keyOutBackground, type Quad, type QuadLayer, type SpriteDraw } from './overlay/overlayGpu.js';
export * from './overlay/cursorGeometry.js';
export { FrameGpu, type FrameDraw } from './overlay/frameGpu.js';
export { OverlayCanvas } from './overlay/overlayCanvas.js';
export * from './overlay/mapOverlays.js';
export {
	createMapTileRenderer,
	DEFAULT_PREFER,
	type MapTileRendererBackend,
	type CreatedMapTileRenderer,
	type CreateMapTileRendererOptions,
} from './createMapTileRenderer.js';

export {
	MapViewport,
	HolodeckIdType,
	HolodeckLayer,
	MapScene,
	HolodeckStage,
	createGpuCanvas,
	renderMicropolisMapSoftware,
	defaultMicropolisMapRenderDescription,
	validateRenderDescription,
	type MapViewportConfig,
	type Vec2,
	type WorldTileBounds,
	type Mat3,
	type HolodeckPlugin,
	type HolodeckPluginContext,
	type HolodeckFrameState,
	type HolodeckIdTypeId,
	type HolodeckLayerId,
	type OverlayPlugin,
	type OverlayPluginContext,
	type MapSceneBaseLayer,
	type PickResult,
	type RenderDescription,
	type MicropolisMapRenderDescription,
	type RgbaImage,
	type TileAtlas,
	type GpuCanvasContext,
	type HolodeckStageOptions,
} from '@hyperties/render-core';
