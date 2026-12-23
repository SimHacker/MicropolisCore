import type { Quad } from '@micropolis/tile-renderer';
import { resolveManifest } from './spriteMeasure';
import type { SpriteInstance } from './types';
import { PROCEDURAL_SMOKE_PUFF } from './types';

/** Maps world pixels (engine sprite space) to device pixels, and gives device pixels per world pixel. */
export interface DeviceMapping {
	worldPixelToDevice(x: number, y: number): [number, number];
	devicePixelsPerTile(): number;
	tileWidth: number;
}

function parseCssColor(css: string | undefined, alpha: number): [number, number, number, number] {
	const m = /^#([0-9a-f]{6})$/i.exec(css ?? '#ffffff');
	const n = m ? parseInt(m[1], 16) : 0xffffff;
	return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, alpha];
}

/**
 * The same placement as the DOM layer (spriteMeasure.layoutSpriteOnScreen), in device pixels:
 * the hotspot at the sprite's world position, the frame drawn at the map's scale.
 */
export function spriteDraws(instances: SpriteInstance[], map: DeviceMapping): Quad[] {
	const perWorldPixel = map.devicePixelsPerTile() / map.tileWidth;
	const sprites: Quad[] = [];
	for (const inst of instances) {
		const manifest = resolveManifest(inst.packId, inst.manifestId);
		if (!manifest) continue;
		const frame = manifest.frames.find((f) => f.index === inst.frame) ?? manifest.frames[0];
		const measures = { ...manifest.defaultMeasurements, ...frame?.measurements };
		const xHot = inst.xHot ?? measures.hotspot?.x ?? 0;
		const yHot = inst.yHot ?? measures.hotspot?.y ?? 0;
		const s = perWorldPixel * (inst.scale ?? 1);
		const [hx, hy] = map.worldPixelToDevice(inst.worldX, inst.worldY);
		const x = hx - xHot * s;
		const y = hy - yHot * s;
		const w = manifest.frameWidth * s;
		const h = manifest.frameHeight * s;
		if (inst.manifestId === PROCEDURAL_SMOKE_PUFF) {
			sprites.push({ x: Math.round(x + w / 4), y: Math.round(y + h / 4), w: Math.round(w / 2), h: Math.round(h / 2), color: parseCssColor(inst.tint, inst.opacity ?? 0.7) });
			continue;
		}
		if (!manifest.sheetUrl || !frame) continue;
		sprites.push({
			sheetUrl: manifest.sheetUrl,
			x: Math.round(x),
			y: Math.round(y),
			w: Math.round(w),
			h: Math.round(h),
			srcX: frame.atlas.x,
			srcY: frame.atlas.y,
			srcW: manifest.frameWidth,
			srcH: manifest.frameHeight,
			opacity: inst.opacity,
			// The DOM layer turns plugin sprites (the skywriting plane) about their centre.
			rotation: inst.heading,
		});
	}
	return sprites;
}
