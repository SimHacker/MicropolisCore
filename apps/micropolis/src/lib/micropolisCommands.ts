import type { Command, CommandContext } from '@hyperties/commands';
import { commandBus } from './commands';
import { DISASTERS, GAME_LEVELS, OPTIONS, OPTION_BY_ID } from './options';
import { SPEEDS, stepsPerSecond } from './speeds';
import { TILE_SETS } from './tileSets';
import { GAME_TOOLS, overlapsSameKind, resolveEditingTool, toolResultMessage, type ToolId } from './gameTools';
import type { MicropolisSimulator } from './MicropolisSimulator';
import type { TileRenderer } from '@micropolis/tile-renderer';
import { cssPixelsPerTile, syncViewportScreenScale } from './input/viewportSync';

export interface MicropolisCommandContext extends CommandContext {
  simulator?: MicropolisSimulator | null;
  tileRenderer?: TileRenderer<unknown> | null;
  tileLayersLength?: number;
  heatFlowRangeLow?: number;
  heatFlowRangeHigh?: number;
}


let registered = false;

export function registerMicropolisCommands(): void {
  if (registered) return;
  // HMR reloads this module but the singleton command bus keeps prior registrations.
  if (commandBus.get('sim.toggle-pause')) {
    registered = true;
    return;
  }
  commandBus.registerAll(createMicropolisCommands());
  registered = true;
}

function createMicropolisCommands(): Command<MicropolisCommandContext>[] {
  return [
    {
      id: 'tool.apply',
      label: 'Apply Tool',
      description: 'Use a tool at a tile, as a click on the map does',
      group: 'Tools',
      context: 'map',
      args: [
        { name: 'tool', about: 'The tool', oneOf: GAME_TOOLS.filter((t) => !t.disabled).map((t) => t.id) },
        { name: 'x', about: 'Tile column', type: 'integer' },
        { name: 'y', about: 'Tile row', type: 'integer' },
      ],
      policy: { risk: 'reversible', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => {
        const micropolis = context.simulator!.micropolis!;
        const engine = context.simulator!.micropolisengine!;
        const a = context.args as { tool: ToolId; x: number; y: number };
        // What was there before the tool acted, so the message can say why it was refused.
        const tileBefore = micropolis.getTile(a.x, a.y) & 0x3ff;
        const w = engine.WORLD_W, h = engine.WORLD_H;
        const sameKindUnder = overlapsSameKind(a.tool, a.x, a.y, (x, y) =>
          x < 0 || y < 0 || x >= w || y >= h ? null : micropolis.getTile(x, y) & 0x3ff);
        const result = micropolis.doTool(resolveEditingTool(engine, a.tool), a.x, a.y) as unknown as { value: number };
        context.simulator!.render();
        const message = toolResultMessage(engine, result, a.tool, tileBefore, sameKindUnder);
        // Built: the tool's sound. Refused: its message (and "Sorry"). Neither, as over a building
        // of the same kind or a bulldozer with nothing to do: nothing at all.
        const built = result.value === engine.ToolResult.TOOLRESULT_OK.value;
        return { handled: built, ...(message ? { message } : {}), data: { result: result.value } };
      },
    },
    {
      id: 'sim.toggle-pause',
      label: 'Pause / Resume',
      icon: 'pause',
      context: ['simulator', 'keyboard', 'pie-menu', 'chat', 'llm'],
      shortcut: ['0', 'space'],
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasSimulator,
      preview: ({ simulator }) => ({
        label: simulator?.paused ? 'Resume simulation' : 'Pause simulation',
      }),
      run: ({ simulator }) => {
        if (!simulator) return;
        simulator.setPaused(!simulator.paused);
      },
    },
    ...SPEEDS.map((speed): Command<MicropolisCommandContext> => ({
      id: `sim.speed.${speed.id}`,
      label: speed.label,
      description: `Run the city at ${speed.label}: about ${Math.round(stepsPerSecond(speed))} steps a second`,
      group: 'Speed',
      icon: 'speed',
      context: ['simulator', 'keyboard', 'pie-menu', 'chat', 'llm'],
      shortcut: speed.key,
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasSimulator,
      run: ({ simulator }) => {
        if (!simulator) return;
        simulator.setSpeed(speed);
        simulator.setPaused(false);
      },
    })),
    ...DISASTERS.map((disaster): Command<MicropolisCommandContext> => ({
      id: `disaster.${disaster.id}`,
      label: disaster.label,
      description: `Make a ${disaster.label.toLowerCase()} happen now`,
      group: 'Disasters',
      icon: 'disaster',
      context: ['simulator', 'pie-menu', 'chat', 'llm'],
      policy: { risk: 'destructive', allowLLM: true, requiresApproval: true },
      enabled: hasMicropolis,
      // It happens, or it says why not: `data.busy` when one is already going.
      run: ({ simulator }) => {
        if (!simulator?.micropolis) return;
        simulator.syncMapViews();
        const out = disaster.make(simulator.micropolis, simulator.mapData, simulator.micropolisengine?.WORLD_H ?? 100);
        return out.ok ? { handled: true } : { handled: false, message: out.why, data: { busy: !!out.busy } };
      },
    })),
    {
      id: 'options.set',
      label: 'Set Option',
      description: 'Turn one of the city\'s options on or off',
      group: 'Options',
      context: ['simulator', 'chat', 'llm'],
      args: [
        { name: 'option', about: 'The option', oneOf: OPTIONS.map((o) => o.id) },
        { name: 'on', about: 'On or off', type: 'boolean' },
      ],
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => {
        const m = context.simulator?.micropolis;
        const a = context.args as { option: string; on: boolean };
        const option = OPTION_BY_ID[a.option];
        if (!m || !option) return { handled: false, message: `No option ${a.option}` };
        option.set(m, a.on);
      },
    },
    {
      id: 'options.level',
      label: 'Set Game Level',
      description: 'Easy, medium or hard',
      group: 'Options',
      context: ['simulator', 'chat', 'llm'],
      args: [{ name: 'level', about: 'The level', oneOf: GAME_LEVELS.map((l) => l.label.toLowerCase()) }],
      policy: { risk: 'reversible', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => {
        const m = context.simulator?.micropolis;
        const a = context.args as { level: string };
        const level = GAME_LEVELS.find((l) => l.label.toLowerCase() === a.level);
        if (!m || !level) return { handled: false, message: `No level ${a.level}` };
        m.setGameLevel(level.value as never);
      },
    },
    {
      id: 'city.generate-random',
      label: 'Generate Random City',
      icon: 'random',
      context: ['simulator', 'keyboard', 'pie-menu', 'chat', 'llm'],
      policy: { risk: 'destructive', allowLLM: true, requiresApproval: true },
      enabled: hasMicropolis,
      preview: () => ({
        label: 'Generate a new random terrain and city',
        message: 'This changes the current city. Wire through undo/checkpoints before exposing broadly.',
      }),
      run: ({ simulator }) => {
        if (!simulator?.micropolis) return;
        simulator.micropolis.generateSomeRandomCity();
        simulator.render();
      },
    },
    // Retired: 'city.load-by-letter' (whimsical a-z city cycler). Removed so plain letter
    // keys are free for tool selection. A real city browser/previewer is future work.
    // See documentation/designs/playable-pie-publishing-cauldron/playbooks/PB-04-tool-commands.md
    {
      id: 'tile-set.next',
      label: 'Next Tile Set',
      icon: 'tiles',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: '=',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: ({ simulator }) => {
        if (!simulator) return;
        simulator.setTileSet((simulator.tileSet + 1) % TILE_SETS.length);
      },
    },
    {
      id: 'tile-set.previous',
      label: 'Previous Tile Set',
      icon: 'tiles',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: '-',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: ({ simulator }) => {
        if (!simulator) return;
        simulator.setTileSet((simulator.tileSet + TILE_SETS.length - 1) % TILE_SETS.length);
      },
    },
    {
      id: 'tile-set.set',
      label: 'Tile Set',
      description: 'Draw the city in one of its tile sets',
      group: 'Options',
      icon: 'tiles',
      context: ['view', 'pie-menu', 'chat', 'llm'],
      args: [{ name: 'set', about: 'The tile set', oneOf: TILE_SETS.map((t) => t.id) }],
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasSimulator,
      run: (context) => {
        const i = TILE_SETS.findIndex((t) => t.id === (context.args as { set: string }).set);
        if (!context.simulator || i < 0) return { handled: false, message: 'No such tile set' };
        context.simulator.setTileSet(i);
      },
    },
    {
      id: 'tile-layer.next',
      label: 'Next Tile Layer',
      icon: 'layers',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: 'plus',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: ({ simulator, tileRenderer, tileLayersLength }) => {
        if (!simulator || !tileRenderer || !tileLayersLength) return;
        tileRenderer.tileLayer = (tileRenderer.tileLayer + 1) % tileLayersLength;
        simulator.render();
      },
    },
    {
      id: 'tile-layer.previous',
      label: 'Previous Tile Layer',
      icon: 'layers',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: '_',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: ({ simulator, tileRenderer, tileLayersLength }) => {
        if (!simulator || !tileRenderer || !tileLayersLength) return;
        tileRenderer.tileLayer = (tileRenderer.tileLayer + tileLayersLength - 1) % tileLayersLength;
        simulator.render();
      },
    },
    {
      id: 'sim.toggle-heat',
      label: 'Toggle Cellular Automata',
      icon: 'heat',
      context: ['view', 'keyboard', 'pie-menu', 'llm'],
      policy: { risk: 'destructive', allowLLM: true, requiresApproval: true },
      enabled: hasView,
      preview: ({ simulator }) => ({
        label: simulator?.micropolis?.heatSteps ? 'Stop cellular automata' : 'Start cellular automata',
      }),
      run: ({ simulator, tileRenderer, heatFlowRangeLow = 4, heatFlowRangeHigh = 100 }) => {
        const micropolis = simulator?.micropolis;
        if (!simulator || !micropolis || !tileRenderer) return;

        if (micropolis.heatSteps) {
          simulator.rotateMapTiles(tileRenderer.tileRotate);
          tileRenderer.tileRotate = 0;
          micropolis.heatSteps = 0;
        } else {
          tileRenderer.tileRotate = Math.floor(Math.random() * 960);
          simulator.rotateMapTiles(-tileRenderer.tileRotate);
          micropolis.heatSteps = 1;
          if (Math.random() < 0.75) {
            micropolis.heatRule = 0;
            micropolis.heatFlow = Math.round(
              ((Math.random() * 2.0) - 1.0) *
              (Math.random() < 0.75 ? heatFlowRangeLow : heatFlowRangeHigh),
            );
          } else {
            micropolis.heatRule = 1;
          }
        }

        simulator.render();
      },
    },
    {
      id: 'view.pan-left',
      label: 'Pan Left',
      icon: 'arrow-left',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: 'arrowleft',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: (context) => panBy(context, -1, 0),
    },
    {
      id: 'view.pan-right',
      label: 'Pan Right',
      icon: 'arrow-right',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: 'arrowright',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: (context) => panBy(context, 1, 0),
    },
    {
      id: 'view.pan-up',
      label: 'Pan Up',
      icon: 'arrow-up',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: 'arrowup',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: (context) => panBy(context, 0, -1),
    },
    {
      id: 'view.pan-down',
      label: 'Pan Down',
      icon: 'arrow-down',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: 'arrowdown',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: (context) => panBy(context, 0, 1),
    },
    {
      id: 'view.zoom-in',
      label: 'Zoom In',
      icon: 'zoom-in',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: ',',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: (context) => zoomBy(context, zoomFactorArg(context, 1.025)),
    },
    {
      id: 'view.zoom-out',
      label: 'Zoom Out',
      icon: 'zoom-out',
      context: ['view', 'keyboard', 'pie-menu'],
      shortcut: '.',
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: (context) => zoomBy(context, zoomFactorArg(context, 0.975)),
    },
    {
      id: 'tax.decrease',
      label: 'Decrease Tax',
      icon: 'tax-down',
      context: ['simulator', 'keyboard', 'pie-menu', 'chat', 'llm'],
      shortcut: '[',
      policy: { risk: 'reversible', allowLLM: true, requiresApproval: true },
      enabled: hasMicropolis,
      run: ({ simulator }) => {
        const micropolis = simulator?.micropolis;
        if (!micropolis) return;
        micropolis.setCityTax(Math.max(0, micropolis.cityTax - 1));
      },
    },
    {
      id: 'tax.increase',
      label: 'Increase Tax',
      icon: 'tax-up',
      context: ['simulator', 'keyboard', 'pie-menu', 'chat', 'llm'],
      shortcut: ']',
      policy: { risk: 'reversible', allowLLM: true, requiresApproval: true },
      enabled: hasMicropolis,
      run: ({ simulator }) => {
        const micropolis = simulator?.micropolis;
        if (!micropolis) return;
        micropolis.setCityTax(Math.min(20, micropolis.cityTax + 1));
      },
    },
    {
      id: 'recorder.mark',
      label: 'Record Marker',
      icon: 'record',
      description: 'Safe diagnostic command for testing command recording without mutating simulator state.',
      context: ['script', 'cli', 'mcp', 'llm'],
      policy: { risk: 'safe', allowLLM: true },
      preview: ({ args }) => ({
        label: 'Record a diagnostic marker',
        message: typeof args?.message === 'string' ? args.message : undefined,
      }),
      run: ({ args }) => ({
        handled: true,
        message: typeof args?.message === 'string' ? args.message : 'Recorded diagnostic marker',
        data: args,
      }),
    },
  ];
}

function hasSimulator(context: MicropolisCommandContext): boolean {
  return !!context.simulator;
}

function hasMicropolis(context: MicropolisCommandContext): boolean {
  return !!context.simulator?.micropolis;
}

function hasView(context: MicropolisCommandContext): boolean {
  return !!context.simulator && !!context.tileRenderer;
}

function panBy(context: MicropolisCommandContext, dx: number, dy: number): void {
  const { simulator, tileRenderer } = context;
  if (!simulator || !tileRenderer) return;

  syncViewportScreenScale(tileRenderer, false);
  const ppt = cssPixelsPerTile(tileRenderer);
  if (ppt <= 0) return;

  const screenStep = 48 * Number(context.args?.scale ?? 1);
  tileRenderer.panBy((dx * screenStep) / ppt, (dy * screenStep) / ppt);
  simulator.render();
}

/** A zoom command's factor: `args.factor` if given (a wheel over the minimap), else the key's step. */
function zoomFactorArg(context: MicropolisCommandContext, step: number): number {
  const f = Number(context.args?.factor);
  return Number.isFinite(f) && f > 0.5 && f < 2 ? f : step;
}

function zoomBy(context: MicropolisCommandContext, zoomFactor: number): void {
  const { simulator, tileRenderer } = context;
  if (!simulator || !tileRenderer) return;

  tileRenderer.zoomBy(zoomFactor);
  simulator.render();
}
