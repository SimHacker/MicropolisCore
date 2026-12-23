import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import topLevelAwait from "vite-plugin-top-level-await";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
  ssr: {
    noExternal: ['@hyperties/render-core', '@micropolis/tile-renderer']
  },
  optimizeDeps: {
    // Workspace packages must stay out of the prebundle cache or HMR serves stale classes
    // missing methods like syncViewportScreenScale / panToKeepWorldAtScreen.
    exclude: ['@hyperties/render-core', '@micropolis/tile-renderer'],
  },
  plugins: [
    sveltekit(),
    topLevelAwait(),
    viteStaticCopy({
      // Copy the built webassembly module and data into place.
      targets: [
        {
          src: "src/lib/micropolisengine.wasm",
          dest: ".",
        },
        {
          src: "src/lib/micropolisengine.data",
          dest: ".",
        },
        {
          // The sound effects, as the Tcl/Tk version played them (micropolisSound.svelte.ts).
          src: "../../content/micropolis/sounds/*.mp3",
          dest: "sounds",
        },
        {
          // The Micropolis manual (introduction, tutorial, reference), linked from the help.
          src: "../../documentation/manual/*.html",
          dest: "manual",
        },
      ]
    }),
  ],
  server: {
    port: process.env.VITE_PORT ? parseInt(process.env.VITE_PORT) : 5177
  },
});
