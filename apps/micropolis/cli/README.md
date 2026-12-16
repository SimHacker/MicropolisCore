# Micropolis CLI

One CLI exposes the Micropolis modules for humans, scripts, terminal agents, and external tools.

```bash
pnpm run micropolis -- about --format yaml
pnpm run micropolis -- api --format yaml
pnpm run micropolis -- city info ../../../content/micropolis/cities/haight.cty --format yaml
pnpm run micropolis -- city export ../../../content/micropolis/cities/haight.cty --include-map --format csv
pnpm run micropolis -- sim smoke --ticks 10 --format yaml
pnpm run micropolis -- bus list --format yaml
```

## Tree

- `entry.ts` registers the top-level command tree.
- `meta/` exposes `about` and `api` introspection.
- `lib/format.ts` handles JSON, YAML, and CSV output.
- `constants/` re-exports the constants of `@micropolis/city` (`packages/city`).
- `city/` is the `city` and `visualize` commands; `city-file.js` is Node file I/O over `@micropolis/city`, which reads, writes and analyses `.cty` and `.mop` files.
- `wasm/` exposes headless simulator commands using `src/lib/wasm/node.ts`.
- `bus/` exposes command-bus workflows from the terminal.

Browser startup uses `src/lib/wasm/browser.ts`; Node and browser loaders share heap/view/callback helpers under `src/lib/wasm/`.

Use YAML for LLM-facing structured output, JSON for strict machine consumers, CSV for tabular exports, and text for human terminal inspection.
