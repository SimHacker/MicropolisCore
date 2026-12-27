/**
 * `$app/paths` for the mountable build (vite.embed.config.ts): `base` is the site the module came
 * from (micropolisweb.com/vitamoo), so the show's data and its file routes are found there, not on
 * the page that mounted it. embed.ts sets it before mounting. Only `base` is used (VitaMooSpace).
 */
export let base = '';
export const assets = '';

export function setBase(url: string): void {
	base = url.replace(/\/$/, '');
}
