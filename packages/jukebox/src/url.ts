import type { Item } from './types.js';

/**
 * What a URL a player pastes is: an audio file, a YouTube video or playlist, a Bandcamp page or
 * embed, or another page (opened in a tab of its own, since most sites refuse to be framed).
 */
export function itemFromUrl(raw: string, title?: string): Item {
	const url = raw.trim();
	let u: URL;
	try {
		u = new URL(url);
	} catch {
		return { kind: 'page', url, title: title || url };
	}
	const host = u.hostname.replace(/^www\.|^m\./, '');
	const name = title || '';
	if (host === 'youtube.com' || host === 'youtu.be' || host === 'music.youtube.com' || host === 'youtube-nocookie.com') {
		const list = u.searchParams.get('list');
		const v = host === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v') ?? (u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/)?.[1] ?? null);
		const t = Number(u.searchParams.get('t')?.replace(/s$/, '') ?? u.searchParams.get('start') ?? 0) || undefined;
		if (list && !v) return { kind: 'youtube-list', listId: list, title: name || 'YouTube playlist' };
		if (v) return { kind: 'youtube', videoId: v, title: name || 'YouTube video', start: t };
		if (list) return { kind: 'youtube-list', listId: list, title: name || 'YouTube playlist' };
	}
	if (host.endsWith('bandcamp.com')) {
		const embed = u.pathname.startsWith('/EmbeddedPlayer') ? url : '';
		return { kind: 'bandcamp', embed, page: embed ? '' : url, title: name || 'Bandcamp' };
	}
	if (/\.(mp3|m4a|aac|ogg|oga|opus|wav|flac)$/i.test(u.pathname)) {
		return { kind: 'audio', url, title: name || decodeURIComponent(u.pathname.split('/').pop() ?? url) };
	}
	return { kind: 'page', url, title: name || host };
}
