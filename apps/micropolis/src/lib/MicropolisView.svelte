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
  import { shakeAll } from '$lib/shake';
  import { cityReplaced, onMegaQuake, onRumble } from '$lib/egg';
  import { takesKey } from '$lib/site';
  import InstantTip from '$lib/InstantTip.svelte';
  import { registerToolPie } from '$lib/toolPalette.svelte';
  import { pieLock, pieOpen, piePointer } from '$lib/piePointer.svelte';
  import { hushEffects, pieCancelled, pieChosen, pieHighlight, rumble, startSound } from '$lib/micropolisSound.svelte';
  import TiledStack from '$lib/panels/TiledStack.svelte';
  import { startBudget } from '$lib/panels/budget.svelte';
  import type { ToolId } from '$lib/gameTools';
  import Toolbar from '$lib/Toolbar.svelte';
  import MessageOverlay from '$lib/MessageOverlay.svelte';
  import ZoneStatusPanel from '$lib/ZoneStatusPanel.svelte';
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
  /** A pie holds the pointer lock and draws its own cursor: the lifted SVG pointer stands aside. */
  let pointerLocked = $state(false);
  $effect(() => {
    const onLock = () => (pointerLocked = !!document.pointerLockElement);
    document.addEventListener('pointerlockchange', onLock);
    return () => document.removeEventListener('pointerlockchange', onLock);
  });

  /**
   * While a pie is up, the pointer the GPU draws would be under it (the pie is drawn in the page,
   * above the canvas), so it is lifted out of the GPU layer into an SVG layer above the pie.
   */
  const liftedPointer = $derived(piePointer.open > 0 && (tileView?.drawsPointer() ?? false));
  // The tool pie is one of the pies the pointer stands aside for.
  $effect(() => {
    if (toolPieAt) return pieOpen();
  });
  $effect(() => {
    tileView?.liftPointer(liftedPointer);
    document.body.classList.toggle('pointer-lifted', liftedPointer);
  });

  function openToolPie(x: number, y: number): void {
    toolPieAt = { x, y };
  }
  // The tool palette's pie button opens the same pie.
  registerToolPie(openToolPie);

  function choseTool(_id: string, item: Item | undefined): void {
    pieChosen();
    if (typeof item?.action === 'string') toolState.setActiveTool(item.action as ToolId);
    toolPieAt = null;
  }

  function cancelledPie(): void {
    pieCancelled();
    toolPieAt = null;
  }

  /**
   * The game's keys work wherever the focus is, not only on the map: a key pressed on a panel's
   * slider, checkbox or button goes to the map too. A text field or menu keeps its own typing,
   * and a control keeps the keys it uses itself (arrows on a slider, Space or Enter on a button).
   */
  function keyIsTheControls(event: KeyboardEvent): boolean {
    const t = event.target as HTMLElement | null;
    if (!t || t.tagName === 'CANVAS' || t.isContentEditable) return true;
    if (t.tagName === 'TEXTAREA' || t.tagName === 'SELECT') return true;
    if (t.tagName === 'INPUT') {
      const type = (t as HTMLInputElement).type;
      if (!['range', 'checkbox', 'radio', 'button', 'submit', 'reset'].includes(type)) return true;
      if (type === 'range' && /^(Arrow|Page|Home|End)/.test(event.key)) return true;
    }
    if ((event.key === ' ' || event.key === 'Enter') && t.closest('input, button, [role="button"], a')) return true;
    return false;
  }
  function forwardKeyDown(event: KeyboardEvent): void {
    if (event.defaultPrevented || keyIsTheControls(event) || !takesKey(event)) return;
    tileView?.onkeydown(event);
  }
  function forwardKeyUp(event: KeyboardEvent): void {
    if ((event.target as HTMLElement | null)?.tagName === 'CANVAS' || !takesKey(event)) return;
    tileView?.onkeyup(event);
  }

  // The Eggs' mega earthquake shakes every view as an engine quake does, only far harder and longer.
  // Stopped early, it comes as strength 0, which stops every view's shake at once.
  $effect(() =>
    onMegaQuake((strength) => {
      micropolisReactive.shakeFor(strength);
      // Stopped: every rumble stops with it.
      if (strength <= 0) hushEffects();
    }),
  );
  $effect(() => onRumble(rumble));
  // A new city ends any zap and draws without its tile offset (egg.ts cityReplaced).
  $effect(() => micropolisReactive.onCityReplaced(() => cityReplaced(micropolisReactive.simulator)));

  // An earthquake shakes the whole interface, each panel, bar and overlay its own way: everything
  // marked data-shake. Not the pies, which fly over the city rather than sit on it.
  let viewContainer = $state<HTMLDivElement | null>(null);
  $effect(() => {
    const q = micropolisReactive.quake;
    if (!q.strength || !viewContainer) return;
    return shakeAll(viewContainer, q.strength, q.at);
  });

  /**
   * An application has no browser menu on the right button: it is the tool pie's on the map, and
   * nothing elsewhere. A text field keeps its menu, for copy and paste.
   */
  function noBrowserMenu(event: MouseEvent): void {
    const t = event.target as HTMLElement | null;
    if (t?.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) return;
    event.preventDefault();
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
  let stopBudget: (() => void) | null = null;

  onMount(async () => {

    console.log("MicropolisView: onMount: initializing micropolisengine...");
    stopSound = startSound();
    stopBudget = startBudget();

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
    stopBudget?.();
    micropolisReactive.registerMapPan(null);
    micropolisReactive.registerMapCamera(null);
    registerToolPie(null);
    micropolisReactive.registerEarthquake(null);
    micropolisReactive.detach();
    releaseSharedSimulator(viewRenderRef || undefined);
  });

</script>

<svelte:window onkeydown={forwardKeyDown} onkeyup={forwardKeyUp} />

<div class="view-container" bind:this={viewContainer} role="application" aria-label="Micropolis" ondragstart={(e) => e.preventDefault()} oncontextmenu={noBrowserMenu}>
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
      <HelpModal />
      {#if toolPieAt}
        <PieMenu pie={toolPie} at={toolPieAt} pressed lock={pieLock} onchoose={choseTool} oncancel={cancelledPie} onhighlight={(_id, item) => pieHighlight(item)} />

      {/if}
    </div>

    <MessageOverlay />
  </div>
  <TiledStack />
  <InstantTip />
  <!-- Above every pie and panel, wherever the pie was opened from. -->
  {#if liftedPointer && !pointerLocked}
    <SvgPointer rows={POINTER_ARROW.rows} hotX={POINTER_ARROW.hotX} hotY={POINTER_ARROW.hotY} at={{ x: piePointer.x, y: piePointer.y }} />
  {/if}
</div>

<style>

/* The pointer is drawn above the pie as SVG while a pie is up: no system cursor anywhere, the
   pie's own elements included. */
:global(body.pointer-lifted),
:global(body.pointer-lifted *) {
  cursor: none !important;
}

/* Scrollbars that show wherever there is more to scroll: the panels, the messages, the help,
   the palette. Not the overlay bars some systems hide until you scroll; you should see there is
   more. */
/* Firefox has only the standard properties; Chrome and Safari would let them switch off the
   styled bars below, so they get those alone. */
@supports not selector(::-webkit-scrollbar) {
  .view-container :global(*) {
    scrollbar-width: auto;
    scrollbar-color: #6b7aa8 rgba(255, 255, 255, 0.06);
  }
}
.view-container :global(*::-webkit-scrollbar) {
  width: 11px;
  height: 11px;
}
.view-container :global(*::-webkit-scrollbar-track) {
  background: rgba(255, 255, 255, 0.06);
  border-radius: 6px;
}
.view-container :global(*::-webkit-scrollbar-thumb) {
  background: #6b7aa8;
  border-radius: 6px;
  border: 2px solid rgba(8, 12, 20, 0.85);
}
.view-container :global(*::-webkit-scrollbar-thumb:hover) {
  background: #8ab8ff;
}
.view-container {
  position: relative;
  /* An application, not a page: nothing selects or drags as text and images would. */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  overflow: hidden;
  --message-bar-height: 2.5rem;
}

.view-container :global(*) {
  -webkit-user-drag: none;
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
