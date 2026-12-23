/**
 * The evaluation, as a model any view can show: what the people think of the mayor, the problems
 * they complain about, worst first, and the city's statistics, as the Tcl/Tk version's
 * evaluation window showed them (UISetEvaluation).
 */
import { micropolisReactive } from '$lib/MicropolisReactive.svelte';

/** The engine's CityVotingProblems, in order. */
export const PROBLEM_NAMES = ['Crime', 'Pollution', 'Housing costs', 'Taxes', 'Traffic', 'Unemployment', 'Fires'] as const;
/** The engine's CityClass, in order. */
export const CITY_CLASS_NAMES = ['Village', 'Town', 'City', 'Capital', 'Metropolis', 'Megalopolis'] as const;
/** The engine's GameLevel, in order. */
export const GAME_LEVEL_NAMES = ['Easy', 'Medium', 'Hard'] as const;

export interface Problem {
	name: string;
	/** Of the people asked, the share who named it: 0 to 100. */
	percent: number;
}

export interface EvaluationState {
	/** Of the people asked, the share who think the mayor is doing a good job: 0 to 100. */
	yes: number;
	no: number;
	problems: Problem[];
	population: number;
	migration: number;
	assessedValue: number;
	cityClass: string;
	gameLevel: string;
	score: number;
	scoreChange: number;
}

const enumValue = (v: unknown): number => (v as { value?: number })?.value ?? Number(v);

export function readEvaluation(): EvaluationState {
	void micropolisReactive.evaluationRevision;
	void micropolisReactive.cityPop;
	void micropolisReactive.cityScore;
	const m = micropolisReactive.attachedSimulator?.micropolis ?? null;
	if (!m) {
		return { yes: 0, no: 0, problems: [], population: 0, migration: 0, assessedValue: 0, cityClass: '', gameLevel: '', score: 0, scoreChange: 0 };
	}
	const problems: Problem[] = [];
	const count = m.countProblems();
	for (let i = 0; i < count; i++) {
		const n = m.getProblemNumber(i);
		if (n < 0) break;
		problems.push({ name: PROBLEM_NAMES[n] ?? `Problem ${n}`, percent: m.getProblemVotes(i) });
	}
	const yes = m.cityYes;
	return {
		yes,
		no: 100 - yes,
		problems,
		population: Number(m.cityPop),
		migration: Number(m.cityPopDelta),
		assessedValue: Number(m.cityAssessedValue),
		cityClass: CITY_CLASS_NAMES[enumValue(m.cityClass)] ?? '',
		gameLevel: GAME_LEVEL_NAMES[enumValue(m.gameLevel)] ?? '',
		score: m.cityScore,
		scoreChange: m.cityScoreDelta,
	};
}
