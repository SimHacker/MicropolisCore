import type { Command, CommandContext } from '@hyperties/commands';
import { commandBus } from './commands';
import { DISASTERS, GAME_LEVELS, OPTIONS, OPTION_BY_ID } from './options';
import { SPEEDS, stepsPerSecond } from './speeds';
import { budgetHold } from './budgetHold';
import { TILE_SETS } from './tileSets';
import { GAME_TOOLS, overlapsSameKind, resolveEditingTool, toolResultMessage, type ToolId } from './gameTools';
import type { MicropolisSimulator } from './MicropolisSimulator';
import type { TileRenderer } from '@micropolis/tile-renderer';
import { cssPixelsPerTile, syncViewportScreenScale } from './input/viewportSync';
import { EDGES, RULES, addFunds, fund, megaQuake, stopQuake, melt, setQuakeEnergy, setQuakeSeconds, setEdges, setFlow, setOffset, setSteps, stopMelt, type MeltEdges, type MeltRule } from './egg';

export interface MicropolisCommandContext extends CommandContext {
  simulator?: MicropolisSimulator | null;
  tileRenderer?: TileRenderer<unknown> | null;
  tileLayersLength?: number;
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
        // Paused for the year's budget, Resume keeps the budget as it is now and goes on, as its OK would.
        if (simulator.paused && budgetHold.waiting()) {
          budgetHold.accept();
          simulator.setPaused(false);
          return;
        }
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
        if (budgetHold.waiting()) budgetHold.accept();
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
      context: ['view', 'pie-menu'],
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
      context: ['view', 'pie-menu'],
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
      context: ['view', 'pie-menu'],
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
      context: ['view', 'pie-menu'],
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasView,
      run: ({ simulator, tileRenderer, tileLayersLength }) => {
        if (!simulator || !tileRenderer || !tileLayersLength) return;
        tileRenderer.tileLayer = (tileRenderer.tileLayer + tileLayersLength - 1) % tileLayersLength;
        simulator.render();
      },
    },
    {
      id: 'egg.zap',
      label: 'Zap',
      description: 'Run one of the hidden cellular automata on the city: melt runs it together, eco makes patterns that crawl',
      group: 'Egg',
      context: ['panel', 'llm'],
      args: [{ name: 'rule', about: 'melt or eco', oneOf: RULES.map((r) => r.id) }],
      policy: { risk: 'destructive', allowLLM: true, requiresApproval: true },
      enabled: hasMicropolis,
      run: (context) => melt(context.simulator!, (context.args as { rule: MeltRule }).rule, context.tileRenderer),
    },
    {
      id: 'egg.stop',
      label: 'Stop Zap',
      description: 'Stop the zap and go back to simulating the city',
      group: 'Egg',
      context: ['panel', 'llm'],
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => stopMelt(context.simulator!, context.tileRenderer),
    },
    {
      id: 'egg.offset',
      label: 'Set Tile Map Offset',
      description: 'Shift every tile number the zap works on, from 0 to 959; drawn back, so it shows only as the zap runs',
      group: 'Egg',
      context: ['panel', 'llm'],
      args: [{ name: 'offset', about: 'From 0 to 959', type: 'integer' }],
      policy: { risk: 'reversible', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => setOffset(context.simulator!, context.tileRenderer, (context.args as { offset: number }).offset),
    },
    {
      id: 'egg.money',
      label: 'Add Money',
      description: "A money cheat: add to the city's funds, or take away with a negative amount",
      group: 'Egg',
      context: ['panel', 'llm'],
      args: [{ name: 'amount', about: 'Dollars to add', type: 'integer' }],
      policy: { risk: 'reversible', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => ({ handled: true, message: `Funds: $${addFunds(context.simulator!, (context.args as { amount: number }).amount).toLocaleString()}` }),
    },
    {
      id: 'egg.fund',
      label: 'FUND',
      description: "SimCity's own cheat: $10,000, and one time in four an earthquake",
      group: 'Egg',
      context: ['panel', 'llm'],
      policy: { risk: 'destructive', allowLLM: true, requiresApproval: true },
      enabled: hasMicropolis,
      run: (context) => {
        const r = fund(context.simulator!);
        return { handled: true, message: `Funds: $${r.funds.toLocaleString()}${r.quake ? '. The ground shakes.' : ''}` };
      },
    },
    {
      id: 'egg.all-disasters',
      label: 'All Disasters',
      description: 'Every disaster at once; any that cannot happen now says why',
      group: 'Egg',
      context: ['panel', 'llm'],
      policy: { risk: 'destructive', allowLLM: true, requiresApproval: true },
      enabled: hasMicropolis,
      run: ({ simulator }) => {
        const m = simulator!.micropolis!;
        const height = simulator!.micropolisengine?.WORLD_H ?? 100;
        const refused = DISASTERS.map((d) => [d.label, d.make(m, simulator!.mapData, height)] as const)
          .filter(([, out]) => !out.ok)
          .map(([label, out]) => `${label}: ${(out as { why?: string }).why || 'not now'}`);
        simulator!.render();
        return { handled: true, message: refused.length ? `All but: ${refused.join('; ')}` : 'All of them' };
      },
    },
    {
      id: 'egg.mega-quake',
      label: 'Mega Earthquake',
      description: 'Rises slowly, pounds and falls, scattering fires as it shakes, and leaves nothing solid: rubble and embers',
      group: 'Egg',
      context: ['panel', 'llm'],
      policy: { risk: 'destructive', allowLLM: true, requiresApproval: true },
      enabled: hasMicropolis,
      run: (context) => ({ handled: true, message: `${megaQuake(context.simulator!).toLocaleString()} tiles going` }),
    },
    {
      id: 'egg.stop-quake',
      label: 'Stop Mega Earthquake',
      description: 'Stop the mega earthquake at once; what it broke stays broken',
      group: 'Egg',
      context: ['panel', 'llm'],
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasMicropolis,
      run: () => {
        stopQuake();
        return { handled: true, message: 'The earthquake stops, as earthquakes never do. Victory.' };
      },
    },
    {
      id: 'egg.quake-energy',
      label: 'Set Mega Earthquake Energy',
      description: 'How hard the mega earthquake shakes and how much of the city falls, from 1 to 10; at 10 nothing solid is left',
      group: 'Egg',
      context: ['panel', 'llm'],
      args: [{ name: 'energy', about: 'From 1 to 10', type: 'integer' }],
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => setQuakeEnergy((context.args as { energy: number }).energy),
    },
    {
      id: 'egg.quake-duration',
      label: 'Set Mega Earthquake Duration',
      description: 'How many seconds the mega earthquake lasts, from 3 to 30',
      group: 'Egg',
      context: ['panel', 'llm'],
      args: [{ name: 'seconds', about: 'From 3 to 30', type: 'integer' }],
      policy: { risk: 'safe', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => setQuakeSeconds((context.args as { seconds: number }).seconds),
    },
    {
      id: 'egg.flow',
      label: 'Set Melt Flow',
      description: 'What the melt adds at every tile, every step, from -128 to 128',
      group: 'Egg',
      context: ['panel', 'llm'],
      args: [{ name: 'flow', about: 'From -128 to 128', type: 'integer' }],
      policy: { risk: 'reversible', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => setFlow(context.simulator!, (context.args as { flow: number }).flow),
    },
    {
      id: 'egg.edges',
      label: 'Set Melt Edges',
      description: "What is beyond the map's edges, and whether each step reads the last",
      group: 'Egg',
      context: ['panel', 'llm'],
      args: [{ name: 'edges', about: 'How the edges behave', oneOf: EDGES.map((e) => e.id) }],
      policy: { risk: 'reversible', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => setEdges(context.simulator!, (context.args as { edges: MeltEdges }).edges),
    },
    {
      id: 'egg.steps',
      label: 'Set Melt Speed',
      description: 'How many melt steps each tick, from 1 to 10',
      group: 'Egg',
      context: ['panel', 'llm'],
      args: [{ name: 'steps', about: 'From 1 to 10', type: 'integer' }],
      policy: { risk: 'reversible', allowLLM: true },
      enabled: hasMicropolis,
      run: (context) => setSteps(context.simulator!, (context.args as { steps: number }).steps),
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
