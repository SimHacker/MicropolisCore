<!--
  Sound and speech: the sound effects the Tcl/Tk version had and their volume; speaking names,
  with custom recordings (falling back to the synthesizer) or the synthesizer only, in the voice
  chosen with the shared voice picker (@hyperties/ui), as every Machine Room cabinet chooses it.
-->
<script lang="ts">
	import VoicePicker from '@hyperties/ui/VoicePicker.svelte';
	import VoiceTone from '@hyperties/ui/VoiceTone.svelte';
	import { setSoundPrefs, soundPrefs } from '$lib/micropolisSound.svelte';
</script>

<section class="sound-settings" data-part="sound-settings" aria-label="Sound and speech">
	<label>
		<input type="checkbox" checked={soundPrefs.effects} onchange={(e) => setSoundPrefs({ effects: e.currentTarget.checked })} />
		Sound effects
	</label>
	<label class="volume">
		Effects volume
		<input
			type="range"
			min="0"
			max="1"
			step="0.05"
			value={soundPrefs.volume}
			disabled={!soundPrefs.effects}
			oninput={(e) => setSoundPrefs({ volume: Number(e.currentTarget.value) })}
		/>
	</label>
	<label>
		<input type="checkbox" checked={soundPrefs.speech} onchange={(e) => setSoundPrefs({ speech: e.currentTarget.checked })} />
		Speak names
	</label>
	<fieldset class="source" disabled={!soundPrefs.speech}>
		<legend class="heading">Spoken with</legend>
		<label>
			<input type="radio" name="speech-source" value="custom" checked={soundPrefs.speechSource === 'custom'} onchange={() => setSoundPrefs({ speechSource: 'custom' })} />
			Custom recordings, else the synthesizer
		</label>
		<label>
			<input type="radio" name="speech-source" value="synth" checked={soundPrefs.speechSource === 'synth'} onchange={() => setSoundPrefs({ speechSource: 'synth' })} />
			Speech synthesizer only
		</label>
	</fieldset>
	<div class="voice" role="group" aria-label="Speaking voice">
		<span class="heading">Speaking voice</span>
		<VoicePicker sample="Residential" />
		<VoiceTone />
	</div>
</section>

<style>
	.sound-settings {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 0.5rem 0.6rem;
		font-size: 0.75rem;
		color: var(--mp-panel-text, #e8eeff);
		background: var(--mp-panel-bg, rgba(26, 26, 46, 0.97));
		border: 1px solid var(--mp-panel-border, #5a5a78);
		border-radius: 6px;
	}
	label {
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}
	.volume input {
		flex: 1;
	}
	.source {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		border: 0;
	}
	.source:disabled {
		opacity: 0.5;
	}
	.heading {
		padding: 0;
		margin-top: 0.2rem;
		opacity: 0.75;
	}
	.voice {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
</style>
