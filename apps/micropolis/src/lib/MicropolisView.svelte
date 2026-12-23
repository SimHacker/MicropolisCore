<script lang="ts">

  import { onMount, onDestroy } from 'svelte';
  import { getSharedSimulator, releaseSharedSimulator, MicropolisSimulator } from '$lib/MicropolisSimulator';
  import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
  import TileView from '$lib/TileView.svelte';
  import GameHud from '$lib/GameHud.svelte';
  import HelpModal from '$lib/HelpModal.svelte';
  import PieMenu from '@hyperties/pie/PieMenu.svelte';
  import type { Item } from '@hyperties/pie';
  import { makeToolPies } from '$lib/toolPies';
  import type { ToolId } from '$lib/gameTools';

  /** The tool pie, laid out as the Tcl/Tk version's; open while the right button is down. */
  const toolPie = makeToolPies();
  let toolPieAt = $state<{ x: number; y: number } | null>(null);

  function choseTool(_id: string, item: Item | undefined): void {
    if (typeof item?.action === 'string') toolState.setActiveTool(item.action as ToolId);
    toolPieAt = null;
  }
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
  let tileView: TileView | null = null;
  let viewRenderRef: (() => void) | null = null;
  /** The WebGPU renderer draws sprites and cursors itself; the DOM layers then only keep time. */
  let gpuOverlays = $state(false);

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

  onMount(async () => {

    console.log("MicropolisView: onMount: initializing micropolisengine...");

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
    micropolisReactive.registerMapPan(null);
    micropolisReactive.detach();
    releaseSharedSimulator(viewRenderRef || undefined);
  });

</script>

<div class="view-container">
  <Toolbar />
  <div class="play-main">
    <div class="map-stack">
      <TileView bind:this={tileView} onpie={(x, y) => (toolPieAt = { x, y })} />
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
      {#if toolPieAt}
        <PieMenu pie={toolPie} at={toolPieAt} pressed onchoose={choseTool} oncancel={() => (toolPieAt = null)} />
      {/if}
    </div>

    <MessageOverlay />
  </div>
</div>

<style>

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

</style>
