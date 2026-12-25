<script lang="ts">

  // TODO(virtual-cursor): route this map's pan/zoom/rotate through MapGestureController,
  //   a CONSUMER of the virtual cursor layer.
  //   DESIGN: documentation/designs/virtual-cursor-layer.md §4,§5,§6,§9
  //   import { MapGestureController } from '@hyperties/ui';
  //   onMount: const map = new MapGestureController();
  //            const detach = map.attach(canvasGL!);   // pointer/touch/wheel
  //            map.onChange(cam => { /* drive tileRenderer pan/scale/rotation */ });
  //   Replaces the ad-hoc `panning` drag below with: reversible edge-autoscroll (§4),
  //   inertial "throw" + immediate brake-to-catch (§5), and seamless multitouch
  //   pan/zoom/rotate pivot with finger add/remove handoff (§6).

  import { onMount, onDestroy, untrack, tick } from 'svelte';
  import {
    createMapTileRenderer,
    DEFAULT_PREFER,
    ErrorTally,
    WebGPUTileRenderer,
    WebGLTileRenderer,
    CanvasTileRenderer,
    CURSOR_BLOCKED,
    type Pointer,
    type TileCursor,
    type MapTileRendererBackend,
    type TileRenderer,
  } from '@micropolis/tile-renderer';
  import { allSpriteInstances } from '$lib/sprites/spriteRegistry.svelte';
  import { toolRefused, toolUsed } from '$lib/micropolisSound.svelte';
  import { strokeTiles } from '$lib/toolStroke';
  import { savedTileSet } from '$lib/tileSets';
  import { rendererInfo } from '$lib/rendererInfo.svelte';
  import { spriteDraws } from '$lib/sprites/gpuSprites';
  import { MicropolisSimulator } from '$lib/MicropolisSimulator';
  import { shortcutFromKeyboardEvent } from '@hyperties/commands';
  import { commandBus, setCommandClock } from '$lib/commands';
  import { registerMicropolisCommands, type MicropolisCommandContext } from '$lib/micropolisCommands';
  import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
  import { toolState } from '$lib/ToolState.svelte';
  import { toolCursor, toolFootprintAtCenter, toolSize, TOOL_BY_SHORTCUT, TOOL_BY_ID } from '$lib/gameTools';
  import {
    syncViewportScreenScale,
    panToKeepWorldAtScreen,
    cssPixelsPerTile,
  } from '$lib/input/viewportSync';
  import {
    DEFAULT_KEY_PAN_RAMP,
    keyPanScreenDeltaCombined,
    type KeyPanDirection,
    type KeyPanRampPolicy,
  } from '@hyperties/ui';
  import { edgeAutoscrollVelocity } from '@hyperties/ui';

  /** Tweak arrow-key scroll ramp (full speed, ramp duration, curve). */
  const KEY_PAN_RAMP: KeyPanRampPolicy = { ...DEFAULT_KEY_PAN_RAMP };

  // Tile Sets
  import tileLayer_all10 from '$lib/images/tilesets/all.png';
  import { shakePixels, shakeSeconds, shakeStrength } from '$lib/shake';

  interface Props {
    /** A right press on the map: open the tool pie here (page coordinates), tracking the press. */
    onpie?: (x: number, y: number) => void;
  }

  let { onpie }: Props = $props();

  // The ten tile sets are stacked in one atlas, 960 tiles each in 32 rows of 32 (512 pixels a set,
  // the last rows blank): saying so is what lets each tile's mop value pick its set.
  const tileLayers = [
    { url: tileLayer_all10, tileCount: 960, tilesPerSet: 960, rowsPerSet: 32 },
  ];

  const tileWidth = 16;
  const tileHeight = 16;
  const tileCount = 960;
  let tileSetCount = 10;
  let tileSet: number = 0;

  let canvasGL: HTMLCanvasElement | null = $state.raw(null);
  const renderErrors = new ErrorTally('TileView.svelte:');

  /** The backend `?renderer=` asked for, to use with no fallback; null for the default chain. */
  let forcedRenderer: MapTileRendererBackend | null = null;

  /** Why there is no map, when no renderer could start: shown over the map. */
  let rendererProblem = $state<string | null>(null);

  /** `?renderer=` names: webgpu (gpu), webgl (webgl2, gl), canvas2d (canvas, 2d). */
  function rendererFromUrl(name: string | null): MapTileRendererBackend | null {
    switch ((name ?? '').toLowerCase()) {
      case 'webgpu': case 'gpu': return 'webgpu';
      case 'webgl': case 'webgl2': case 'gl': return 'webgl';
      case 'canvas2d': case 'canvas': case '2d': return 'canvas';
      default: return null;
    }
  }

  /** The wheel zooms the map, so its listener must be able to stop the page scrolling: not passive. */
  function wheelNotPassive(node: HTMLCanvasElement) {
    node.addEventListener('wheel', onwheel, { passive: false });
    return { destroy: () => node.removeEventListener('wheel', onwheel) };
  }

  /** Counts up to put a fresh canvas in, when a renderer that took the last one failed to start. */
  let canvasGeneration = $state(0);
  let ctxGL: WebGL2RenderingContext | null = null;
  let rendererBackend: MapTileRendererBackend | null = null;
  let tileRenderer: TileRenderer<unknown> | null = null;
  let initialized = false;
  /** True only after tileRenderer.initialize() finishes (atlas loaded). */
  let renderReady = false;

  let panning = $state(false);
  let panButton = $state<number | null>(null);
  let panGrabWorld: [number, number] | null = null;
  let toolDragging = false;
  /** The tool's button is down: the GPU tool cursor sinks. */
  let toolPressed = false;
  /**
   * The GPU draws the pointer at the mouse (for pointer lock and pointing at more than tiles), when
   * there is a WebGPU renderer to draw it; on by default, `?pointer=0` for the system's.
   */
  let showGpuPointer = $state(false);
  /** A renderer that draws the layers over the map itself: sprites, tool cursors, the pointer. */
  type OverlayRenderer = WebGPUTileRenderer | WebGLTileRenderer | CanvasTileRenderer;
  function overlayRenderer(r: unknown): OverlayRenderer | null {
    return r instanceof WebGPUTileRenderer || r instanceof WebGLTileRenderer || r instanceof CanvasTileRenderer ? r : null;
  }
  /** The local tool cursor's dashes crawl; on by default, `?ants=0` to hold them still. */
  let crawlingAnts = true;
  let animationFrame = 0;
  // Future drawing autoscroll should be time-driven/world-tile based; pan autoscroll runs the opposite direction.
  let lastAppliedToolTile: [number, number] | null = null;
  /**
   * Ctrl held keeps a drag straight: a tool stroke along the row or column it started on, a pan
   * across or up and down, whichever way it has gone further. It can be pressed mid-drag.
   */
  let constrainHeld = false;
  let strokeStart: [number, number] | null = null;
  /** Snap a tile onto the stroke's row or column, while Ctrl is held. */
  function constrainTile(x: number, y: number): [number, number] {
    if (!constrainHeld || !strokeStart) return [x, y];
    const dx = x - strokeStart[0];
    const dy = y - strokeStart[1];
    return Math.abs(dx) >= Math.abs(dy) ? [x, strokeStart[1]] : [strokeStart[0], y];
  }
  /** Snap a pan's pointer onto the line across or up and down from where it was pressed. */
  function constrainScreen(p: [number, number]): [number, number] {
    if (!constrainHeld || !screenPosDown) return p;
    const dx = p[0] - screenPosDown[0];
    const dy = p[1] - screenPosDown[1];
    return Math.abs(dx) >= Math.abs(dy) ? [p[0], screenPosDown[1]] : [screenPosDown[0], p[1]];
  }
  let shiftPanHeld = $state(false);
  let screenPos: [number, number] = [0, 0];
  let tilePos: [number, number] = [0, 0];
  let screenPosLast: [number, number] = [0, 0];
  let tilePosLast: [number, number] = [0, 0];
  let screenPosDown: [number, number] = [0, 0];
  let tilePosDown: [number, number] = [0, 0];
  let panDown: [number, number] = [0, 0];
  let initialTouchX: number = 0;
  let initialTouchY: number = 0;
  let leftKeyDown = false;
  let rightKeyDown = false;
  let upKeyDown = false;
  let downKeyDown = false;
  let inKeyDown = false;
  let outKeyDown = false;
  let keyZoomScale = 0.025;
  let wheelZoomScale = 0.05;

  let autoRepeatIntervalId: ReturnType<typeof setInterval> | null = null;
  let autoRepeatDelay = 1000 / 60;
  let autoRepeatKeys: string[] = [];

  let keyPanRafId: number | null = null;
  let keyPanLastTime = 0;
  const keyPanHoldStart: Partial<Record<KeyPanDirection, number>> = {};

  let micropolisSimulator: MicropolisSimulator | null = null;

  let isMounted = false;
  let resizeObserver: ResizeObserver | null = null;
  let lastCameraKey = '';

  function canvasOffsetFromEvent(event: MouseEvent): [number, number] {
    if (!canvasGL) return [0, 0];
    const rect = canvasGL.getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  }

  function handlePanMouseMove(event: MouseEvent): void {
    if (!tileRenderer || !panning || !panGrabWorld) return;
    syncViewportScreenScale(tileRenderer, false);
    screenPos = canvasOffsetFromEvent(event);
    constrainHeld = event.ctrlKey;
    if (event.shiftKey !== shiftPanHeld) {
      shiftPanHeld = event.shiftKey;
    }
    panToKeepWorldAtScreen(tileRenderer, panGrabWorld, constrainScreen(screenPos));
    syncCameraRevision();
    render();
    maybeAutoscroll();
  }

  // Edge autoscroll while dragging: toward the edge when drawing with a tool, the other way when
  // dragging the map, time based and faster nearer the edge (@hyperties/ui edgeAutoscroll).
  let autoscrollFrame = 0;
  let autoscrollLast = 0;

  function edgeVelocity(): { vx: number; vy: number } {
    if (!canvasGL) return { vx: 0, vy: 0 };
    const rect = canvasGL.getBoundingClientRect();
    return edgeAutoscrollVelocity(screenPos[0], screenPos[1], rect.width, rect.height);
  }

  function maybeAutoscroll(): void {
    if (autoscrollFrame || !(toolDragging || panning) || !tileRenderer) return;
    const v = edgeVelocity();
    if (!v.vx && !v.vy) return;
    autoscrollLast = performance.now();
    autoscrollFrame = requestAnimationFrame(autoscrollStep);
  }

  function autoscrollStep(now: number): void {
    autoscrollFrame = 0;
    if (!(toolDragging || panning) || !tileRenderer) return;
    const v = edgeVelocity();
    // Kept straight with Ctrl: only along the line the drag is held to.
    if (constrainHeld && panning && screenPosDown) {
      if (Math.abs(screenPos[0] - screenPosDown[0]) >= Math.abs(screenPos[1] - screenPosDown[1])) v.vy = 0;
      else v.vx = 0;
    }
    if (!v.vx && !v.vy) return;
    const dt = Math.min(0.05, Math.max(0, (now - autoscrollLast) / 1000));
    autoscrollLast = now;
    syncViewportScreenScale(tileRenderer, false);
    const ppt = cssPixelsPerTile(tileRenderer);
    if (ppt > 0) {
      const sign = panning ? -1 : 1;
      tileRenderer.panBy((sign * v.vx * dt) / ppt, (sign * v.vy * dt) / ppt);
      if (panning) {
        // The grabbed point moves on with the pointer, so the drag carries on.
        panGrabWorld = tileRenderer.viewport.screenToWorldTile(screenPos);
      } else {
        // More map comes in under the tool, which keeps drawing where the pointer is.
        tilePos = pointerTile();
        toolState.setHoverTile(tilePos);
        applyToolAt(tilePos[0], tilePos[1]);
      }
      syncCameraRevision();
      render();
    }
    autoscrollFrame = requestAnimationFrame(autoscrollStep);
  }

  function stopPan(event?: MouseEvent): void {
    if (!panning) return;
    if (event && panButton !== null && event.button !== panButton) return;
    panning = false;
    panButton = null;
    panGrabWorld = null;
    window.removeEventListener('mousemove', handlePanMouseMove);
    window.removeEventListener('mouseup', stopPan);
    render();
  }

  function startPanCapture(): void {
    window.addEventListener('mousemove', handlePanMouseMove);
    window.addEventListener('mouseup', stopPan);
  }

  function autoRepeatCommandContext(): MicropolisCommandContext {
    return {
      source: 'keyboard',
      simulator: micropolisSimulator,
      tileRenderer,
      tileLayersLength: tileLayers.length,
      args: {},
    };
  }

  function keyPanActive(): boolean {
    return leftKeyDown || rightKeyDown || upKeyDown || downKeyDown;
  }

  function heldMsByDirection(now: number): Partial<Record<KeyPanDirection, number>> {
    const held: Partial<Record<KeyPanDirection, number>> = {};
    if (leftKeyDown && keyPanHoldStart.left != null) held.left = now - keyPanHoldStart.left;
    if (rightKeyDown && keyPanHoldStart.right != null) held.right = now - keyPanHoldStart.right;
    if (upKeyDown && keyPanHoldStart.up != null) held.up = now - keyPanHoldStart.up;
    if (downKeyDown && keyPanHoldStart.down != null) held.down = now - keyPanHoldStart.down;
    return held;
  }

  function applyKeyPanDelta(dtSec: number, now = performance.now()): boolean {
    if (!tileRenderer || !micropolisSimulator || dtSec <= 0) return false;
    const held = heldMsByDirection(now);
    if (Object.keys(held).length === 0) return false;

    syncViewportScreenScale(tileRenderer, false);
    const ppt = cssPixelsPerTile(tileRenderer);
    if (ppt <= 0) return false;

    const { screenDx, screenDy } = keyPanScreenDeltaCombined(held, dtSec, KEY_PAN_RAMP);
    if (screenDx === 0 && screenDy === 0) return false;

    tileRenderer.panBy(screenDx / ppt, screenDy / ppt);
    syncCameraRevision();
    render();
    return true;
  }

  function tickKeyPan(now: number): void {
    if (!keyPanActive() || !tileRenderer || !micropolisSimulator) {
      keyPanRafId = null;
      keyPanLastTime = 0;
      return;
    }

    keyPanRafId = requestAnimationFrame(tickKeyPan);

    const prev = keyPanLastTime;
    keyPanLastTime = now;
    if (prev <= 0) return;

    applyKeyPanDelta(Math.min((now - prev) / 1000, 0.05), now);
  }

  function ensureKeyPanLoop(): void {
    if (typeof window === 'undefined') return;
    if (keyPanRafId !== null) return;
    keyPanLastTime = 0;
    keyPanRafId = requestAnimationFrame(tickKeyPan);
  }

  function stopKeyPanLoop(): void {
    if (keyPanRafId !== null && typeof window !== 'undefined') {
      cancelAnimationFrame(keyPanRafId);
      keyPanRafId = null;
    }
    keyPanLastTime = 0;
  }

  function beginKeyPan(direction: KeyPanDirection): void {
    stopSlide();
    const now = performance.now();
    keyPanHoldStart[direction] = now;
    applyKeyPanDelta(1 / 60, now);
    ensureKeyPanLoop();
  }

  function endKeyPan(direction: KeyPanDirection): void {
    delete keyPanHoldStart[direction];
    if (!keyPanActive()) stopKeyPanLoop();
  }

  function startAutoRepeat(key: string): void {
    if (autoRepeatKeys.indexOf(key) < 0) {
      autoRepeatKeys.push(key);
    }
    if (autoRepeatIntervalId === null) {
      autoRepeatIntervalId = setInterval(handleAutoRepeat, autoRepeatDelay);
    }
  }

  function stopAutoRepeat(key: string | null): void {
    if (key === null) {
      autoRepeatKeys = [];
    } else if (autoRepeatKeys.indexOf(key) >= 0) {
      autoRepeatKeys.splice(autoRepeatKeys.indexOf(key), 1);
    }
    if (autoRepeatKeys.length === 0 && autoRepeatIntervalId !== null) {
      clearInterval(autoRepeatIntervalId);
      autoRepeatIntervalId = null;
    }
  }

  function handleAutoRepeat(): void {
    if (!tileRenderer || !micropolisSimulator) return;
    const ctx = autoRepeatCommandContext();
    if (inKeyDown) void commandBus.dispatch('view.zoom-in', ctx);
    if (outKeyDown) void commandBus.dispatch('view.zoom-out', ctx);
  }

  function syncCameraRevision(): void {
    const vp = tileRenderer?.viewport;
    if (!vp) return;
    const key = `${vp.panX},${vp.panY},${vp.zoom},${vp.screenWidth},${vp.screenHeight},${vp.screenZoomFactor}`;
    if (key === lastCameraKey) return;
    lastCameraKey = key;
    const ppt = tileRenderer ? cssPixelsPerTile(tileRenderer) : 0;
    if (ppt > 0) micropolisReactive.setMapView(vp.panX, vp.panY, vp.screenWidth / ppt, vp.screenHeight / ppt);
    micropolisReactive.bumpMapCameraRevision();
  }

  registerMicropolisCommands();

  $effect(() => {
    micropolisReactive.mapRevision;
    if (renderReady && tileRenderer) {
      render();
    }
  });

  /**
   * Start the first of `backends` that will start, each on a fresh canvas after the first, since a
   * canvas gives out one kind of context only. A browser may offer a backend that then fails to
   * start (WebGPU with no adapter, a shader the driver refuses); each failure is logged.
   */
  async function startRenderer(backends: MapTileRendererBackend[]): Promise<{ renderer: TileRenderer<unknown>; backend: MapTileRendererBackend; webglContext: WebGL2RenderingContext | null } | null> {
    const eng = micropolisSimulator?.micropolisengine;
    if (!eng || !micropolisSimulator) return null;
    let remaining = [...backends];
    while (remaining.length && canvasGL) {
      const created = createMapTileRenderer(canvasGL, { prefer: remaining });
      if (created == null) {
        console.warn(`TileView.svelte: this browser offers none of ${remaining.join(', ')}`);
        break;
      }
      try {
        await created.renderer.initialize(
          canvasGL,
          created.context,
          micropolisSimulator.mapData!,
          micropolisSimulator.mopData!,
          eng.WORLD_W,
          eng.WORLD_H,
          tileWidth,
          tileHeight,
          tileLayers);
        return { renderer: created.renderer, backend: created.backend, webglContext: created.webglContext };
      } catch (e) {
        const next = remaining.slice(remaining.indexOf(created.backend) + 1);
        console.warn(`TileView.svelte: the ${created.backend} renderer did not start${next.length ? `, trying ${next[0]}` : ''}:`, e);
        (created.renderer as { destroy?: () => void }).destroy?.();
        remaining = next;
        canvasGeneration += 1;
        await tick();
      }
    }
    return null;
  }

  /** Make `renderer` the one drawing the map, and listen for it failing. */
  function adoptRenderer(renderer: TileRenderer<unknown>, backend: MapTileRendererBackend, webglContext: WebGL2RenderingContext | null): void {
    tileRenderer = renderer;
    rendererBackend = backend;
    ctxGL = webglContext;
    console.log(`TileView.svelte: using ${backend} tile renderer`);
    rendererInfo.backend = backend;
    rendererInfo.forced = forcedRenderer !== null;
    // Zoomed all the way out the city is a postage stamp: one device pixel a tile.
    renderer.zoomMin = 1 / 64;
    const layers = overlayRenderer(renderer);
    if (layers) layers.onNeedsRender = () => render();
    if (renderer instanceof WebGPUTileRenderer || renderer instanceof WebGLTileRenderer) {
      renderer.onFailure = (message) => void failOver(renderer, backend, message);
      if (renderer.failure !== null) void failOver(renderer, backend, renderer.failure);
    }
    // Commands from outside (MCP, the framing page, a replay) find the simulator and view as a click does.
    if (micropolisSimulator) commandBus.setDefaultContext({ simulator: micropolisSimulator, tileRenderer: renderer });
    // Dev builds: the renderer and the view on window, to look at them from the console or a test.
    if (import.meta.env.DEV) {
      const w = window as unknown as { micropolisRenderer?: TileRenderer<unknown>; micropolisSetView?: typeof setView; micropolisGpu?: TileRenderer<unknown> };
      w.micropolisRenderer = renderer;
      w.micropolisSetView = setView;
      w.micropolisGpu = renderer;
    }
  }

  let failingOver = false;
  /**
   * A renderer that was drawing has failed (WebGPU refused something, or lost its device; WebGL lost
   * its context for good): move to the next backend on a fresh canvas, keeping the view. With
   * `?renderer=` there is no next one, and the failure is shown over the map.
   */
  async function failOver(failed: TileRenderer<unknown>, backend: MapTileRendererBackend, why: string): Promise<void> {
    if (failingOver || failed !== tileRenderer) return;
    failingOver = true;
    try {
      const view = getView();
      const layer = failed.tileLayer;
      renderReady = false;
      tileRenderer = null;
      (failed as { destroy?: () => void }).destroy?.();
      const next = forcedRenderer ? [] : DEFAULT_PREFER.slice(DEFAULT_PREFER.indexOf(backend) + 1);
      console.warn(`TileView.svelte: the ${backend} renderer failed (${why})${next.length ? `; moving to ${next[0]}` : ''}`);
      if (!next.length) {
        rendererProblem = `The ${backend} renderer stopped working: ${why}`;
        return;
      }
      canvasGeneration += 1;
      await tick();
      const started = await startRenderer(next);
      if (!started) {
        rendererProblem = `The ${backend} renderer stopped working, and no other would start. (${why})`;
        console.error(`TileView.svelte: no renderer would start after ${backend} failed`);
        return;
      }
      adoptRenderer(started.renderer, started.backend, started.webglContext);
      started.renderer.tileLayer = layer;
      if (view) {
        started.renderer.zoomTo(view.zoom);
        started.renderer.panTo(view.panX, view.panY);
      }
      renderReady = true;
      resizeCanvas();
      render();
      refocusCanvas();
    } finally {
      failingOver = false;
    }
  }

  export async function initialize(micropolisSimulator_: MicropolisSimulator): Promise<void> {
    console.log("TileView.svelte: initialize:", "micropolisSimulator:", micropolisSimulator_);
  
    micropolisSimulator = micropolisSimulator_;
    // Commands are recorded in this simulator's ticks.
    const sim = micropolisSimulator_;
    setCommandClock(() => sim.ticks);

    if (!micropolisSimulator || !canvasGL) return;

    // Prevent double-initialization when remounting/showing tab again
    if (initialized && tileRenderer) {
      console.log('TileView.svelte: initialize skipped (already initialized)');
      resizeCanvas();
      return;
    }

    if (canvasGL == null) {
      console.log('TileView.svelte: initialize: canvasGL is null!');
      return;
    }

    // WebGPU, then WebGL 2 (the same shaders in GLSL), then canvas (software): all three draw the
    // same tiles, sprites, tool cursors and pointer. For testing, `?renderer=webgpu`, `webgl` or
    // `canvas2d` uses that one only, with no fallback, and says so if this browser can't run it.
    const forced = rendererFromUrl(new URLSearchParams(location.search).get('renderer'));
    forcedRenderer = forced;
    const prefer: MapTileRendererBackend[] = forced ? [forced] : DEFAULT_PREFER;
    const params = new URLSearchParams(location.search);
    /** A switch from the URL: `?name` or `?name=1` on, `?name=0` or `?name=off` off, absent its default. */
    const urlSwitch = (name: string, otherwise: boolean) => {
      if (!params.has(name)) return otherwise;
      const v = params.get(name);
      return v !== '0' && v !== 'off' && v !== 'false';
    };
    const wantGpuPointer = urlSwitch('pointer', true);
    // `?ghost`: a second, pretend player's cursor, for testing what others' cursors look like.
    const ghost = urlSwitch('ghost', false);
    crawlingAnts = urlSwitch('ants', true);

    const eng = micropolisSimulator.micropolisengine;
    if (!eng) return;

    const started = await startRenderer(prefer);
    if (!started || !canvasGL) {
      const why = forced
        ? `?renderer=${forced} was asked for, and this browser can't run it.`
        : 'This browser offers none of WebGPU, WebGL 2 or a 2D canvas.';
      console.error(`TileView.svelte: no map renderer: ${why}`);
      rendererProblem = why;
      return;
    }
    adoptRenderer(started.renderer, started.backend, started.webglContext);
    showGpuPointer = wantGpuPointer && overlayRenderer(started.renderer) !== null;
    if (import.meta.env.DEV) {
      (window as unknown as { micropolisSetRemoteCursors?: typeof setRemoteCursors }).micropolisSetRemoteCursors = setRemoteCursors;
    }
    // `?ghost`: a pretend second player beside the map's centre, to see several cursors at once.
    if (ghost) {
      const cx = Math.floor(eng.WORLD_W / 2), cy = Math.floor(eng.WORLD_H / 2);
      remoteCursors = [{ tileX: cx + 3, tileY: cy - 1, tilesW: 3, tilesH: 3, tool: 'res', playerColor: [1, 0.5, 0, 1] }];
    }
    renderReady = true;

    started.renderer.panTo(eng.WORLD_W * 0.5, eng.WORLD_H * 0.5);
    started.renderer.zoomTo(1.0);
    started.renderer.tileLayer = 0;

    micropolisSimulator.setTileSet(savedTileSet());

    micropolisReactive.registerEarthquake((strength) => shake(strength));
    micropolisReactive.registerMapCamera({ get: getView, set: setView });
    micropolisReactive.registerMapPan((x, y, slide) => {
      if (slide) slideTo(x, y);
      else {
        stopSlide();
        tileRenderer?.panTo(x, y);
        render();
      }
    });


    isMounted = true;
    initialized = true;

    resizeCanvas();
    refocusCanvas();

    // Visibility-based pause/resume to avoid ticking when hidden
    if (typeof document !== 'undefined') {
      const onVis = () => {
        const hidden = document.hidden;
        if (micropolisSimulator) {
          micropolisSimulator.setPaused(hidden);
        }
        if (!hidden) requestAnimationFrame(() => { resizeCanvas(); render(); });
      };
      document.addEventListener('visibilitychange', onVis);
    }

    // Observe the canvas's PARENT element for size changes
    const parentElement = canvasGL?.parentElement;
    if (parentElement && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(entries => {
        // We are only observing one element
        // const entry = entries[0];
        // console.log("ResizeObserver triggered", entry.contentRect);
        requestAnimationFrame(resizeCanvas); // Debounce slightly with rAF
      });
      resizeObserver.observe(parentElement);
      console.log("TileView.svelte: ResizeObserver attached to parent.");

      // Initial size check
       requestAnimationFrame(resizeCanvas);

    } else {
       console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize.");
       // Fallback for older browsers or if parent isn't immediately available
       if (typeof window !== 'undefined') {
           window.addEventListener('resize', handleWindowResize);
       }
       // Initial size check
       requestAnimationFrame(resizeCanvas);
    }

  }

  export function render(): void {
    if (!renderReady || !tileRenderer || !micropolisSimulator) return;
    if (!micropolisSimulator.syncMapViews()) return;
    tileRenderer.mapData = micropolisSimulator.mapData!;
    tileRenderer.mopData = micropolisSimulator.mopData!;
    const layers = overlayRenderer(tileRenderer);
    if (layers) updateOverlays(layers);
    try {
      // An earthquake shakes the picture: the pan is offset for this frame only and put back.
      const shake = shakeOffset();
      if (shake) {
        tileRenderer.panX += shake[0];
        tileRenderer.panY += shake[1];
      }
      tileRenderer.render();
      if (shake) {
        tileRenderer.panX -= shake[0];
        tileRenderer.panY -= shake[1];
      }
      syncCameraRevision();
      // Crawling ants: keep drawing frames while anything moves, and only then.
      if (layers && layers.animating() && !animationFrame) {
        animationFrame = requestAnimationFrame(() => {
          animationFrame = 0;
          render();
        });
      }
    } catch (e) {
      // Said once per distinct failure, then with a count: a frame that fails fails every frame.
      renderErrors.report(`render failed: ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  // Earthquake: the view shakes for a few seconds, rising then falling. The shake is in screen
  // pixels, so it looks the same at any zoom, and is two sines at different rates so it does not
  // look like a single wobble.
  let shakeStart = 0;
  let shakeAmount = 0;
  let shakeLength = 0;
  let shakeFrame = 0;

  /** Start shaking. `strength` is the engine's (earthquakes are 300 to 1000). */
  export function shake(strength = 600): void {
    // A strength of 0 stops a shake at once (the Eggs' mega earthquake, stopped).
    if (strength <= 0) {
      shakeStart = 0;
      return;
    }
    shakeStart = performance.now();
    shakeAmount = shakeStrength(strength);
    shakeLength = shakeSeconds(strength);
    if (!shakeFrame) shakeFrame = requestAnimationFrame(shakeStep);
  }

  function shakeStep(): void {
    shakeFrame = 0;
    // The map moves under a still pointer: what is under it changes every frame, so the cursor
    // follows, and a tool held down works wherever the shaking city puts it.
    if (tileRenderer && toolState.hoverTile !== null && !panning) {
      tilePos = pointerTile();
      toolState.setHoverTile(tilePos);
      if (toolDragging) applyToolAt(tilePos[0], tilePos[1]);
    }
    render();
    if (performance.now() - shakeStart < shakeLength * 1000) shakeFrame = requestAnimationFrame(shakeStep);
  }

  // Auto-goto and "go there" slide the map rather than jump, easing in and out, longer for
  // longer trips; taking hold of the map stops the slide.
  let slideFrame = 0;
  function stopSlide(): void {
    if (slideFrame) cancelAnimationFrame(slideFrame);
    slideFrame = 0;
  }
  function slideTo(x: number, y: number): void {
    if (!tileRenderer) return;
    stopSlide();
    const fromX = tileRenderer.panX;
    const fromY = tileRenderer.panY;
    const ppt = cssPixelsPerTile(tileRenderer) || 1;
    const screens = Math.hypot(x - fromX, y - fromY) * ppt / Math.max(1, Math.min(tileRenderer.viewport.screenWidth, tileRenderer.viewport.screenHeight));
    const ms = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(screens)));
    const start = performance.now();
    const step = () => {
      if (!tileRenderer) return;
      const t = Math.min(1, (performance.now() - start) / ms);
      const e = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
      tileRenderer.panTo(fromX + (x - fromX) * e, fromY + (y - fromY) * e);
      render();
      slideFrame = t < 1 ? requestAnimationFrame(step) : 0;
    };
    slideFrame = requestAnimationFrame(step);
  }

  /** The tile under the pointer as drawn now: through this frame's shake, if the map is shaking. */
  function pointerTile(): [number, number] {
    const at = tileRenderer!.viewport.screenToWorldTile(screenPos) as [number, number];
    const shake = shakeOffset();
    return shake ? [at[0] + shake[0], at[1] + shake[1]] : at;
  }

  /** This frame's shake, in tiles, or null when still. */
  function shakeOffset(): [number, number] | null {
    if (!shakeStart || !tileRenderer) return null;
    const t = (performance.now() - shakeStart) / 1000;
    if (t >= shakeLength) {
      shakeStart = 0;
      return null;
    }
    const ppt = cssPixelsPerTile(tileRenderer);
    const at = shakePixels(t, shakeAmount, 0, shakeLength);
    if (ppt <= 0 || !at) return null;
    return [at[0] / ppt, at[1] / ppt];
  }

  /** Viewport for cursor DOM frames — scale synced on read; pan bounds only on resize/zoom. */
  /** Other players' tool cursors and pointers (pointer positions in CSS pixels of this canvas). */
  let remoteCursors: TileCursor[] = [];
  let remotePointers: Pointer[] = [];
  export function setRemoteCursors(cursors: TileCursor[], pointers: Pointer[] = []): void {
    remoteCursors = cursors;
    remotePointers = pointers;
    render();
  }

  /** The pointer is drawn by the renderer rather than the system's. */
  export function drawsPointer(): boolean {
    return showGpuPointer;
  }

  /**
   * Lift the pointer out of the GPU layer while something is drawn above the canvas (a pie menu),
   * which then draws it above itself; set it back down after.
   */
  let pointerLifted = false;
  export function liftPointer(lifted: boolean): void {
    pointerLifted = lifted;
    render();
  }

  /** True when the renderer draws sprites and cursors, so the DOM layers stand aside. */
  export function drawsOverlays(): boolean {
    return overlayRenderer(tileRenderer) !== null;
  }

  /** Feed the layers over the map: sprites, the tool cursor around the tiles the tool will act on, the pointer. */
  function updateOverlays(gpu: OverlayRenderer): void {
    const o = gpu.overlays;
    o.sprites = spriteDraws(allSpriteInstances(), {
      worldPixelToDevice: (x, y) => gpu.worldPixelToDevice(x, y),
      devicePixelsPerTile: () => gpu.devicePixelsPerTile(),
      tileWidth,
    });
    // Other players' cursors crawl, to draw attention, unless told otherwise.
    const otherCursors = remoteCursors.map((c) => ({ march: 8, ...c }));
    const tile = toolState.hoverTile;
    const toolId = toolState.activeToolId;
    // Holding Shift to grab the map, or dragging it: the hand, and no tile cursor.
    if (tile && !panning && !shiftPanHeld) {
      const f = toolFootprintAtCenter(tile[0], tile[1], toolId);
      // Can't build here (for now: can't afford it): reddened and greyed.
      const cost = TOOL_BY_ID[toolId]?.cost ?? 0;
      const blocked = cost > micropolisReactive.totalFunds ? CURSOR_BLOCKED : {};
      o.tileCursors = [
        ...otherCursors,
        { tileX: f.x, tileY: f.y, tilesW: f.w, tilesH: f.h, tool: toolId, pressed: toolPressed, ...(toolPressed ? { throb: 1 } : {}), ...(crawlingAnts ? { march: 8 } : {}), ...blocked },
      ];
    } else {
      o.tileCursors = otherCursors;
    }
    const scale = gpu.backingStoreScale();
    const others = remotePointers.map((p) => ({ ...p, x: p.x * scale, y: p.y * scale }));
    o.pointers = showGpuPointer && tile && !pointerLifted ? [...others, { x: screenPos[0] * scale, y: screenPos[1] * scale, shape: panning ? 'hand' : shiftPanHeld ? 'open-hand' : 'arrow' }] : others;
  }

  // Sprites move every frame; the renderer draws them, so draw again when they change.
  $effect(() => {
    allSpriteInstances();
    untrack(() => {
      if (overlayRenderer(tileRenderer)) render();
    });
  });

  /** Where the map view is looking: kept in a snapshot's sidecar. */
  export function getView(): { panX: number; panY: number; zoom: number } | null {
    return tileRenderer ? { panX: tileRenderer.panX, panY: tileRenderer.panY, zoom: tileRenderer.zoom } : null;
  }

  export function setView(v: { panX: number; panY: number; zoom: number }): void {
    if (!tileRenderer) return;
    tileRenderer.zoomTo(v.zoom);
    tileRenderer.panTo(v.panX, v.panY);
    render();
  }

  export function getMapViewport() {
    if (tileRenderer) syncViewportScreenScale(tileRenderer, false);
    return tileRenderer?.viewport ?? null;
  }

  // Function to resize the canvas to match the screen size.
  function resizeCanvas() {
    if (!canvasGL || !tileRenderer) {
      return;
    }

    // Get the size the browser is actually displaying the canvas element at
    const layout = canvasGL.getBoundingClientRect();
    const displayWidth = layout.width;
    const displayHeight = layout.height;

    // Check if the canvas's drawing buffer size matches the display size (scaled by DPR)
    const deviceRatio = window.devicePixelRatio || 1;
    const requiredWidth = Math.round(displayWidth * deviceRatio);
    const requiredHeight = Math.round(displayHeight * deviceRatio);

    // Only resize if needed to prevent flicker and unnecessary work
    // Or if sizes are very small, force a minimum size to prevent issues
    if (canvasGL.width !== requiredWidth || 
        canvasGL.height !== requiredHeight ||
        requiredWidth < 100 ||
        requiredHeight < 100) {
      
      // Ensure minimum reasonable size
      const finalWidth = Math.max(requiredWidth, 100);
      const finalHeight = Math.max(requiredHeight, 100);
      
      // Set the canvas drawing buffer size.
      canvasGL.width = finalWidth;
      canvasGL.height = finalHeight;

      console.log(`TileView.svelte: Resized canvas drawing buffer to ${canvasGL.width}x${canvasGL.height}`);

      if (ctxGL) {
        ctxGL.viewport(0, 0, canvasGL.width, canvasGL.height);
      }

      // Canvas 2D context is reset when the drawing buffer size changes.
      if (rendererBackend === 'canvas') {
        const ctx2d = canvasGL.getContext('2d');
        if (ctx2d) tileRenderer.context = ctx2d;
      }

      // Tell the TileRenderer the new CSS display size (use actual backing-store scale)
      const backingScale = displayWidth > 0 ? canvasGL.width / displayWidth : deviceRatio;
      tileRenderer.setScreenSize(displayWidth, displayHeight, backingScale, true);

      // Re-render the scene with the new sizes
      render();
    } else {
      // Even if buffer size is correct, CSS size might have changed, update renderer
      const backingScale = displayWidth > 0 ? canvasGL.width / displayWidth : deviceRatio;
      tileRenderer.setScreenSize(displayWidth, displayHeight, backingScale, true);
      render(); // Always render to ensure display is updated
    }
  }

  export function trackMouse(event: MouseEvent) {
    screenPosLast = screenPos;
    tilePosLast = tilePos;

    screenPos = canvasOffsetFromEvent(event);
    constrainHeld = event.ctrlKey;

    if (event.shiftKey !== shiftPanHeld) {
      shiftPanHeld = event.shiftKey;
    }

    if (tileRenderer != null) {
      syncViewportScreenScale(tileRenderer, false);
      tilePos = pointerTile();
      toolState.setHoverTile(tilePos);
    }
  }

  /** A click or drag on the map: the `tool.apply` command, so it is recorded, replayed and shared. */
  function applyToolAt(tx: number, ty: number): void {
    if (!micropolisSimulator?.micropolis) return;

    if (!lastAppliedToolTile) strokeStart = [Math.floor(tx), Math.floor(ty)];
    const [tileX, tileY] = constrainTile(Math.floor(tx), Math.floor(ty));
    if (lastAppliedToolTile?.[0] === tileX && lastAppliedToolTile[1] === tileY) return;
    // A drag that moved more than a tile since the last (fast, or autoscrolling zoomed out)
    // fills the stroke between, so roads join and zones sit side by side.
    const tool = toolState.activeToolId;
    const tiles: [number, number][] = lastAppliedToolTile
      ? strokeTiles(lastAppliedToolTile, [tileX, tileY], toolSize(tool))
      : [[tileX, tileY]];
    lastAppliedToolTile = [tileX, tileY];
    if (!tiles.length) return;

    const simulator = micropolisSimulator;
    void (async () => {
      let used = false;
      let message: string | null = null;
      for (const [x, y] of tiles) {
        const result = await commandBus.dispatch('tool.apply', {
          source: 'pointer',
          simulator,
          tileRenderer,
          args: { tool, x, y },
        });
        if (result.message) message = result.message;
        else if (result.handled !== false) used = true;
      }
      toolState.setLastToolFeedback(used ? null : message);
      if (used) toolUsed(tool);
      else if (message) toolRefused();
      micropolisReactive.poke.bumpMap();
    })();
  }

  /** The middle button pans; the right button is the tool pie's (or pans, with no pie). */
  function isPanMouseButton(button: number): boolean {
    return button === 1 || (button === 2 && !onpie);
  }

  function shouldPan(event: MouseEvent): boolean {
    return shiftPanHeld || isPanMouseButton(event.button) || (event.button === 0 && event.shiftKey);
  }

  export function onmousedown(event: MouseEvent): void {

    if (!tileRenderer) return;
    stopSlide();

    trackMouse(event);

    if (event.button === 2 && onpie && !event.shiftKey) {
      event.preventDefault();
      onpie(event.clientX, event.clientY);
      return;
    }

    if (shouldPan(event)) {
      event.preventDefault();
      syncViewportScreenScale(tileRenderer, false);
      panning = true;
      panButton = event.button;
      screenPosDown = screenPos;
      panDown = [tileRenderer.panX, tileRenderer.panY];
      panGrabWorld = tileRenderer.viewport.screenToWorldTile(screenPos);
      startPanCapture();
      return;
    }

    if (event.button === 0) {
      lastAppliedToolTile = null;
      toolDragging = true;
      toolPressed = true;
      applyToolAt(tilePos[0], tilePos[1]);
      render();
    }
  }

  export function onmousemove(event: MouseEvent): void {

    if (!tileRenderer) return;

    trackMouse(event);

    if (panning) {
      return;
    }

    if (toolDragging && event.buttons & 1) {
      applyToolAt(tilePos[0], tilePos[1]);
      maybeAutoscroll();
    }
    if (overlayRenderer(tileRenderer)) render();
  }

  export function onmouseup(event: MouseEvent): void {
    if (panning) {
      stopPan(event);
    }
    if (event.button === 0) {
      toolDragging = false;
      toolPressed = false;
      lastAppliedToolTile = null;
      render();
    }
  }

  export function onkeydown(event: KeyboardEvent): void {
    //console.log('TileView.svelte: onkeydown: event:', event, 'target:', event.target, 'keyCode:', event.keyCode);

    if (!micropolisSimulator || !micropolisSimulator.micropolis || !tileRenderer || !micropolisSimulator) return;

    const key = event.key;

    if (key === 'Shift') {
      shiftPanHeld = true;
      render();
    }
    if (key === 'Control') constrainHeld = true;

    if (
      key.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      const toolId = TOOL_BY_SHORTCUT[key.toLowerCase()];
      if (toolId) {
        toolState.setActiveTool(toolId);
        return;
      }
    }

    switch (key) {

      case " ": // space
        event.preventDefault();
        void commandBus.dispatchShortcut(shortcutFromKeyboardEvent(event), commandContext(event));
        break;

      case "ArrowLeft":
        if (!leftKeyDown) {
          leftKeyDown = true;
          beginKeyPan('left');
        }
        break;

      case "ArrowRight":
        if (!rightKeyDown) {
          rightKeyDown = true;
          beginKeyPan('right');
        }
        break;

      case "ArrowUp":
        if (!upKeyDown) {
          upKeyDown = true;
          beginKeyPan('up');
        }
        break;

      case "ArrowDown":
        if (!downKeyDown) {
          downKeyDown = true;
          beginKeyPan('down');
        }
        break;

      case ",":
        if (!inKeyDown) {
          inKeyDown = true;
          void commandBus.dispatch('view.zoom-in', autoRepeatCommandContext());
          startAutoRepeat(key);
        }
        break;

      case ".":
        if (!outKeyDown) {
          outKeyDown = true;
          void commandBus.dispatch('view.zoom-out', autoRepeatCommandContext());
          startAutoRepeat(key);
        }
        break;

      case "+":
        event.preventDefault();
        void commandBus.dispatch('tile-layer.next', commandContext(event));
        break;

      case "_":
        event.preventDefault();
        void commandBus.dispatch('tile-layer.previous', commandContext(event));
        break;

      default:
        void commandBus.dispatchShortcut(shortcutFromKeyboardEvent(event), commandContext(event));
        break;
    }
  }  

  function commandContext(event: KeyboardEvent, args: Record<string, unknown> = {}): MicropolisCommandContext {
    return {
      source: 'keyboard',
      event,
      target: event.target,
      simulator: micropolisSimulator,
      tileRenderer,
      tileLayersLength: tileLayers.length,
      args,
    };
  }

  export function onkeyup(event: KeyboardEvent): void {
  //console.log('TileView.svelte: onkeyup: event:', event, 'target:', event.target, 'keyCode:', event.keyCode);
    const key = event.key;

    if (key === 'Shift') {
      shiftPanHeld = false;
      render();
    }
    if (key === 'Control') constrainHeld = false;

    switch (key) {

      case "ArrowLeft": // left
        leftKeyDown = false;
        endKeyPan('left');
        break;

      case "ArrowRight": // right 
        rightKeyDown = false;
        endKeyPan('right');
        break;

      case "ArrowDown": // down
        downKeyDown = false;
        endKeyPan('down');
        break;

      case "ArrowUp": // up
        upKeyDown = false;
        endKeyPan('up');
        break;

      case ",": // in ,
        inKeyDown = false;
        stopAutoRepeat(key);
        break;

      case ".": // out .
        outKeyDown = false;
        stopAutoRepeat(key);
        break;

    }
  }

  export function onwheel(event: WheelEvent): void {

    if (!tileRenderer || !micropolisSimulator) return;

    // Only prevent default within our canvas
    // This keeps the event from propagating to the page
    event.preventDefault();
    event.stopPropagation();
    
    const delta = event.deltaY > 0 ? -wheelZoomScale : wheelZoomScale; // Change the multiplier as needed
    const zoomFactor = 1 + delta; // Adjust the zoom factor based on the delta
    //console.log('onwheel: event:', event, 'delta:', delta, 'zoomFactor:', zoomFactor);
    
    tileRenderer.zoomBy(zoomFactor);
    
    micropolisSimulator.render();
  }

  export function setTileSet(index: number) {
    
    if (!micropolisSimulator) return;

    tileSet = index;
    micropolisSimulator.setTileSet(index);
  }
  
  export function setTileLayer(index: number) {
    if (!tileRenderer || !micropolisSimulator) return;

    //console.log('setTileLayer:', index);
    tileRenderer.tileLayer = index;
    micropolisSimulator.render();
  }
  
  export function refocusCanvas() {
    if (canvasGL && 
        (document.activeElement !== canvasGL)) {
      canvasGL.focus();
    }
  }

  function handleTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    initialTouchX = touch.clientX;
    initialTouchY = touch.clientY;
    console.log(`MicropolisView: handleTouchStart: event: ${event} initialTouchX": ${initialTouchX} initialTouchY: ${initialTouchY}`);
  }

  function handleTouchMove(event: TouchEvent) {
    const touch = event.touches[0];
    const deltaX = touch.clientX - initialTouchX;
    const deltaY = touch.clientY - initialTouchY;
    console.log(`MicropolisView: handleTouchMove: event: ${event} deltaX": ${deltaX} deltaY: ${deltaY}`);
  }

  function handleTouchEnd(event: TouchEvent) {
    console.log(`MicropolisView: handleTouchEnd: event: ${event}`);
  }

  function handlePan(detail: any) {
    const { deltaX, deltaY } = detail;
    console.log(`TileView: handlePan: event: ${event} deltaX: ${deltaX} deltaY: ${deltaY}`);
  }

  function handlePinch(detail: any) {
    const { scale } = detail;
    console.log(`TileView: handleScale: detail: ${detail}`);
  }

  function handleDeviceMotion(event: DeviceMotionEvent) {
    if (event.rotationRate) {
      const { alpha, beta, gamma } = event.rotationRate;
      console.log(`TileView: handleDeviceMotion: event: ${event} alpha: ${alpha} beta: ${beta} gamma: ${gamma}`);
    }
  }

  onMount(() => {
    console.log("TileView.svelte: onMount");

    if (typeof window != 'undefined') {
/*
      // Touch event listeners
      window.document.addEventListener('touchstart', handleTouchStart, false);
      window.document.addEventListener('touchmove', handleTouchMove, false);
      window.document.addEventListener('touchend', handleTouchEnd, false);
*/
      window.addEventListener('devicemotion', handleDeviceMotion, false);
      
      // Focus the canvas but don't trap all input
      if (canvasGL) {
        // Give focus only when mouse enters the canvas
        const canvas = canvasGL; // Avoid TypeScript null check issues
        canvas.addEventListener('mouseenter', () => {
          canvas.focus();
        });
      }
    }

  });

  onDestroy(() => {
    console.log('TileView.svelte: onDestroy');
    
    stopAutoRepeat(null);
    stopKeyPanLoop();

    if (typeof window !== 'undefined') {
      window.removeEventListener('mousemove', handlePanMouseMove);
      window.removeEventListener('mouseup', stopPan);
/*
      window.document.removeEventListener('touchstart', handleTouchStart);
      window.document.removeEventListener('touchmove', handleTouchMove);
      window.document.removeEventListener('touchend', handleTouchEnd);
*/
      window.removeEventListener('devicemotion', handleDeviceMotion);
      
      // Make sure wheel event listener is removed
      if (canvasGL) {
        const canvas = canvasGL; // Avoid TypeScript null check issues
        canvas.removeEventListener('wheel', onwheel);
        
        // Also remove the mouseenter listener
        canvas.removeEventListener('mouseenter', () => {
          canvas.focus();
        });
      }

      window.removeEventListener('resize', handleWindowResize); // Clean up fallback listener
    }

    isMounted = false;
    initialized = false;
    renderReady = false;
    tileRenderer = null;
    if (resizeObserver) {
      resizeObserver.disconnect();
      console.log("TileView.svelte: ResizeObserver disconnected.");
    }
});

   // Fallback resize handler
   function handleWindowResize() {
       requestAnimationFrame(resizeCanvas);
   }

</script>

{#key canvasGeneration}
<canvas
  use:wheelNotPassive
  class="tileview-canvas"
  bind:this={canvasGL}
  tabindex="0"
  style:cursor={showGpuPointer ? 'none' : toolCursor(toolState.activeToolId, panning, shiftPanHeld)}
  onmousedown={onmousedown}
  onmousemove={onmousemove}
  onmouseup={onmouseup}
  onkeydown={onkeydown}
  onkeyup={onkeyup}
  onmouseleave={() => { if (!panning) { toolDragging = false; toolPressed = false; lastAppliedToolTile = null; toolState.setHoverTile(null); render(); } }}
  oncontextmenu={(e) => e.preventDefault()}
></canvas>
{/key}
{#if rendererProblem}
  <div class="renderer-problem" role="alert">{rendererProblem}</div>
{/if}
<!--
  use:pan={{ onPan: (any: any) => handlePan(any) }}
  use:pinch={{ onPinch: (any: any) => handlePinch(any) }}
-->

<style>

  .tileview-canvas {
    display: block;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background: #2a3548;
    image-rendering: pixelated;
    touch-action: none;
    z-index: 1;
    pointer-events: auto;
  }

  .renderer-problem {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2em;
    color: #fff;
    background: #2a3548;
    font: 16px/1.4 system-ui, sans-serif;
    text-align: center;
  }

</style>
