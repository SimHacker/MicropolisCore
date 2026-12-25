<script lang="ts">
	// The Jukebox as a Micropolis panel: the page's shared Jukebox (@hyperties/jukebox), so the game
	// can pause or duck it (sharedJukebox().interrupt) when it plays something that must be heard.
	import JukeboxPanel from '@hyperties/jukebox/JukeboxPanel.svelte';
</script>

<div class="panel-body">
	<JukeboxPanel />
</div>
