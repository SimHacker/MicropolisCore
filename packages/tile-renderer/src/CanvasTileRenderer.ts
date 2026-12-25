import { TileRenderer, type ResolvedTileLayerSpec, type TileLayerSource } from './TileRenderer';
import {
	defaultMicropolisMapRenderDescription,
	renderMicropolisMapSoftware,
	type TileAtlas,
} from '@hyperties/render-core';
import { OverlayCanvas } from './overlay/overlayCanvas';
import {
	cursorUnit,
	defaultMapOverlays,
	overlaysAnimating,
	pointerLayerRects,
	tileCursorFrames,
	type MapOverlays,
} from './overlay/mapOverlays';

class CanvasTileRenderer extends TileRenderer<CanvasRenderingContext2D> {
	private atlases: Array<TileAtlas | null> = [];
	private readonly overlayCanvas = new OverlayCanvas();
	/** The tiles as last drawn, and what they were drawn from. */
	private drawnTiles: HTMLCanvasElement | null = null;
	private drawnKey = '';
	private drawnAtlas: TileAtlas | null = null;
	private drawnMap: Uint16Array | null = null;
	private drawnMop: Uint16Array | null = null;
	/** The layers over the tiles, the same as the WebGPU renderer's and drawn the same. */
	overlays: MapOverlays = defaultMapOverlays();
	/** Called when something loaded late (a sprite sheet) and the frame should be drawn again. */
	onNeedsRender: (() => void) | null = null;

	constructor() {
		super();
		this.overlayCanvas.onSheetLoaded = () => this.onNeedsRender?.();
	}

	/** Device pixels per cursor line now. */
	cursorUnit(): number {
		return cursorUnit(this.overlays, this);
	}

	/** True while something is animated (crawling ants): draw again on the next frame. */
	animating(): boolean {
		return overlaysAnimating(this.overlays);
	}

	async initialize(
		canvas: HTMLCanvasElement,
		context: CanvasRenderingContext2D,
		mapData: Uint16Array,
		mopData: Uint16Array,
		mapWidth: number,
		mapHeight: number,
		tileWidth: number,
		tileHeight: number,
		tileTextureURLs: TileLayerSource[]
	): Promise<void> {
		await super.initialize(canvas, context, mapData, mopData, mapWidth, mapHeight, tileWidth, tileHeight, tileTextureURLs);
		this.context = context;
		this.zoom = 1;
		this.atlases = await Promise.all(
			this.tileLayers.map((layer) =>
				layer.url
					? loadTileAtlas(layer)
					: null
			)
		);
	}

	render(): void {
		if (!this.canvas || !this.context) {
			throw new Error('CanvasTileRenderer requires an initialized canvas and 2D context.');
		}

		const atlas = this.atlases[this.tileLayer] ?? this.atlases.find((candidate) => candidate !== null);
		if (!atlas) {
			return;
		}

		this.syncViewportScreenScale(false);

		// The tiles are drawn in software, which is slow; the overlays move with the mouse. So the
		// drawn tiles are kept, and drawn again only when the map, the view or the tiles change.
		const key = [this.canvas.width, this.canvas.height, this.panX, this.panY, this.zoom, this.tileLayer, this.tileWidth, this.tileHeight].join(',');
		const mapChanged = !sameData(this.drawnMap, this.mapData) || !sameData(this.drawnMop, this.mopData);
		if (!this.drawnTiles || key !== this.drawnKey || atlas !== this.drawnAtlas || mapChanged) {
			const description = defaultMicropolisMapRenderDescription({
				renderer: 'canvas',
				output: {
					format: 'rgba8',
					width: this.canvas.width,
					height: this.canvas.height
				},
				map: {
					width: this.mapWidth,
					height: this.mapHeight,
					tile_width: this.tileWidth,
					tile_height: this.tileHeight,
					tileset_url: this.tileTextureURLs?.[this.tileLayer] ?? undefined
				},
				viewport: {
					width: this.canvas.width,
					height: this.canvas.height,
					centerX: this.panX,
					centerY: this.panY,
					// WebGLTileRenderer historically uses 4 * zoom in its screen-tile
					// mapping. Keep Canvas2D visually comparable while still delegating
					// all pixel sampling to the shared software renderer.
					zoom: 4 * this.zoom
				}
			});

			this.context.imageSmoothingEnabled = !['pixel', 'nearest'].includes(atlas.sampling ?? 'pixel');
			const image = renderMicropolisMapSoftware(description, this.mapData, atlas, this.mopData);
			const pixels = new Uint8ClampedArray(image.data);
			const tiles = (this.drawnTiles ??= document.createElement('canvas'));
			tiles.width = image.width;
			tiles.height = image.height;
			tiles.getContext('2d')!.putImageData(new ImageData(pixels, image.width, image.height), 0, 0);
			this.drawnKey = key;
			this.drawnAtlas = atlas;
			this.drawnMap = copyData(this.drawnMap, this.mapData);
			this.drawnMop = copyData(this.drawnMop, this.mopData);
		}
		this.context.save();
		this.context.globalCompositeOperation = 'copy';
		this.context.imageSmoothingEnabled = false;
		this.context.drawImage(this.drawnTiles, 0, 0);
		this.context.restore();
		this.drawOverlays(this.context);
	}

	/** Sprites and extra layers, tool cursors, pointers: in that order, as the WebGPU renderer. */
	private drawOverlays(ctx: CanvasRenderingContext2D): void {
		const o = this.overlays;
		ctx.save();
		ctx.imageSmoothingEnabled = false;
		ctx.globalCompositeOperation = 'source-over';
		this.overlayCanvas.drawQuads(ctx, [...(o.show.sprites ? o.sprites : []), ...o.extra.flatMap((l) => l.quads)]);
		const seconds = performance.now() / 1000;
		this.overlayCanvas.drawFrames(ctx, tileCursorFrames(o, this, seconds), seconds);
		this.overlayCanvas.drawQuads(ctx, pointerLayerRects(o, this));
		ctx.restore();
	}
}

function sameData(a: Uint16Array | null, b: Uint16Array | undefined): boolean {
	if (!a || !b || a.length !== b.length) return false;
	for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
	return true;
}

function copyData(into: Uint16Array | null, from: Uint16Array | undefined): Uint16Array | null {
	if (!from) return null;
	if (!into || into.length !== from.length) into = new Uint16Array(from.length);
	into.set(from);
	return into;
}

async function loadTileAtlas(layer: ResolvedTileLayerSpec): Promise<TileAtlas> {
	const image = await loadImage(layer.url!);
	const canvas = document.createElement('canvas');
	canvas.width = image.width;
	canvas.height = image.height;
	const context = canvas.getContext('2d');
	if (!context) {
		throw new Error('Could not create temporary 2D context for tile atlas.');
	}
	context.drawImage(image, 0, 0);
	const imageData = context.getImageData(0, 0, image.width, image.height);
	return {
		width: image.width,
		height: image.height,
		atlasX: layer.atlasX,
		atlasY: layer.atlasY,
		atlasWidth: layer.atlasWidth,
		atlasHeight: layer.atlasHeight,
		tileWidth: layer.tileWidth,
		tileHeight: layer.tileHeight,
		strideX: layer.strideX,
		strideY: layer.strideY,
		tileCount: layer.tileCount,
		tilesPerSet: layer.tilesPerSet,
		rowsPerSet: layer.rowsPerSet,
		pixelAspectX: layer.pixelAspectX,
		pixelAspectY: layer.pixelAspectY,
		sampling: layer.sampling,
		mipmaps: layer.mipmaps,
		gutterX: layer.gutterX,
		gutterY: layer.gutterY,
		wrap: layer.wrap,
		blend: layer.blend,
		opacity: layer.opacity,
		tint: layer.tint,
		data: imageData.data
	};
}

function loadImage(url: string): Promise<HTMLImageElement> {
	return new Promise((resolve, reject) => {
		const image = new Image();
		// Asked for with CORS, so a page that mounts the game from another site can still read its pixels.
		image.crossOrigin = 'anonymous';
		image.onload = () => resolve(image);
		image.onerror = () => reject(new Error(`Failed to load tile atlas: ${url}`));
		image.src = url;
	});
}

export { TileRenderer, CanvasTileRenderer };
