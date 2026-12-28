<script lang="ts">
	import '../styles/viewer-legacy.css';
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import {
		createMooShowStage,
		type MooShowStage,
		type CharacterDef,
		type SceneDef,
		type KeyAction,
		type ProductionState,
		type ChoreographyId,
		type SequenceRule,
		MAX_DANCERS,
		zoomToSlider,
		sliderToZoom,
		ZOOM_SLIDER_MAX,
	} from 'mooshow';
	import DebugPanel from './DebugPanel.svelte';
	import PieMenu from '@hyperties/pie/PieMenu.svelte';
	import type { Item, Pie } from '@hyperties/pie';
	import { stagePie, simPie, paramPie, choose as choosePie } from '$lib/moopies';
	import ParamGraph from './ParamGraph.svelte';
	import { vitamooBus, commandStage, Performance } from '$lib/vitamoo-commands';
	import { installVitaMooPort, linkWindows } from '$lib/vitamoo-port';
	import JukeboxPanel from '@hyperties/jukebox/JukeboxPanel.svelte';
	import { sharedJukebox, itemsFromPlaylist, ALBUMS, STARTING_PLAYLIST, type MusicNow, type InfiniteSource } from '@hyperties/jukebox';
	import MusicHud from './MusicHud.svelte';
	import { stepper, stepSelect } from './stepper';

	/** The pie open now: right-click the stage or a Sim. */
	let openPie = $state<{ pie: Pie; at: { x: number; y: number }; actor: number } | null>(null);
	function onPieChoose(_id: string, item: Item | undefined): void {
		const p = openPie;
		openPie = null;
		const graphKey = (item?.action as { graph?: string } | undefined)?.graph;
		if (graphKey) {
			paramGraphs = paramGraphs.includes(graphKey) ? paramGraphs.filter((k) => k !== graphKey) : [...paramGraphs, graphKey];
			return;
		}
		if (p && stageRef) void choosePie(stageRef, p.actor, item);
	}
	import {
		ROOT_CONTENT_OPTIONS as DEFAULT_ROOT_CONTENT_OPTIONS,
		ROOT_TYPE_LOCAL_PATH,
	} from '$lib/shared/root-catalog';

	type DemoPack = { id: string; label: string; indexUrl: string };
	const DEMO_PACKS: DemoPack[] = [
		{
			id: 'exchange',
			label: 'VitaMoo demo (exchange + assets)',
			indexUrl: 'content-exchange.json',
		},
	];

	type RootContentType = string;
	type RootPermissionStatus = 'granted' | 'expired' | 'unknown';
	type CatalogKind = 'all' | 'file' | 'container' | 'object' | 'chunk' | 'issue';
	type RootContentMap = Record<string, boolean>;
	type CatalogRefKind = 'file' | 'container' | 'object' | 'chunk' | 'issue';

	interface CatalogRef {
		kind: CatalogRefKind;
		id: string;
	}

	type RootDiscoveryBucketMap = Record<string, CatalogRef[]>;

	interface RootDiscoveryBuckets {
		byContentType: RootDiscoveryBucketMap;
		byObjectKind: RootDiscoveryBucketMap;
	}

	interface RootContentSelection {
		all: boolean;
		types: RootContentMap;
	}

	interface ScanRoot {
		id: string;
		rootType: string;
		rootMetadata: Record<string, unknown>;
		name: string;
		description: string;
		path: string;
		enabled: boolean;
		addedAt: string;
		contentSelection: RootContentSelection;
		discoveryBuckets: RootDiscoveryBuckets;
		permissionStatus: RootPermissionStatus;
		permissionProvider: 'node-path' | 'file-system-access' | 'manual';
		permissionTokenId: string | null;
		permissionGrantedAt: string | null;
		permissionExpiresAt: string | null;
		lastScannedAt: string | null;
	}

	interface ScanRunSummary {
		rootCount: number;
		scannedFileCount: number;
		skippedDisabledCount: number;
		containerCount: number;
		objectCount: number;
		chunkCount: number;
		issueCount: number;
	}

	interface ScanRun {
		id: string;
		status: 'running' | 'completed' | 'failed';
		startedAt: string;
		finishedAt: string | null;
		rootIds: string[];
		summary: ScanRunSummary;
		errorMessage: string | null;
	}

	interface CatalogRow {
		id: string;
		rootId: string;
		kind: CatalogKind;
		path: string;
		name: string;
		[key: string]: unknown;
	}

	interface CatalogResponse {
		rows: CatalogRow[];
		total: number;
		offset: number;
		limit: number;
	}

	const ROOT_CONTENT_OPTIONS = DEFAULT_ROOT_CONTENT_OPTIONS;

	const CATALOG_KIND_OPTIONS: { value: CatalogKind; label: string }[] = [
		{ value: 'all', label: 'All rows' },
		{ value: 'file', label: 'Files' },
		{ value: 'container', label: 'Containers' },
		{ value: 'object', label: 'Objects' },
		{ value: 'chunk', label: 'Chunks' },
		{ value: 'issue', label: 'Issues' }
	];

	function emptyRootContentMap(): RootContentMap {
		const next: RootContentMap = {};
		for (const option of ROOT_CONTENT_OPTIONS) {
			next[option.value] = false;
		}
		return next;
	}

	const SKILL_BLACKLIST = [
		'twiststart',
		'twiststop',
		'-start',
		'-stop',
		'-walkon',
		'-walkoff',
		'-divein',
		'-jumpin',
		'a2o-stand',
		'c2o-',
	];

	const LOADING_MESSAGES = [
		'Reticulating Splines...',
		'Adjusting Emotional Weights...',
		'Calibrating Personality Matrix...',
		'Compressing Sim Genomes...',
		'Calculating Snowfall Coefficients...',
		'Tokenizing Elf Language...',
		'Possessing Animate Objects...',
		'Inserting Alarm Clock...',
		'Computing Optimal Bin Packing...',
		'Preparing Neighborly Greetings...',
		'Simmifying Name Savant...',
		'Synthesizing Gravity...',
		'Collecting Bonus Diamonds...',
		'Loading Lovingly Handcrafted Sims...',
		'Applying Alarm Clock Patch...',
		'Fabricating Social Constructs...',
		'Convincing Sims They Have Free Will...',
		'Polishing Countertop Surfaces...',
		'Debugging Dream Sequences...',
		'Unbarricading Elevator...',
		'Reconfiguring Vertical Transporter...',
		'Priming Geodesic Abreaction...',
		'Lecturing Errant Unicorns...',
		'Pressurizing Fruit Punch...',
	];

	function filterSkillNames(names: string[]): string[] {
		return names.filter((name) => {
			const l = name.toLowerCase();
			return !SKILL_BLACKLIST.some((b) => l.includes(b));
		});
	}

	/** The dance a Sim is doing, or crossfading into: its newest layer that is not fading out. */
	function activeSkillName(body: {
		practices?: { skill?: { name?: string }; stopWhenFaded?: boolean }[];
	}): string | undefined {
		const ps = body.practices ?? [];
		for (let i = ps.length - 1; i >= 0; i--) if (!ps[i].stopWhenFaded) return ps[i].skill?.name;
		return ps[ps.length - 1]?.skill?.name;
	}

	function matchSkillValue(want: string, options: string[]): string {
		if (!want) return '';
		if (options.includes(want)) return want;
		const lower = want.toLowerCase();
		for (const o of options) {
			if (o.toLowerCase() === lower) return o;
		}
		for (const o of options) {
			if (!o) continue;
			const ol = o.toLowerCase();
			if (ol.includes(lower) || lower.includes(ol)) return o;
		}
		return '';
	}

	let canvasEl = $state<HTMLCanvasElement | null>(null);
	let errorMsg = $state<string | null>(null);

	let uiReady = $state(false);
	let loadText = $state('Loading VitaMoo...');
	let overlayDone = $state(false);
	type SidebarTab = 'demo' | 'roots' | 'catalog' | 'help' | 'debug';
	const SIDEBAR_TAB_ORDER: SidebarTab[] = ['demo', 'roots', 'catalog', 'help', 'debug'];
	let sidebarTab = $state<SidebarTab>('demo');
	/**
	 * Roots and Catalog scan Sims content in folders on the computer the VitaMoo server runs on,
	 * through its /api/files routes. A static site (vitamoo.space, micropolisweb.com) has no such
	 * server, so those tabs are shown only when it answers.
	 */
	let filesServer = $state(false);
	const visibleTabs = $derived(filesServer ? SIDEBAR_TAB_ORDER : SIDEBAR_TAB_ORDER.filter((t) => t !== 'roots' && t !== 'catalog'));
	let sidebarWidth = $state(280);
	/**
	 * The stage view (`?view=stage`): the show alone, for a full screen on another display, linked
	 * to the window that opened it. Its panels pull in from the corner and hide again.
	 */
	const stageView = typeof location !== 'undefined' && new URLSearchParams(location.search).get('view') === 'stage';
	let sidebarCollapsed = $state(stageView);
	let bottomBarCollapsed = $state(stageView);
	let fullScreen = $state(false);
	function toggleFullScreen() {
		if (document.fullscreenElement) void document.exitFullscreen();
		else void document.documentElement.requestFullscreen?.();
	}
	/** Open the stage view in a window of its own, to drag to another screen and make full screen. */
	function openStageWindow() {
		const u = new URL(location.href);
		u.searchParams.set('view', 'stage');
		window.open(u.href, 'vitamoo-stage', 'popup,width=1280,height=760');
	}
	let unlink: (() => void) | null = null;
	let sidebarResize = $state<{ startX: number; startW: number } | null>(null);

	function toggleSidebarCollapsed() {
		sidebarCollapsed = !sidebarCollapsed;
	}

	function toggleBottomBarCollapsed() {
		bottomBarCollapsed = !bottomBarCollapsed;
	}

	function setSidebarTab(tab: SidebarTab): void {
		sidebarTab = tab;
	}

	function focusSidebarTab(tab: SidebarTab): void {
		if (typeof document === 'undefined') return;
		const button = document.getElementById(`sidebar-tab-${tab}`);
		if (button instanceof HTMLElement) {
			button.focus();
		}
	}

	function handleSidebarTabKeydown(e: KeyboardEvent, tab: SidebarTab): void {
		const SIDEBAR_TAB_ORDER = visibleTabs;
		const currentIndex = SIDEBAR_TAB_ORDER.indexOf(tab);
		if (currentIndex < 0) return;
		let nextIndex = currentIndex;
		if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
			nextIndex = (currentIndex + 1) % SIDEBAR_TAB_ORDER.length;
		} else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
			nextIndex = (currentIndex - 1 + SIDEBAR_TAB_ORDER.length) % SIDEBAR_TAB_ORDER.length;
		} else if (e.key === 'Home') {
			nextIndex = 0;
		} else if (e.key === 'End') {
			nextIndex = SIDEBAR_TAB_ORDER.length - 1;
		} else {
			return;
		}
		e.preventDefault();
		const nextTab = SIDEBAR_TAB_ORDER[nextIndex] ?? SIDEBAR_TAB_ORDER[0];
		if (!nextTab) return;
		setSidebarTab(nextTab);
		focusSidebarTab(nextTab);
	}

	function clampSidebarWidth(width: number): number {
		return Math.min(560, Math.max(200, width));
	}

	function nudgeSidebarWidth(delta: number): void {
		if (sidebarCollapsed) {
			sidebarCollapsed = false;
		}
		sidebarWidth = clampSidebarWidth(sidebarWidth + delta);
	}

	function setSidebarWidthToBound(bound: 'min' | 'max'): void {
		if (sidebarCollapsed) {
			sidebarCollapsed = false;
		}
		sidebarWidth = bound === 'min' ? 200 : 560;
	}

	function beginSidebarResize(e: MouseEvent) {
		e.preventDefault();
		if (sidebarCollapsed) {
			sidebarCollapsed = false;
		}
		sidebarResize = { startX: e.clientX, startW: sidebarWidth };
		window.addEventListener('mousemove', moveSidebarResize);
		window.addEventListener('mouseup', endSidebarResize);
	}

	function moveSidebarResize(e: MouseEvent) {
		const d = sidebarResize;
		if (!d) return;
		const next = d.startW + (e.clientX - d.startX);
		sidebarWidth = clampSidebarWidth(next);
	}

	function endSidebarResize() {
		sidebarResize = null;
		window.removeEventListener('mousemove', moveSidebarResize);
		window.removeEventListener('mouseup', endSidebarResize);
	}

	function handleSidebarResizeKeydown(e: KeyboardEvent): void {
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			nudgeSidebarWidth(-16);
			return;
		}
		if (e.key === 'ArrowRight') {
			e.preventDefault();
			nudgeSidebarWidth(16);
			return;
		}
		if (e.key === 'Home') {
			e.preventDefault();
			setSidebarWidthToBound('min');
			return;
		}
		if (e.key === 'End') {
			e.preventDefault();
			setSidebarWidthToBound('max');
		}
	}

	$effect(() => {
		return () => {
			window.removeEventListener('mousemove', moveSidebarResize);
			window.removeEventListener('mouseup', endSidebarResize);
		};
	});

	$effect(() => {
		if (!uiReady) return;
		void sidebarCollapsed;
		void sidebarWidth;
		void bottomBarCollapsed;
		const id = requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
		return () => cancelAnimationFrame(id);
	});

	let scenesList = $state<SceneDef[]>([]);
	let charactersList = $state<CharacterDef[]>([]);
	let animationList = $state<string[]>([]);
	let packVal = $state(DEMO_PACKS[0].id);
	/** Last pack that loaded successfully; used to revert UI and re-fetch after a failed switch. */
	let lastGoodPackId = $state(DEMO_PACKS[0].id);
	let packBusy = $state(false);

	let sceneVal = $state('0');
	let actorSelValue = $state('-1');
	let charSelValue = $state('');
	let animSelValue = $state('');

	let showActorGroup = $state(false);
	let actorOptions = $state<{ value: string; label: string }[]>([]);

	let charPlaceholder = $state('-- all --');
	let animPlaceholder = $state('-- all --');

	let rotY = $state(30);
	let rotX = $state(15);
	let zoom = $state(160);
	let speed = $state(100);

	let distFarActive = $state(false);
	let distMedActive = $state(true);
	let distNearActive = $state(false);

	let pauseLabel = $state('Pause');
	let pauseActive = $state(false);
	/** Where the camera is: around the stage, out of a Sim's eyes, or following one. */
	let cameraKind = $state<'orbit' | 'eyes' | 'follow'>('orbit');
	/**
	 * The Dancer and Every dancer panels: the settings the menus summarise, for the selected Sim or
	 * for everyone, read from the stage a few times a second while a panel is open.
	 */
	type Spread = { value: number; min: number; max: number; same: boolean };
	type DancerView = {
		who: string;
		single: boolean;
		size: Spread;
		tempo: Spread;
		spin: Spread;
		facing: Spread;
		x: number;
		z: number;
		phase: number;
	};
	type RosterRow = { i: number; name: string; template: string; dance: string; size: number; tempo: number };
	/** Whether the panel titled `title` was left open in this browser (see `remembered`). */
	function wasOpen(title: string, otherwise = false): boolean {
		try {
			const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(`vitamoo-open:${title}`) : null;
			return saved === 'open' ? true : saved === 'closed' ? false : otherwise;
		} catch { return otherwise; }
	}
	let dancerOpen = $state(wasOpen('Dancer'));
	let rosterOpen = $state(wasOpen('Every dancer'));
	let dancerView = $state<DancerView | null>(null);
	let roster = $state<RosterRow[]>([]);
	const ROSTER_ROWS = 300;
	function spreadOf(values: number[]): Spread {
		if (!values.length) return { value: 0, min: 0, max: 0, same: true };
		let min = Infinity, max = -Infinity, sum = 0;
		for (const v of values) { min = Math.min(min, v); max = Math.max(max, v); sum += v; }
		return { value: sum / values.length, min, max, same: max - min < 1e-3 };
	}
	function readDancers(s: MooShowStage) {
		const bodies = s.bodies;
		// Whoever is selected now: one, a set, or everyone.
		const idx = s.selection.filter((i) => i < bodies.length);
		const kind = s.selectionKind;
		const facing = (d: number) => ((d % 360) + 360) % 360;
		dancerView = idx.length
			? {
					who: idx.length === 1 ? bodies[idx[0]].actorName || `Person ${idx[0] + 1}` : kind === 'all' ? `Everyone (${idx.length})` : `${idx.length} selected`,
					single: idx.length === 1,
					size: spreadOf(idx.map((i) => bodies[i].scale ?? 1)),
					tempo: spreadOf(idx.map((i) => s.actorTempo(i))),
					spin: spreadOf(idx.map((i) => bodies[i].spinVelocity ?? 0)),
					facing: spreadOf(idx.map((i) => facing(bodies[i].direction ?? 0))),
					x: bodies[idx[0]].x,
					z: bodies[idx[0]].z,
					phase: s.actorPhase(idx[0]),
				}
			: null;
		if (rosterOpen) {
			roster = bodies.slice(0, ROSTER_ROWS).map((b, i) => ({
				i,
				name: b.actorName || `Person ${i + 1}`,
				template: b.personData?.name ?? '',
				dance: s.danceOf(i) ?? '',
				size: b.scale ?? 1,
				tempo: s.actorTempo(i),
			}));
		}
	}
	/** What a slider's label says: the value, or that the selected Sims differ and by how much. */
	function spreadText(sp: Spread, digits: number, unit = ''): string {
		return sp.same ? `${sp.value.toFixed(digits)}${unit}` : `many: ${sp.min.toFixed(digits)}–${sp.max.toFixed(digits)}${unit}`;
	}
	$effect(() => {
		const s = stageRef;
		if (!s || (!dancerOpen && !rosterOpen)) return;
		readDancers(s);
		const timer = setInterval(() => readDancers(s), 250);
		return () => clearInterval(timer);
	});

	/** Recording and playing back performances, on the shared command system. */
	let performanceRec = $state<Performance | null>(null);
	let perfTick = $state(0);
	let perfState = $state<'idle' | 'recording' | 'playing'>('idle');
	let perfHasStream = $state(false);
	let perfFileInput: HTMLInputElement | undefined = $state();
	$effect(() => {
		// Keep the clock moving on screen while recording or playing.
		void perfTick;
		if (perfState === 'idle') return;
		const t = setInterval(() => (perfTick += 1), 250);
		return () => clearInterval(t);
	});
	function savePerformance() {
		const p = performanceRec;
		if (!p?.stream) return;
		const a = document.createElement('a');
		a.href = URL.createObjectURL(new Blob([p.save()], { type: 'application/json' }));
		a.download = `vitamoo-performance-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
		a.click();
		setTimeout(() => URL.revokeObjectURL(a.href), 1000);
	}
	async function loadPerformance(file: File) {
		try {
			performanceRec?.load(await file.text());
		} catch (err) {
			errorMsg = `Could not load that performance: ${(err as Error).message}`;
		}
	}

	/**
	 * Following the music the Jukebox plays, from its analysis: the show's beat locks to the piece's
	 * own beats, its energy sets how fast everyone dances, and each new section moves to the next
	 * formation. Each can be turned on and off.
	 */
	let followBeat = $state(true);
	let followEnergy = $state(false);
	let followSections = $state(false);
	/** Each song's mapping: rig weights and concept positions, kept in this browser by piece id. */
	const MAPPINGS_KEY = 'vitamoo-song-mappings';
	type SongMapping = { weights: Record<string, number>; concepts: Record<string, number> };
	let mappings = $state<Record<string, SongMapping>>((() => { try { return JSON.parse(localStorage.getItem(MAPPINGS_KEY) ?? '{}'); } catch { return {}; } })());
	let playingPiece = $state('');
	function keepMapping() {
		const s = stageRef;
		if (!s || !playingPiece) return;
		const concepts: Record<string, number> = {};
		for (const c of s.conceptState) concepts[c.key] = c.value;
		mappings = { ...mappings, [playingPiece]: { weights: s.rigTargets(), concepts } };
		localStorage.setItem(MAPPINGS_KEY, JSON.stringify(mappings));
	}
	function forgetMappingFor(piece: string) {
		const { [piece]: _, ...rest } = mappings;
		mappings = rest;
		localStorage.setItem(MAPPINGS_KEY, JSON.stringify(mappings));
	}
	function forgetMapping() {
		const { [playingPiece]: _, ...rest } = mappings;
		mappings = rest;
		localStorage.setItem(MAPPINGS_KEY, JSON.stringify(mappings));
	}
	/** Crossfade to a song's mapping when it starts. */
	function applyMapping(s: MooShowStage, piece: string) {
		const m = mappings[piece];
		if (!m) return;
		s.crossfadeRigs(m.weights, 3);
		for (const [k, v] of Object.entries(m.concepts)) s.setValue(`concept.${k}`, v);
	}
	/**
	 * A panel that remembers whether it was open, in this browser, by its title: leaving for Help or
	 * another page and coming back, or reloading, finds the panels as they were left.
	 */
	function remembered(node: HTMLDetailsElement) {
		// The title's fixed part: "Dancer: Bob", "Every dancer (16)" and "Performance ● recording" are each one panel.
		const title = (node.querySelector(':scope > summary')?.textContent ?? '').split(/[:(●▶]/)[0]!.trim();
		if (!title) return;
		const key = `vitamoo-open:${title}`;
		try {
			const saved = localStorage.getItem(key);
			if (saved === 'open' || saved === 'closed') node.open = saved === 'open';
		} catch { /* storage refused: defaults it is */ }
		const save = () => { try { localStorage.setItem(key, node.open ? 'open' : 'closed'); } catch { /* storage refused */ } };
		node.addEventListener('toggle', save);
		return { destroy: () => node.removeEventListener('toggle', save) };
	}
	let musicLine = $state('');
	/** The analysis heads-up display over the stage: on or off, kept in this browser. */
	let musicHud = $state(typeof localStorage !== 'undefined' && localStorage.getItem('vitamoo-music-hud') === 'on');
	$effect(() => { localStorage.setItem('vitamoo-music-hud', musicHud ? 'on' : 'off'); });
	let hudMusic = $state<MusicNow | null>(null);
	/** The Infinite Jukebox's player while it plays, for its map in the heads-up display. */
	let hudInfinite = $state<InfiniteSource | null>(null);
	let hudMeta = $state({ title: '', artist: '', album: '', year: undefined as number | undefined });
	$effect(() => {
		const jb = sharedJukebox(() => itemsFromPlaylist(STARTING_PLAYLIST, ALBUMS));
		let raf = 0;
		let lastSection = -1;
		let lastPiece = '';
		let speed = 1;
		const tick = () => {
			const s = stageRef;
			const m = jb.music();
			if (s && m) {
				const piece = m.analysis.piece;
				if (piece !== lastPiece) { lastPiece = piece; lastSection = m.section; playingPiece = piece; applyMapping(s, piece); }
				const showBpm = s.production.beat.bpm;
				if (followBeat && m.beatPhase < 0.15 && (!showBpm || Math.abs(m.bpm - showBpm) / m.bpm > 0.03)) s.setBeat(m.bpm);
				if (followEnergy) {
					speed += ((0.6 + 0.9 * m.energy) - speed) * 0.05;
					s.speedScale = speed;
				}
				if (followSections && m.section !== lastSection) { lastSection = m.section; s.stepFormation(1); }
				musicLine = `${Math.round(m.bpm)} bpm · beat ${m.barBeat + 1} · energy ${Math.round(m.energy * 100)}% · section ${m.section + 1}`;
				if (musicHud) {
					const cur = jb.view.current;
					hudMusic = m;
					const inf = jb.view.infinite ? jb.infinite() : null;
					if (hudInfinite !== inf) hudInfinite = inf;
					// Whatever is playing names the HUD: one of our pieces with its album, or a file of your own by its name.
					const meta = cur?.kind === 'track' ? { title: cur.track.title, artist: cur.track.artist, album: cur.album.title, year: cur.album.year }
						: cur ? { title: cur.title, artist: '', album: '', year: undefined } : null;
					if (meta && (hudMeta.title !== meta.title || hudMeta.artist !== meta.artist)) hudMeta = meta;
				}
				// The music's live values, for rigs to read (music.energy, beat.phase, …).
				s.setInputs({
					'music.energy': m.energy, 'music.brightness': m.brightness, 'music.density': m.density,
					'music.danceability': m.danceability / 2, 'music.beatPhase': m.beatPhase, 'music.barPhase': (m.barBeat + m.beatPhase) / 4, 'music.section': m.section,
				});
			} else {
				if (musicLine) musicLine = '';
				if (hudMusic) hudMusic = null;
				if (hudInfinite) hudInfinite = null;
				s?.setInputs(null);
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});

	/** The Rigs section's live list of every value, read a few times a second while open. */
	let rigsOpen = $state(wasOpen('Rigs'));
	let showValues = $state(false);
	let values = $state<{ path: string; label: string; value: number; base: number; modulated: boolean }[]>([]);
	$effect(() => {
		const s = stageRef;
		if (!s || !rigsOpen || !showValues) return;
		const read = () => (values = s.valuePaths());
		read();
		const timer = setInterval(read, 250);
		return () => clearInterval(timer);
	});

	/** Parameters whose graphs are showing. */
	let paramGraphs = $state<string[]>([]);
	/** Parameters whose full controls are open: motion, limits, speed and graph, as Electropaint showed them. */
	let paramOpen = $state<string[]>([]);
	/** Tapping a beat on a parameter's Tap button: one full swing a beat (setParamBeat). */
	const beatTaps: Record<string, number[]> = {};
	function tapParam(key: string) {
		const now = performance.now();
		const taps = (beatTaps[key] ??= []);
		if (taps.length && now - taps[taps.length - 1]! > 2000) taps.length = 0;
		taps.push(now);
		if (taps.length > 5) taps.shift();
		if (taps.length >= 2) stageRef?.setParamBeat(key, (taps[taps.length - 1]! - taps[0]!) / (taps.length - 1) / 1000, true);
	}
	const toggleParamOpen = (key: string) => (paramOpen = paramOpen.includes(key) ? paramOpen.filter((k) => k !== key) : [...paramOpen, key]);
	/** Open a parameter's pie where its name was pressed (left or right button). */
	function openParamPie(e: PointerEvent | MouseEvent, key: string) {
		const s = stageRef;
		if (!s) return;
		const pie = paramPie(s, key);
		if (!pie) return;
		e.preventDefault();
		openPie = { pie, at: { x: e.clientX, y: e.clientY }, actor: -1 };
	}
	const SEQUENCE_RULES: { id: SequenceRule; label: string; about: string; count: string }[] = [
		{ id: 'arms', label: 'By arm', about: 'Dancer number modulo the count: in the sunflower, 8, 13 or 21 trace its spiral arms', count: 'Arms' },
		{ id: 'runs', label: 'In runs', about: 'The count of one dance, then the count of the next', count: 'Run' },
		{ id: 'bands', label: 'In bands', about: 'Rings from the center out, the count of them', count: 'Bands' },
	];

	/** The production number: how many dance, in what formation, doing what. */
	let prod = $state<ProductionState | null>(null);
	/** The People slider runs on a square curve, so the small counts get most of its travel. */
	const PEOPLE_TRAVEL = 1000;
	const peopleFromTravel = (v: number) => Math.max(1, Math.round(1 + (v / PEOPLE_TRAVEL) ** 2 * (MAX_DANCERS - 1)));
	const travelFromPeople = (n: number) => Math.round(Math.sqrt((n - 1) / (MAX_DANCERS - 1)) * PEOPLE_TRAVEL);
	function onProductionChange(s: MooShowStage) {
		const before = prod?.count;
		prod = s.production;
		if (!prod.sceneIntact) sceneVal = '';
		if (prod.count !== before) rebuildActorOptions(s);
	}
	let cameraSimName = $state('');

	let stageRef = $state<MooShowStage | null>(null);
	let filesApiError = $state<string | null>(null);
	let filesBusy = $state(false);
	let scanRoots = $state<ScanRoot[]>([]);
	let rootPathInput = $state('');
	let rootNameInput = $state('');
	let rootDescriptionInput = $state('');
	let rootContentAllInput = $state(true);
	let rootContentTypesInput = $state<RootContentMap>(emptyRootContentMap());
	let scanRun = $state<ScanRun | null>(null);
	let editingRootId = $state<string | null>(null);
	let editRootNameInput = $state('');
	let editRootDescriptionInput = $state('');
	let editRootContentAllInput = $state(true);
	let editRootContentTypesInput = $state<RootContentMap>(emptyRootContentMap());
	let catalogRows = $state<CatalogRow[]>([]);
	let catalogKind = $state<CatalogKind>('all');
	let catalogRootId = $state('all');
	let catalogObjectKind = $state('all');
	let catalogText = $state('');
	let catalogBusy = $state(false);
	let catalogTotal = $state(0);
	let catalogOffset = $state(0);
	let catalogLimit = $state(100);

	function apiPath(pathname: string): string {
		const root = (base || '').replace(/\/$/, '');
		return `${root}${pathname}`;
	}

	function errorMessageFromUnknown(error: unknown): string {
		return error instanceof Error ? error.message : String(error);
	}

	async function requestJson<T>(pathname: string, init?: RequestInit): Promise<T> {
		const headers = new Headers(init?.headers);
		if (init?.body && !headers.has('content-type')) {
			headers.set('content-type', 'application/json');
		}
		const response = await fetch(apiPath(pathname), { ...init, headers });
		let payload: unknown = null;
		try {
			payload = await response.json();
		} catch {
			// Keep payload null; response status handling below still applies.
		}
		if (!response.ok) {
			let msg = `${response.status} ${response.statusText}`;
			if (payload && typeof payload === 'object' && 'error' in payload) {
				msg = String((payload as { error: unknown }).error);
			}
			throw new Error(msg);
		}
		return payload as T;
	}

	async function refreshScanRoots(): Promise<void> {
		filesBusy = true;
		try {
			const result = await requestJson<{ roots: ScanRoot[] }>('/api/files/roots');
			scanRoots = result.roots;
			filesApiError = null;
			filesServer = true;
		} catch (error) {
			// No file server (a static site): the Roots and Catalog tabs stay hidden. Once it has
			// answered, a later failure is shown in the tab.
			if (filesServer) filesApiError = `The file server stopped answering: ${errorMessageFromUnknown(error)}`;
			else console.info('[VitaMooSpace] no file server here; the Roots and Catalog tabs are hidden');
		} finally {
			filesBusy = false;
		}
	}

	function cloneContentMap(source: RootContentMap): RootContentMap {
		const next: RootContentMap = {};
		for (const [type, enabled] of Object.entries(source)) {
			if (typeof enabled === 'boolean') next[type] = enabled;
		}
		for (const option of ROOT_CONTENT_OPTIONS) {
			if (next[option.value] === undefined) next[option.value] = false;
		}
		return next;
	}

	function selectedContentLabelList(selection: RootContentSelection): string {
		if (selection.all) return 'All';
		const labels: string[] = [];
		for (const option of ROOT_CONTENT_OPTIONS) {
			if (selection.types[option.value]) labels.push(option.label);
		}
		return labels.length > 0 ? labels.join(', ') : '(none)';
	}

	function discoveryBucketCount(map: RootDiscoveryBucketMap, key: string): number {
		const rows = map[key];
		return Array.isArray(rows) ? rows.length : 0;
	}

	function detectedContentLabelList(root: ScanRoot): string {
		const labels: string[] = [];
		for (const option of ROOT_CONTENT_OPTIONS) {
			const count = discoveryBucketCount(root.discoveryBuckets.byContentType, option.value);
			if (count > 0) labels.push(`${option.label}: ${count}`);
		}
		return labels.length > 0 ? labels.join(', ') : '(none discovered yet)';
	}

	function objectKindCountRows(root: ScanRoot): { kind: string; count: number }[] {
		const rows: { kind: string; count: number }[] = [];
		for (const [kind, refs] of Object.entries(root.discoveryBuckets.byObjectKind)) {
			const count = Array.isArray(refs) ? refs.length : 0;
			if (count > 0) rows.push({ kind, count });
		}
		rows.sort((a, b) => {
			const byCount = b.count - a.count;
			if (byCount !== 0) return byCount;
			return a.kind.localeCompare(b.kind);
		});
		return rows;
	}

	function objectKindRowsShown(root: ScanRoot, limit = 8): { kind: string; count: number }[] {
		return objectKindCountRows(root).slice(0, limit);
	}

	function objectKindOverflowCount(root: ScanRoot, limit = 8): number {
		const total = objectKindCountRows(root).length;
		return total > limit ? total - limit : 0;
	}

	function setCreateRootAll(checked: boolean): void {
		rootContentAllInput = checked;
	}

	function setCreateRootType(type: RootContentType, checked: boolean): void {
		rootContentTypesInput = { ...rootContentTypesInput, [type]: checked };
	}

	function setEditRootAll(checked: boolean): void {
		editRootContentAllInput = checked;
	}

	function setEditRootType(type: RootContentType, checked: boolean): void {
		editRootContentTypesInput = { ...editRootContentTypesInput, [type]: checked };
	}

	function clearRootCreateForm(): void {
		rootPathInput = '';
		rootNameInput = '';
		rootDescriptionInput = '';
		rootContentAllInput = true;
		rootContentTypesInput = emptyRootContentMap();
	}

	async function addScanRoot(): Promise<void> {
		const pathText = rootPathInput.trim();
		if (!pathText) return;
		filesBusy = true;
		try {
			await requestJson<{ root: ScanRoot }>('/api/files/roots', {
				method: 'POST',
				body: JSON.stringify({
					path: pathText,
					rootType: ROOT_TYPE_LOCAL_PATH,
					name: rootNameInput.trim(),
					description: rootDescriptionInput.trim(),
					contentSelection: {
						all: rootContentAllInput,
						types: rootContentTypesInput,
					},
				})
			});
			clearRootCreateForm();
			await refreshScanRoots();
		} catch (error) {
			filesApiError = `Add root failed: ${errorMessageFromUnknown(error)}`;
		} finally {
			filesBusy = false;
		}
	}

	async function removeScanRoot(rootId: string): Promise<void> {
		filesBusy = true;
		try {
			await requestJson<{ ok: boolean }>(`/api/files/roots/${encodeURIComponent(rootId)}`, {
				method: 'DELETE'
			});
			await refreshScanRoots();
			if (catalogRootId === rootId) catalogRootId = 'all';
			await refreshCatalogRows(true);
		} catch (error) {
			filesApiError = `Remove root failed: ${errorMessageFromUnknown(error)}`;
		} finally {
			filesBusy = false;
		}
	}

	async function toggleScanRootEnabled(root: ScanRoot): Promise<void> {
		filesBusy = true;
		try {
			await requestJson<{ root: ScanRoot }>(`/api/files/roots/${encodeURIComponent(root.id)}`, {
				method: 'PATCH',
				body: JSON.stringify({ enabled: !root.enabled })
			});
			await refreshScanRoots();
		} catch (error) {
			filesApiError = `Update root failed: ${errorMessageFromUnknown(error)}`;
		} finally {
			filesBusy = false;
		}
	}

	function beginEditRoot(root: ScanRoot): void {
		editingRootId = root.id;
		editRootNameInput = root.name;
		editRootDescriptionInput = root.description;
		editRootContentAllInput = root.contentSelection.all;
		editRootContentTypesInput = cloneContentMap(root.contentSelection.types);
	}

	function cancelEditRoot(): void {
		editingRootId = null;
		editRootNameInput = '';
		editRootDescriptionInput = '';
		editRootContentAllInput = true;
		editRootContentTypesInput = emptyRootContentMap();
	}

	async function saveEditRoot(): Promise<void> {
		if (!editingRootId) return;
		filesBusy = true;
		try {
			await requestJson<{ root: ScanRoot }>(`/api/files/roots/${encodeURIComponent(editingRootId)}`, {
				method: 'PATCH',
				body: JSON.stringify({
					name: editRootNameInput.trim(),
					description: editRootDescriptionInput.trim(),
					contentSelection: {
						all: editRootContentAllInput,
						types: editRootContentTypesInput,
					},
				})
			});
			await refreshScanRoots();
			cancelEditRoot();
		} catch (error) {
			filesApiError = `Root update failed: ${errorMessageFromUnknown(error)}`;
		} finally {
			filesBusy = false;
		}
	}

	async function runInventoryScanForRootIds(rootIds: string[]): Promise<void> {
		if (rootIds.length === 0) {
			filesApiError = 'Enable at least one root before scanning.';
			return;
		}
		filesBusy = true;
		try {
			const result = await requestJson<{ run: ScanRun }>('/api/files/scan', {
				method: 'POST',
				body: JSON.stringify({ rootIds })
			});
			scanRun = result.run;
			filesApiError = null;
			await refreshScanRoots();
			await refreshCatalogRows(true);
		} catch (error) {
			filesApiError = `Scan failed: ${errorMessageFromUnknown(error)}`;
		} finally {
			filesBusy = false;
		}
	}

	async function runInventoryScan(): Promise<void> {
		const enabledRootIds = scanRoots.filter((row) => row.enabled).map((row) => row.id);
		await runInventoryScanForRootIds(enabledRootIds);
	}

	async function rescanSingleRoot(rootId: string): Promise<void> {
		await runInventoryScanForRootIds([rootId]);
	}

	async function regrantRootPermission(rootId: string): Promise<void> {
		filesBusy = true;
		try {
			await requestJson<{ root: ScanRoot }>(
				`/api/files/roots/${encodeURIComponent(rootId)}/regrant`,
				{ method: 'POST' },
			);
			await refreshScanRoots();
		} catch (error) {
			filesApiError = `Re-grant failed: ${errorMessageFromUnknown(error)}`;
		} finally {
			filesBusy = false;
		}
	}

	async function refreshScanRun(): Promise<void> {
		if (!scanRun) return;
		filesBusy = true;
		try {
			const result = await requestJson<{ run: ScanRun }>(
				`/api/files/scan/${encodeURIComponent(scanRun.id)}`
			);
			scanRun = result.run;
			filesApiError = null;
		} catch (error) {
			filesApiError = `Scan refresh failed: ${errorMessageFromUnknown(error)}`;
		} finally {
			filesBusy = false;
		}
	}

	function catalogPathPreview(row: CatalogRow): string {
		return row.path.length > 96 ? `${row.path.slice(0, 93)}...` : row.path;
	}

	function rootDisplayName(rootId: string): string {
		const root = scanRoots.find((row) => row.id === rootId);
		if (!root) return rootId;
		return root.name;
	}

	function rootPermissionSummary(root: ScanRoot): string {
		return `${root.permissionStatus} (${root.permissionProvider})`;
	}

	async function jumpToCatalogObjectKind(rootId: string, objectKind: string): Promise<void> {
		sidebarTab = 'catalog';
		catalogRootId = rootId;
		catalogKind = 'object';
		catalogObjectKind = objectKind;
		catalogText = '';
		await refreshCatalogRows(true);
	}

	function catalogKindSupportsObjectKindFilter(): boolean {
		return catalogKind === 'all' || catalogKind === 'object';
	}

	function catalogObjectKindOptions(): string[] {
		const kinds = new Set<string>();
		for (const root of scanRoots) {
			if (catalogRootId !== 'all' && root.id !== catalogRootId) continue;
			for (const [kind, refs] of Object.entries(root.discoveryBuckets.byObjectKind)) {
				if (!Array.isArray(refs) || refs.length === 0) continue;
				kinds.add(kind);
			}
		}
		return Array.from(kinds).sort((a, b) => a.localeCompare(b));
	}

	$effect(() => {
		void catalogKind;
		void catalogRootId;
		void scanRoots;
		if (!catalogKindSupportsObjectKindFilter()) {
			if (catalogObjectKind !== 'all') catalogObjectKind = 'all';
			return;
		}
		const options = catalogObjectKindOptions();
		if (catalogObjectKind !== 'all' && !options.includes(catalogObjectKind)) {
			catalogObjectKind = 'all';
		}
	});

	async function refreshCatalogRows(resetOffset = false): Promise<void> {
		if (resetOffset) catalogOffset = 0;
		catalogBusy = true;
		try {
			const params = new URLSearchParams();
			params.set('rootId', catalogRootId);
			params.set('kind', catalogKind);
			if (catalogKindSupportsObjectKindFilter() && catalogObjectKind !== 'all') {
				params.set('objectKind', catalogObjectKind);
			}
			params.set('text', catalogText);
			params.set('offset', String(catalogOffset));
			params.set('limit', String(catalogLimit));
			const result = await requestJson<CatalogResponse>(`/api/files/catalog?${params.toString()}`);
			catalogRows = result.rows;
			catalogTotal = result.total;
			catalogOffset = result.offset;
			catalogLimit = result.limit;
			filesApiError = null;
		} catch (error) {
			filesApiError = `Catalog query failed: ${errorMessageFromUnknown(error)}`;
		} finally {
			catalogBusy = false;
		}
	}

	async function catalogPage(delta: number): Promise<void> {
		const nextOffset = Math.max(0, catalogOffset + delta * catalogLimit);
		if (nextOffset >= catalogTotal && delta > 0) return;
		catalogOffset = nextOffset;
		await refreshCatalogRows(false);
	}

	function applyDistBtnClasses(which: 'far' | 'medium' | 'near') {
		distFarActive = which === 'far';
		distMedActive = which === 'medium';
		distNearActive = which === 'near';
	}

	function setDistance(s: MooShowStage, preset: 'far' | 'medium' | 'near') {
		switch (preset) {
			case 'far':
				zoom = 300;
				break;
			case 'medium':
				zoom = 140;
				break;
			case 'near':
				zoom = 70;
				break;
		}
		s.spin.zoom = zoom;
		applyDistBtnClasses(preset);
		s.render();
	}

	function syncPauseUi(s: MooShowStage) {
		pauseActive = s.paused;
		pauseLabel = s.paused ? 'Play' : 'Pause';
	}

	function pushSpinToStage(s: MooShowStage) {
		s.spin.rotY = rotY;
		s.spin.rotX = rotX;
		s.spin.zoom = zoom;
		s.speedScale = speed / 100;
		s.render();
	}

	/** Range inputs use `value={…}` + oninput so wheel/drag orbit sync updates the thumb (Svelte bind:value can miss external updates). */
	function onRotYRangeInput(e: Event) {
		const v = (e.currentTarget as HTMLInputElement).valueAsNumber;
		rotY = v;
		if (stageRef) pushSpinToStage(stageRef);
	}

	function onRotXRangeInput(e: Event) {
		const v = (e.currentTarget as HTMLInputElement).valueAsNumber;
		rotX = v;
		if (stageRef) pushSpinToStage(stageRef);
	}

	function onZoomRangeInput(e: Event) {
		// The slider runs along the log of the distance: as fine close up as far away.
		const z = sliderToZoom((e.currentTarget as HTMLInputElement).valueAsNumber);
		zoom = z;
		if (stageRef) {
			stageRef.spin.zoom = z;
			distFarActive = false;
			distMedActive = false;
			distNearActive = false;
			stageRef.render();
		}
	}

	function rebuildActorOptions(s: MooShowStage) {
		const bodies = s.bodies;
		const opts: { value: string; label: string }[] = [];
		if (bodies.length > 1) {
			opts.push({ value: '-1', label: `All persons (${bodies.length})` });
		}
		for (let i = 0; i < bodies.length; i++) {
			opts.push({ value: String(i), label: bodies[i].actorName || `Person ${i + 1}` });
		}
		actorOptions = opts;
		showActorGroup = bodies.length > 0;

		if (s.selectionKind === 'some') {
			const n = s.selection.length;
			opts.unshift({ value: 'group', label: n ? `-- ${n} selected --` : '-- nobody selected --' });
			actorSelValue = 'group';
		} else if (bodies.length === 1) {
			actorSelValue = '0';
		} else if (bodies.length > 1) {
			actorSelValue = String(s.selectedActor);
		}
	}

	function syncEditingFromStage(s: MooShowStage) {
		const bodies = s.bodies;
		const chars = charactersList;
		const anims = animationList;
		const sel = s.selectedActor;

		if (!s.activeScene || bodies.length === 0) {
			charPlaceholder = '-- all --';
			animPlaceholder = '-- all --';
			return;
		}

		if (sel >= 0 && sel < bodies.length) {
			const body = bodies[sel];
			charPlaceholder = '-- all --';
			animPlaceholder = '-- all --';
			if (body?.personData && chars.length) {
				const ci = chars.findIndex((c) => c.name === body.personData.name);
				if (ci >= 0) charSelValue = String(ci);
			}
			const sk = activeSkillName(body);
			if (sk) {
				const m = matchSkillValue(sk, anims);
				if (m) animSelValue = m;
			}
		} else {
			// The selected Sims (everyone, or a set): show their template and skill when they share
			// one, and otherwise say how many different ones there are.
			const chosen = s.selection.map((i) => bodies[i]).filter(Boolean);
			if (!chosen.length) {
				charSelValue = '';
				animSelValue = '';
				charPlaceholder = '-- nobody selected --';
				animPlaceholder = '-- nobody selected --';
				return;
			}
			const charNames = new Set(chosen.map((b) => b.personData?.name ?? ''));
			if (charNames.size === 1 && chars.length) {
				const ci = chars.findIndex((c) => c.name === [...charNames][0]);
				charSelValue = ci >= 0 ? String(ci) : '';
				charPlaceholder = '-- all --';
			} else {
				charSelValue = '';
				charPlaceholder = `-- ${charNames.size} different templates --`;
			}
			const animNames = new Set(chosen.map((b) => activeSkillName(b) ?? ''));
			const firstAnim = [...animNames][0];
			if (animNames.size === 1 && firstAnim) {
				const m = matchSkillValue(firstAnim, anims);
				animSelValue = m || '';
				animPlaceholder = '-- all --';
			} else {
				animSelValue = '';
				animPlaceholder = `-- ${animNames.size} different skills --`;
			}
		}
	}

	async function afterPackLoaded(s: MooShowStage) {
		scenesList = [...s.scenes];
		charactersList = [...s.characters];
		animationList = filterSkillNames([...s.skillNames]).sort((a, b) => a.localeCompare(b));
		const si = scenesList.length > 1 ? 1 : 0;
		sceneVal = String(si);
		await s.setScene(si);
		rebuildActorOptions(s);
		syncEditingFromStage(s);
	}

	async function applyDemoPack(s: MooShowStage) {
		const pack = DEMO_PACKS.find((p) => p.id === packVal);
		if (!pack) return;
		const previousGood = lastGoodPackId;
		packBusy = true;
		errorMsg = null;
		try {
			await s.loadContentIndex(pack.indexUrl, (msg) => {
				loadText = msg;
			});
			await afterPackLoaded(s);
			lastGoodPackId = pack.id;
		} catch (e) {
			const primary = e instanceof Error ? e.message : String(e);
			packVal = previousGood;
			const restore = DEMO_PACKS.find((p) => p.id === previousGood);
			if (restore && restore.indexUrl !== pack.indexUrl) {
				try {
					await s.loadContentIndex(restore.indexUrl, () => {});
					await afterPackLoaded(s);
					errorMsg = `Could not load ${pack.label}. ${primary} Restored ${restore.label}.`;
				} catch (e2) {
					errorMsg = `${primary} (could not restore prior pack: ${e2 instanceof Error ? e2.message : String(e2)})`;
					s.render();
					return;
				}
			} else {
				errorMsg = primary;
			}
		} finally {
			packBusy = false;
			loadText = '';
		}
		s.render();
	}

	async function onScenePick(s: MooShowStage) {
		const idx = parseInt(sceneVal, 10);
		if (isNaN(idx)) return;
		await s.setScene(idx);
		rebuildActorOptions(s);
		syncEditingFromStage(s);
		s.render();
	}

	async function stepScene(s: MooShowStage, dir: number) {
		const n = scenesList.length;
		if (n <= 1) return;
		let idx = parseInt(sceneVal, 10);
		// From -- none --, ‹ goes to the first scene and › to the last.
		if (isNaN(idx)) idx = dir < 0 ? 0 : n - 1;
		else idx = (idx + dir + n) % n;
		sceneVal = String(idx);
		await onScenePick(s);
	}

	function onActorPick(s: MooShowStage) {
		if (actorSelValue === 'group') return;
		const idx = parseInt(actorSelValue, 10);
		if (isNaN(idx)) return;
		s.selectActor(idx);
		actorSelValue = String(idx);
		syncEditingFromStage(s);
		s.render();
	}

	function stepActor(s: MooShowStage, dir: number) {
		const bodies = s.bodies;
		if (bodies.length === 0) return;
		// Through someone's eyes, step person to person (All persons has no eyes).
		const minIdx = bodies.length > 1 && s.cameraMode.kind === 'orbit' ? -1 : 0;
		let idx = parseInt(actorSelValue, 10);
		// From a set (-- 5 selected --), ‹ goes to its first Sim and › to its last.
		if (isNaN(idx) && s.selectionKind === 'some' && s.selection.length) idx = (dir < 0 ? s.selection[0] : s.selection[s.selection.length - 1]) - dir;
		else if (isNaN(idx)) idx = minIdx;
		idx += dir;
		if (idx < minIdx) idx = bodies.length - 1;
		if (idx >= bodies.length) idx = minIdx;
		actorSelValue = String(idx);
		s.selectActor(idx);
		syncEditingFromStage(s);
		s.render();
	}

	async function applyCharChange(s: MooShowStage, charIdx: number) {
		const inScene = s.activeScene !== null;
		const sel = s.selectedActor;
		if (inScene && sel >= 0) {
			await s.replaceActorCharacter(sel, charIdx);
		} else if (inScene && sel < 0) {
			for (const i of s.selection) await s.replaceActorCharacter(i, charIdx);
		} else {
			await s.setCharacterSolo(charIdx);
			rebuildActorOptions(s);
		}
		syncEditingFromStage(s);
		s.render();
	}

	async function onCharacterChange(s: MooShowStage) {
		const idx = parseInt(charSelValue, 10);
		if (isNaN(idx)) return;
		await applyCharChange(s, idx);
	}

	async function stepCharacter(s: MooShowStage, dir: number) {
		const chars = charactersList;
		if (!chars.length) return;
		let idx = parseInt(charSelValue, 10);
		// From -- many --, ‹ dresses everyone as the first template and › as the last.
		if (isNaN(idx)) idx = dir < 0 ? 0 : chars.length - 1;
		else idx = (idx + dir + chars.length) % chars.length;
		charSelValue = String(idx);
		await applyCharChange(s, idx);
	}

	async function applyAnimPick(s: MooShowStage) {
		const name = animSelValue;
		if (!name) return;
		const inScene = s.activeScene !== null;
		const sel = s.selectedActor;
		if (inScene && sel >= 0) await s.setAnimation(name, sel);
		else if (s.selectionKind === 'some') await s.setAnimation(name, s.selection);
		else await s.setAnimation(name);
		syncEditingFromStage(s);
	}

	async function stepAnimation(s: MooShowStage, dir: number) {
		const list = animationList;
		if (list.length === 0) return;
		let i = list.indexOf(animSelValue);
		// From -- many --, ‹ gives everyone the first skill and › the last.
		if (i < 0) i = dir < 0 ? 0 : list.length - 1;
		else {
			i += dir;
			if (i < 0) i = list.length - 1;
			if (i >= list.length) i = 0;
		}
		animSelValue = list[i];
		await applyAnimPick(s);
	}

	function togglePause() {
		const s = stageRef;
		if (!s) return;
		s.togglePause();
		syncPauseUi(s);
	}

	function handleKeyAction(s: MooShowStage, action: KeyAction, value?: number) {
		switch (action) {
			case 'stepSceneNext':
				void stepScene(s, 1);
				break;
			case 'stepScenePrev':
				void stepScene(s, -1);
				break;
			case 'stepActorNext':
				stepActor(s, 1);
				break;
			case 'stepActorPrev':
				stepActor(s, -1);
				break;
			case 'stepCharacterNext':
				void stepCharacter(s, 1);
				break;
			case 'stepCharacterPrev':
				void stepCharacter(s, -1);
				break;
			case 'stepAnimationNext':
				void stepAnimation(s, 1);
				break;
			case 'stepAnimationPrev':
				void stepAnimation(s, -1);
				break;
			case 'togglePause':
				syncPauseUi(s);
				break;
			case 'setSpeed':
				if (value !== undefined) speed = value;
				syncPauseUi(s);
				break;
			default:
				break;
		}
	}

	onMount(() => {
		let canceled = false;
		let stage: MooShowStage | null = null;
		let msgInterval: ReturnType<typeof setInterval> | null = null;

		void refreshScanRoots().then(() => {
			if (filesServer) void refreshCatalogRows(true);
		});

		const pathRoot = (base || '').replace(/\/$/, '');
		const assetsBaseUrl = `${pathRoot}/data/`;

		(async () => {
			const el = canvasEl;
			if (!el) {
				errorMsg = 'Canvas not ready.';
				return;
			}
			const webgpu = (navigator as Navigator & { gpu?: unknown }).gpu;
			if (!webgpu) {
				errorMsg =
					'WebGPU is not available. Use a supported browser (e.g. current Chrome or Edge) with hardware acceleration enabled.';
				return;
			}

			let msgIdx = 0;
			loadText = LOADING_MESSAGES[0] ?? 'Loading VitaMoo...';
			msgInterval = setInterval(() => {
				msgIdx = (msgIdx + 1) % LOADING_MESSAGES.length;
				loadText = LOADING_MESSAGES[msgIdx] ?? loadText;
			}, 800);

			try {
				stage = createMooShowStage({
					canvas: el,
					assetsBaseUrl,
					characterPipeline: { animation: 'gpu', deformation: 'gpu' },
					hooks: {
						onMenu: ({ actor, clientX, clientY }) => {
							if (canceled || !stage) return;
							openPie = {
								pie: actor >= 0 ? simPie(stage, actor) : stagePie(stage),
								at: { x: clientX, y: clientY },
								actor,
							};
						},
						onOrbitViewChange: (s) => {
							if (canceled) return;
							rotY = Math.round(s.rotY);
							rotX = Math.round(s.rotX);
							zoom = s.zoom;
						},
						onKeyAction: (action, v) => {
							if (stage) handleKeyAction(stage, action, v);
						},
						onProductionChange: () => {
							if (stage && !canceled) onProductionChange(stage);
						},
						onDancesChange: () => {
							if (stage && !canceled) syncEditingFromStage(stage);
						},
						onCameraModeChange: (mode) => {
							if (canceled) return;
							cameraKind = mode.kind;
							cameraSimName = mode.kind === 'orbit' ? '' : stage?.bodies[mode.actor]?.actorName || 'a Sim';
						},
						onSelectionChange: () => {
							if (!stage) return;
							const bodies = stage.bodies;
							if (stage.selectionKind === 'some' || actorOptions[0]?.value === 'group') {
								rebuildActorOptions(stage);
							} else if (bodies.length > 1) {
								actorSelValue = String(stage.selectedActor);
							}
							syncEditingFromStage(stage);
						},
					},
				});
				// Every change goes through one command bus (keys and the controller too, through the
				// stage's commander), so a performance can be recorded and played back.
				const raw = stage;
				const bus = vitamooBus(raw);
				const viaBus = commandStage(bus, raw);
				raw.commander = viaBus;
				performanceRec = new Performance(bus, raw, () => {
					perfTick += 1;
					perfState = performanceRec?.state ?? 'idle';
					perfHasStream = !!performanceRec?.stream;
				});
				stage = viaBus;
				stageRef = viaBus;
				// Dev builds: the stage on window, to look at it from the console or a test.
				if (import.meta.env.DEV) {
					const w = window as unknown as { __mooStage?: MooShowStage; __mooBus?: unknown; __mooPerformance?: unknown };
					w.__mooStage = raw;
					w.__mooBus = bus;
					w.__mooPerformance = performanceRec;
				}

				if (canceled) {
					stage.destroy();
					return;
				}

				const initialPack = DEMO_PACKS.find((p) => p.id === packVal) ?? DEMO_PACKS[0];
				await stage.loadContentIndex(initialPack.indexUrl, (msg) => {
					if (!canceled) loadText = msg;
				});

				if (canceled) {
					stage.destroy();
					return;
				}

				await afterPackLoaded(stage);
				lastGoodPackId = initialPack.id;

				if (canceled) {
					stage.destroy();
					return;
				}

				stage.spin.rotY = rotY;
				stage.spin.rotX = rotX;
				stage.spin.zoom = zoom;
				stage.speedScale = speed / 100;
				applyDistBtnClasses('medium');

				if (msgInterval) {
					clearInterval(msgInterval);
					msgInterval = null;
				}
				overlayDone = true;
				uiReady = true;
				// Ways in from outside: the Machine Room's port, and the other windows of this show.
				const portOff = installVitaMooPort(bus, raw);
				const linkOff = linkWindows(bus, raw, () => uiReady);
				unlink = () => { portOff(); linkOff(); };
				document.addEventListener('fullscreenchange', () => (fullScreen = !!document.fullscreenElement));
				setTimeout(() => {
					loadText = '';
				}, 500);

				stage.start();
			} catch (e) {
				if (msgInterval) clearInterval(msgInterval);
				if (!canceled) {
					errorMsg = e instanceof Error ? e.message : String(e);
				}
				stage?.destroy();
				stage = null;
				stageRef = null;
			}
		})();

		return () => {
			canceled = true;
			if (msgInterval) clearInterval(msgInterval);
			unlink?.();
			stage?.destroy();
			stageRef = null;
		};
	});
</script>

<div class="vitamoo-legacy">
	{#if errorMsg}
		<div class="banner error" role="alert">{errorMsg}</div>
	{/if}

	<div class="layout">
		{#if sidebarCollapsed}
		<button
			type="button"
			class="sidebar-disclosure sidebar-disclosure-pinned"
			onclick={toggleSidebarCollapsed}
			aria-expanded={false}
			title="Show panel"
			aria-label="Show panel"
		>›</button
		>
		<button
			type="button"
			class="sidebar-resize sidebar-resize-pinned-collapsed"
			aria-label="Resize panel width"
			title="Resize panel width"
			onmousedown={beginSidebarResize}
			onkeydown={handleSidebarResizeKeydown}
		></button>
		{/if}
		{#if !sidebarCollapsed}
		<div class="sidebar-shell" style:width="{sidebarWidth}px">
			<div class="sidebar-panel-head">
				<button
					type="button"
					class="sidebar-disclosure"
					onclick={toggleSidebarCollapsed}
					aria-expanded={true}
					aria-controls="sidebar-panel-scroll"
					title="Hide panel"
					aria-label="Hide panel"
				>‹</button
				>
				<div class="sidebar-panel-title">
					<span class="sidebar-title-brand">VitaMoo</span>
					<span class="sidebar-title-sep">:</span>
					<span class="sidebar-title-tagline">Spin the Sims!</span>
				</div>
			</div>
			<div class="sidebar-toolbar">
					<div
						class="sidebar-tabs"
						role="tablist"
						aria-label="Sidebar panels"
						aria-orientation="horizontal"
					>
						<button
							type="button"
							class="sidebar-tab"
							id="sidebar-tab-demo"
							role="tab"
							aria-selected={sidebarTab === 'demo'}
							aria-controls="sidebar-panel-demo"
							tabindex={sidebarTab === 'demo' ? 0 : -1}
							onclick={() => setSidebarTab('demo')}
							onkeydown={(e) => handleSidebarTabKeydown(e, 'demo')}
						>Demo</button
						>
						{#if filesServer}
						<button
							type="button"
							class="sidebar-tab"
							id="sidebar-tab-roots"
							role="tab"
							aria-selected={sidebarTab === 'roots'}
							aria-controls="sidebar-panel-roots"
							tabindex={sidebarTab === 'roots' ? 0 : -1}
							onclick={() => setSidebarTab('roots')}
							onkeydown={(e) => handleSidebarTabKeydown(e, 'roots')}
						>Roots</button
						>
						{/if}
						{#if filesServer}
						<button
							type="button"
							class="sidebar-tab"
							id="sidebar-tab-catalog"
							role="tab"
							aria-selected={sidebarTab === 'catalog'}
							aria-controls="sidebar-panel-catalog"
							tabindex={sidebarTab === 'catalog' ? 0 : -1}
							onclick={() => setSidebarTab('catalog')}
							onkeydown={(e) => handleSidebarTabKeydown(e, 'catalog')}
						>Catalog</button
						>
						{/if}
						<button
							type="button"
							class="sidebar-tab"
							id="sidebar-tab-help"
							role="tab"
							aria-selected={sidebarTab === 'help'}
							aria-controls="sidebar-panel-help"
							tabindex={sidebarTab === 'help' ? 0 : -1}
							onclick={() => setSidebarTab('help')}
							onkeydown={(e) => handleSidebarTabKeydown(e, 'help')}
						>Help</button
						>
						<button
							type="button"
							class="sidebar-tab"
							id="sidebar-tab-debug"
							role="tab"
							aria-selected={sidebarTab === 'debug'}
							aria-controls="sidebar-panel-debug"
							tabindex={sidebarTab === 'debug' ? 0 : -1}
							onclick={() => setSidebarTab('debug')}
							onkeydown={(e) => handleSidebarTabKeydown(e, 'debug')}
						>Debug</button
						>
					</div>
			</div>
			<div class="sidebar-scroll" id="sidebar-panel-scroll">
				{#if sidebarTab === 'demo'}
				<div
					class="sidebar-tab-panel demo-panels"
					role="tabpanel"
					id="sidebar-panel-demo"
					aria-labelledby="sidebar-tab-demo"
				>
				<!-- Which demo pack: shown once there is more than one to choose from. -->
				{#if DEMO_PACKS.length > 1}
				<details use:remembered class="demo-submenu" open>
					<summary class="demo-submenu-title">Content</summary>
					<div class="demo-submenu-body">
						<label class="demo-field-label" for="selPack">Demo pack</label>
						<div class="select-step">
							<button type="button" class="step-btn" id="selPackPrev" title="Previous demo pack (hold Space or Enter to run through)" aria-label="Previous demo pack" disabled={!uiReady || packBusy} use:stepper={() => stepSelect('selPack', -1)}>&lsaquo;</button>
<select
							id="selPack"
							bind:value={packVal}
							disabled={!uiReady || packBusy}
							onchange={() => stageRef && applyDemoPack(stageRef)}
						>
							{#each DEMO_PACKS as p (p.id)}
								<option value={p.id}>{p.label}</option>
							{/each}
						</select>
							<button type="button" class="step-btn" id="selPackNext" title="Next demo pack (hold Space or Enter to run through)" aria-label="Next demo pack" disabled={!uiReady || packBusy} use:stepper={() => stepSelect('selPack', 1)}>&rsaquo;</button>
						</div>
						<p class="demo-field-hint">
							Exchange JSON lists playing scenes and templates; <code>assetIndexRef</code> loads mesh
							lists. Pure glTF and other 3D interchanges are separate files referenced from the
							exchange.
						</p>
					</div>
				</details>
				{/if}

				<details use:remembered class="demo-submenu" open>
					<summary class="demo-submenu-title">Playing scene</summary>
					<div class="demo-submenu-body">
					<div class="select-step">
						<button type="button" class="step-btn" id="btnScenePrev" title="Previous playing scene (hold Space or Enter to run through)" aria-label="Previous playing scene" disabled={!uiReady || packBusy} use:stepper={() => { if (stageRef) void stepScene(stageRef, -1); }}>&lsaquo;</button>
						<select
						id="selScene"
						bind:value={sceneVal}
						disabled={!uiReady || packBusy}
						onchange={() => stageRef && onScenePick(stageRef)}
					>
						{#if prod && !prod.sceneIntact}
							<option value="">-- none --</option>
						{/if}
						{#each scenesList as sc, i (sc.id)}
							<option value={String(i)}>{sc.name}</option>
						{/each}
					</select>
						<button type="button" class="step-btn" id="btnSceneNext" title="Next playing scene (hold Space or Enter to run through)" aria-label="Next playing scene" disabled={!uiReady || packBusy} use:stepper={() => { if (stageRef) void stepScene(stageRef, 1); }}>&rsaquo;</button>
					</div>
					</div>
				</details>

				{#if prod && stageRef}
				{@const st = stageRef}
				<details use:remembered class="demo-submenu production" open>
					<summary class="demo-submenu-title">Production number</summary>
					<div class="demo-submenu-body">
						<label class="demo-field-label" for="prodPeople">People: {prod.growingTo ? `${prod.count} → ${prod.growingTo}` : prod.count}</label>
						<div class="select-step">
							<button type="button" class="step-btn" id="prodPeoplePrev" title="One fewer (key −, Shift for ten)" aria-label="One fewer person" use:stepper={() => void st.setCrowdSize((prod?.growingTo ?? prod?.count ?? 1) - 1)}>&lsaquo;</button>
							<input id="prodPeople" type="range" min="0" max={PEOPLE_TRAVEL} value={travelFromPeople(prod.growingTo ?? prod.count)} oninput={(e) => void st.setCrowdSize(peopleFromTravel((e.currentTarget as HTMLInputElement).valueAsNumber))} title="How many dance: dial down to hide the newest, back up to bring them back" />
							<button type="button" class="step-btn" id="prodPeopleNext" title="One more (key =, Shift for ten)" aria-label="One more person" use:stepper={() => void st.setCrowdSize((prod?.growingTo ?? prod?.count ?? 0) + 1)}>&rsaquo;</button>
						</div>

						<label class="demo-field-label" for="prodFormation">Formation <kbd>G</kbd></label>
						<div class="select-step">
							<button type="button" class="step-btn" id="prodFormationPrev" title="Previous formation (Shift+G)" aria-label="Previous formation" use:stepper={() => st.stepFormation(-1)}>&lsaquo;</button>
							<select id="prodFormation" value={prod.formation?.id ?? ''} onchange={(e) => st.setFormation((e.currentTarget as HTMLSelectElement).value || null)}>
								<option value="" title="Nobody is moved: they stay where they are, and the Dancer panel can place them by hand">{prod.sceneIntact ? '-- as the scene placed them --' : '-- where they stand --'}</option>
								{#each st.formations as f (f.id)}
									<option value={f.id} title={f.about}>{f.label}</option>
								{/each}
							</select>
							<button type="button" class="step-btn" id="prodFormationNext" title="Next formation (G)" aria-label="Next formation" use:stepper={() => st.stepFormation(1)}>&rsaquo;</button>
						</div>
						{#if prod.formation}
							<p class="demo-field-hint">{prod.formation.about}</p>
							{#each prod.params as p, pi (p.key)}
								<div class="prod-param" class:focused={pi === prod.paramFocus}>
									<button
										type="button"
										class="param-name"
										class:moving={p.bouncing}
										title={`${p.about}. Press for its pie menu: bounce, wrap, smooth, drift, faster, slower, its limits, its graph`}
										onpointerdown={(e) => openParamPie(e, p.key)}
										oncontextmenu={(e) => e.preventDefault()}
										onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); openParamPie(new MouseEvent('click', { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }), p.key); } }}
									><span class="pie-mark" aria-hidden="true">◔</span> {p.label}</button>
									<input id={`prodParam-${p.key}`} type="range" min={p.min} max={p.max} step={p.step} value={p.value} title={p.about} aria-label={p.label}
										onpointerdown={() => st.holdParam(p.key, true)} onpointerup={() => st.holdParam(p.key, false)}
										oninput={(e) => st.setFormationParam(p.key, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
									<span class="param-btns">
										<button type="button" class="bounce-btn" class:on={p.bouncing} aria-pressed={p.bouncing} title={p.bouncing ? `${p.motion}: press to hold it still` : 'Let it bounce between its limits by itself'} onclick={() => st.setParamBouncing(p.key, !p.bouncing)}>{p.motion === 'wrap' ? '↻' : p.motion === 'smooth' ? '∿' : p.motion === 'drift' ? '≈' : '⟲'}</button>
										<button type="button" class="bounce-btn" class:on={paramOpen.includes(p.key)} aria-expanded={paramOpen.includes(p.key)} title="Its full controls: how it moves, its limits, its speed and its graph" onclick={() => toggleParamOpen(p.key)}>⋯</button>
									</span>
								</div>
								{#if paramOpen.includes(p.key)}
									{@const span = p.max - p.min}
									{@const fmt = (v: number) => (Math.abs(span) >= 20 ? v.toFixed(0) : v.toFixed(2))}
									<div class="param-more">
										<div class="prod-param">
											<label for={`prodMotion-${p.key}`}>Moves</label>
											<select id={`prodMotion-${p.key}`} value={p.motion} onchange={(e) => st.setParamMotion(p.key, (e.currentTarget as HTMLSelectElement).value as never)}>
												{#each st.paramMotions as m (m.id)}<option value={m.id} title={m.about}>{m.label}</option>{/each}
											</select>
										</div>
										<div class="prod-param">
											<label for={`prodHi-${p.key}`} title="The top limit it moves up to">High</label>
											<input id={`prodHi-${p.key}`} type="range" min={p.min} max={p.max} step={p.step} value={p.hi} oninput={(e) => st.setParamRange(p.key, p.lo, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
											<span class="prod-value">{fmt(p.hi)}</span>
										</div>
										<div class="prod-param">
											<label for={`prodLo-${p.key}`} title="The bottom limit it moves down to">Low</label>
											<input id={`prodLo-${p.key}`} type="range" min={p.min} max={p.max} step={p.step} value={p.lo} oninput={(e) => st.setParamRange(p.key, (e.currentTarget as HTMLInputElement).valueAsNumber, p.hi)} />
											<span class="prod-value">{fmt(p.lo)}</span>
										</div>
										<div class="prod-param">
											<label for={`prodRate-${p.key}`} title="How much of the way between its limits it travels a second">Speed</label>
											<input id={`prodRate-${p.key}`} type="range" min="-5" max="1.4" step="0.01" value={Math.log(p.rate)} oninput={(e) => st.setParamRate(p.key, Math.exp((e.currentTarget as HTMLInputElement).valueAsNumber))} />
											<span class="prod-value">{(p.rate * 100).toFixed(p.rate < 0.1 ? 1 : 0)}%/s</span>
										</div>
										<ParamGraph stage={st} key={p.key} />
										<button type="button" class="nav-btn" title="Tap with the beat, two or more times: it swings once a beat, each tap bringing it back to the start of its swing" onclick={() => tapParam(p.key)}>Tap the beat</button>
										<button type="button" class="nav-btn" title="Back to how the formation started it: its first value, still, its whole range, its first speed" onclick={() => st.resetParam(p.key)}>Reset {p.label}</button>
									</div>
								{:else if paramGraphs.includes(p.key)}
									<ParamGraph stage={st} key={p.key} />
								{/if}
							{/each}
							<button type="button" class="nav-btn" title="Every parameter bouncing, or all still (B)" onclick={() => st.toggleBounceAll()}>{prod.params.some((p) => p.bouncing) ? 'Hold still' : 'Bounce them all'} <kbd>B</kbd></button>
						{/if}

						<label class="demo-field-label" for="prodChoreo">Choreography <kbd>M</kbd></label>
						<div class="select-step">
							<button type="button" class="step-btn" id="prodChoreoPrev" title="Previous choreography (Shift+M)" aria-label="Previous choreography" use:stepper={() => st.stepChoreography(-1)}>&lsaquo;</button>
							<select id="prodChoreo" value={prod.choreography} onchange={(e) => void st.setChoreography((e.currentTarget as HTMLSelectElement).value as ChoreographyId)}>
								{#each st.choreographies as c (c.id)}
									<option value={c.id} title={c.about}>{c.label}</option>
								{/each}
							</select>
							<button type="button" class="step-btn" id="prodChoreoNext" title="Next choreography (M)" aria-label="Next choreography" use:stepper={() => st.stepChoreography(1)}>&rsaquo;</button>
						</div>
						{#if prod.choreography === 'sequence'}
							{@const seq = prod.sequence}
							{@const rule = SEQUENCE_RULES.find((r) => r.id === seq.rule) ?? SEQUENCE_RULES[0]}
							{@const names = st.danceNames}
							<div class="sequence-box">
								{#each seq.dances as d, di (di)}
									<div class="select-step">
										<button type="button" class="step-btn" title="Previous dance for this place in the sequence" aria-label="Previous dance" use:stepper={() => { const k = names.indexOf(seq.dances[di]); const next = [...seq.dances]; next[di] = names[(k - 1 + names.length) % names.length]; void st.setSequence({ dances: next }); }}>&lsaquo;</button>
										<select value={d} aria-label={`Dance ${di + 1} of the sequence`} onchange={(e) => { const next = [...seq.dances]; next[di] = (e.currentTarget as HTMLSelectElement).value; void st.setSequence({ dances: next }); }}>
											{#each names as n (n)}<option value={n}>{n.replace(/^a2o-/, '')}</option>{/each}
										</select>
										<button type="button" class="step-btn" title="Next dance for this place in the sequence" aria-label="Next dance" use:stepper={() => { const k = names.indexOf(seq.dances[di]); const next = [...seq.dances]; next[di] = names[(k + 1) % names.length]; void st.setSequence({ dances: next }); }}>&rsaquo;</button>
										<button type="button" class="step-btn" title="Take this dance out of the sequence" aria-label="Remove dance" disabled={seq.dances.length <= 1} onclick={() => void st.setSequence({ dances: seq.dances.filter((_, k) => k !== di) })}>&minus;</button>
									</div>
								{/each}
								<button type="button" class="nav-btn" title="Add the next dance to the sequence" onclick={() => { const last = seq.dances[seq.dances.length - 1]; const k = names.indexOf(last); void st.setSequence({ dances: [...seq.dances, names[(k + 1) % names.length]] }); }}>+ Add a dance</button>
								<div class="select-step">
									<button type="button" class="step-btn" aria-label="Previous rule" use:stepper={() => { const k = SEQUENCE_RULES.indexOf(rule); void st.setSequence({ rule: SEQUENCE_RULES[(k + 2) % 3].id }); }}>&lsaquo;</button>
									<select value={seq.rule} title={rule.about} aria-label="How the dances are dealt out" onchange={(e) => void st.setSequence({ rule: (e.currentTarget as HTMLSelectElement).value as SequenceRule })}>
										{#each SEQUENCE_RULES as r (r.id)}<option value={r.id} title={r.about}>{r.label}</option>{/each}
									</select>
									<button type="button" class="step-btn" aria-label="Next rule" use:stepper={() => { const k = SEQUENCE_RULES.indexOf(rule); void st.setSequence({ rule: SEQUENCE_RULES[(k + 1) % 3].id }); }}>&rsaquo;</button>
								</div>
								<div class="prod-param">
									<label for="seqCount" title={rule.about}>{rule.count}</label>
									<div class="select-step">
										<button type="button" class="step-btn" aria-label={`Fewer ${rule.count.toLowerCase()}`} use:stepper={() => void st.setSequence({ count: seq.count - 1 })}>&lsaquo;</button>
										<input id="seqCount" type="number" min="1" max="1024" value={seq.count} onchange={(e) => void st.setSequence({ count: (e.currentTarget as HTMLInputElement).valueAsNumber })} />
										<button type="button" class="step-btn" aria-label={`More ${rule.count.toLowerCase()}`} use:stepper={() => void st.setSequence({ count: seq.count + 1 })}>&rsaquo;</button>
									</div>
									<span class="prod-value">{seq.rule === 'arms' && [5, 8, 13, 21, 34, 55].includes(seq.count) ? 'Fibonacci' : ''}</span>
								</div>
								<div class="prod-param">
									<label for="seqOffset" title="Shift which dancer starts the sequence">Offset</label>
									<div class="select-step">
										<button type="button" class="step-btn" aria-label="Offset back" use:stepper={() => void st.setSequence({ offset: seq.offset - 1 })}>&lsaquo;</button>
										<input id="seqOffset" type="number" value={seq.offset} onchange={(e) => void st.setSequence({ offset: (e.currentTarget as HTMLInputElement).valueAsNumber })} />
										<button type="button" class="step-btn" aria-label="Offset on" use:stepper={() => void st.setSequence({ offset: seq.offset + 1 })}>&rsaquo;</button>
									</div>
									<span class="prod-value"></span>
								</div>
							</div>
						{/if}
						<div class="prod-param beat-row">
							<button type="button" class="chip-btn" title="Tap with the music, two or more times, to set the show's beat (the ; key)" onclick={() => stageRef?.tapBeat()}>Tap beat</button>
							<span class="prod-value beat-bpm" title="The show's beat, in beats a minute">{prod.beat.bpm ? `${Math.round(prod.beat.bpm)} bpm` : 'no beat'}</span>
							<label class="toggle" title="Moving parameters follow the beat: one swing every ½, 1, 2, 4… beats, starting together on the downbeat"><input type="checkbox" checked={prod.beat.lock} onchange={(e) => st.setBeatLock((e.currentTarget as HTMLInputElement).checked)} /> Lock</label>
						</div>
						<div class="follow-row" title="Follow the piece the Jukebox is playing, from its analysis (beats, energy, sections)">
							<span>Follow the music:</span>
							<label class="toggle"><input type="checkbox" bind:checked={followBeat} /> Beat</label>
							<label class="toggle"><input type="checkbox" bind:checked={followEnergy} /> Energy</label>
							<label class="toggle"><input type="checkbox" bind:checked={followSections} /> Sections</label>
						</div>
						<!-- Always here, one line high, so nothing below moves as it changes or comes and goes. -->
						<p class="demo-field-hint music-line" title={musicLine}>{musicLine || '\u00a0'}</p>
						<div class="prod-param">
							<label class="toggle" title="Do not erase the picture between frames: everyone leaves trails (T)"><input type="checkbox" checked={prod.trails.on} onchange={(e) => st.setTrails((e.currentTarget as HTMLInputElement).checked)} /> Trails</label>
							<input id="prodFade" type="range" min="0" max="0.5" step="0.005" value={prod.trails.fade} aria-label="How fast trails fade" title="How fast the trails fade: 0 never erases" oninput={(e) => st.setTrails(!!prod?.trails.on, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
							<span class="prod-value">{prod.trails.fade === 0 ? 'never' : `fade ${Math.round(prod.trails.fade * 100)}%`}</span>
						</div>
						<div class="prod-param">
							<label class="toggle" title="Scramble suits, as in A Scanner Darkly: each selected Sim a different whole character, over and over (H)"><input type="checkbox" checked={prod.scramble.on} onchange={(e) => void st.setScramble((e.currentTarget as HTMLInputElement).checked)} /> Scramble</label>
							<input type="range" min="1" max="30" step="1" value={prod.scramble.every} aria-label="Frames between scramble-suit changes" title="Frames between changes: 1 is every frame" oninput={(e) => void st.setScramble(!!prod?.scramble.on, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
							<span class="prod-value">{prod.scramble.every === 1 ? 'every frame' : `every ${prod.scramble.every}`}</span>
						</div>
						<div class="prod-param">
							<label for="prodGlide" title="Seconds to glide into a new formation">Glide</label>
							<input id="prodGlide" type="range" min="0" max="5" step="0.05" value={prod.glide} oninput={(e) => st.setGlide((e.currentTarget as HTMLInputElement).valueAsNumber)} />
							<span class="prod-value">{prod.glide.toFixed(1)}s</span>
						</div>
						<div class="prod-param">
							<label for="prodRipple" title="The edge dances behind the center, so moves ripple outward (U, O)">Ripple</label>
							<input id="prodRipple" type="range" min="0" max="1" step="0.025" value={prod.ripple} oninput={(e) => st.setRipple((e.currentTarget as HTMLInputElement).valueAsNumber)} />
							<span class="prod-value">{Math.round(prod.ripple * 100)}%</span>
						</div>
					</div>
				</details>
				{/if}

				{#if performanceRec}
				{@const rec = performanceRec}
				{@const _tick = perfTick}
				<details use:remembered class="demo-submenu" open>
					<summary class="demo-submenu-title">Performance{perfState === 'recording' ? ' ● recording' : perfState === 'playing' ? ' ▶ playing' : ''}</summary>
					<div class="demo-submenu-body">
						<p class="demo-field-hint">
							Record what you do (every change goes through one list of commands), then play it back from where it started. Save it as a file to keep or share.
						</p>
						<div class="selection-row">
							{#if perfState === 'recording'}
								<button type="button" class="chip-btn rec-on" title="Stop recording" onclick={() => rec.stop()}>■ Stop</button>
							{:else}
								<button type="button" class="chip-btn" title="Record from now, starting from a snapshot of the show" onclick={() => rec.record()}>● Record</button>
							{/if}
							{#if perfState === 'playing'}
								<button type="button" class="chip-btn" title="Stop playing" onclick={() => rec.stop()}>■ Stop</button>
							{:else}
								<button type="button" class="chip-btn" disabled={!perfHasStream || perfState === 'recording'} title="Play the recording from its snapshot" onclick={() => void rec.play()}>▶ Play</button>
							{/if}
							<button type="button" class="chip-btn" disabled={!perfHasStream} title="Save the recording as a file" onclick={savePerformance}>Save</button>
							<button type="button" class="chip-btn" title="Load a recording saved before" onclick={() => perfFileInput?.click()}>Load</button>
						</div>
						<input bind:this={perfFileInput} type="file" accept=".json,application/json" hidden onchange={(e) => { const f = (e.currentTarget as HTMLInputElement).files?.[0]; if (f) void loadPerformance(f); }} />
						<p class="demo-field-hint">{_tick >= 0 ? `${rec.seconds.toFixed(1)} s, ${rec.events} commands` : ''}</p>
					</div>
				</details>
				{/if}

				{#if stageRef && prod}
				{@const st = stageRef}
				<details use:remembered class="demo-submenu" bind:open={rigsOpen}>
					<summary class="demo-submenu-title">Rigs</summary>
					<div class="demo-submenu-body">
						<p class="demo-field-hint">
							A rig wires the music (energy, brightness, beat, bar) to the show's values. Fade each in with its slider; layered, they mix. At 0 every value is as you set it.
						</p>
						{#each prod.rigs as r (r.id)}
							<div class="prod-param rig-row">
								<label for={`rig-${r.id}`} title={`${r.about}. ${r.wires.map((w) => `${w.from} → ${w.to}`).join(', ')}`}>{r.label}</label>
								<input id={`rig-${r.id}`} type="range" min="0" max="1" step="0.01" value={r.weight} oninput={(e) => st.setRigWeight(r.id, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
								<span class="prod-value" title="Its weight, and what the concepts make of it">{Math.round(r.weight * 100)}{Math.abs(r.effective - r.weight) > 0.005 ? `→${Math.round(r.effective * 100)}` : ''}%</span>
							</div>
						{/each}
						<p class="demo-field-hint">Steer by what you want: each concept moves every rig at once. Its slider can bounce like any other.</p>
						{#each prod.concepts as c (c.key)}
							<div class="concept-row">
								<button type="button" class="chip-btn" title="{c.less}: half a step" onclick={() => st.nudgeConcept(c.key, -1)}>{c.less}</button>
								<input type="range" min={c.min} max={c.max} step={c.step} value={c.value} aria-label="{c.less} to {c.more}" title={c.about}
									onpointerdown={() => st.holdParam(c.key, true)} onpointerup={() => st.holdParam(c.key, false)}
									oninput={(e) => st.setValue(`concept.${c.key}`, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
								<button type="button" class="chip-btn" title="{c.more}: half a step" onclick={() => st.nudgeConcept(c.key, 1)}>{c.more}</button>
								<button type="button" class="bounce-btn" class:on={c.bouncing} aria-pressed={c.bouncing} title={c.bouncing ? 'Hold it still' : 'Let it swing by itself, gently; press its name… or use its pie for more'} onclick={() => st.setParamBouncing(c.key, !c.bouncing)}>⟲</button>
								<button type="button" class="bounce-btn" title="Its pie: how it moves, its limits, its speed, tap the beat, its graph" onpointerdown={(e) => openParamPie(e, c.key)}>◔</button>
							</div>
						{/each}

						<label class="toggle"><input type="checkbox" bind:checked={showValues} /> Show every value</label>
						{#if showValues}
							<table class="files-table values-table">
								<thead><tr><th>Path</th><th>Now</th><th>Own</th></tr></thead>
								<tbody>
									{#each values as v (v.path)}
										<tr class:modulated={v.modulated}><td title={v.label}>{v.path}</td><td>{v.value.toFixed(2)}</td><td>{v.base.toFixed(2)}</td></tr>
									{/each}
								</tbody>
							</table>
						{/if}
					</div>
				</details>
				{/if}

				{#if stageRef}
				{@const st = stageRef}
				<details use:remembered class="demo-submenu">
					<summary class="demo-submenu-title">Song mappings</summary>
					<div class="demo-submenu-body">
						<p class="demo-field-hint">
							A song's mapping is the rigs' weights and the concepts' positions for it. Kept here, it fades in whenever the song starts. Set the Rigs while a song plays, then Keep.
						</p>
						<table class="files-table mappings-table">
							<tbody>
								{#each ALBUMS.flatMap((a) => a.tracks) as tr (tr.id)}
									{@const piece = tr.id.split('/').pop() ?? tr.id}
									{@const kept = mappings[piece]}
									<tr class:playing={piece === playingPiece}>
										<td title={kept ? Object.entries(kept.weights).filter(([, w]) => w > 0).map(([k, w]) => `${k} ${Math.round(w * 100)}%`).join(', ') || 'every rig off' : 'no mapping of its own'}>{piece === playingPiece ? '▶ ' : ''}{tr.title}{kept ? ' ●' : ''}</td>
										<td class="map-btns">
											<button type="button" class="step-btn" title="Play {tr.title}" onclick={() => { const jb = sharedJukebox(() => itemsFromPlaylist(STARTING_PLAYLIST, ALBUMS)); const i = jb.view.items.findIndex((x) => x.item.kind === 'track' && x.item.track.id === tr.id); if (i >= 0) void jb.playAt(i); }}>▶</button>
											<button type="button" class="step-btn" disabled={piece !== playingPiece} title="Keep the rigs and concepts as they are now for {tr.title}" onclick={keepMapping}>Keep</button>
											<button type="button" class="step-btn" disabled={!kept} title="Fade to {tr.title}'s mapping now" onclick={() => applyMapping(st, piece)}>Apply</button>
											<button type="button" class="step-btn" disabled={!kept} title="Forget {tr.title}'s mapping" onclick={() => forgetMappingFor(piece)}>×</button>
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</details>
				{/if}

				<details use:remembered class="demo-submenu">
					<summary class="demo-submenu-title">Infinite Jukebox</summary>
					<div class="demo-submenu-body">
						<JukeboxPanel>
							{#snippet controls()}
								<label class="toggle" title="Show the playing song's analysis over the stage: beats, energy, brightness, density, section, and the Infinite Jukebox's map while it plays (the ♫ button too)"><input type="checkbox" bind:checked={musicHud} /> Analysis HUD</label>
							{/snippet}
						</JukeboxPanel>
					</div>
				</details>

				<details use:remembered class="demo-submenu" id="actorGroup" class:hide-actor={!showActorGroup} open>
					<summary class="demo-submenu-title">Person</summary>
					<div class="demo-submenu-body">
					<div class="select-step">
						<button type="button" class="step-btn" id="btnActorPrev" title="Previous person (hold Space or Enter to run through)" aria-label="Previous person" disabled={!uiReady || packBusy} use:stepper={() => { if (stageRef) void stepActor(stageRef, -1); }}>&lsaquo;</button>
						<select
						id="selActor"
						bind:value={actorSelValue}
						disabled={!uiReady || packBusy}
						onchange={() => stageRef && onActorPick(stageRef)}
					>
						{#each actorOptions as opt (opt.value)}
							<option value={opt.value}>{opt.label}</option>
						{/each}
					</select>
						<button type="button" class="step-btn" id="btnActorNext" title="Next person (hold Space or Enter to run through)" aria-label="Next person" disabled={!uiReady || packBusy} use:stepper={() => { if (stageRef) void stepActor(stageRef, 1); }}>&rsaquo;</button>
					</div>
					<div class="selection-row">
						<button type="button" class="chip-btn" title="Select everyone (or click the floor)" onclick={() => stageRef?.selectAll()}>All</button>
						<button type="button" class="chip-btn" title="Select nobody, then Shift- or Ctrl-click Sims to choose some" onclick={() => stageRef?.selectNone()}>None</button>
						<button type="button" class="chip-btn" title="Swap who is selected and who is not: the other team" onclick={() => stageRef?.invertSelection()}>Invert</button>
						<button type="button" class="chip-btn" title="The even dancers: in couples, the leads" onclick={() => stageRef?.selectEvery(2, 0)}>Evens</button>
						<button type="button" class="chip-btn" title="The odd dancers: in couples, the follows" onclick={() => stageRef?.selectEvery(2, 1)}>Odds</button>
					</div>
					<p class="demo-field-hint">Shift- or Ctrl-click Sims to add them to the selection or take them out.</p>
					</div>
				</details>

				<details use:remembered class="demo-submenu" open>
					<summary class="demo-submenu-title">Template</summary>
					<div class="demo-submenu-body">
					<div class="select-step">
						<button type="button" class="step-btn" id="btnCharacterPrev" title="Previous template (hold Space or Enter to run through)" aria-label="Previous template" disabled={!uiReady || packBusy} use:stepper={() => { if (stageRef) void stepCharacter(stageRef, -1); }}>&lsaquo;</button>
						<select
						id="selCharacter"
						bind:value={charSelValue}
						disabled={!uiReady || packBusy}
						onchange={() => stageRef && onCharacterChange(stageRef)}
					>
						<option value="">{charPlaceholder}</option>
						{#each charactersList as c, i (c.id)}
							<option value={String(i)}>{c.name}</option>
						{/each}
					</select>
						<button type="button" class="step-btn" id="btnCharacterNext" title="Next template (hold Space or Enter to run through)" aria-label="Next template" disabled={!uiReady || packBusy} use:stepper={() => { if (stageRef) void stepCharacter(stageRef, 1); }}>&rsaquo;</button>
					</div>
					</div>
				</details>

				<details use:remembered class="demo-submenu" open>
					<summary class="demo-submenu-title">Skill</summary>
					<div class="demo-submenu-body">
					<div class="select-step">
						<button type="button" class="step-btn" id="btnAnimPrev" title="Previous skill (hold Space or Enter to run through)" aria-label="Previous skill" disabled={!uiReady || packBusy} use:stepper={() => { if (stageRef) void stepAnimation(stageRef, -1); }}>&lsaquo;</button>
						<select
						id="selAnim"
						bind:value={animSelValue}
						disabled={!uiReady || packBusy}
						onchange={() => stageRef && applyAnimPick(stageRef)}
					>
						<option value="">{animPlaceholder}</option>
						{#each animationList as a (a)}
							<option value={a}>{a}</option>
						{/each}
					</select>
						<button type="button" class="step-btn" id="btnAnimNext" title="Next skill (hold Space or Enter to run through)" aria-label="Next skill" disabled={!uiReady || packBusy} use:stepper={() => { if (stageRef) void stepAnimation(stageRef, 1); }}>&rsaquo;</button>
					</div>
					</div>
				</details>

				{#if stageRef}
				{@const st = stageRef}
				<details use:remembered class="demo-submenu" bind:open={dancerOpen}>
					<summary class="demo-submenu-title">Dancer{dancerView ? `: ${dancerView.who}` : ''}</summary>
					<div class="demo-submenu-body">
						{#if dancerView}
							{@const dv = dancerView}
							<!-- -1: the stage's selection as it is when the slider moves, one Sim, a set or everyone. -->
							{@const who = -1}
							<p class="demo-field-hint">
								{dv.single ? 'This Sim alone.' : 'All the selected Sims at once: where they differ the label says "many", and moving a slider sets them all the same.'}
							</p>
							<div class="prod-param">
								<label for="dancerSize" title="How tall, 1 as made (] and [ keys)">Size</label>
								<input id="dancerSize" type="range" min="0.2" max="5" step="0.01" value={dv.size.value} oninput={(e) => st.setActorScale(who, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
								<span class="prod-value" class:many={!dv.size.same}>{spreadText(dv.size, 2, '×')}</span>
							</div>
							<div class="prod-param">
								<label for="dancerTempo" title="How fast they dance, 1 as authored">Tempo</label>
								<input id="dancerTempo" type="range" min="0" max="3" step="0.01" value={dv.tempo.value} oninput={(e) => st.setActorTempo(who, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
								<span class="prod-value" class:many={!dv.tempo.same}>{spreadText(dv.tempo, 2, '×')}</span>
							</div>
							<div class="prod-param">
								<label for="dancerPhase" title="Where in the dance loop; for everyone, puts them all in step">Phase</label>
								<input id="dancerPhase" type="range" min="0" max="1" step="0.005" value={dv.phase} oninput={(e) => st.setActorPhase(who, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
								<span class="prod-value">{dv.single ? `${Math.round(dv.phase * 100)}%` : 'in step'}</span>
							</div>
							<div class="prod-param">
								<label for="dancerSpin" title="Spinning like a top, degrees a frame; it slows by itself (R key)">Spin</label>
								<input id="dancerSpin" type="range" min="-30" max="30" step="0.5" value={dv.spin.value} oninput={(e) => st.setActorSpin(who, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
								<span class="prod-value" class:many={!dv.spin.same}>{spreadText(dv.spin, 0, '°')}</span>
							</div>
							{#if prod?.formation}
								<p class="demo-field-hint">
									The {prod.formation.label.toLowerCase()} formation places them and sets which way they face. To place them by hand, choose "-- where they stand --" under Formation.
								</p>
							{:else}
								<div class="prod-param">
									<label for="dancerFacing" title="Which way they face, in degrees">Facing</label>
									<input id="dancerFacing" type="range" min="0" max="359" step="1" value={dv.facing.value} oninput={(e) => st.setActorDirection(who, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
									<span class="prod-value" class:many={!dv.facing.same}>{spreadText(dv.facing, 0, '°')}</span>
								</div>
								{#if dv.single}
									<div class="dancer-xy">
										<label for="dancerX">X</label>
										<input id="dancerX" type="number" step="0.1" value={dv.x.toFixed(2)} onchange={(e) => st.setActorPosition(st.selection[0] ?? -1, (e.currentTarget as HTMLInputElement).valueAsNumber, dv.z)} />
										<label for="dancerZ">Z</label>
										<input id="dancerZ" type="number" step="0.1" value={dv.z.toFixed(2)} onchange={(e) => st.setActorPosition(st.selection[0] ?? -1, dv.x, (e.currentTarget as HTMLInputElement).valueAsNumber)} />
									</div>
								{/if}
							{/if}
						{/if}
					</div>
				</details>

				<details use:remembered class="demo-submenu" bind:open={rosterOpen}>
					<summary class="demo-submenu-title">Every dancer ({st.bodies.length})</summary>
					<div class="demo-submenu-body">
						<p class="demo-field-hint">Click a row to select that Sim.{st.bodies.length > ROSTER_ROWS ? ` The first ${ROSTER_ROWS} are listed.` : ''}</p>
						<div class="catalog-table-wrap roster-wrap">
							<table class="files-table roster-table">
								<thead><tr><th>#</th><th>Name</th><th>Template</th><th>Dance</th><th>Size</th><th>Tempo</th></tr></thead>
								<tbody>
									{#each roster as r (r.i)}
										<tr class:selected={r.i === st.selectedActor} onclick={() => st.selectActor(r.i)}>
											<td>{r.i + 1}</td><td>{r.name}</td><td>{r.template}</td><td>{r.dance.replace(/^a2o-/, '')}</td><td>{r.size.toFixed(2)}</td><td>{r.tempo.toFixed(2)}</td>
										</tr>
									{/each}
								</tbody>
							</table>
						</div>
					</div>
				</details>
				{/if}
				</div>
				{:else if sidebarTab === 'roots'}
				<div
					class="files-tab sidebar-tab-panel"
					role="tabpanel"
					id="sidebar-panel-roots"
					aria-labelledby="sidebar-tab-roots"
				>
					<h2 class="help-tab-title">Your Sims files</h2>
					<p class="help-intro">
						These two tabs read The Sims content (characters, skins, animations, objects,
						saved families) from folders on the computer this VitaMoo server runs on: your own
						computer, when you run VitaMoo yourself. Your browser does not read your disk, and
						nothing is uploaded.
					</p>
					<p class="help-intro">
						Add a folder below (your The Sims installation, a save folder, or a folder of
						downloads), choose what to look for, and scan it. What it finds is listed under
						Catalog.
					</p>
					{#if filesApiError}
						<p class="files-error" role="alert">{filesApiError}</p>
					{/if}
					<div class="files-add">
						<label class="demo-field-label" for="rootPathInput">Folder</label>
						<input
							id="rootPathInput"
							type="text"
							placeholder="/path/to/The Sims, a save folder, or an interchange file"
							bind:value={rootPathInput}
							disabled={filesBusy}
						/>
						<label class="demo-field-label" for="rootNameInput">Name (optional)</label>
						<input
							id="rootNameInput"
							type="text"
							placeholder="Defaults to the folder's name"
							bind:value={rootNameInput}
							disabled={filesBusy}
						/>
						<label class="demo-field-label" for="rootDescriptionInput">Description (optional)</label>
						<input
							id="rootDescriptionInput"
							type="text"
							placeholder="e.g. Zombie Sims archive, web downloads"
							bind:value={rootDescriptionInput}
							disabled={filesBusy}
						/>
						<fieldset class="root-types-fieldset">
							<legend class="demo-field-label">Content filter</legend>
							<label class="root-type-option">
								<input
									type="checkbox"
									checked={rootContentAllInput}
									onchange={(e) =>
										setCreateRootAll((e.currentTarget as HTMLInputElement).checked)}
									disabled={filesBusy}
								/>
								All
							</label>
							<div class="root-types-grid">
								{#each ROOT_CONTENT_OPTIONS as option (option.value)}
									<label class="root-type-option">
										<input
											type="checkbox"
											checked={rootContentTypesInput[option.value]}
											disabled={filesBusy || rootContentAllInput}
											onchange={(e) =>
												setCreateRootType(
													option.value,
													(e.currentTarget as HTMLInputElement).checked,
												)}
										/>
										{option.label}
									</label>
								{/each}
							</div>
						</fieldset>
						<div class="demo-field-hint">
							All checked ignores per-type filters; uncheck it to scan only selected content types.
						</div>
						<div class="nav-row">
							<button
								type="button"
								class="nav-btn"
								onclick={() => void addScanRoot()}
								disabled={filesBusy || !rootPathInput.trim()}>Add root</button
							>
							<button
								type="button"
								class="nav-btn"
								onclick={() => void refreshScanRoots()}
								disabled={filesBusy}>Refresh roots</button
							>
						</div>
					</div>
					{#if editingRootId}
						<div class="root-edit-card">
							<h3>Edit root</h3>
							<label class="demo-field-label" for="editRootNameInput">Root name</label>
							<input
								id="editRootNameInput"
								type="text"
								placeholder="Root name"
								bind:value={editRootNameInput}
								disabled={filesBusy}
							/>
							<label class="demo-field-label" for="editRootDescriptionInput">Root description</label>
							<input
								id="editRootDescriptionInput"
								type="text"
								placeholder="Description"
								bind:value={editRootDescriptionInput}
								disabled={filesBusy}
							/>
							<fieldset class="root-types-fieldset">
								<legend class="demo-field-label">Content filter</legend>
								<label class="root-type-option">
									<input
										type="checkbox"
										checked={editRootContentAllInput}
										onchange={(e) =>
											setEditRootAll((e.currentTarget as HTMLInputElement).checked)}
										disabled={filesBusy}
									/>
									All
								</label>
								<div class="root-types-grid">
									{#each ROOT_CONTENT_OPTIONS as option (option.value)}
										<label class="root-type-option">
											<input
												type="checkbox"
												checked={editRootContentTypesInput[option.value]}
												disabled={filesBusy || editRootContentAllInput}
												onchange={(e) =>
													setEditRootType(
														option.value,
														(e.currentTarget as HTMLInputElement).checked,
													)}
											/>
											{option.label}
										</label>
									{/each}
								</div>
							</fieldset>
							<div class="nav-row">
								<button
									type="button"
									class="nav-btn"
									onclick={() => void saveEditRoot()}
									disabled={filesBusy || !editRootNameInput.trim()}>Save root</button
								>
								<button
									type="button"
									class="nav-btn"
									onclick={cancelEditRoot}
									disabled={filesBusy}>Cancel</button
								>
							</div>
						</div>
					{/if}
					{#if scanRoots.length === 0}
						<p class="demo-field-hint">No roots yet. Add one to start.</p>
					{:else}
						<table class="files-table">
							<thead>
								<tr>
									<th>On</th>
									<th>Name</th>
									<th>Path</th>
									<th>Filter</th>
									<th>Discoveries</th>
									<th>Permission</th>
									<th>Description</th>
									<th>Action</th>
								</tr>
							</thead>
							<tbody>
								{#each scanRoots as root (root.id)}
									<tr>
										<td>
											<input
												type="checkbox"
												checked={root.enabled}
												onchange={() => void toggleScanRootEnabled(root)}
												disabled={filesBusy}
											/>
										</td>
										<td>{root.name}</td>
										<td class="files-path-cell" title={root.path}>{root.path}</td>
										<td>
											<div class="demo-field-hint">{selectedContentLabelList(root.contentSelection)}</div>
											<div class="root-types-grid compact">
												<label class="root-type-option compact">
													<input type="checkbox" checked={root.contentSelection.all} disabled />
													All
												</label>
												{#each ROOT_CONTENT_OPTIONS as option (option.value)}
													<label class="root-type-option compact">
														<input
															type="checkbox"
															checked={root.contentSelection.types[option.value]}
															disabled
														/>
														{option.label}
													</label>
												{/each}
											</div>
										</td>
										<td>
											<div class="demo-field-hint">{detectedContentLabelList(root)}</div>
											<div class="root-types-grid compact">
												{#each ROOT_CONTENT_OPTIONS as option (option.value)}
													<div class="root-counter-row">
														<span>{option.label}</span>
														<span>{discoveryBucketCount(root.discoveryBuckets.byContentType, option.value)}</span>
													</div>
												{/each}
											</div>
											<div class="demo-field-hint">Object kinds (top 8)</div>
											{#if objectKindRowsShown(root).length > 0}
												<div class="root-types-grid compact">
													{#each objectKindRowsShown(root) as row (row.kind)}
														<div class="root-counter-row">
															<button
																type="button"
																class="root-kind-jump"
																onclick={() => void jumpToCatalogObjectKind(root.id, row.kind)}
																title={`Open catalog for ${row.kind}`}
															>
																{row.kind}
															</button>
															<span>{row.count}</span>
														</div>
													{/each}
												</div>
												{#if objectKindOverflowCount(root) > 0}
													<div class="demo-field-hint">
														+{objectKindOverflowCount(root)} more kinds
													</div>
												{/if}
											{:else}
												<div class="demo-field-hint">(none discovered yet)</div>
											{/if}
										</td>
										<td>
											<div class="root-permission-cell">
												<span
													class:permission-expired={root.permissionStatus === 'expired'}
													>{rootPermissionSummary(root)}</span
												>
												{#if root.permissionStatus === 'expired'}
													<button
														type="button"
														class="nav-btn"
														onclick={() => void regrantRootPermission(root.id)}
														disabled={filesBusy}>Re-grant</button
													>
												{/if}
												{#if root.lastScannedAt}
													<div class="demo-field-hint">Last scan: {root.lastScannedAt}</div>
												{/if}
											</div>
										</td>
										<td>{root.description || '-'}</td>
										<td>
											<div class="files-row-actions">
												<button
													type="button"
													class="nav-btn"
													onclick={() => beginEditRoot(root)}
													disabled={filesBusy}>Edit</button
												>
												<button
													type="button"
													class="nav-btn"
													onclick={() => void rescanSingleRoot(root.id)}
													disabled={filesBusy}>Rescan</button
												>
												<button
													type="button"
													class="nav-btn"
													onclick={() => void removeScanRoot(root.id)}
													disabled={filesBusy}>Remove</button
												>
											</div>
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					{/if}
					<div class="nav-row files-actions">
						<button
							type="button"
							class="nav-btn"
							onclick={() => void runInventoryScan()}
							disabled={filesBusy || !scanRoots.some((row) => row.enabled)}>Scan enabled roots</button
						>
						<button
							type="button"
							class="nav-btn"
							onclick={() => void refreshScanRun()}
							disabled={filesBusy || !scanRun}>Refresh run</button
						>
					</div>
					{#if scanRun}
						<p class="files-run-summary">
							Run <code>{scanRun.id}</code> - {scanRun.status}. Roots: {scanRun.summary.rootCount},
							files: {scanRun.summary.scannedFileCount}, disabled skipped:
							{scanRun.summary.skippedDisabledCount}, objects: {scanRun.summary.objectCount}, chunks:
							{scanRun.summary.chunkCount}, issues: {scanRun.summary.issueCount}.
						</p>
					{/if}
					<p class="demo-field-hint">
						Roots persist as scan specs, including filter settings and permission metadata.
					</p>
				</div>
				{:else if sidebarTab === 'catalog'}
				<div
					class="catalog-tab sidebar-tab-panel"
					role="tabpanel"
					id="sidebar-panel-catalog"
					aria-labelledby="sidebar-tab-catalog"
				>
					<h2 class="help-tab-title">Catalog</h2>
					<p class="help-intro">Explore discovered files, containers, objects, chunks, and scan issues.</p>
					{#if filesApiError}
						<p class="files-error" role="alert">{filesApiError}</p>
					{/if}
					<div class="catalog-filters">
						<label class="demo-field-label" for="catalogRootSelect">Catalog root</label>
						<div class="select-step">
							<button type="button" class="step-btn" id="catalogRootSelectPrev" title="Previous catalog root (hold Space or Enter to run through)" aria-label="Previous catalog root" disabled={catalogBusy} use:stepper={() => stepSelect('catalogRootSelect', -1)}>&lsaquo;</button>
<select id="catalogRootSelect" bind:value={catalogRootId} disabled={catalogBusy}>
							<option value="all">All roots</option>
							{#each scanRoots as root (root.id)}
								<option value={root.id}>{root.name}</option>
							{/each}
						</select>
							<button type="button" class="step-btn" id="catalogRootSelectNext" title="Next catalog root (hold Space or Enter to run through)" aria-label="Next catalog root" disabled={catalogBusy} use:stepper={() => stepSelect('catalogRootSelect', 1)}>&rsaquo;</button>
						</div>
						<label class="demo-field-label" for="catalogKindSelect">Catalog row kind</label>
						<div class="select-step">
							<button type="button" class="step-btn" id="catalogKindSelectPrev" title="Previous kind (hold Space or Enter to run through)" aria-label="Previous kind" disabled={catalogBusy} use:stepper={() => stepSelect('catalogKindSelect', -1)}>&lsaquo;</button>
<select id="catalogKindSelect" bind:value={catalogKind} disabled={catalogBusy}>
							{#each CATALOG_KIND_OPTIONS as option (option.value)}
								<option value={option.value}>{option.label}</option>
							{/each}
						</select>
							<button type="button" class="step-btn" id="catalogKindSelectNext" title="Next kind (hold Space or Enter to run through)" aria-label="Next kind" disabled={catalogBusy} use:stepper={() => stepSelect('catalogKindSelect', 1)}>&rsaquo;</button>
						</div>
						<label class="demo-field-label" for="catalogObjectKindSelect">Object kind</label>
						<div class="select-step">
							<button type="button" class="step-btn" id="catalogObjectKindSelectPrev" title="Previous object kind (hold Space or Enter to run through)" aria-label="Previous object kind" disabled={catalogBusy || !catalogKindSupportsObjectKindFilter()} use:stepper={() => stepSelect('catalogObjectKindSelect', -1)}>&lsaquo;</button>
<select
							id="catalogObjectKindSelect"
							bind:value={catalogObjectKind}
							disabled={catalogBusy || !catalogKindSupportsObjectKindFilter()}
						>
							<option value="all">All object kinds</option>
							{#each catalogObjectKindOptions() as option (option)}
								<option value={option}>{option}</option>
							{/each}
						</select>
							<button type="button" class="step-btn" id="catalogObjectKindSelectNext" title="Next object kind (hold Space or Enter to run through)" aria-label="Next object kind" disabled={catalogBusy || !catalogKindSupportsObjectKindFilter()} use:stepper={() => stepSelect('catalogObjectKindSelect', 1)}>&rsaquo;</button>
						</div>
						<label class="demo-field-label" for="catalogTextInput">Catalog text filter</label>
						<input
							id="catalogTextInput"
							type="text"
							placeholder="Filter path, chunk type, issue text"
							bind:value={catalogText}
							disabled={catalogBusy}
						/>
						<div class="nav-row">
							<button
								type="button"
								class="nav-btn"
								onclick={() => void refreshCatalogRows(true)}
								disabled={catalogBusy}>Query</button
							>
							<button
								type="button"
								class="step-btn"
								title="Previous page"
								aria-label="Previous page"
								use:stepper={() => void catalogPage(-1)}
								disabled={catalogBusy || catalogOffset === 0}>&lsaquo;</button
							>
							<button
								type="button"
								class="step-btn"
								title="Next page"
								aria-label="Next page"
								use:stepper={() => void catalogPage(1)}
								disabled={catalogBusy || catalogOffset + catalogLimit >= catalogTotal}>&rsaquo;</button
							>
						</div>
					</div>
					<p class="demo-field-hint">
						Showing {catalogRows.length} of {catalogTotal} rows (offset {catalogOffset}, limit {catalogLimit}).
					</p>
					<div class="catalog-table-wrap">
						<table class="files-table catalog-table">
							<thead>
								<tr>
									<th>Root</th>
									<th>Kind</th>
									<th>Path</th>
									<th>Details</th>
								</tr>
							</thead>
							<tbody>
								{#if catalogRows.length === 0}
									<tr>
										<td colspan="4">No rows yet. Run a scan in Roots tab, then query the catalog here.</td>
									</tr>
								{:else}
									{#each catalogRows as row (row.id)}
										<tr>
											<td>{rootDisplayName(row.rootId)}</td>
											<td>{row.kind}</td>
											<td class="files-path-cell" title={row.path}>{catalogPathPreview(row)}</td>
											<td>
												{#if row.kind === 'file'}
													{String(row.fileKind)} - {String(row.size)} bytes
													{#if Array.isArray(row.contentTypes) && row.contentTypes.length > 0}
														<div class="demo-field-hint">{row.contentTypes.join(', ')}</div>
													{/if}
												{:else if row.kind === 'container'}
													{String(row.containerKind)} - {String(row.memberCount)} members
												{:else if row.kind === 'object'}
													{String(row.objectKind)} {String(row.resourceId ?? '')}
												{:else if row.kind === 'chunk'}
													{String(row.chunkType)}:{String(row.chunkId)} ({String(row.size)} bytes)
												{:else}
													{String(row.code)} - {String(row.message)}
												{/if}
											</td>
										</tr>
									{/each}
								{/if}
							</tbody>
						</table>
					</div>
				</div>
				{:else if sidebarTab === 'help'}
				<div
					class="help-tab sidebar-tab-panel"
					role="tabpanel"
					id="sidebar-panel-help"
					aria-labelledby="sidebar-tab-help"
				>
					<h2 class="help-tab-title">Spin the Sims!</h2>
					<p class="help-intro">Click and drag to spin.<br />Click a Sim to select them.</p>
					<table class="help-keys">
						<tbody>
							<tr><th colspan="2">Navigate</th></tr>
							<tr><td><kbd>N</kbd> <kbd>P</kbd></td><td>next / previous playing scene</td></tr>
							<tr><td><kbd>D</kbd> <kbd>A</kbd></td><td>next / previous person</td></tr>
							<tr><td><kbd>S</kbd> <kbd>W</kbd></td><td>next / previous template</td></tr>
							<tr><td><kbd>E</kbd> <kbd>Q</kbd></td><td>next / previous skill</td></tr>
							<tr><td><kbd>Space</kbd></td><td>next person (<kbd>Shift</kbd> = previous)</td></tr>
							<tr><td>‹ ›</td><td>Beside each list: step through it, wrapping at the ends. Focus one and hold <kbd>Space</kbd> or <kbd>Enter</kbd> to run through the list</td></tr>
							<tr><th colspan="2">Perform (selected person, or everyone)</th></tr>
							<tr><td><kbd>V</kbd></td><td>Look out of their eyes (<kbd>Shift</kbd> = over the shoulder); again to come back</td></tr>
							<tr><td><kbd>F</kbd></td><td>Follow them from behind; again to come back</td></tr>
							<tr><td><kbd>Esc</kbd></td><td>Back to the camera around the stage</td></tr>
							<tr><td><kbd>C</kbd></td><td>Everyone copies their dance</td></tr>
							<tr><td><kbd>R</kbd></td><td>Spin like a top (<kbd>Shift</kbd> = the other way)</td></tr>
							<tr><td><kbd>]</kbd> <kbd>[</kbd> <kbd>\</kbd></td><td>Bigger · smaller · back to normal size</td></tr>
							<tr><th colspan="2">Production number</th></tr>
							<tr><td><kbd>−</kbd> <kbd>=</kbd></td><td>One fewer / one more person (<kbd>Shift</kbd> = ten)</td></tr>
							<tr><td><kbd>G</kbd></td><td>Next formation (<kbd>Shift</kbd> = previous)</td></tr>
							<tr><td><kbd>I</kbd> <kbd>K</kbd></td><td>Previous / next formation parameter</td></tr>
							<tr><td><kbd>J</kbd> <kbd>L</kbd></td><td>Turn that parameter down / up (<kbd>Shift</kbd> = finely)</td></tr>
							<tr><td><kbd>B</kbd></td><td>Bounce every parameter, or hold them still</td></tr>
							<tr><td><kbd>M</kbd></td><td>Next choreography (<kbd>Shift</kbd> = previous)</td></tr>
							<tr><td><kbd>,</kbd> <kbd>.</kbd></td><td>Everyone to the previous / next dance</td></tr>
							<tr><td><kbd>X</kbd></td><td>Shuffle everyone's dances</td></tr>
							<tr><td><kbd>U</kbd> <kbd>O</kbd></td><td>Less / more ripple outward</td></tr>
							<tr><td><kbd>;</kbd></td><td>Tap the show's beat with the music; locked, every moving parameter swings in time with it</td></tr>
							<tr><td><kbd>T</kbd></td><td>Trails: stop erasing the picture between frames</td></tr>
							<tr><td><kbd>H</kbd></td><td>Scramble suits: each selected Sim a different character every frame</td></tr>
							<tr><td><kbd>Y</kbd></td><td>Drive mode: the arrows drive the selected Sims like Logo turtles (↑ forward, ↓ back, ← → turn); <kbd>Shift</kbd>+<kbd>↓</kbd> moonwalks</td></tr>
							<tr><td>☰ ⛶ ⧉</td><td>Top right of the stage: pull the panels in or out, full screen, and open the stage in a window of its own to put on another screen (every window of the show stays in step)</td></tr>
							<tr class="line"><td colspan="2"><b><kbd>Shift</kbd>/<kbd>Ctrl</kbd>-click</b>: Add a Sim to the selection, or take it out</td></tr>
							<tr class="line"><td colspan="2"><b>A parameter's name</b>: Press for its pie: bounce, wrap, smooth, drift, faster, slower, top and bottom limits, reset, and its graph (drag in the graph: up and down sets the value, across sets the speed)</td></tr>
							<tr class="line"><td colspan="2"><b>Game controller</b>: Left stick: parameter and people · right stick: camera · D-pad: formation and parameter · A next dance · B copy · X eyes · Y follow · bumpers: choreography · Back: bounce · Start: pause</td></tr>
							<tr><th colspan="2">Spin and zoom</th></tr>
							<tr><td><kbd>←</kbd> <kbd>→</kbd></td><td>Spin (hold = faster)</td></tr>
							<tr><td><kbd>↑</kbd> <kbd>↓</kbd></td><td>Zoom in / out</td></tr>
							<tr><td><kbd>Shift</kbd> <kbd>↑</kbd> <kbd>↓</kbd></td><td>Tilt: look down from above, or up at them</td></tr>
							<tr><td>Drag</td><td>Spin person + zoom</td></tr>
							<tr class="line"><td colspan="2"><b>Middle drag, <kbd>Alt</kbd>+drag</b>: Orbit stage</td></tr>
							<tr><td><kbd>Shift</kbd>+drag</td><td>Pan the view across the screen (a Shift-click without moving selects)</td></tr>
							<tr><td>Click</td><td>Select person (background = All persons)</td></tr>
							<tr><td>Scroll</td><td>Zoom</td></tr>
							<tr><th colspan="2">Speed</th></tr>
							<tr><td><kbd>1</kbd> <kbd>2</kbd></td><td>A quarter, half speed</td></tr>
							<tr><td><kbd>3</kbd></td><td>Normal speed</td></tr>
							<tr><td><kbd>4</kbd>–<kbd>9</kbd></td><td>Faster: 1.5× to 10×</td></tr>
							<tr><td><kbd>0</kbd></td><td>Pause</td></tr>
							<tr><th colspan="2">Panels</th></tr>
							<tr><td>‹ / ›</td><td>Show or hide the side panel</td></tr>
							<tr class="line"><td colspan="2"><b>Strip</b>: Drag beside › to open the panel and set its width</td></tr>
							<tr class="line"><td colspan="2"><b>Bottom chevron</b>: Show or hide the camera bar</td></tr>
						</tbody>
					</table>
					<p class="help-tip">
						<strong>All persons</strong> selected means you control every placement in the playing scene at
						once.
					</p>
				</div>
				{:else if sidebarTab === 'debug'}
				<div
					class="sidebar-tab-panel debug-tab-panel"
					role="tabpanel"
					id="sidebar-panel-debug"
					aria-labelledby="sidebar-tab-debug"
				>
					<DebugPanel stage={stageRef} active={sidebarTab === 'debug' && !sidebarCollapsed} />
				</div>
				{/if}
			</div>
		</div>
		<button
			type="button"
			class="sidebar-resize"
			aria-label="Resize panel width"
			title="Resize panel width"
			onmousedown={beginSidebarResize}
			onkeydown={handleSidebarResizeKeydown}
		></button>
		{/if}

			{#if openPie}
				<PieMenu pie={openPie.pie} at={openPie.at} pressed onchoose={onPieChoose} oncancel={() => (openPie = null)} />
			{/if}
			<div class="viewer">
				<div class="viewer-stage">
					<canvas
						bind:this={canvasEl}
						id="viewport"
						aria-label="Playing scene viewport"
					></canvas>
					<div class="stage-hud" class:stage-view={stageView}>
						<button type="button" title={sidebarCollapsed ? 'Pull the panels in' : 'Push the panels away'} aria-label="Panels" onclick={() => (sidebarCollapsed = !sidebarCollapsed)}>☰</button>
						<button type="button" class:on={musicHud} title={musicHud ? 'Hide the music analysis' : 'Show the playing song\'s analysis: beats, energy, brightness, density, section'} aria-label="Music analysis" aria-pressed={musicHud} onclick={() => (musicHud = !musicHud)}>♫</button>
						<button type="button" title={fullScreen ? 'Leave full screen' : 'Full screen'} aria-label="Full screen" onclick={toggleFullScreen}>{fullScreen ? '⤡' : '⛶'}</button>
						{#if !stageView}
							<button type="button" title="Open the stage in a window of its own, linked to this one: drag it to another screen and make it full screen" aria-label="Open the stage on another screen" onclick={openStageWindow}>⧉</button>
						{/if}
					</div>
					{#if musicHud}
						<MusicHud m={hudMusic} title={hudMeta.title} artist={hudMeta.artist} album={hudMeta.album} year={hudMeta.year} infinite={hudInfinite} />
					{/if}
					{#if cameraKind !== 'orbit'}
						<div class="camera-back">
							<span class="camera-back-where">{cameraKind === 'eyes' ? `Looking out of ${cameraSimName}'s eyes` : `Following ${cameraSimName}`}</span>
							<button
								type="button"
								class="camera-back-btn"
								title="Back to the camera around the stage (Esc)"
								onclick={() => stageRef?.setCameraMode({ kind: 'orbit' })}
							>Back to the stage <kbd>Esc</kbd></button>
						</div>
					{/if}
				</div>
				{#if !bottomBarCollapsed}
				<div class="viewer-footer-toolbar">
					<div class="controls" id="viewer-bottom-controls">
						<button
							type="button"
							class="dist-btn"
							class:active={distFarActive}
							data-dist="far"
							title="Far camera"
							aria-label="Far camera"
							onclick={() => stageRef && setDistance(stageRef, 'far')}>Far</button
						>
						<button
							type="button"
							class="dist-btn"
							class:active={distMedActive}
							data-dist="medium"
							title="Medium camera"
							aria-label="Medium camera"
							onclick={() => stageRef && setDistance(stageRef, 'medium')}>Med</button
						>
						<button
							type="button"
							class="dist-btn"
							class:active={distNearActive}
							data-dist="near"
							title="Near camera"
							aria-label="Near camera"
							onclick={() => stageRef && setDistance(stageRef, 'near')}>Near</button
						>
						<label
							title="Rotate view"
							>Rotate <input
								type="range"
								id="rotY"
								min="0"
								max="360"
								value={rotY}
								aria-label="Rotate view"
								oninput={onRotYRangeInput}
							/></label
						>
						<label
							title="Tilt view"
							>Tilt <input
								type="range"
								id="rotX"
								min="-89"
								max="89"
								value={rotX}
								aria-label="Tilt view"
								oninput={onRotXRangeInput}
							/></label
						>
						<label
							title="Zoom view"
							>Zoom <input
								type="range"
								id="zoom"
								min="0"
								max={ZOOM_SLIDER_MAX}
								value={zoomToSlider(zoom)}
								aria-label="Zoom view"
								oninput={onZoomRangeInput}
							/></label
						>
						<label
							title="Playback speed"
							>Speed <input
								type="range"
								id="speed"
								min="0"
								max="1000"
								bind:value={speed}
								aria-label="Playback speed"
								oninput={() => stageRef && pushSpinToStage(stageRef)}
							/></label
						>
						<button
							type="button"
							class="filter-btn"
							id="btnPause"
							class:active={pauseActive}
							title="Pause or resume"
							aria-label="Pause or resume"
							style="min-width:50px"
							onclick={togglePause}>{pauseLabel}</button
						>
					</div>
				</div>
				{/if}
				<button
					type="button"
					class="bottom-disclosure bottom-disclosure-anchor"
					onclick={toggleBottomBarCollapsed}
					aria-expanded={!bottomBarCollapsed}
					aria-controls={bottomBarCollapsed ? undefined : 'viewer-bottom-controls'}
					title={bottomBarCollapsed ? 'Show camera bar' : 'Hide camera bar'}
					aria-label={bottomBarCollapsed ? 'Show camera bar' : 'Hide camera bar'}
				><span
						class="disclosure-chevron"
						class:disclosure-chevron-down={!bottomBarCollapsed}
						class:disclosure-chevron-up={bottomBarCollapsed}
						aria-hidden="true"
					>‹</span></button
				>
			</div>
		</div>

	{#if !uiReady && !errorMsg}
		<div id="loadingOverlay" class:done={overlayDone}>
			<div class="loader-spinner"></div>
			<div class="loader-text">{loadText}</div>
		</div>
	{/if}
</div>

<style>
	.demo-panels {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.demo-submenu {
		border: 1px solid rgba(255, 255, 255, 0.12);
		border-radius: 6px;
		padding: 0.15rem 0.5rem 0.5rem;
		background: rgba(0, 0, 0, 0.15);
	}

	.demo-submenu-title {
		cursor: pointer;
		font: 600 0.88rem/1.3 system-ui, sans-serif;
		padding: 0.35rem 0.15rem;
		list-style: none;
	}

	.demo-submenu-title::-webkit-details-marker {
		display: none;
	}

	/* A turning arrow, as the Machine Room's outline has: ▸ closed, ▾ open. */
	.demo-submenu-title::before {
		content: '▸';
		display: inline-block;
		width: 1em;
		opacity: 0.7;
		transition: transform 0.12s;
	}

	.demo-submenu[open] > .demo-submenu-title::before {
		transform: rotate(90deg);
	}

	.demo-submenu-title:hover::before {
		opacity: 1;
	}

	.demo-submenu-body {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding-top: 0.15rem;
	}

	.demo-field-label {
		font: 0.75rem/1.2 system-ui, sans-serif;
		opacity: 0.9;
	}

	.demo-field-hint {
		margin: 0;
		font: 0.72rem/1.35 system-ui, sans-serif;
		opacity: 0.78;
	}

	.demo-field-hint code {
		font-size: 0.95em;
	}

	.files-tab,
	.catalog-tab {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.files-add,
	.catalog-filters {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.files-add input,
	.catalog-filters input,
	.catalog-filters select {
		width: 100%;
	}

	.root-types-fieldset {
		margin: 0;
		padding: 0.35rem 0.45rem;
		border: 1px solid rgba(255, 255, 255, 0.16);
		border-radius: 6px;
	}

	.root-types-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.18rem 0.5rem;
	}

	.root-types-grid.compact {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		max-height: 110px;
		overflow: auto;
	}

	.root-type-option {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		font: 0.7rem/1.25 system-ui, sans-serif;
	}

	.root-type-option.compact {
		font-size: 0.66rem;
	}

	.root-counter-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.4rem;
		font: 0.66rem/1.25 system-ui, sans-serif;
	}

	.root-kind-jump {
		border: 0;
		background: none;
		padding: 0;
		font: inherit;
		color: inherit;
		text-align: left;
		cursor: pointer;
		text-decoration: underline dotted;
	}

	.root-kind-jump:focus-visible {
		outline: 1px solid rgba(255, 255, 255, 0.45);
		outline-offset: 1px;
	}

	.root-edit-card {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 0.45rem;
		border: 1px solid rgba(255, 255, 255, 0.16);
		border-radius: 6px;
		background: rgba(255, 255, 255, 0.03);
	}

	.root-edit-card h3 {
		margin: 0;
		font: 600 0.78rem/1.2 system-ui, sans-serif;
	}

	.files-table {
		width: 100%;
		border-collapse: collapse;
		font: 0.72rem/1.3 system-ui, sans-serif;
	}

	.files-table th,
	.files-table td {
		border: 1px solid rgba(255, 255, 255, 0.14);
		padding: 0.22rem 0.32rem;
		vertical-align: top;
	}

	.files-path-cell {
		max-width: 280px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.files-actions {
		margin-top: 0.2rem;
	}

	.files-row-actions {
		display: flex;
		gap: 0.25rem;
	}

	.files-run-summary {
		margin: 0;
		font: 0.72rem/1.35 system-ui, sans-serif;
		opacity: 0.86;
	}

	.root-permission-cell {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.permission-expired {
		color: #ff9f9f;
		font-weight: 600;
	}

	.files-error {
		margin: 0;
		padding: 0.35rem 0.45rem;
		border: 1px solid rgba(255, 90, 90, 0.55);
		border-radius: 6px;
		background: rgba(90, 20, 20, 0.45);
		font: 0.72rem/1.35 system-ui, sans-serif;
	}

	.catalog-table-wrap {
		max-height: 350px;
		overflow: auto;
	}

	.hide-actor {
		display: none !important;
	}

	.banner.error {
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		z-index: 2000;
		padding: 0.65rem 1rem;
		font: 0.9rem/1.4 system-ui, sans-serif;
		background: rgba(80, 20, 20, 0.92);
		color: #fff;
	}

</style>
