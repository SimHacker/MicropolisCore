/**
 * Micropolis's command bus, its recording and its MCP surface (@micropolis/commands). Commands are
 * recorded in simulator ticks, never screen time (documentation/designs/micropolis-machine-room/EVENTS.md).
 */
import { CommandBus, CommandLog, commandMcp } from '@micropolis/commands';

export const commandBus = new CommandBus();

let clock: () => number = () => 0;

/** The count of time commands are stamped with: the simulator's ticks, once there is a simulator. */
export function setCommandClock(now: () => number): void {
  clock = now;
}

/** What the bus has carried out, in simulator ticks: the recording MCP and the CLI show. */
export const commandLog = new CommandLog(() => clock(), 1).attach(commandBus);

export const commandMcpService = commandMcp(commandBus, commandLog);
