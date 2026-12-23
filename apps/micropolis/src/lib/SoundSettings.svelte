<!--
  Sound and speech: the sound effects the Tcl/Tk version had and their volume; speaking names,
  with custom recordings (falling back to the synthesizer) or the synthesizer only, in the voice
  chosen with the shared voice picker (@hyperties/ui), as every Machine Room cabinet chooses it.
-->
<script lang="ts">
	import VoicePicker from '@hyperties/ui/VoicePicker.svelte';
	import VoiceTone from '@hyperties/ui/VoiceTone.svelte';
	import './panels/panel.css';
	import { setSoundPrefs, soundPrefs, speechStatus, tryVoice } from '$lib/micropolisSound.svelte';
</script>

<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech">
	<section class="group">
		<h3 class="group-title">Effects</h3>
		<div class="indent stack">
			<label class="check">
				<input type="checkbox" checked={soundPrefs.effects} onchange={(e) => setSoundPrefs({ effects: e.currentTarget.checked })} />
				Play sound effects
			</label>
			<label class="check" class:off={!soundPrefs.effects} title="Polite Canadian sorrow: off, a refusal is a quiet boop instead">
				<input type="checkbox" checked={soundPrefs.sorry} disabled={!soundPrefs.effects} onchange={(e) => setSoundPrefs({ sorry: e.currentTarget.checked })} />
				Say "Sorry" when a tool can't
			</label>
			<label class="slider" class:off={!soundPrefs.effects}>
				<span>Volume:</span>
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
		</div>
	</section>

	<section class="group">
		<h3 class="group-title">Speech</h3>
		<div class="indent stack">
			<label class="check">
				<input type="checkbox" checked={soundPrefs.speech} onchange={(e) => setSoundPrefs({ speech: e.currentTarget.checked })} />
				Speak names of tools and pie items
			</label>
			<label class="slider" class:off={!soundPrefs.speech}>
				<span>Disabled items:</span>
				<input
					type="range"
					min="0"
					max="1"
					step="0.05"
					value={soundPrefs.disabledVolume}
					disabled={!soundPrefs.speech}
					title="How loud the names of items you cannot choose are"
					oninput={(e) => setSoundPrefs({ disabledVolume: Number(e.currentTarget.value) })}
				/>
			</label>
			<fieldset class="source" disabled={!soundPrefs.speech}>
				<legend>Spoken with:</legend>
				<label class="check indent">
					<input type="radio" name="speech-source" value="custom" checked={soundPrefs.speechSource === 'custom'} onchange={() => setSoundPrefs({ speechSource: 'custom' })} />
					Recordings, else the synthesizer
				</label>
				<label class="check indent">
					<input type="radio" name="speech-source" value="synth" checked={soundPrefs.speechSource === 'synth'} onchange={() => setSoundPrefs({ speechSource: 'synth' })} />
					The synthesizer only
				</label>
			</fieldset>
			<div class="try indent">
				<button type="button" onclick={tryVoice} disabled={!soundPrefs.speech}>Try it</button>
				{#if speechStatus.last}<span class="status">{speechStatus.last}</span>{/if}
			</div>
		</div>
	</section>

	<section class="group">
		<h3 class="group-title">Voice</h3>
		<div class="indent stack voice">
			<VoicePicker sample="Residential" />
			<VoiceTone />
		</div>
	</section>
</div>

<style>
	.stack {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.check {
		display: flex;
		align-items: flex-start;
		gap: 0.4rem;
	}
	/* The label on one line, the slider below it, the whole width. */
	.slider {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}
	.slider input {
		width: 100%;
		margin: 0;
	}
	.off,
	.source:disabled {
		opacity: 0.5;
	}
	.source {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		margin: 0;
		padding: 0;
		border: 0;
	}
	.source legend {
		padding: 0;
		margin-bottom: 0.15rem;
		opacity: 0.85;
	}
	.try {
		display: flex;
		align-items: baseline;
		gap: 0.45rem;
		flex-wrap: wrap;
	}
	.status {
		font-size: 0.7rem;
		opacity: 0.75;
	}
</style>
