<!--
  The city's date, blurring when time runs fast, as the Tcl/Tk SimCity's date display did: the
  months and years passed since the last draw drawn faintly under the new date. Months are 0 to 11.
-->
<script lang="ts">
	import Afterimage from './Afterimage.svelte';
	import { MONTH_NAMES, dateGhosts } from './afterimage';

	interface Props {
		month: number;
		year: number;
		monthNames?: readonly string[];
		linger?: number;
	}

	let { month, year, monthNames = MONTH_NAMES, linger = 240 }: Props = $props();

	// The date last drawn: plain variables, not state, so updating them causes no redraw.
	let last: { month: number; year: number } | null = null;

	const ghosts = $derived.by(() => {
		const now = { month, year };
		const g = last ? dateGhosts(last, now) : { months: [], years: [] };
		last = now;
		return g;
	});
	const name = (m: number) => monthNames[((m % 12) + 12) % 12] ?? '';
</script>

<span class="date" data-part="date">
	<Afterimage value={name(month)} ghosts={ghosts.months.map(name)} {linger} />
	<Afterimage value={String(year)} ghosts={ghosts.years.map(String)} {linger} />
</span>

<style>
	.date {
		display: inline-flex;
		gap: 0.4em;
		font-variant-numeric: tabular-nums;
	}
</style>
