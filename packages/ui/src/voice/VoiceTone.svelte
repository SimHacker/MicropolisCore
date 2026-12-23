<script>
	/**
	 * The volume, speed and pitch every voice in the Machine Room speaks at, kept across visits
	 * (voice.svelte.js). Letting go of a slider says a few words at the new setting.
	 */
	import { onMount } from 'svelte';
	import { TONE, setTone, startVoices, utterance, voice } from './voice.svelte.js';

	onMount(startVoices);

	const names = /** @type {import('./voice.svelte.js').ToneName[]} */ (Object.keys(TONE));

	/** Chrome drops an utterance spoken in the same turn as a cancel, so speaking waits a moment. */
	function sample() {
		const busy = speechSynthesis.speaking || speechSynthesis.pending;
		if (busy) speechSynthesis.cancel();
		const speak = () => speechSynthesis.speak(utterance('This is how the Machine Room will sound.'));
		if (busy) setTimeout(speak, 30);
		else speak();
	}
</script>

<span class="tone" role="group" aria-label="Volume, speed and pitch">
	{#each names as k (k)}
		{@const t = TONE[k]}
		<label title="{t.label} of every voice, {t.min} to {t.max}; {t.normal} is normal. Double-click to set it back.">
			{t.label}
			<input
				type="range"
				min={t.min}
				max={t.max}
				step={t.step}
				value={voice[k]}
				oninput={(e) => setTone(k, Number(e.currentTarget.value))}
				onchange={sample}
				ondblclick={() => {
					setTone(k, t.normal);
					sample();
				}}
			/>
			<output>{voice[k].toFixed(2)}</output>
		</label>
	{/each}
</span>

<style>
	/* Each slider on its own line, the whole width, under its name and value: room for precision. */
	.tone {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		width: 100%;
	}
	label {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: baseline;
		column-gap: 0.4rem;
	}
	input {
		grid-area: 2 / 1 / 3 / 3;
		width: 100%;
		margin: 0.15rem 0 0;
	}
	output {
		grid-area: 1 / 2;
		font-variant-numeric: tabular-nums;
	}
</style>
