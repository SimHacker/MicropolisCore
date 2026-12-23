<script lang="ts">

  import { onMount, onDestroy } from 'svelte';
  import { getSharedSimulator, releaseSharedSimulator, MicropolisSimulator } from '$lib/MicropolisSimulator';
  import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
  import TileView from '$lib/TileView.svelte';
  import GameHud from '$lib/GameHud.svelte';
  import HelpModal from '$lib/HelpModal.svelte';
  import PieMenu from '@hyperties/pie/PieMenu.svelte';
  import type { Item } from '@hyperties/pie';
  import SvgPointer from '@hyperties/ui/SvgPointer.svelte';
  import { POINTER_ARROW } from '@micropolis/tile-renderer';
  import { makeToolPies } from '$lib/toolPies';
  import { pieHighlight, startSound } from '$lib/micropolisSound.svelte';
  import SoundSettings from '$lib/SoundSettings.svelte';
  import type { ToolId } from '$lib/gameTools';
  import Toolbar from '$lib/Toolbar.svelte';
  import MessageOverlay from '$lib/MessageOverlay.svelte';
  import ZoneStatusPanel from '$lib/ZoneStatusPanel.svelte';
  import BudgetModal from '$lib/BudgetModal.svelte';
  import SoftwareSpriteLayer from '$lib/sprites/SoftwareSpriteLayer.svelte';
  import { triggerSkywriting, toggleSkywritingPilot } from '$lib/sprites/plugins/skywriting/SkywritingPlugin.svelte';
  import CursorLayer from '@hyperties/ui/CursorLayer.svelte';
  import { tileFootprintScreenRect, type CursorPresence, type ScreenRect } from '@hyperties/ui';
  import { toolState } from '$lib/ToolState.svelte';
  import { commandBus, commandLog } from '$lib/commands';
  import { installMicropolisPort } from '$lib/micropolisPort';
  import { toolFootprintAtCenter } from '$lib/gameTools';

  let micropolisSimulator: MicropolisSimulator | null = null;
  let tileView = $state<TileView | null>(null);
  let viewRenderRef: (() => void) | null = null;
  /** The WebGPU renderer draws sprites and cursors itself; the DOM layers then only keep time. */
  let gpuOverlays = $state(false);

  /** The tool pie, laid out as the Tcl/Tk version's; open while the right button is down. */
  const toolPie = makeToolPies();
  let toolPieAt = $state<{ x: number; y: number } | null>(null);

  /**
   * While a pie is up, the pointer the GPU draws would be under it (the pie is drawn in the page,
   * above the canvas), so it is lifted out of the GPU layer into an SVG layer above the pie.
   */
  const liftedPointer = $derived(toolPieAt !== null && (tileView?.drawsPointer() ?? false));
  $effect(() => {
    tileView?.liftPointer(liftedPointer);
    document.body.classList.toggle('pointer-lifted', liftedPointer);
  });

  function openToolPie(x: number, y: number): void {
    toolPieAt = { x, y };
  }

  function choseTool(_id: string, item: Item | undefined): void {
    if (typeof item?.action === 'string') toolState.setActiveTool(item.action as ToolId);
    toolPieAt = null;
  }

  function getMapViewport() {
    return tileView?.getMapViewport() ?? null;
  }

  const localPlayerId = 'local';

  const localCursorPresence = $derived.by((): CursorPresence[] => {
    void toolState.toolRevision;
    void toolState.hoverRevision;
    const tile = toolState.hoverTile;
    const toolId = toolState.activeToolId;
    if (!tile) return [];
    const footprint = toolFootprintAtCenter(tile[0], tile[1], toolId);
    return [{
      playerId: localPlayerId,
      local: true,
      toolId,
      anchorSpace: 'world-tile',
      visible: true,
      tile: footprint,
      rimPolicy: 'fat',
      representations: { dom: [] }
    }];
  });

  const domFrameRects = $derived.by((): Record<string, ScreenRect> => {
    void micropolisReactive.mapCameraRevision;
    void toolState.toolRevision;
    void toolState.hoverRevision;
    const tile = toolState.hoverTile;
    const toolId = toolState.activeToolId;
    const vp = tileView?.getMapViewport?.();
    if (!tile || !vp || vp.screenWidth <= 0 || vp.screenHeight <= 0) return {};
    const footprint = toolFootprintAtCenter(tile[0], tile[1], toolId);
    const rect = tileFootprintScreenRect(vp, footprint.x, footprint.y, footprint.w, footprint.h);
    if (rect.w <= 0 || rect.h <= 0) return {};
    return { [localPlayerId]: rect };
  });

  let stopSound: (() => void) | null = null;
  let soundOpen = $state(false);

  onMount(async () => {

    console.log("MicropolisView: onMount: initializing micropolisengine...");
    stopSound = startSound();

    viewRenderRef = () => { tileView?.render?.(); };
    micropolisSimulator = await getSharedSimulator(micropolisReactive.engineCallback, viewRenderRef);
    micropolisReactive.attach(micropolisSimulator);

    // Pause sim ticks until tile atlas is loaded — avoids render-before-ready race.
    micropolisSimulator.setPaused(true);
    micropolisSimulator.syncMapViews();
    await tileView!.initialize(micropolisSimulator);
    gpuOverlays = tileView?.drawsOverlays() ?? false;

    // The way in for a page that frames this one (the Machine Room's cabinet): snapshots, commands.
    installMicropolisPort(micropolisSimulator, commandBus, commandLog, {
      get: () => tileView?.getView() ?? null,
      set: (v) => tileView?.setView(v),
      tool: () => toolState.activeToolId,
    });
    micropolisSimulator.setPaused(false);

    console.log("MicropolisView: onMount:", "micropolisSimulator:", micropolisSimulator);

    if (typeof window !== 'undefined') {
      const w = window as unknown as {
        micropolisSkywrite?: typeof triggerSkywriting;
        micropolisSkyPilot?: () => boolean;
      };
      w.micropolisSkywrite = triggerSkywriting;
      w.micropolisSkyPilot = toggleSkywritingPilot;
    }
  });

  onDestroy(() => {
    console.log('MicropolisView: onDestroy');
    stopSound?.();
    micropolisReactive.registerMapPan(null);
    micropolisReactive.detach();
    releaseSharedSimulator(viewRenderRef || undefined);
  });

</script>

<div class="view-container">
  <Toolbar />
  <div class="play-main">
    <div class="map-stack">
      <TileView bind:this={tileView} onpie={openToolPie} />
      <SoftwareSpriteLayer getViewport={getMapViewport} simulator={micropolisSimulator} draw={!gpuOverlays} />
      {#if !gpuOverlays}
        <CursorLayer
          backend="dom"
          presences={localCursorPresence}
          domFrameRects={domFrameRects}
        />
      {/if}
      <GameHud />
      <ZoneStatusPanel />
      <BudgetModal />
      <HelpModal />
      <div class="sound-corner">
        <button type="button" class="sound-toggle" aria-expanded={soundOpen} aria-label="Sound and speech" title="Sound and speech" onclick={() => (soundOpen = !soundOpen)}>♪</button>
        {#if soundOpen}
          <SoundSettings />
        {/if}
      </div>
      {#if toolPieAt}
        <PieMenu pie={toolPie} at={toolPieAt} pressed onchoose={choseTool} oncancel={() => (toolPieAt = null)} onhighlight={(_id, item) => pieHighlight(item?.label)} />
        {#if liftedPointer}
          <SvgPointer rows={POINTER_ARROW.rows} hotX={POINTER_ARROW.hotX} hotY={POINTER_ARROW.hotY} at={toolPieAt} />
        {/if}
      {/if}
    </div>

    <MessageOverlay />
  </div>
</div>

<style>

/* The pointer is drawn above the pie as SVG while a pie is up: no system cursor anywhere, the
   pie's own elements included. */
:global(body.pointer-lifted),
:global(body.pointer-lifted *) {
  cursor: none !important;
}

.view-container {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  overflow: hidden;
  --message-bar-height: 2.5rem;
}

.play-main {
  position: relative;
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.map-stack {
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
  overflow: hidden;
}

.sound-corner {
  position: absolute;
  right: 0.5rem;
  bottom: calc(var(--message-bar-height) + 0.5rem);
  z-index: 20;
  display: flex;
  flex-direction: column-reverse;
  align-items: flex-end;
  gap: 0.35rem;
  max-width: 18rem;
}

.sound-toggle {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 1px solid var(--mp-panel-border, #5a5a78);
  background: var(--mp-panel-bg, rgba(26, 26, 46, 0.9));
  color: var(--mp-panel-text, #e8eeff);
  font-size: 1rem;
  cursor: pointer;
}

</style>
