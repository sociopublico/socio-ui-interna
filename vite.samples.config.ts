import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  root: resolve(rootDir, "samples"),
  base: "/socio-ui-interna/",
  build: {
    outDir: resolve(rootDir, "samples-dist"),
    emptyOutDir: true,
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
});
