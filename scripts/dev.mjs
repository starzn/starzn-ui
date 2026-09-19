import { spawn, spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });
const css = ["exec", "tailwindcss", "-i", "src/styles/index.css", "-o", "dist/styles.css"];
const initial = spawnSync("pnpm", css, { stdio: "inherit" });
if (initial.status !== 0) process.exit(initial.status ?? 1);
const children = [
  spawn("pnpm", [...css, "--watch"], { stdio: "inherit" }),
  spawn("pnpm", ["exec", "vite", "--config", "playground/vite.config.ts", "--host", "127.0.0.1"], {
    stdio: "inherit",
  }),
];
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    for (const child of children) child.kill(signal);
  });
}
