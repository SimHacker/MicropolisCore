import type { Micropolis } from '../../types/micropolisengine.d.js';
import type { EngineSpriteSnapshot } from './engineSpriteSnapshot';
import { getManifestByEngineType } from './classicPack';
import type { SpriteInstance } from './types';

export function syncEngineSprites(micropolis: Micropolis | null, packId: string): SpriteInstance[] {
	if (!micropolis) return [];

	const getActiveSprites = micropolis.getActiveSprites;
	if (typeof getActiveSprites !== 'function') return [];

	let sprites: EngineSpriteSnapshot[];
	try {
		sprites = getActiveSprites.call(micropolis) as EngineSpriteSnapshot[];
	} catch {
		return [];
	}
	if (!sprites?.length) return [];

	const out: SpriteInstance[] = [];
	for (let i = 0; i < sprites.length; i++) {
		const s = sprites[i];
		if (!s || s.frame === 0) continue;
		const manifest = getManifestByEngineType(packId, s.type);
		if (!manifest) continue;

		out.push({
			id: `engine-${s.type}-${i}`,
			source: 'engine',
			manifestId: manifest.id,
			packId,
			// The engine counts frames from 1 (0 is "not shown"); the sheets count images from 0, as
			// the X11 version drew image frame - 1 (micropolis-activity/src/sim/w_sprite.c, DrawSprite).
			frame: s.frame - 1,
			// The picture's top left corner, where the X11 version drew it (DrawSprite: x + xOffset,
			// y + yOffset). The engine's xHot/yHot are its collision point, not a drawing offset:
			// drawn by them, the monster stood four tiles from where it was smashing things.
			worldX: s.x + (s.xOffset ?? 0),
			worldY: s.y + (s.yOffset ?? 0),
			xHot: 0,
			yHot: 0,
		});
	}
	return out;
}
