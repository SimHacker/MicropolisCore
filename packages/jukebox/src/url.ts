import type { Item } from './types.js';

/**
 * What a URL a player pastes is: an audio file, a YouTube video or playlist, a Bandcamp page or
 * embed, or another page (opened in a tab of its own, since most sites refuse to be framed).
 */
/**
 * What adding a URL did, in words, for the panel: what it was taken for, or why it won't play here.
 * Whether it really plays is known only when it is tried (the player says, and the Jukebox reports).
 */
export function urlNote(raw: string, item: Item): string {
	let u: URL | null = null;
	try {
		u = new URL(raw.trim());
	} catch {
		return `"${raw.trim()}" isn't a web address: paste one that starts with https://`;
	}
	const host = u.hostname.replace(/^www\.|^m\./, '');
	const youtube = /(^|\.)youtube(-nocookie)?\.com$|^youtu\.be$/.test(host);
	switch (item.kind) {
		case 'youtube':
			return 'Added a YouTube video.';
		case 'youtube-list':
			return 'Added a YouTube playlist: its videos play in turn, then the Jukebox goes on.';
		case 'audio':
			return 'Added an audio file.';
		case 'bandcamp':
			return item.embed ? 'Added a Bandcamp player: press play in it.' : 'A Bandcamp page opens in a tab of its own (Bandcamp pages can\'t play inside another page). Its Share / Embed link plays here.';
		case 'page':
			return youtube
				? 'This YouTube page has no video or playlist in its address (a channel, a search, a home page): open a video or a playlist on YouTube and copy that address.'
				: 'This doesn\'t look like a YouTube video or playlist, a Bandcamp player or an audio file, so it will open in a tab of its own when its turn comes.';
		default:
			return '';
	}
}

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
