/**
 * The mountable build: the whole game as one ES module, build/embed/micropolis.js, with its styles
 * in micropolis.css and its images beside it, all found relative to the module. Deployed with the
 * site, so micropolisweb.com/embed/micropolis.js is the same game, one deploy, framed or mounted
 * (src/embed.ts). Run after the site's build: `vite build -c vite.embed.config.ts`.
 */
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';

export default defineConfig({
	base: './',
	plugins: [svelte()],
	resolve: {
		alias: { $lib: fileURLToPath(new URL('./src/lib', import.meta.url)) },
	},
	build: {
		outDir: 'build/embed',
		emptyOutDir: true,
		target: 'es2022',
		cssCodeSplit: false,
		rollupOptions: {
			input: { micropolis: fileURLToPath(new URL('./src/embed.ts', import.meta.url)) },
			preserveEntrySignatures: 'strict',
			output: {
				entryFileNames: '[name].js',
				chunkFileNames: 'chunks/[name]-[hash].js',
				assetFileNames: (info) => (info.names?.some((n) => n.endsWith('.css')) ? 'micropolis.css' : 'assets/[name]-[hash][extname]'),
			},
		},
	},
});
