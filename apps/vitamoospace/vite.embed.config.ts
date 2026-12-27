/**
 * The mountable build: the whole show as one ES module, build/embed/vitamoo.js, with its styles in
 * vitamoo.css, all found relative to the module. Deployed with the site, so
 * micropolisweb.com/vitamoo/embed/vitamoo.js is the same show, framed or mounted (src/embed.ts).
 * `$app/paths` is src/embed/paths.ts, whose base is the site the module came from. Run after the
 * site's build: `vite build -c vite.embed.config.ts`.
 */
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';

export default defineConfig({
	base: './',
	plugins: [svelte()],
	resolve: {
		alias: {
			$lib: fileURLToPath(new URL('./src/lib', import.meta.url)),
			'$app/paths': fileURLToPath(new URL('./src/embed/paths.ts', import.meta.url)),
		},
	},
	build: {
		outDir: 'build/embed',
		emptyOutDir: true,
		target: 'es2022',
		cssCodeSplit: false,
		rollupOptions: {
			input: { vitamoo: fileURLToPath(new URL('./src/embed.ts', import.meta.url)) },
			preserveEntrySignatures: 'strict',
			output: {
				entryFileNames: '[name].js',
				chunkFileNames: 'chunks/[name]-[hash].js',
				assetFileNames: (info) => (info.names?.some((n) => n.endsWith('.css')) ? 'vitamoo.css' : 'assets/[name]-[hash][extname]'),
			},
		},
	},
});
