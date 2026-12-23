/** Plain snapshot from Micropolis.getActiveSprites() — not Embind class handles. */
export interface EngineSpriteSnapshot {
	type: number;
	frame: number;
	x: number;
	y: number;
	xHot: number;
	yHot: number;
	/** The picture's top left corner is at (x + xOffset, y + yOffset). */
	xOffset?: number;
	yOffset?: number;
}
