import { defineConfig } from "vite";
import { mkdirSync, copyFileSync } from "node:fs";
mkdirSync("public/python", { recursive: true });
for (const file of [
  "pyodide.js",
  "pyodide.asm.js",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
])
  copyFileSync("node_modules/pyodide/" + file, "public/python/" + file);
export default defineConfig({
  server: {
    proxy: {
      "/algorithm.js": "http://localhost:3000",
      "/api": "http://localhost:3000",
      "/val": { target: "http://localhost:3000", ws: true },
      "/ws": { target: "ws://localhost:3000", ws: true },
    },
  },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: { output: { manualChunks: { three: ["three"] } } },
  },
});
