/**
 * The year's budget holding the city paused, as the commands see it. The budget (panels/budget.svelte.ts)
 * fills these in when it starts; the commands stay plain TypeScript, so the CLI can load them.
 */
export const budgetHold = {
	/** Whether the year is waiting on the budget. */
	waiting: (): boolean => false,
	/** Keep the budget as it is now and let the year go on. */
	accept: (): void => {},
};
