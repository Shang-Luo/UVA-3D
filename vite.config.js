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
      "/algorithm.js": "http://127.0.0.1:3000",
      "/api": "http://127.0.0.1:3000",
      // /val/ui contains a React module served by Vite, not a Python endpoint.
      "/val/api": "http://127.0.0.1:3000",
      "/val/ws": { target: "ws://127.0.0.1:3000", ws: true },
      "/ws": { target: "ws://127.0.0.1:3000", ws: true },
    },
  },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: { output: { manualChunks: { three: ["three"] } } },
  },
});
