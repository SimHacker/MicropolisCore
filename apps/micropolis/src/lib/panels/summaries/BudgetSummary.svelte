<script lang="ts">
	// The budget folded: the funds, and the year's cash flow.
	import { readBudget } from '../budget.svelte';
	import { money } from '../format';
	const b = $derived(readBudget());
</script>

<span class="summary-text">{money(b.current)} · {b.cashFlow >= 0 ? '+' : ''}{money(b.cashFlow)} a year · tax {b.tax}%</span>
