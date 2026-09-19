import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const artifacts = path.join(root, ".artifacts");
mkdirSync(artifacts, { recursive: true });
function run(command, args, cwd = root, capture = false) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    stdio: capture ? "pipe" : "inherit",
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });
  if (result.status !== 0)
    throw new Error(
      `${command} ${args.join(" ")} failed\n${result.stdout ?? ""}\n${result.stderr ?? ""}`,
    );
  return result.stdout;
}
function installedVersion(name) {
  return JSON.parse(readFileSync(path.join(root, "node_modules", name, "package.json"), "utf8"))
    .version;
}

run("pnpm", ["build"]);
run("pnpm", ["pack", "--pack-destination", artifacts]);
const manifest = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
const tarball = path.join(artifacts, `${manifest.name}-${manifest.version}.tgz`);
assert(existsSync(tarball));
const listing = run("tar", ["-tzf", tarball], root, true);
for (const file of [
  "package/dist/index.js",
  "package/dist/index.d.ts",
  "package/dist/styles.css",
  "package/dist/styles.d.ts",
  "package/README.md",
  "package/docs/API.md",
  "package/docs/ICONS.md",
  "package/dist/icons/index.js",
  "package/dist/icons/index.d.ts",
  "package/dist/icons.css",
  "package/dist/icons.d.ts",
])
  assert(listing.includes(file), `Missing ${file}`);
assert(
  !/node_modules|\.env|playground|fixtures|tests\//.test(listing),
  "Unexpected development files in package",
);
const iconCss = readFileSync(path.join(root, "dist/icons.css"), "utf8");
assert(iconCss.includes("starzn-icon-copy") && iconCss.includes("prefers-reduced-motion"));
assert(!iconCss.includes("starzn-dialog"), "Standalone icon CSS must not include component styles");
const packed = JSON.parse(run("tar", ["-xOf", tarball, "package/package.json"], root, true));
assert(
  !Object.keys(packed.dependencies).some(
    (name) => name === "shadcn" || name.startsWith("@shadcn/"),
  ),
);
assert(!("react" in packed.dependencies) && !("react-dom" in packed.dependencies));
assert(readFileSync(path.join(root, "dist/index.js"), "utf8").startsWith('"use client";'));
run("pnpm", [
  "exec",
  "tailwindcss",
  "-i",
  "fixtures/host.css",
  "-o",
  path.join(artifacts, "host.css"),
  "--minify",
]);

for (const kind of ["vite", "next"]) {
  const target = path.join(artifacts, "consumers", kind);
  rmSync(target, { recursive: true, force: true });
  cpSync(path.join(root, "fixtures", kind), target, { recursive: true });
  const app = kind === "next" ? path.join(target, "app") : target;
  cpSync(path.join(root, "fixtures/shared/Probe.tsx"), path.join(app, "Probe.tsx"));
  cpSync(path.join(artifacts, "host.css"), path.join(app, "host.css"));
  const dependencies = {
    "starzn-ui": `file:${tarball}`,
    react: installedVersion("react"),
    "react-dom": installedVersion("react-dom"),
  };
  const devDependencies = Object.fromEntries(
    ["typescript", "@types/react", "@types/react-dom", "@types/node", kind].map((name) => [
      name,
      installedVersion(name),
    ]),
  );
  writeFileSync(
    path.join(target, "package.json"),
    `${JSON.stringify({ name: `starzn-${kind}-consumer`, private: true, type: "module", dependencies, devDependencies }, null, 2)}\n`,
  );
  writeFileSync(
    path.join(target, "tsconfig.json"),
    `${JSON.stringify({ compilerOptions: { target: "ES2022", lib: ["ES2022", "DOM", "DOM.Iterable"], strict: true, noEmit: true, module: "ESNext", moduleResolution: "Bundler", jsx: "react-jsx", esModuleInterop: true, skipLibCheck: true, resolveJsonModule: true, isolatedModules: true, ...(kind === "next" ? { plugins: [{ name: "next" }] } : {}) }, include: ["**/*.ts", "**/*.tsx", ".next/types/**/*.ts"], exclude: ["node_modules"] }, null, 2)}\n`,
  );
  run("pnpm", ["install", "--ignore-workspace", "--prefer-offline"], target);
  run("pnpm", ["exec", "tsc", "--noEmit"], target);
  run("pnpm", ["exec", kind, "build"], target);
}
writeFileSync(
  path.join(artifacts, "package-verification.json"),
  `${JSON.stringify({ package: `${manifest.name}@${manifest.version}`, tarball, consumers: ["vite", "next"], builtAt: new Date().toISOString() }, null, 2)}\n`,
);
console.log(
  "Package contents, declarations and Vite/Next production builds verified. Run pnpm test:consumers for browser checks.",
);
