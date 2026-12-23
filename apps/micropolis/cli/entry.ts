#!/usr/bin/env tsx

/**
 * Micropolis CLI entrypoint.
 *
 * API: registers `about`, `api`, `city`, `visualize`, `sim`, `bus` and `chat` commands.
 * Use `--help` on any command for parameters, types, defaults, and examples.
 */

import yargs from 'yargs/yargs';
import { hideBin } from 'yargs/helpers';
import { extendBusCommands } from './bus/index.js';
import { extendChatCommands } from './chat/index.js';
import { extendCityCommands } from './city/register.js';
import { extendVisualizeCommands } from './city/visualize.js';
import { extendMetaCommands } from './meta/index.js';
import { extendSimCommands } from './wasm/sim.js';

// `pnpm run micropolis -- bus list`: pnpm 10 passes the `--` through; it means nothing here.
const words = hideBin(process.argv);
if (words[0] === '--') words.shift();

let cli = yargs(words)
	.scriptName('micropolis')
	.usage('$0 <command> [subcommand] [options]')
	.example('$0 about --format yaml', 'Show CLI purpose and module map')
	.example('$0 api --format yaml', 'Show command and module API paths')
	.example('$0 city info CITY.cty --format yaml', 'Inspect a city save')
	.example('$0 city export CITY.cty --include-map --format csv', 'Export a tile grid')
	.example('$0 sim smoke --ticks 10 --format yaml', 'Run the WASM engine headlessly')
	.example('$0 chat listen --sim link:run/link.sock --name mayor --count 1', 'Wait for a line addressed to mayor')
	.option('verbose', {
		alias: 'v',
		type: 'boolean',
		describe: 'Print additional diagnostic information'
	});

cli = extendMetaCommands(cli);
cli = extendCityCommands(cli);
cli = extendVisualizeCommands(cli);
cli = extendSimCommands(cli);
cli = extendBusCommands(cli);
cli = extendChatCommands(cli);

await cli
	.demandCommand(1, 'Specify a command. Try `micropolis about --format yaml` or `micropolis --help`.')
	.help()
	.alias('help', 'h')
	.version()
	.strict()
	.parseAsync();
