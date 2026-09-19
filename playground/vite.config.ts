import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^starzn-ui\/icons$/,
        replacement: fileURLToPath(new URL("../src/icons/index.ts", import.meta.url)),
      },
      {
        find: /^starzn-ui$/,
        replacement: fileURLToPath(new URL("../src/index.ts", import.meta.url)),
      },
      {
        find: "starzn-ui/styles.css",
        replacement: fileURLToPath(new URL("../dist/styles.css", import.meta.url)),
      },
    ],
    dedupe: ["react", "react-dom"],
  },
  build: { outDir: "dist", emptyOutDir: true },
});
