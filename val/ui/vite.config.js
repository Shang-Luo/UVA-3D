import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  publicDir: false,
  build: {
    outDir: "../web",
    emptyOutDir: true,
    chunkSizeWarningLimit: 550,
    rollupOptions: { output: { manualChunks: { three: ["three"] } } },
  },
});
