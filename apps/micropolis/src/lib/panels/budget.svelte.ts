/**
 * The budget, as a model any view can show: a dialog, an outliner node, a tile in a stack, a
 * window. It reads the engine, changes it through commands, and pauses the year while the mayor
 * decides, as the Tcl/Tk version did (UIShowBudgetAndWait, BudgetContinue, BudgetCancel).
 *
 * The engine spends the year's money when it asks (doBudgetNow), so a slider moved while the
 * year waits sets the share funded from then on and this year's spending at that share, and
 * recomputes the service's effect, as the Tk version's `sim RoadFund percent` did.
 */
import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
import { budgetHold } from '$lib/budgetHold';

export type Service = 'road' | 'police' | 'fire';
export const SERVICES: readonly Service[] = ['road', 'police', 'fire'];
const SERVICE_INDEX: Record<Service, number> = { road: 0, police: 1, fire: 2 };
export const SERVICE_LABEL: Record<Service, string> = { road: 'Transportation', police: 'Police', fire: 'Fire' };

export interface ServiceBudget {
	/** 0 to 1: the share of the request funded. */
	percent: number;
	/** What the service asks for this year. */
	requested: number;
	/** What it gets at that share. */
	granted: number;
}

export interface BudgetState {
	tax: number;
	road: ServiceBudget;
	police: ServiceBudget;
	fire: ServiceBudget;
	collected: number;
	cashFlow: number;
	previous: number;
	current: number;
	auto: boolean;
	/** The year is waiting on the mayor: the simulation is paused until Accept or Cancel. */
	waiting: boolean;
}

/** What the budget was when the year began waiting, for Cancel; and whether the city ran. */
let opened: { tax: number; percents: Record<Service, number>; wasPaused: boolean } | null = null;
let waiting = $state(false);
let revision = $state(0);

function engine() {
	return micropolisReactive.attachedSimulator?.micropolis ?? null;
}

/** The budget now. Reading it inside a component or `$derived` follows the engine's changes. */
export function readBudget(): BudgetState {
	void revision;
	void micropolisReactive.budgetRevision;
	void micropolisReactive.totalFunds;
	void micropolisReactive.cityTax;
	const m = engine();
	const service = (s: Service): ServiceBudget => {
		if (!m) return { percent: 1, requested: 0, granted: 0 };
		const percent = m[`${s}Percent`];
		const requested = Number(m[`${s}Fund`]);
		return { percent, requested, granted: Math.floor(requested * percent) };
	};
	const road = service('road');
	const police = service('police');
	const fire = service('fire');
	const collected = m ? Number(m.taxFund) : 0;
	const current = m ? Number(m.totalFunds) : 0;
	const cashFlow = collected - road.granted - police.granted - fire.granted;
	return {
		tax: m?.cityTax ?? 0,
		road,
		police,
		fire,
		collected,
		cashFlow,
		previous: current - (waiting ? cashFlow : 0),
		current,
		auto: m?.autoBudget ?? true,
		waiting,
	};
}

export function setTax(rate: number): void {
	const m = engine();
	if (!m) return;
	micropolisReactive.poke.setCityTax(Math.max(0, Math.min(20, Math.round(rate))));
	revision++;
}

export function setFunding(service: Service, percent: number): void {
	const m = engine();
	if (!m) return;
	m.setFundingPercent(SERVICE_INDEX[service], Math.max(0, Math.min(1, percent)));
	revision++;
}

export function setAutoBudget(on: boolean): void {
	if (!engine()) return;
	micropolisReactive.poke.setAutoBudget(on);
	revision++;
}

function resumeIfItRan(): void {
	const sim = micropolisReactive.attachedSimulator;
	if (sim && opened && !opened.wasPaused) sim.setPaused(false);
	micropolisReactive.syncFromEngine();
}

/** Keep the budget as it is now and let the year go on. */
export function acceptBudget(): void {
	if (!waiting) return;
	waiting = false;
	micropolisReactive.clearBudgetModalRequest();
	resumeIfItRan();
	opened = null;
	revision++;
}

/** Put the budget back as it was when the year asked, and let the year go on. */
export function cancelBudget(): void {
	if (!waiting || !opened) return;
	setTax(opened.tax);
	for (const s of SERVICES) setFunding(s, opened.percents[s]);
	acceptBudget();
}

/** The engine asks for the year's budget: remember it as it is, and pause the city. */
function yearAsks(): void {
	const m = engine();
	const sim = micropolisReactive.attachedSimulator;
	if (!m || !sim) return;
	if (!waiting) {
		opened = {
			tax: m.cityTax,
			percents: { road: m.roadPercent, police: m.policePercent, fire: m.firePercent },
			wasPaused: sim.paused,
		};
	}
	waiting = true;
	// The engine asks from inside simTick, and pausing runs a tick of its own: pause just after
	// this tick returns, never inside it, or the engine re-enters itself.
	queueMicrotask(() => {
		if (!waiting) return;
		sim.setPaused(true);
		micropolisReactive.syncFromEngine();
	});
	revision++;
}

/** Hear the engine's budget requests. Call once from the page; returns the undo. */
export function startBudget(): () => void {
	micropolisReactive.registerBudgetWait(yearAsks);
	budgetHold.waiting = budgetWaiting;
	budgetHold.accept = acceptBudget;
	return () => {
		micropolisReactive.registerBudgetWait(null);
		budgetHold.waiting = () => false;
		budgetHold.accept = () => {};
	};
}

/** Whether the year is waiting on the budget, for hosts that open the budget view when it does. */
export function budgetWaiting(): boolean {
	return waiting;
}
