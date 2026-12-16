# Micropolis CLI

One CLI exposes the Micropolis modules for humans, scripts, terminal agents, and external tools.

```bash
pnpm run micropolis -- about --format yaml
pnpm run micropolis -- api --format yaml
pnpm run micropolis -- city info ../../../content/micropolis/cities/haight.cty --format yaml
pnpm run micropolis -- city export ../../../content/micropolis/cities/haight.cty --include-map --format csv
pnpm run micropolis -- sim smoke --ticks 10 --format yaml
pnpm run micropolis -- bus list --format yaml
pnpm run micropolis -- chat listen --sim link:RUN/link.sock --name mayor --json --count 1
```

## Tree

- `entry.ts` registers the top-level command tree.
- `meta/` exposes `about` and `api` introspection.
- `lib/format.ts` handles JSON, YAML, and CSV output.
- `constants/` re-exports the constants of `@micropolis/city` (`packages/city`).
- `city/` is the `city` and `visualize` commands; `city-file.js` is Node file I/O over `@micropolis/city`, which reads, writes and analyses `.cty` and `.mop` files.
- `wasm/` exposes headless simulator commands using `src/lib/wasm/node.ts`.
- `bus/` exposes command-bus workflows from the terminal.
- `chat/` puts agents on a running SimCity's Talk lines ([One SimCity API](../../../documentation/designs/one-simcity-api.md), "Agents in the chat"). `--sim link:SOCKET` reaches any SimCity a machine link serves, such as SimCity for X11 on WWSFF's SPARCstation.
  - `chat say --name NAME TEXT` says `NAME: TEXT` on every Talk line.
  - `chat listen` prints chat lines; with `--name`, only those addressed to that name (`NAME rest`, `NAME: rest`, `NAME, rest`, `@NAME rest`), unless `--all`. `--json` gives `from`, `body`, `text` and `rest`; `--count 1` waits for one and exits, for a tool call.
  - `chat serve --commands FILE` answers the agent's commands from YAML. It answers `NAME help` itself, checks parameters (types `string`, `number`, `integer`, `boolean`; `choices`, `default`, `optional`, `rest`), and either runs a command's `run:` shell line, with the parameters in the environment as `ARG_NAME`, `TEXT` and `FROM`, and says what it prints, or prints the call as a JSON line for the agent to act on. A `natural: true` command gets the rest of the line as written, and `otherwise: true` passes on lines that match no command.

```yaml
name: mayor
help: The mayor's agent.
otherwise: true
commands:
  tax:
    help: set the tax rate
    params:
      - {name: rate, type: integer, help: 0 to 20}
    run: micropolis-set-tax "$ARG_RATE"
  ask:
    help: a question in plain words
    natural: true
```

Browser startup uses `src/lib/wasm/browser.ts`; Node and browser loaders share heap/view/callback helpers under `src/lib/wasm/`.

Use YAML for LLM-facing structured output, JSON for strict machine consumers, CSV for tabular exports, and text for human terminal inspection.
