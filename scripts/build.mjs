import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("dist", { recursive: true });
for (const args of [
  ["exec", "tsc", "-p", "tsconfig.build.json"],
  ["exec", "tailwindcss", "-i", "src/styles/icons.css", "-o", "dist/icons.css", "--minify"],
  ["exec", "tailwindcss", "-i", "src/styles/index.css", "-o", "dist/styles.css", "--minify"],
]) {
  const result = spawnSync("pnpm", args, { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
writeFileSync("dist/styles.d.ts", "export {};\n");
writeFileSync("dist/icons.d.ts", "export {};\n");
