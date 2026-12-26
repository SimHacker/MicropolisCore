<script lang="ts">
	// The Infinite Jukebox folded: what is playing, and where in it.
	import { onMount } from 'svelte';
	import { ALBUMS, STARTING_PLAYLIST, itemsFromPlaylist, sharedJukebox, type JukeboxView } from '@hyperties/jukebox';

	let view = $state<JukeboxView | null>(null);
	onMount(() => sharedJukebox(() => itemsFromPlaylist(STARTING_PLAYLIST, ALBUMS)).subscribe((v) => (view = v)));
	const time = (s: number) => (Number.isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '');
	const label = $derived(view?.current ? (view.items[view.index]?.label ?? '') : '');
	const mark = $derived(view?.state === 'playing' ? '▶' : view?.state === 'paused' ? '❚❚' : view?.state === 'loading' || view?.state === 'waiting' ? '…' : '■');
</script>

<span class="summary-text" title={label}>{#if label}{mark} {label} {time(view?.position ?? 0)}{:else}Nothing playing{/if}</span>
