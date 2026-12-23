// Types for VoicePicker.svelte (written in JavaScript with JSDoc), for TypeScript consumers.
import type { Component } from 'svelte';

export interface VoicePickerProps {
	/** A line to say when a voice is tried. */
	sample?: string;
	/** Pick the voice for the person's own lines rather than the machine's. */
	yours?: boolean;
}

declare const VoicePicker: Component<VoicePickerProps>;
export default VoicePicker;
