<script lang="ts">
	// The evaluation folded: the approval, the score and the city's class.
	import { readEvaluation } from '../evaluation.svelte';
	const e = $derived(readEvaluation());
</script>

<span class="summary-text">{e.yes}% approve · score {e.score} · {e.cityClass}</span>
