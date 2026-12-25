import { TileRenderer, type ResolvedTileLayerSpec, type TileLayerSource } from './TileRenderer';
import { loadSheetPixels, type Quad } from './overlay/overlayGpu';
import type { FrameDraw } from './overlay/frameGpu';
import { ErrorTally, warnSheetFailed } from './diagnostics';
import {
	cursorUnit,
	defaultMapOverlays,
	overlaysAnimating,
	pointerLayerRects,
	tileCursorFrames,
	type MapOverlays,
} from './overlay/mapOverlays';

/**
 * The map drawn with WebGL 2, for browsers without WebGPU (Safari before 26, older Firefox, some
 * Linux and Android set-ups). It is the WebGPU renderer in GLSL: the same tile shader (bare
 * ground past the map's edge, the zoomed-out dither against moiré, tile sets from the mop), the
 * same quads for sprites and pointers, the same frames for tool cursors, drawn in the same
 * order on one canvas. Both renderers take the same numbers and draw the same pixels.
 */

/** Two numbers in [0, 1) from a pixel and a frame (PCG3D, Jarzynski and Olano 2020). */
const HASH2 = /* glsl */ `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`;

const TILE_VS = /* glsl */ `#version 300 es
precision highp float;
uniform vec4 u_screen;
uniform vec4 u_map;
uniform vec4 u_params;
out vec2 v_screenTile;
void main() {
	vec2 positions[6] = vec2[6](
		vec2(-1.0,  1.0), vec2( 1.0,  1.0), vec2(-1.0, -1.0),
		vec2( 1.0,  1.0), vec2(-1.0, -1.0), vec2( 1.0, -1.0));
	vec2 position = positions[gl_VertexID];
	float px = u_screen.z * u_map.z;
	float py = u_screen.w * u_map.w;
	float z = u_params.x;
	float worldX = (px + (position.x * u_screen.x * 0.5 / z)) / u_map.z;
	float worldY = (py - (position.y * u_screen.y * 0.5 / z)) / u_map.w;
	gl_Position = vec4(position, 0.0, 1.0);
	v_screenTile = vec2(worldX, worldY);
}`;

const TILE_FS = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform vec4 u_screen;
uniform vec4 u_map;
uniform vec4 u_atlas;
uniform vec4 u_sets;
uniform vec4 u_atlasRect;
uniform vec4 u_policy;
uniform vec4 u_params;
uniform usampler2D u_mapTexture;
uniform usampler2D u_mopTexture;
uniform sampler2D u_tiles;
in vec2 v_screenTile;
out vec4 outColor;
${HASH2}
void main() {
	// As the WebGPU renderer's shader: see its comments.
	float footprint = 1.0 / (u_params.x * u_map.z);
	float texelsPerPixel = footprint * u_atlas.x;
	float ditherAmount = u_params.z * footprint * smoothstep(0.75, 1.5, texelsPerPixel);
	vec2 pixel = vec2(gl_FragCoord.x, u_screen.y - gl_FragCoord.y);
	uvec3 seed = uvec3(uvec2(pixel), uint(u_params.w));
	vec2 screenTile = v_screenTile + (hash2(seed) - vec2(0.5)) * ditherAmount;
	vec2 tileCoord = floor(screenTile);
	bool outside = tileCoord.x < 0.0 || tileCoord.y < 0.0 || tileCoord.x >= u_map.x || tileCoord.y >= u_map.y;
	ivec2 mapCoord = ivec2(clamp(int(tileCoord.y), 0, int(u_map.y) - 1), clamp(int(tileCoord.x), 0, int(u_map.x) - 1));
	int cellValue = outside ? 0 : int(texelFetch(u_mapTexture, mapCoord, 0).x);
	int mopValue = outside ? 0 : int(texelFetch(u_mopTexture, mapCoord, 0).x);
	int tileSet = mopValue & 0xff;
	int tilesPerRow = int(u_sets.x);
	int tilesPerSet = int(u_sets.y);
	int rowsPerSet = int(u_sets.z);
	int setsPerTexture = int(u_sets.w);
	int tileCount = int(u_policy.x);
	bool wrapTiles = u_policy.y > 0.5;
	int rawTileValue = ((cellValue & 0x03ff) + int(u_params.y) + (10 * tilesPerSet)) % tilesPerSet;
	int mapTileValue = wrapTiles ? rawTileValue % tileCount : clamp(rawTileValue, 0, tileCount - 1);
	int tileValue = outside ? 0 : mapTileValue;
	int tileCol = tileValue % tilesPerRow;
	int tileRow = (tileValue / tilesPerRow) + ((tileSet % setsPerTexture) * rowsPerSet);
	vec2 positionInTile = outside ? vec2(0.5) : fract(screenTile);
	vec2 tilePixel = u_atlasRect.xy + vec2(float(tileCol), float(tileRow)) * u_atlas.zw + positionInTile * u_atlas.xy;
	vec2 tileUv = tilePixel / vec2(textureSize(u_tiles, 0));
	outColor = textureLod(u_tiles, tileUv, 0.0);
}`;

const QUAD_VS = /* glsl */ `#version 300 es
precision highp float;
uniform vec4 u_size;
uniform sampler2D u_sheet;
layout(location = 0) in vec4 a_dest;
layout(location = 1) in vec4 a_src;
layout(location = 2) in vec4 a_color;
layout(location = 3) in vec4 a_color2;
layout(location = 4) in vec4 a_dash;
layout(location = 5) in vec4 a_xform;
out vec2 v_uv;
out vec2 v_local;
out vec4 v_color;
out vec4 v_color2;
out vec4 v_dash;
out float v_opacity;
void main() {
	vec2 corners[6] = vec2[6](
		vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(0.0, 1.0),
		vec2(1.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0));
	vec2 c = corners[gl_VertexID];
	vec2 local = a_dest.xy + c * a_dest.zw;
	vec2 d = local - a_xform.zw;
	float cs = cos(a_xform.y);
	float sn = sin(a_xform.y);
	vec2 p = a_xform.zw + vec2(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
	gl_Position = vec4(p.x / u_size.x * 2.0 - 1.0, 1.0 - p.y / u_size.y * 2.0, 0.0, 1.0);
	v_uv = (a_src.xy + c * a_src.zw) / vec2(textureSize(u_sheet, 0));
	v_local = local;
	v_color = a_color;
	v_color2 = a_color2;
	v_dash = a_dash;
	v_opacity = a_xform.x;
}`;

const QUAD_FS = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D u_sheet;
in vec2 v_uv;
in vec2 v_local;
in vec4 v_color;
in vec4 v_color2;
in vec4 v_dash;
in float v_opacity;
out vec4 outColor;
void main() {
	vec4 c = v_color;
	if (v_dash.x > 0.0) {
		float along = v_dash.y > 0.5 ? v_local.y : v_local.x;
		float k = floor((along - v_dash.z + v_dash.w) / v_dash.x);
		if (k - 2.0 * floor(k / 2.0) > 0.5) { c = v_color2; }
	}
	vec4 t = textureLod(u_sheet, v_uv, 0.0) * c;
	float a = t.a * v_opacity;
	outColor = vec4(t.rgb * a, a);
}`;

const FRAME_VS = /* glsl */ `#version 300 es
precision highp float;
uniform vec4 u_size;
layout(location = 0) in vec4 a_box;
layout(location = 1) in vec4 a_widths;
layout(location = 2) in vec4 a_innerTL;
layout(location = 3) in vec4 a_innerBR;
layout(location = 4) in vec4 a_code1;
layout(location = 5) in vec4 a_code2;
layout(location = 6) in vec4 a_outerTL;
layout(location = 7) in vec4 a_outerBR;
layout(location = 8) in vec4 a_params;
flat out vec4 v_box;
flat out vec4 v_widths;
flat out vec4 v_innerTL;
flat out vec4 v_innerBR;
flat out vec4 v_code1;
flat out vec4 v_code2;
flat out vec4 v_outerTL;
flat out vec4 v_outerBR;
flat out vec4 v_params;
void main() {
	vec2 corners[6] = vec2[6](
		vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(0.0, 1.0),
		vec2(1.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0));
	float w = a_widths.x + a_widths.y + a_widths.z;
	vec2 p = mix(a_box.xy - vec2(w), a_box.zw + vec2(w), corners[gl_VertexID]);
	gl_Position = vec4(p.x / u_size.x * 2.0 - 1.0, 1.0 - p.y / u_size.y * 2.0, 0.0, 1.0);
	v_box = a_box; v_widths = a_widths;
	v_innerTL = a_innerTL; v_innerBR = a_innerBR;
	v_code1 = a_code1; v_code2 = a_code2;
	v_outerTL = a_outerTL; v_outerBR = a_outerBR;
	v_params = a_params;
}`;

const FRAME_FS = /* glsl */ `#version 300 es
precision highp float;
uniform vec4 u_size;
flat in vec4 v_box;
flat in vec4 v_widths;
flat in vec4 v_innerTL;
flat in vec4 v_innerBR;
flat in vec4 v_code1;
flat in vec4 v_code2;
flat in vec4 v_outerTL;
flat in vec4 v_outerBR;
flat in vec4 v_params;
out vec4 outColor;
void main() {
	// As frameGpu.ts's shader: pixel centres from the top left.
	vec2 p = vec2(gl_FragCoord.x, u_size.y - gl_FragCoord.y);
	float l = v_box.x; float t = v_box.y; float r = v_box.z; float b = v_box.w;
	float d = floor(max(max(l - p.x, p.x - r), max(t - p.y, p.y - b)));
	float wi = v_widths.x; float wc = v_widths.y; float wo = v_widths.z;
	if (d < 0.0 || d >= wi + wc + wo) { discard; }
	bool top = p.y < t;
	bool bottom = p.y > b;
	bool left = !top && !bottom && p.x < l;
	bool topLeft = top || left;
	vec4 c;
	if (d < wi) {
		c = topLeft ? v_innerTL : v_innerBR;
	} else if (d < wi + wc) {
		c = v_code1;
		float dash = v_widths.w;
		if (dash > 0.0) {
			float o = wi + wc;
			float L = l - o; float T = t - o; float R = r + o; float B = b + o;
			float W = R - L; float H = B - T;
			float s;
			if (top) { s = p.x - L; }
			else if (!left && !bottom) { s = W + (p.y - T); }
			else if (bottom) { s = W + H + (R - p.x); }
			else { s = 2.0 * W + H + (B - p.y); }
			float k = floor((s - v_params.x * u_size.z) / dash);
			if (k - 2.0 * floor(k / 2.0) > 0.5) { c = v_code2; }
		}
	} else {
		c = topLeft ? v_outerTL : v_outerBR;
	}
	outColor = vec4(c.rgb * c.a, c.a);
}`;

const QUAD_FLOATS = 24;
const FRAME_FLOATS = 36;
const WHITE = [1, 1, 1, 1] as const;
const SOLID = '';

type TileSetInfo = {
	tilesPerRow: number;
	tilesPerSet: number;
	rowsPerSet: number;
	setsPerTexture: number;
	tileCount: number;
};

type TileLayerGl = {
	layer: ResolvedTileLayerSpec;
	texture: WebGLTexture;
	width: number;
	height: number;
	info: TileSetInfo;
};

type Sheet = { texture: WebGLTexture; width: number; height: number } | 'loading' | 'failed';

type Program = { program: WebGLProgram; uniforms: Record<string, WebGLUniformLocation | null> };

function tileSetInfoForLayer(layer: ResolvedTileLayerSpec, textureWidth: number, textureHeight: number): TileSetInfo {
	const atlasWidth = layer.atlasWidth ?? textureWidth - layer.atlasX;
	const atlasHeight = layer.atlasHeight ?? textureHeight - layer.atlasY;
	const tilesPerRow = Math.max(1, Math.floor(atlasWidth / layer.strideX));
	const defaultRowsPerSet = Math.max(1, Math.floor(atlasHeight / layer.strideY));
	const maxTilesInAtlas = tilesPerRow * defaultRowsPerSet;
	const tileCount = layer.tileCount ?? maxTilesInAtlas;
	const tilesPerSet = layer.tilesPerSet ?? tileCount;
	const rowsPerSet = layer.rowsPerSet ?? Math.max(1, Math.ceil(tilesPerSet / tilesPerRow));
	const setsPerTexture = Math.max(1, Math.floor(atlasHeight / (rowsPerSet * layer.strideY)));
	return { tilesPerRow, tilesPerSet, rowsPerSet, setsPerTexture, tileCount };
}

/** The context options the WebGL renderer wants: an opaque canvas, no smoothing of edges. */
export const WEBGL_CONTEXT_OPTIONS: WebGLContextAttributes = {
	alpha: false,
	antialias: false,
	depth: false,
	stencil: false,
	premultipliedAlpha: true,
	preserveDrawingBuffer: false,
	powerPreference: 'high-performance',
};

class WebGLTileRenderer extends TileRenderer<WebGL2RenderingContext> {
	/** Zoomed out, move each pixel's sample within its footprint every frame, against moiré. */
	dither = true;
	private ditherFrame = 0;
	/** The layers over the tiles, the same as the WebGPU renderer's and drawn the same. */
	overlays: MapOverlays = defaultMapOverlays();
	/** Called when something loaded late (a sprite sheet) or the context came back: draw again. */
	onNeedsRender: (() => void) | null = null;

	private gl: WebGL2RenderingContext | null = null;
	private tileProgram: Program | null = null;
	private quadProgram: Program | null = null;
	private frameProgram: Program | null = null;
	private vao: WebGLVertexArrayObject | null = null;
	private quadVao: WebGLVertexArrayObject | null = null;
	private frameVao: WebGLVertexArrayObject | null = null;
	private quadBuffer: WebGLBuffer | null = null;
	private frameBuffer: WebGLBuffer | null = null;
	private mapTexture: WebGLTexture | null = null;
	private mopTexture: WebGLTexture | null = null;
	private tileLayersGl: Array<TileLayerGl | null> = [];
	private sheets = new Map<string, Sheet>();
	private tileImages: Array<ImageBitmap | null> = [];
	private lost = false;
	/** Why this renderer can no longer draw (a lost context that did not come back), or null. */
	failure: string | null = null;
	/** Called once, when `failure` is first set, so the page can move to another renderer. */
	onFailure: ((message: string) => void) | null = null;
	private readonly errors = new ErrorTally('[WebGLTileRenderer]');
	private destroyed = false;
	private framesSinceErrorCheck = 0;
	private lostTimer: ReturnType<typeof setTimeout> | null = null;

	private fail(message: string): void {
		if (this.failure !== null || this.destroyed) return;
		this.failure = message;
		console.error(`[WebGLTileRenderer] giving up: ${message}`);
		this.onFailure?.(message);
	}

	/** Let go of the context: after a failure, when the page moves to another renderer. */
	destroy(): void {
		this.destroyed = true;
		if (this.lostTimer) clearTimeout(this.lostTimer);
		this.gl?.getExtension('WEBGL_lose_context')?.loseContext();
	}

	async initialize(
		canvas: HTMLCanvasElement,
		context: WebGL2RenderingContext,
		mapData: Uint16Array,
		mopData: Uint16Array,
		mapWidth: number,
		mapHeight: number,
		tileWidth: number,
		tileHeight: number,
		tileTextureURLs: TileLayerSource[],
	): Promise<void> {
		await super.initialize(canvas, context, mapData, mopData, mapWidth, mapHeight, tileWidth, tileHeight, tileTextureURLs);
		this.context = context;
		this.gl = context;
		this.zoom = 1;
		this.tileImages = await Promise.all(this.tileLayers.map((layer) => (layer.url ? loadImageBitmap(layer.url) : null)));
		this.createResources();
		// The system may take the GPU away (sleep, a driver reset, too many contexts); when it gives
		// it back, everything on it is made again.
		canvas.addEventListener('webglcontextlost', (event) => {
			event.preventDefault();
			this.lost = true;
			if (this.destroyed) return;
			console.warn('[WebGLTileRenderer] WebGL context lost; waiting for the browser to give it back');
			// A context that does not come back soon is not coming back.
			this.lostTimer = setTimeout(() => this.fail('WebGL context lost and not restored within 5 seconds'), 5000);
		});
		canvas.addEventListener('webglcontextrestored', () => {
			if (this.lostTimer) clearTimeout(this.lostTimer);
			this.lostTimer = null;
			if (this.destroyed) return;
			console.warn('[WebGLTileRenderer] WebGL context restored; making its textures and shaders again');
			try {
				this.lost = false;
				this.sheets = new Map();
				this.createResources();
				this.onNeedsRender?.();
			} catch (e) {
				this.fail(`could not start again after the context came back: ${e instanceof Error ? e.message : String(e)}`);
			}
		});
	}

	/** Device pixels per cursor line now. */
	cursorUnit(): number {
		return cursorUnit(this.overlays, this);
	}

	/** True while something is animated (crawling ants): draw again on the next frame. */
	animating(): boolean {
		return overlaysAnimating(this.overlays);
	}

	render(): void {
		const gl = this.gl;
		if (!gl || !this.canvas || !this.tileProgram || !this.mapTexture || !this.mopTexture) {
			throw new Error('WebGLTileRenderer is not initialized.');
		}
		if (this.lost || this.destroyed || this.failure !== null || gl.isContextLost()) return;
		const tileLayer = this.tileLayersGl[this.tileLayer] ?? this.tileLayersGl.find((layer): layer is TileLayerGl => layer !== null);
		if (!tileLayer) throw new Error('WebGLTileRenderer requires at least one tile texture.');

		this.syncViewportScreenScale(false);
		const W = this.canvas.width;
		const H = this.canvas.height;
		gl.viewport(0, 0, W, H);
		gl.disable(gl.BLEND);
		gl.clearColor(0, 0, 0, 1);
		gl.clear(gl.COLOR_BUFFER_BIT);

		this.uploadMap(this.mapTexture, this.mapData);
		this.uploadMap(this.mopTexture, this.mopData);

		const p = this.tileProgram;
		gl.useProgram(p.program);
		const linear = tileLayer.layer.sampling === 'linear';
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, this.mapTexture);
		gl.activeTexture(gl.TEXTURE1);
		gl.bindTexture(gl.TEXTURE_2D, this.mopTexture);
		gl.activeTexture(gl.TEXTURE2);
		gl.bindTexture(gl.TEXTURE_2D, tileLayer.texture);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, linear ? gl.LINEAR : gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, linear ? gl.LINEAR : gl.NEAREST);
		gl.uniform1i(p.uniforms.u_mapTexture, 0);
		gl.uniform1i(p.uniforms.u_mopTexture, 1);
		gl.uniform1i(p.uniforms.u_tiles, 2);
		const L = tileLayer.layer;
		const info = tileLayer.info;
		gl.uniform4f(p.uniforms.u_screen, W, H, this.panX, this.panY);
		gl.uniform4f(p.uniforms.u_map, this.mapWidth, this.mapHeight, this.tileWidth, this.tileHeight);
		gl.uniform4f(p.uniforms.u_atlas, L.tileWidth, L.tileHeight, L.strideX, L.strideY);
		gl.uniform4f(p.uniforms.u_sets, info.tilesPerRow, info.tilesPerSet, info.rowsPerSet, info.setsPerTexture);
		gl.uniform4f(p.uniforms.u_atlasRect, L.atlasX, L.atlasY, L.atlasWidth ?? tileLayer.width - L.atlasX, L.atlasHeight ?? tileLayer.height - L.atlasY);
		gl.uniform4f(p.uniforms.u_policy, info.tileCount, L.wrap === 'repeat' ? 1 : 0, L.opacity, 0);
		this.ditherFrame = (this.ditherFrame + 1) % 65536;
		gl.uniform4f(p.uniforms.u_params, 4 * this.zoom, this.tileRotate, this.dither ? 1 : 0, this.ditherFrame);
		gl.bindVertexArray(this.vao);
		gl.drawArrays(gl.TRIANGLES, 0, 6);

		// The layers over the tiles, in the WebGPU renderer's order.
		gl.enable(gl.BLEND);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		const o = this.overlays;
		this.drawQuads([...(o.show.sprites ? o.sprites : []), ...o.extra.flatMap((layer) => layer.quads)], W, H);
		const seconds = performance.now() / 1000;
		this.drawFrames(tileCursorFrames(o, this, seconds), W, H, seconds);
		this.drawQuads(pointerLayerRects(o, this), W, H);
		gl.bindVertexArray(null);
		// Now and then, ask whether WebGL refused anything: getError waits for the GPU, so not every frame.
		if (++this.framesSinceErrorCheck >= 120) {
			this.framesSinceErrorCheck = 0;
			for (let e = gl.getError(), n = 0; e !== gl.NO_ERROR && n < 8; e = gl.getError(), n++) {
				if (e === gl.CONTEXT_LOST_WEBGL) break;
				this.errors.report(`WebGL error 0x${e.toString(16)} while drawing`);
			}
		}
	}

	private createResources(): void {
		const gl = this.gl!;
		gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
		gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
		gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
		gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
		this.tileProgram = createProgram(gl, TILE_VS, TILE_FS);
		this.quadProgram = createProgram(gl, QUAD_VS, QUAD_FS);
		this.frameProgram = createProgram(gl, FRAME_VS, FRAME_FS);
		this.vao = gl.createVertexArray();
		[this.quadVao, this.quadBuffer] = createInstanceArray(gl, QUAD_FLOATS / 4);
		[this.frameVao, this.frameBuffer] = createInstanceArray(gl, FRAME_FLOATS / 4);
		this.mapTexture = this.createMapTexture();
		this.mopTexture = this.createMapTexture();
		this.tileLayersGl = this.tileLayers.map((layer, i) => {
			const image = this.tileImages[i];
			if (!image) return null;
			return { layer, texture: createRgbaTexture(gl, image), width: image.width, height: image.height, info: tileSetInfoForLayer(layer, image.width, image.height) };
		});
		// Solid quads sample one white texel.
		this.sheets.set(SOLID, { texture: createRgbaTexture(gl, new Uint8Array([255, 255, 255, 255]), 1, 1), width: 1, height: 1 });
	}

	private createMapTexture(): WebGLTexture {
		const gl = this.gl!;
		const texture = gl.createTexture()!;
		gl.bindTexture(gl.TEXTURE_2D, texture);
		// Column major: the texture is as wide as the map is high.
		gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R16UI, this.mapHeight, this.mapWidth);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		return texture;
	}

	private uploadMap(texture: WebGLTexture, data: Uint16Array): void {
		const gl = this.gl!;
		gl.bindTexture(gl.TEXTURE_2D, texture);
		gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, gl.RED_INTEGER, gl.UNSIGNED_SHORT, data);
	}

	/** Quads as overlayGpu.ts draws them: runs on one sheet drawn together, order kept. */
	private drawQuads(quads: readonly Quad[], width: number, height: number): void {
		if (!quads.length) return;
		const gl = this.gl!;
		const p = this.quadProgram!;
		const data = new Float32Array(quads.length * QUAD_FLOATS);
		const runs: Array<{ texture: WebGLTexture; first: number; count: number }> = [];
		let n = 0;
		for (const q of quads) {
			const key = q.sheetUrl ?? SOLID;
			const sheet = this.sheet(key);
			if (typeof sheet === 'string') continue;
			const textured = key !== SOLID;
			let sx = textured ? (q.srcX ?? 0) : 0;
			let sy = textured ? (q.srcY ?? 0) : 0;
			let sw = textured ? (q.srcW ?? sheet.width) : 1;
			let sh = textured ? (q.srcH ?? sheet.height) : 1;
			if (q.flipX) [sx, sw] = [sx + sw, -sw];
			if (q.flipY) [sy, sh] = [sy + sh, -sh];
			const color = q.color ?? WHITE;
			const o = n * QUAD_FLOATS;
			data.set([q.x, q.y, q.w, q.h, sx, sy, sw, sh], o);
			data.set(color, o + 8);
			data.set(q.color2 ?? color, o + 12);
			data.set([q.dash ?? 0, q.axis === 'y' ? 1 : 0, q.origin ?? 0, q.offset ?? 0], o + 16);
			data.set([q.opacity ?? 1, q.rotation ?? 0, q.pivotX ?? q.x + q.w / 2, q.pivotY ?? q.y + q.h / 2], o + 20);
			const last = runs[runs.length - 1];
			if (last && last.texture === sheet.texture) last.count++;
			else runs.push({ texture: sheet.texture, first: n, count: 1 });
			n++;
		}
		if (!n) return;
		gl.useProgram(p.program);
		gl.uniform4f(p.uniforms.u_size, width, height, 0, 0);
		gl.uniform1i(p.uniforms.u_sheet, 0);
		gl.bindVertexArray(this.quadVao);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n * QUAD_FLOATS), gl.STREAM_DRAW);
		gl.activeTexture(gl.TEXTURE0);
		for (const r of runs) {
			gl.bindTexture(gl.TEXTURE_2D, r.texture);
			setInstanceOffset(gl, QUAD_FLOATS / 4, r.first);
			gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, r.count);
		}
	}

	/** Frames as frameGpu.ts draws them. */
	private drawFrames(frames: readonly FrameDraw[], width: number, height: number, seconds: number): void {
		if (!frames.length) return;
		const gl = this.gl!;
		const p = this.frameProgram!;
		const data = new Float32Array(frames.length * FRAME_FLOATS);
		frames.forEach((f, n) => {
			const o = n * FRAME_FLOATS;
			data.set([f.l, f.t, f.r, f.b, f.inner, f.code, f.outer, f.dash], o);
			data.set(f.innerTL, o + 8);
			data.set(f.innerBR, o + 12);
			data.set(f.code1, o + 16);
			data.set(f.code2, o + 20);
			data.set(f.outerTL, o + 24);
			data.set(f.outerBR, o + 28);
			data.set([f.march ?? 0, 0, 0, 0], o + 32);
		});
		gl.useProgram(p.program);
		gl.uniform4f(p.uniforms.u_size, width, height, seconds, 0);
		gl.bindVertexArray(this.frameVao);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.frameBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, data, gl.STREAM_DRAW);
		setInstanceOffset(gl, FRAME_FLOATS / 4, 0);
		gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, frames.length);
	}

	private sheet(url: string): Sheet {
		const known = this.sheets.get(url);
		if (known) return known;
		this.sheets.set(url, 'loading');
		void loadSheetPixels(url)
			.then(({ width, height, data }) => {
				if (!this.gl || this.gl.isContextLost()) return;
				this.sheets.set(url, { texture: createRgbaTexture(this.gl, new Uint8Array(data.buffer, data.byteOffset, data.byteLength), width, height), width, height });
				this.onNeedsRender?.();
			})
			.catch((error) => {
				warnSheetFailed('WebGLTileRenderer', url, error);
				this.sheets.set(url, 'failed');
			});
		return 'loading';
	}
}

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
	const shader = gl.createShader(type)!;
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
		throw new Error(`WebGLTileRenderer: shader: ${gl.getShaderInfoLog(shader)}`);
	}
	return shader;
}

function createProgram(gl: WebGL2RenderingContext, vs: string, fs: string): Program {
	const program = gl.createProgram()!;
	gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vs));
	gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fs));
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
		throw new Error(`WebGLTileRenderer: program: ${gl.getProgramInfoLog(program)}`);
	}
	const uniforms: Record<string, WebGLUniformLocation | null> = {};
	const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
	for (let i = 0; i < count; i++) {
		const name = gl.getActiveUniform(program, i)!.name;
		uniforms[name] = gl.getUniformLocation(program, name);
	}
	return { program, uniforms };
}

/** A vertex array of `vec4s` per-instance vec4 attributes at locations 0 up, from one buffer. */
function createInstanceArray(gl: WebGL2RenderingContext, vec4s: number): [WebGLVertexArrayObject, WebGLBuffer] {
	const vao = gl.createVertexArray()!;
	const buffer = gl.createBuffer()!;
	gl.bindVertexArray(vao);
	gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
	for (let i = 0; i < vec4s; i++) {
		gl.enableVertexAttribArray(i);
		gl.vertexAttribPointer(i, 4, gl.FLOAT, false, vec4s * 16, i * 16);
		gl.vertexAttribDivisor(i, 1);
	}
	gl.bindVertexArray(null);
	return [vao, buffer];
}

/** Point the bound vertex array's attributes at instance `first`, for a draw of a run. */
function setInstanceOffset(gl: WebGL2RenderingContext, vec4s: number, first: number): void {
	const stride = vec4s * 16;
	for (let i = 0; i < vec4s; i++) gl.vertexAttribPointer(i, 4, gl.FLOAT, false, stride, first * stride + i * 16);
}

function createRgbaTexture(gl: WebGL2RenderingContext, source: ImageBitmap | Uint8Array, width?: number, height?: number): WebGLTexture {
	const texture = gl.createTexture()!;
	gl.bindTexture(gl.TEXTURE_2D, texture);
	if (source instanceof Uint8Array) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width!, height!, 0, gl.RGBA, gl.UNSIGNED_BYTE, source);
	else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, source);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	return texture;
}

async function loadImageBitmap(url: string): Promise<ImageBitmap> {
	const image = await new Promise<HTMLImageElement>((resolve, reject) => {
		const element = new Image();
		// Asked for with CORS, so a page that mounts the game from another site can still read its pixels.
		element.crossOrigin = 'anonymous';
		element.onload = () => resolve(element);
		element.onerror = () => reject(new Error(`Failed to load tile texture: ${url}`));
		element.src = url;
	});
	return createImageBitmap(image, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
}

export { TileRenderer, WebGLTileRenderer };
