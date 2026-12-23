<!--
  CursorLayer — parallel coordinator for everything a "cursor" is.

  Incremental backends (same component, same CursorPresence[] API):
  - dom (default): DOM tile frame + ghost over the canvas, the stopgap where there is no GPU layer
  - svg: the same over the canvas as SVG (not yet different from dom)
  - webgpu: the presences go to a `sink`, a renderer that draws cursors in its own pass (the
    WebGPU tile renderer's tool cursor and pointer layers), or to the holodeck stage
  - both: DOM and the sink together (debug, transition)

  Also coordinates labels, avatars, infovis, autoscroll when configured.

  DESIGN: documentation/designs/virtual-cursor-layer.md §7.1
          documentation/designs/map-compositing-and-measurement.md §3.2, §4
-->
<script lang="ts">
	import type { HolodeckStage } from '@hyperties/render-core';
	import { applyMeasurePatch, createMeasureSnapshot } from '@hyperties/render-core';
	import type {
		CursorBackend,
		CursorDomSlot,
		CursorSink,
		CursorPresence,
		EdgeAutoscrollPolicy,
		UnifiedPointer
	} from './types';
	import type { ScreenRect } from './viewportTileFrame';

	interface Props {
		/** Holodeck stage — required only when backend includes `webgpu`. */
		stage?: HolodeckStage;
		/** Where cursors are drawn. Default `dom`. */
		backend?: CursorBackend;
		/** For `webgpu` and `both`: what draws the presences in its own pass. */
		sink?: CursorSink;
		/** All connected players' cursor bundles (local + remote). */
		presences?: CursorPresence[];
		/** Local unified pointer sample (from VirtualPointerController). */
		localPointer?: UnifiedPointer;
		/** Edge autoscroll tuning — consumed by MapGestureController when wired. */
		autoscroll?: EdgeAutoscrollPolicy;
		/** Show dashed dev overlay when stage/plugins not wired. */
		dev?: boolean;
		/** Screen rects for DOM frames when holodeck measure is not wired (playable bridge). */
		domFrameRects?: Record<string, ScreenRect>;
	}

	let {
		stage,
		sink,
		backend = 'dom',
		presences = [],
		localPointer,
		autoscroll: _autoscroll,
		dev = false,
		domFrameRects = {}
	}: Props = $props();

	const useWebGpu = $derived(backend === 'webgpu' || backend === 'both');
	const useDom = $derived(backend === 'dom' || backend === 'svg' || backend === 'both');

	// A renderer that draws cursors itself gets every presence, local and remote, as they change.
	$effect(() => {
		if (useWebGpu && sink) sink.setPresences(presences);
	});

	const snapshot = $state(createMeasureSnapshot([]));

	/** Presences that need DOM slots, or all tile presences when dom backend draws tool frames. */
	const domPresences = $derived(
		presences.filter((p) => {
			if (!p.visible) return false;
			if ((p.representations.dom?.length ?? 0) > 0) return true;
			return useDom && p.anchorSpace === 'world-tile';
		})
	);

	function measureRefsForPresence(p: CursorPresence): string[] {
		const id = p.playerId;
		const refs: string[] = [];
		if (p.anchorSpace === 'world-tile') {
			refs.push(`editing-tool-cursor/${id}/inner/bounds`, `editing-tool-cursor/${id}/outer/bounds`);
		}
		if (p.anchorSpace === 'screen' || p.avatar?.attachTo === 'pointer') {
			refs.push(`pointer-cursors/${id}/hotspot/point`);
		}
		if (p.avatar) {
			refs.push(`player-avatars/${id}/icon/bounds`);
		}
		return refs;
	}

	function allMeasureRefs(): string[] {
		return [...new Set(presences.flatMap((p) => measureRefsForPresence(p)))];
	}

	function domSlots(p: CursorPresence): CursorDomSlot[] {
		return p.representations.dom ?? [];
	}

	function holodeckPatches(): Record<string, Record<string, unknown>> {
		const patches: Record<string, Record<string, unknown>> = {};
		for (const p of presences) {
			if (!p.visible) continue;
			if (p.anchorSpace === 'world-tile' && p.tile) {
				patches[`editing-tool-cursor/${p.playerId}`] = {
					toolId: p.toolId,
					tileX: p.tile.x,
					tileY: p.tile.y,
					tw: p.tile.w ?? 1,
					th: p.tile.h ?? 1,
					styleId: p.styleId,
					rimPolicy: p.rimPolicy ?? (p.local ? 'fat' : 'thin')
				};
			}
			if (p.anchorSpace === 'world-pixel' && p.worldPx) {
				patches[`world-strokes/${p.playerId}`] = {
					toolId: p.toolId,
					x: p.worldPx.x,
					y: p.worldPx.y,
					stroke: p.stroke
				};
			}
			if (p.screen) {
				patches[`pointer-cursors/${p.playerId}`] = {
					x: p.screen.x,
					y: p.screen.y,
					visible: p.visible
				};
			}
			if (p.avatar) {
				patches[`player-avatars/${p.playerId}`] = {
					spriteId: p.avatar.spriteId,
					attachTo: p.avatar.attachTo
				};
			}
		}
		return patches;
	}

	function publishToHolodeck(): void {
		if (!useWebGpu || !stage) return;
		const patches = holodeckPatches();
		if (Object.keys(patches).length > 0) {
			stage.measureWrite({ op: 'write', schema_version: 1, patches });
		}
		stage.render();
		const refs = allMeasureRefs();
		if (refs.length > 0) {
			const patch = stage.measurePatch(refs, snapshot.frame);
			applyMeasurePatch(snapshot, patch);
		}
	}

	function getMeasure(ref: string) {
		return snapshot.values[ref];
	}

	$effect(() => {
		presences;
		localPointer;
		publishToHolodeck();
	});
</script>

<!-- DOM/SVG: tool frames (playable default) + optional chrome slots -->
{#if useDom}
	<div class="cursor-layer-root" aria-hidden="true">
	{#each domPresences as presence (presence.playerId)}
		{#if domSlots(presence).includes('label') || (domSlots(presence).length === 0 && presence.anchorSpace === 'world-tile')}
			{@const domRect = domFrameRects[presence.playerId]}
			{@const bounds = getMeasure(`editing-tool-cursor/${presence.playerId}/outer/bounds`)}
			{#if domRect || bounds?.bounds}
				{@const r = domRect ?? bounds!.bounds!}
				<div
					class="cursor-tool-frame"
					class:local={presence.local}
					style="left:{r.x}px; top:{r.y}px; width:{r.w}px; height:{r.h}px;"
				></div>
			{/if}
		{/if}
		{#if domSlots(presence).includes('label')}
			{@const bounds = getMeasure(`editing-tool-cursor/${presence.playerId}/outer/bounds`)}
			{#if bounds?.bounds}
				<div
					class="cursor-label"
					style="left:{bounds.bounds.x}px; top:{bounds.bounds.y + bounds.bounds.h}px;"
				>
					{presence.toolId}
				</div>
			{/if}
		{/if}
		{#if domSlots(presence).includes('avatar') && presence.avatar}
			{@const avatarBounds = getMeasure(`player-avatars/${presence.playerId}/icon/bounds`)}
			{#if avatarBounds?.bounds}
				<div
					class="cursor-avatar"
					style="left:{avatarBounds.bounds.x}px; top:{avatarBounds.bounds.y}px; width:{avatarBounds.bounds.w}px; height:{avatarBounds.bounds.h}px;"
					aria-hidden="true"
				></div>
			{/if}
		{/if}
	{/each}
	</div>
{/if}

{#if dev && localPointer && !stage}
	<div
		class="cursor-layer-dev"
		style="left:{localPointer.x}px; top:{localPointer.y}px;"
		aria-hidden="true"
	></div>
{/if}

<style>
	:global(.cursor-layer-root) {
		position: absolute;
		inset: 0;
		z-index: 15;
		pointer-events: none;
		overflow: hidden;
	}

	.cursor-tool-frame {
		position: absolute;
		z-index: 998;
		pointer-events: none;
		box-sizing: border-box;
		border: 2px solid rgba(255, 210, 122, 0.85);
		opacity: 0.9;
	}
	.cursor-tool-frame.local {
		border-width: 2px;
		border-color: #ffd27a;
	}
	.cursor-tool-frame:not(.local) {
		border-width: 1px;
		opacity: 0.6;
	}
	.cursor-label {
		position: absolute;
		z-index: 1000;
		pointer-events: none;
		font-size: 0.75rem;
		opacity: 0.85;
	}
	.cursor-avatar {
		position: absolute;
		z-index: 999;
		pointer-events: none;
		border-radius: 50%;
		background: currentColor;
		opacity: 0.5;
	}
	.cursor-layer-dev {
		position: absolute;
		z-index: 99999;
		width: 24px;
		height: 24px;
		pointer-events: none;
		transform: translate(-50%, -50%);
		border: 2px dashed magenta;
		border-radius: 50%;
		opacity: 0.35;
	}
</style>
